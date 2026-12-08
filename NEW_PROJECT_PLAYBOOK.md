# Inženjerski priručnik za nove projekte (lekcije iz Scheday razvoja)

Ovaj dokument objedinjuje sve stvarne greške, bezbednosne propuste, regresije, probleme sa mobilnim prikazom i infrastrukturne zastoje koji su otkriveni i rešeni tokom razvoja, QA audita i produkcionog puštanja projekta **Scheday** (Supabase + PostgreSQL + Edge Functions + SPA frontend + Cloudflare Pages + PWA).

**Kako koristiti ovaj fajl u novom projektu:**
1. Kopirajte ovaj fajl u koren novog repozitorijuma kao `NEW_PROJECT_PLAYBOOK.md` (ili u `docs/`).
2. Deo iz poglavlja **12** nalepite direktno u `AGENTS.md` novog projekta kako bi AI agenti i programeri poštovali ova pravila od prvog dana.
3. Prođite poglavlje **11 (Brza Go-Live ček-lista)** pre svakog prvog puštanja u produkciju.

---

## 1. Okruženja, izolacija testova i zaštita produkcije (TEST / PROD / DEMO)

### 1.1. Odvojena TEST i PROD baza od prvog dana
- **Pravilo od prvog dana:** Od samog starta držite dva odvojena projekta baze (`test` i `prod`). Svaki MCP/CLI pristup produkciji zaključajte na `read_only=true`, a svaku mutaciju, SQL migraciju, rollback i E2E test najpre dokažite na `test` bazi.
- **Zašto (naučeno na Scheday projektu):** Mešanje razvojnih testova i produkcije dovelo je do testnih zapisa u produkcionom `marketing_events` (uključujući `localhost` i `127.0.0.1` događaje), kao i do potrebe za naknadnim „pre-pilot“ filterima u Kontroliсi kako bi se sakrili testni lokali i termini.

### 1.2. Ugrađeni frontend štit protiv testnog upisa sa `localhost` u produkciju
- **Pravilo od prvog dana:** Ako aplikacija podrazumevano sadrži konfiguraciju produkcionog API-ja, ugradite guard koji na `localhost` i `127.0.0.1` blokira mutacije ka produkcionom projektu (osim ako nije prosleđen eksplicitni test override ili namerno odobren lokalni rad). Centralizujte URL-ove okruženja u jednom testnom guard modulu (`test_env_guard`).
- **Zašto (naučeno na Scheday projektu):** Testovi koji su otvarali lokalno poslužene HTML stranice bez mrežnog presretanja slali su prave mutacije u produkcionu bazu, a 7 starijih testnih skripti sadržalo je tvrdo upisan produkcioni URL.

### 1.3. Stroga izolacija javnog Demo okruženja (allowlist domena + 0 mrežnih poziva)
- **Pravilo od prvog dana:** Demo režim (lažni podaci, simulacija logovanja bez prave lozinke, lokalni `localStorage` adapteri) sme biti aktivan **isključivo** na eksplicitnoj allowlist listi demo domena (`demo.*`). Na produkcionim domenima svi `?demo=1` ili `?agent_demo=1` parametri moraju biti potpuno ignorisani. Sve demo podstranice (`/tv.html`, `/staff.html`) moraju imati `0` zahteva ka produkcionom ili testnom API-ju.
- **Zašto (naučeno na Scheday projektu):** U incidentima `DEMO-SEC-001` i pripremi pilota otkriveno je da neizolovani demo parametri i sporedne stranice mogu pogađati pravi Supabase backend ako se provera oslanja samo na query parametar umesto na domen.

### 1.4. Nulta tolerancija na hardkodovane tajne, testne bypass-ove i bekdorove
- **Pravilo od prvog dana:** Nikada ne ostavljajte hardkodovane fallback tajne (`testSecret`), testne mejlove (`biznis@...`, `demo@...`), niti lokalne mock profile za zaobilaženje autorizacije u produkcionom kodu ili Edge funkcijama. Koristite isključivo serverske environment tajne i constant-time poređenje (`timingSafeEqual`).
- **Zašto (naučeno na Scheday projektu):** Tokom `SEC-AUTH-001` uklonjeni su hardkodovani demo kredencijali iz aplikacije, a u `SEC-01` je otkrivena Edge funkcija `process-email-outbox` (`v20`) sa statičkim bypass stringom za `x-outbox-cron-secret`, zbog čega su sve tajne morale da se rotiraju.

### 1.5. Izmena produkcije samo uz minimalan patch, dokaz sa TEST-a i rollback
- **Pravilo od prvog dana:** Pre svake izmene na produkciji uporedite stvarno stanje šeme na `prod` i `test` (ne oslanjajte se na stare fajlove iz repozitorijuma), pripremite transakcioni patch (`BEGIN ... COMMIT`), nedestruktivan rollback i tražite eksplicitno odobrenje vlasnika.
- **Zašto (naučeno na Scheday projektu):** `test` i `prod` su više puta imali „schema drift“ (npr. različit broj RPC overload-a, prisutnost ili odsustvo ekstenzija poput `pg_cron` i `pg_net`, drugačija `relacl` prava na tabelama).

---

## 2. Baza podataka, PostgreSQL, RLS, RPC i konkurentnost

### 2.1. Nikada deljena `DEFAULT` vrednost na koloni sa `UNIQUE` indeksom
- **Pravilo od prvog dana:** Kolona koja ima `UNIQUE` indeks ili constraint (npr. PIN kod, referalni kod, serijski broj) mora imati `DEFAULT NULL` ili jedinstveni generator (sekvenca, `gen_random_uuid`, kriptografski random sa proverom sudara), nikada statičku podrazumevanu vrednost. Takođe, izbegavajte `count + 1` za generisanje ID-ja jer nakon brisanja reda izaziva koliziju primarnog ključa (`add_staff_member`).
- **Zašto (naučeno na Scheday projektu):** `providers.tv_pin` je imao `DEFAULT '8421'` i `UNIQUE` indeks `idx_providers_tv_pin`. Kad god je komercijalni RPC ubacivao drugi lokal bez eksplicitnog `tv_pin` polja, druga prijava je pucala sa `duplicate key value violates unique constraint "idx_providers_tv_pin"`.

### 2.2. Čistite stare RPC overload funkcije prilikom izmene potpisa
- **Pravilo od prvog dana:** U PostgreSQL-u `CREATE OR REPLACE FUNCTION` sa drugačijim brojem ili tipom parametara **ne menja** staru funkciju, već pravi novu preopterećenu verziju (overload). Svaka migracija koja menja potpis RPC-a mora eksplicitno da uradi `DROP FUNCTION IF EXISTS` nad starim potpisom.
- **Zašto (naučeno na Scheday projektu):** Na produkciji su ostala dva opasna stuba/overload-a: stari 2-parametarski `get_tv_board_data(p_tv_token, p_provider_id)` koji je omogućavao `anon` pristup rasporedu bilo kog lokala samo preko `p_provider_id` bez tokena (`B2B-01`), i stari 8-parametarski `bind_application_marketing_attribution` (`P1`).

### 2.3. `REVOKE ALL FROM PUBLIC` i uske kolonske privilegije umesto širokog `TABLE UPDATE`
- **Pravilo od prvog dana:** Na svim osetljivim tabelama uradite `REVOKE ALL ON TABLE ... FROM PUBLIC, anon, authenticated`. Ako klijent mora da menja samo ime i telefon u svom profilu, dodelite isključivo `GRANT UPDATE (name, phone)` na te kolone ili koristite namenski RPC. Nikada ne ostavljajte širok `UPDATE` na tabeli koja sadrži sigurnosne ili reputacione brojače.
- **Zašto (naučeno na Scheday projektu):** U nalazu `B2C-02` tabela `public.clients` imala je `authenticated = rw` i RLS politiku `auth_user_id = auth.uid()`. Svaki ulogovani korisnik mogao je preko običnog REST `PATCH` zahteva sam sebi da resetuje `no_shows = 0`. Slično, kolone `owner_email`, `tv_pin` i `chair_token` zahtevale su strogo kolonsko skrivanje (`pg_attribute.attacl`).

### 2.4. PostgREST `Prefer: return=representation` uvek uparite sa `&select=` dozvoljenih kolona
- **Pravilo od prvog dana:** Kada tabela ima ograničene kolonske privilegije (`SELECT` samo nad pojedinim kolonama, bez pristupa celom redu), svaki REST `PATCH` ili `POST` sa zaglavljem `Prefer: return=representation` mora u URL-u eksplicitno navesti `&select=id,izmenjena_kolona`. Inače PostgREST pokušava `RETURNING *` i pada sa `403 permission denied`.
- **Zašto (naučeno na Scheday projektu):** Otpremanje slike lokala (`sbUpdateProvider`) pucalo je u produkciji sa `permission denied for table providers` iz dva razloga: slalo je neovlašćene kolone (`rating`, `reviews_count`) i tražilo `return=representation` bez `&select=id,food_meta`.

### 2.5. `SECURITY DEFINER` higijena: `SET search_path = ''` i tačni `pg_catalog` nazivi
- **Pravilo od prvog dana:** Svaka `SECURITY DEFINER` funkcija (uključujući trigger funkcije) mora imati `SET search_path = ''` (nikad nepostavljen `NULL` niti `public, pg_catalog, pg_temp`), uz potpuno kvalifikovane pozive (`public.tabela`, `pg_catalog.btrim`, `extensions.gen_random_bytes`). Uvek proverite izvršenje nakon postavljanja `search_path = ''` jer neke uobičajene funkcije u SQL-u imaju drugačiji naziv u `pg_catalog`.
- **Zašto (naučeno na Scheday projektu):** U `CTR-01`, `admin_deactivate_provider` i `admin_archive_provider` imale su `SET search_path TO ''` i zvale `pg_catalog.trim(...)` umesto `pg_catalog.btrim(...)`, zbog čega su obe admin akcije pucale u produkciji sa `ERROR 42883: function pg_catalog.trim(text) does not exist`. U `SEC-04` je pronađeno još funkcija bez praznog `search_path`.

### 2.6. Referencijalni integritet i zaštita od siročadi pri brisanju i arhiviranju
- **Pravilo od prvog dana:** Entitete koji imaju istoriju ili buduće transakcije (radnici, usluge, lokali) nikada ne brišite sirovim `DELETE` upitom sa klijenta dok imaju zavisne aktivne zapise. Brisanje radnika ili lokala ide isključivo kroz serverski RPC koji zaključava red (`FOR UPDATE`), odbija brisanje ako postoje aktivne buduće rezervacije i koristi soft-delete ili arhiviranje sačuvane istorije.
- **Zašto (naučeno na Scheday projektu):** U testu `PH5-09` brisanje radnika iz B2B panela direktno je brisalo red iz `staff` iako je radnik imao aktivan budući termin, ostavljajući „siroče“ u `appointments`. Tek je uvođenjem `delete_provider_staff_member` RPC-a i zaštitnih trigera problem zatvoren.

### 2.7. Konkurentnost: `pg_advisory_xact_lock` i jedinstven redosled `FOR UPDATE` zaključavanja
- **Pravilo od prvog dana:** Sve operacije gde dve paralelne akcije mogu napraviti duplikat (zakazivanje istog termina, podnošenje prijave za isti PIB/adresu, generisanje sekvencijalnog koda) zaštitite transakcionim `pg_advisory_xact_lock(...)` nad normalizovanim ključem ili `FOR UPDATE` redosledom zaključavanja. Kada više funkcija zaključava iste tabele (npr. `providers` pa `appointments`), svaka funkcija mora koristiti **identičan** redosled zaključavanja radi sprečavanja deadlock-a.
- **Zašto (naučeno na Scheday projektu):** Paralelno testiranje sa `threading.Barrier` potvrdilo je da su duple prijave dva agenta za isti lokal i duple rezervacije istog slota sprečene tek uvođenjem `pg_advisory_xact_lock` i doslednog `providers` → `appointments` zaključavanja.

### 2.8. Ne oslanjajte se na klijenta za saglasnost, šifarnike i rate-limit
- **Pravilo od prvog dana:**
  1. Obavezni checkbox parametri (npr. `p_privacy_consent`) na serveru moraju imati `DEFAULT NULL` i strogo proveravati `IS TRUE`, nikada `DEFAULT true`.
  2. Geografske ili poslovne vrednosti validirajte protiv serverskog šifarnika (npr. `serbian_places`) bez tihog `'SR'` ili `'Beograd'` fallback-a.
  3. Rate-limit primenite i na `anon` i na `authenticated` pozive, uz pažljivo odvajanje granice za javne korisnike od B2B osoblja na recepciji (koje može uneti više od 10 walk-in termina na sat, nalaz `PH5-12`).
- **Zašto (naučeno na Scheday projektu):** Stari `register_partner_provider` podrazumevao je `'Beograd'` i preskakao rate-limit kada je `auth.uid()` prisutan, dok je `book_appointment_atomic` blokirao B2B vlasnika na 11. walk-in terminu u istom satu istim limitom koji važi za B2C klijenta.

### 2.9. Nedestruktivne i ne-regresivne rollback skripte
- **Pravilo od prvog dana:** Rollback skripta za bezbednosni ili strukturni patch ne sme vraćati ranjive `DEFAULT` vrednosti, brisati jedinstvene zaštitne indekse niti poništavati podatke. Odvojite funkcionalni rollback (čuva tabele i integritet) od destruktivnog brisanja.
- **Zašto (naučeno na Scheday projektu):** Tokom zatvaranja TV PIN i `B2B` incidenta uvedeno je strogo pravilo da rollback nikada ne vraća ranjive definicije (`v20` Edge funkciju, `DEFAULT '8421'`, otvorene RLS politike).

---

## 3. Autentifikacija, MFA (AAL2), sesije i tokeni

### 3.1. Singleflight osvežavanje tokena i zaštita od refresh petlje
- **Pravilo od prvog dana:** Mehanizam za osvežavanje JWT sesije mora imati:
  1. Singleflight obećanje (`_refreshSessionPromise`) tako da više paralelnih API poziva ne šalje paralelne `/token?grant_type=refresh_token` zahteve (sa rotirajućim refresh tokenima drugi zahtev odmah pada).
  2. Jedinstvenu funkciju za čuvanje oba tokena (`access_token` i `refresh_token`) tako da novorotirani token nikada ne bude pregažen starijom vrednošću iz drugog ključa u `localStorage`/`sessionStorage`.
  3. Prekid sesije (`_authSessionInvalidated = true` + brisanje storage-a) na terminalne greške `400/401/403` i obavezan cooldown (`60 s`) na `HTTP 429`.
- **Zašto (naučeno na Scheday projektu):** Paralelni zahtevi su izazivali beskrajnu petlju osvežavanja tokena, prepisivanje novog refresh tokena starim i `429` blokadu (`tests/test_auth_refresh_loop_fix.py`).

### 3.2. Kanonska AAL2 MFA provera u SVIM admin RLS politikama i RPC-ovima
- **Pravilo od prvog dana:** Nikada ne mešajte ručne provere JWT claims-a (`app_metadata->>'role' = 'superadmin'`) u jednim politikama i punu MFA funkciju u drugim, niti ikada koristite `user_metadata` za privilegije. Koristite **jednu** kanonsku funkciju (npr. `public.is_superadmin_mfa()`) koja proverava: aktivan korisnik, uloga u `app_metadata`, `aal = 'aal2'` i verifikovan TOTP faktor u `auth.mfa_factors`.
- **Zašto (naučeno na Scheday projektu):** U `SEC-02` / `CTR-03` 4 RLS politike (`appointments`, `clients`, `marketing_taglines`) proveravale su samo `app_metadata->>'role'`, pa je admin prijavljen samo lozinkom (`AAL1`, bez TOTP koda) dobijao `HTTP 200` sa podacima klijenata i termina pre 2FA provere.

### 3.3. Admin interfejs zaključan pre potpune autentifikacije (`CTR-04`)
- **Pravilo od prvog dana:** Dok login/MFA overlay nije ugašen nakon verifikovane sesije, admin shell (`.topbar`, `.main-wrap`, navigacija i brojači) mora biti sakriven (`display: none`), a podaci se učitavaju tek nakon AAL2 potvrde.
- **Zašto (naučeno na Scheday projektu):** Na Kontroliсi su se pre prijave u DOM-u renderovali meni i prazni brojači iza zamućenog modala (`CTR-04`), što je nepotrebno izlagalo strukturu panela.

### 3.4. Bezbedno rukovanje auth greškama, spinnerima i `redirect_to` parametrom
- **Pravilo od prvog dana:**
  1. Kod auth odgovora greške uvek bezbedno konvertujte (`String(err?.code || err?.error || '').toLowerCase()`) jer Supabase GoTrue zna da vrati numerički kod greške umesto stringa.
  2. Resetovanje loading stanja i teksta dugmeta uvek radite u `try ... finally` bloku kako se korisnik ne bi zaglavio na beskonačnom spinneru.
  3. Za OTP / magic link / password reset obavezno šaljite tačan `redirect_to` u URL query parametru, eskapeujte `error_description` iz URL-a protiv DOM XSS-a, zaštitite forme od enumeracije naloga (`user_not_found` vraća neutralnu poruku) i podržite kopiranje OTP kodova od 6 do 8 cifara.
- **Zašto (naučeno na Scheday projektu):** U `PH5-02` pogrešna lozinka bacala je `TypeError: ...toLowerCase is not a function` i ostavljala dugme zaglavljeno na `„Prijavljivanje...“`; kod OTP prijave falio je `redirect_to` parametar i polja su sekla kod na mobilnom ekranu.

### 3.5. Jednokratni verifikacioni tokeni: SHA-256 hash u bazi, TTL i atomska potrošnja
- **Pravilo od prvog dana:** Tokeni za verifikaciju vlasništva ili potvrde akcija u bazi se čuvaju kao SHA-256 hash (nikad u čistom tekstu u logovima ili `application_events`), imaju rok važenja (TTL) i troše se atomskim `UPDATE ... WHERE used_at IS NULL` uz jasan kod greške `ERR_TOKEN_ALREADY_USED`.
- **Zašto (naučeno na Scheday projektu):** Ovako je u `PH7-06` sprečen replay napad i curenje sirovih tokena kroz event/audit zapise.

---

## 4. Ugovor između Frontenda i Backenda (API / RPC / Stanje)

### 4.1. Jedinstvena šema odgovora i obavezna provera `res.ok` + `data.success === true`
- **Pravilo od prvog dana:** Svi backend RPC-ovi i Edge funkcije moraju vraćati doslednu strukturu (`{ success: boolean, error?: string, ... }`). Frontend **uvek** mora proveravati i HTTP status (`res.ok`) i `data?.success === true`. Uspesna UI poruka sme se prikazati tek nakon potvrđenog upisa na serveru.
- **Zašto (naučeno na Scheday projektu):** Pošto PostgreSQL RPC koji vrati `{"success": false, "error": "..."}` šalje `HTTP 200`, delovi UI-ja koji su proveravali samo `res.ok` ili pogrešan ključ (`!data.ok` i `data.venue_name` umesto `data.success` i `data.location_name`) prikazivali su grešku na validnom tokenu (`MKT-P0-01`) ili prazan ekran bez greške (`B2B-04`, `B2B-02`).

### 4.2. Zabranjeni tihi fallback-ovi i polomljene `typeof fn === 'function'` grane
- **Pravilo od prvog dana:** Nikada ne ostavljajte uslove tipa `if (typeof sbUpdateService === 'function')` bez `else` greške, niti ugašene funkcije koje samo loguju upozorenje u konzolu (`console.warn`) dok korisniku prikazuju „Uspešno sačuvano“. Ako server poziv ne postoji ili ne uspe, aplikacija mora odmah zaustaviti radnju i vratiti stanje nazad (rollback lokalnog UI-ja).
- **Zašto (naučeno na Scheday projektu):**
  - `B2B-03`: Izmena i brisanje usluga proveravali su nepostojeće funkcije `sbUpdateService`/`sbDeleteService` pa su izmene opstajale samo u memoriji do prvog F5 osvežavanja.
  - `B2C-12`: Ocenjivanje posete (`submitVisitRating`) pozivalo je ugašeni stub `sbUpsertAppointment` i nikad nije upisivalo ocenu u bazu.
  - `MKT-P0-02`: Nevažeći nazivi RPC parametara (`p_venue_name` umesto `p_name`) izazivali su `404 PGRST202` i tihi fallback na pogrešan RPC gde su se gubili PIB i referalni kod.

### 4.3. Zaštita od dvoklika i gubitka stanja na mrežnim greškama
- **Pravilo od prvog dana:** Svako dugme koje pokreće upis (rezervacija, prijava, odobravanje) mora odmah postaviti `disabled = true` i in-flight zastavicu do okončanja `finally` bloka. Kod greške mreže forma ili modal ostaju otvoreni sa unetim podacima kako korisnik ne bi morao sve ponovo da kuca.
- **Zašto (naučeno na Scheday projektu):** Brzi dvoklik na dugme za zakazivanje (`PWA-04`) slao je dva paralelna `POST` zahteva ka serveru.

### 4.4. Pažnja na JS TDZ (`const`) i `document.readyState === 'loading'` zamke
- **Pravilo od prvog dana:**
  1. Sve skripte u `<head>` ili kraju `<body>` inicijalizujte kroz jedinstveni helper koji proverava `if (document.readyState === 'loading')` i registruje **sve** init funkcije unutar jednog `DOMContentLoaded` listenera (ili učitajte skriptu sa `defer`).
  2. U dugačkim funkcijama deklarišite `const`/`let` promenljive isključivo na vrhu funkcije pre upotrebe u template literalima.
- **Zašto (naučeno na Scheday projektu):**
  - `MKT2-05`: `site/app.js` se učitavao bez `defer`, pa je u grani `readyState === 'loading'` zvao samo jedan init, ostavljajući kompletnu marketing analitiku mrtvom (`0` događaja na produkciji).
  - `PWA-01`: `const isDemo` je bio deklarisan 65 linija posle template stringa koji ga je čitao, što je rušilo desktop prikaz profila za većinu delatnosti sa `ReferenceError: Cannot access 'isDemo' before initialization`.

### 4.5. Automatizovan ugovorni test (`Contract Gate`)
- **Pravilo od prvog dana:** Napišite automatsku Python/Node proveru koja upoređuje nazive RPC funkcija, imena parametara, nazive tabela/kolona i ključeve povratnih objekata između frontenda i SQL šeme pre svakog commita.
- **Zašto (naučeno na Scheday projektu):** Uvođenje `tests/test_contract_regression_gate.py` trajno je sprečilo da se neslaganja između SQL potpisa i `app.js`/`landing.js` poziva ikada više probiju do produkcije.

---

## 5. Email sistem, Outbox, Cron i webhookovi

### 5.1. Transakcioni `email_outbox` + automatski cron dispečer od prvog dana
- **Pravilo od prvog dana:** Emailovi koji zavise od poslovnih transakcija (verifikacija vlasnika, dobrodošlica, potvrde) upisuju se u `email_outbox` sa jedinstvenim `idempotency_key`, brojačem pokušaja (`attempts`, `max_attempts`, `next_retry_at`) i automatskim scheduler-om (`pg_cron` + `pg_net` ili ekvivalentni worker). Slanje nikada ne sme zavisiti od toga da li je admin ručno otvorio admin panel.
- **Zašto (naučeno na Scheday projektu):** Pre podešavanja `pg_cron` posla (`MKT-P1-04`, `SEC-02`), prijave sa sajta stajale su u `pending` statusu dok neko ručno ne otvori Kontrolicu, a na `scheday-test` se nakupilo 33 neposlata mejla.

### 5.2. Razdvajanje `queued`, `sent` i `delivered` + zvanična HMAC/Svix verifikacija webhooka
- **Pravilo od prvog dana:** Uspešan odgovor API-ja email provajdera znači samo `sent`, nikada `delivered`. Status `delivered`, `bounced` ili `complained` upisujte isključivo preko webhook endpointa verifikovanog zvaničnim potpisom provajdera (npr. Svix HMAC za Resend), a ne preko custom nezaštićenog zaglavlja.
- **Zašto (naučeno na Scheday projektu):** Dok webhook nije prebačen na Svix HMAC verifikaciju (`v21`), svi poslati produkcioni mejlovi ostajali su zaglavljeni u statusu `sent` bez `delivered_at` traga.

### 5.3. Automatsko brisanje tajni iz email redova i izolacija greške slanja
- **Pravilo od prvog dana:** Funkcija za upis u `email_outbox` mora automatski uklanjati osetljive ključeve (`password`, `pin`, `token`) iz `template_vars` pre trajnog čuvanja u bazu, a greška pri slanju sporednog admin obaveštenja ne sme poništiti (`ROLLBACK`) glavnu prijavu korisnika već se beleži kao `failed` sa jasnim razlogom.
- **Zašto (naučeno na Scheday projektu):** Ovim je u `SEC-09` i `2.41` obezbeđeno da lozinke i PIN kodovi ne ostanu trajno u outbox JSONB kolonama i da loša admin konfiguracija ne blokira prijave lokala.

---

## 6. Spoljni servisi, mape i rizik trećih platformi

### 6.1. Obavezan fallback za ključne spoljne zavisnosti (tile serveri, geokoderi)
- **Pravilo od prvog dana:** Za svaki spoljni servis koji zavisi od API ključa, kvote ili dostupnosti treće strane (npr. mape sa CARTO tile servera), obezbedite automatski runtime fallback (npr. prelazak na OpenStreetMap tile sloj pri grešci učitavanja) i stalni keš geokodiranja.
- **Zašto (naučeno na Scheday projektu):** Nedostajući CARTO API ključ doveo je do `API KEY REQUIRED` pločica na mapi (`v100`), pa je uveden automatski CARTO → OSM fallback (`v102`) koji sprečava belu mapu.

### 6.2. Nikada ne maskiraj API greške nulama i ne mešaj endpointe u `catch` bloku
- **Pravilo od prvog dana:**
  1. Greška spoljnog API-ja (`null` ili `500`) u KPI karticama mora se prikazati kao `N/D` / `Nedostupno`, nikada kao `0` (jer `0` lažno sugeriše da je rezultat bio nula).
  2. U KPI formulama (npr. CTR) oba broja (brojilac i imenilac) moraju deliti tačno isti vremenski prozor i vremensku zonu (`Europe/Belgrade` vs UTC).
  3. Greška jednog endpointa nikada ne sme pokrenuti poziv ka potpuno drugom servisu kao „fallback“.
- **Zašto (naučeno na Scheday projektu):** U `MKT2-10` i `MKT2-11` Kontrolica je pri grešci `fetch-meta-insights` zvala `process-email-outbox`, pretvarala `null` u `0` i delila 30-dnevne posete sa 28-dnevnim Meta dosegom.

### 6.3. Zaštita naloga na društvenim mrežama i eksternih integracija
- **Pravilo od prvog dana:** Nikada ne pokrećite skripte za scraping društvenih mreža (npr. `instagram.com`) sa sopstvene IP adrese niti agresivne neproverene Graph API pozive sa produkcionim nalogom. Ako platforma pokaže rizik ograničenja naloga, odmah potpuno zaustavite sve automatske pozive u kodu, cron poslovima i Edge funkcijama.
- **Zašto (naučeno na Scheday projektu):** Na Scheday projektu morala je biti hitno isključena Meta Graph Insights integracija i potvrđeno `0` poziva sa svih strana kako bi se sačuvao `@scheday.app` nalog.

---

## 7. Mobilni UX, CSS arhitektura i PWA / Keširanje

### 7.1. App-shell geometrija bez duplog skrola i horizontalnog preliva
- **Pravilo od prvog dana:** Za mobilne web aplikacije sa fiksnim hederom i donjom navigacijom koristite strogi flex model:
  - `html, body { height: 100dvh; overflow: hidden; }`
  - Glavni kontejneri: `flex: 1 1 0%; min-height: 0;`
  - Jedini skrolabilni sloj: unutrašnji viewport sa `overflow-y: auto; overflow-x: hidden;` i dovoljnim `padding-bottom` za donju navigaciju.
  - Izbegavajte `100vw` (koji na desktop/Windows pregledačima dodaje širinu scrollbara i izaziva horizontalni preliv) i uvek koristite `minmax(0, 1fr)` + `min-width: 0` u CSS Grid/Flex stavkama.
- **Zašto (naučeno na Scheday projektu):** Na `360px` i `390px` pojavljivali su se dvostruki skrol (donja navigacija van ekrana dok se ne skroluje ceo window), odsečene kartice u Dnevniku i horizontalni preliv usled `repeat(3, 1fr)` grida u `partneri.html` (`661px` široko na telefonu) i `100vw` širina.

### 7.2. Admin paneli, TOTP ćelije i modali moraju raditi na `360px`
- **Pravilo od prvog dana:**
  1. TOTP/OTP ćelije ne smeju imati fiksnu širinu koja u zbiru sa gapom i paddingom prelazi `320px` (koristite `calc((100% - 30px) / 6)` i `max-width: 44px`).
  2. Svaki `grid-template-columns: 1fr 1fr` u modalima mora preći u `1fr` ispod `520px`.
  3. Široke admin tabele na `<= 768px` pretvorite u vertikalne kartice sa automatskim `data-label` zaglavljima umesto `3.8x` horizontalnog skrola, skratite lepljivi mobilni heder i centrirajte aktivni tab u skrolabilnoj traci (`scrollIntoView`).
  4. Mobilni hamburger meni mora postojati i na svim sporednim/vertikalnim stranicama, ne samo na početnoj (`MKT-P1-01`).
- **Zašto (naučeno na Scheday projektu):** Na Kontrolici su 6x `48px` TOTP polja probijala modal na `360px`, zaglavlje zauzimalo 53% visine ekrana, tabele zahtevale do `3.81x` horizontalno skrolovanje, a `/partneri` i 6 vertikala nisu uopšte imali mobilni meni (`nav-links: display: none`).

### 7.3. Pristupačnost, inputi, modali i čisto gašenje slojeva pri odjavi
- **Pravilo od prvog dana:**
  1. Ne stavljajte `maximum-scale=1.0, user-scalable=no` u `<meta name="viewport">`.
  2. Input polja na mobilnom treba da imaju `font-size: 16px` da iOS Safari ne bi automatski zumirao ekran pri fokusu.
  3. Ne koristite nativne `alert()` / `confirm()` dijaloge koji blokiraju nit i izgledaju neprofesionalno, već jedan centralni in-app modal.
  4. `logout()` mora zatvoriti **sve** otvorene modale, pickere, fioke i sheet-ove (`PH5-06`).
  5. Ne mešajte suviše specifične CSS selektore (npr. `#b2cTabHome .klasa`) koji slučajno nadjačaju globalnu mobilnu tipografiju (`v105`).
- **Zašto (naučeno na Scheday projektu):** Nakon odjave `#calendarPickerModal` ostajao je otvoren preko novog ekrana, a previsoka specifičnost ranijih CSS pravila poništavala je unapređenu mobilnu tipografiju.

### 7.4. Pošten prikaz podataka i dosledna podela po delatnostima
- **Pravilo od prvog dana:** Nikada ne prikazujte simbol valute (`RSD`, `€`) kada numerička cena ne postoji ili je `0` za besplatne rezervacije (restorani), niti izmišljene ocene (`★ 4.9`) kada je broj recenzija `0`. Navigaciju i ekrane prilagodite delatnosti (npr. restoranima ne prikazivati karticu „Tim / frizeri“ već „Stolovi i pravila rezervacija“).
- **Zašto (naučeno na Scheday projektu):** Na karticama restorana pojavljivalo se golo `RSD · ★ 4.9`, a u demo B2B prikazu restorana stajala je suvišna prazna kartica `Tim` (`v109`).

### 7.5. Jedinstven izvor verzije PWA keša i tačne dimenzije ikona
- **Pravilo od prvog dana:** `index.html` (`app.js?v=X`, `styles.css?v=X`, `sw.js?v=X`) i niz za precache u `sw.js` moraju imati **identičan** broj verzije koji se podiže na jednom mestu (i proverava testom), a `manifest.json` ikone (`192x192`, `512x512`) moraju zaista imati te pikselne dimenzije fajla.
- **Zašto (naučeno na Scheday projektu):** `PWA-02` je otkrio da `manifest.json` deklariše `192x192` i `512x512`, a fajl na disku ima `260x260 px`, dok je `sw.js` keširao stariju verziju `v86` umesto aktivne `v87`.

---

## 8. Marketing analitika, atribucija i privatnost (GDPR / ZZPL)

### 8.1. Serversko upisivanje konverzija i jednokratni kriptografski token za UTM
- **Pravilo od prvog dana:** Javni `track_marketing_event` sme prihvatati isključivo posete i klikove (nikada događaje konverzije, jer ih bot može lažirati). Konverzije upisuju isključivo `AFTER INSERT` triggeri u bazi uz generisanje jednokratnog kriptografskog `attribution_token`-a koji se vezuje za `utm_*` u kratkom roku (npr. 2 min) i odmah briše.
- **Zašto (naučeno na Scheday projektu):** Ovim su zatvoreni lažni upisi konverzija i preuzimanje tuđe UTM atribucije (`2.30`, `2.31`).

### 8.2. Jedinstvena normalizacija izvora i propagacija na SVE izlazne linkove
- **Pravilo od prvog dana:** Normalizaciju saobraćaja (`ig -> instagram`, `fb -> facebook`, `fbclid`, `igshid`, in-app referrer `l.instagram.com` pre `instagram.com`) držite doslednom u frontendu i SQL-u, i primenite je na **svaki** izlazni link ka aplikaciji i partnerskim formama (uključujući linkove u footeru). Ne koristite `.includes('instagram.com')` pre specifičnije provere `l.instagram.com`.
- **Zašto (naučeno na Scheday projektu):** Zbog redosleda `includes` provere in-app saobraćaj je padao u `referral`, `fb` u `other_visits`, a link u footeru nije prenosio `utm_*` i `ref` parametre (`MKT2-06..09`, `PWA-03`).

### 8.3. Privatnost (GDPR), zabrana zdravstvenih/PII beleški i zabrana `localStorage` fallback-a
- **Pravilo od prvog dana:**
  1. Checkbox saglasnosti za uslove i privatnost (`agreeTerms`) nikada ne sme biti unapred čekiran (`MKT-P2-01`).
  2. U slobodnim metapodacima i CRM beleškama na serveru blokirajte osetljive PII podatke (JMBG, dijagnoze, zabranjene ključne reči) i odbijajte ključeve van whitelist-a.
  3. Nikada ne ključaјte CRM beleške po imenu klijenta (koristite ID) i ne čuvajte osetljive poslovne beleške u `localStorage` fallback-u kada server nije dostupan.
- **Zašto (naučeno na Scheday projektu):** U `v98` su uklonjeni name-keying i `localStorage` fallback za CRM beleške i uvedena blokada zdravstvenih/PII beleški.

### 8.4. Jedinstven izvor istine za cene i poslovna pravila na svim stranicama
- **Pravilo od prvog dana:** Sve stranice (početna, partnerska stranica, podstrane po delatnostima, email šabloni, pravila isplate) moraju vući iste iznose i uslove iz centralne konfiguracije ili ugovornog testa, bez ručnog kopiranja brojeva koji brzo zastare.
- **Zašto (naučeno na Scheday projektu):** Na Scheday sajtu ostajali su stari procenti (`30%` vs `25%`), kontradiktorna pravila isplate u različitim sekcijama iste stranice (`MKT-P1-03`) i zastareli placeholderi (`AKV-12`) na vertikalnim podstranama.

---

## 9. Infrastruktura, CSP, SEO, domenski kanoni i Git / Deploy higijena

### 9.1. Bezbednosni HTTP headeri (`CSP`, `HSTS`), pravi `404` i `301` na edge nivou
- **Pravilo od prvog dana:** Prilikom podešavanja domena odmah uključite:
  - Kompletan `Content-Security-Policy` u `_headers` fajlu (testiran sa svim stvarnim CDN/map/font/analytics domenima kako CSP ne bi blokirao sopstvene mape ili skripte poput `CTR-02`).
  - Pravi HTTP `404.html` na svim sajtovima (ne tihi `200` SPA fallback).
  - Server/Edge `301` redirect `www -> apex` uz očuvanje query parametara (`?utm_*&ref=*`).
  - Ažurne `robots.txt` i `sitemap.xml` fajlove bez zaostalih starih razvojnih domena (`PH2-04`).

### 9.2. Bez ručnih duplikata fajlova i mešanja deployment grana
- **Pravilo od prvog dana:** Ako hosting ili router zahteva dva identična fajla (npr. `cpanel.html` i `index.html`), napravite build/test proveru SHA-256 pariteta da se ne bi desilo da izmenite samo jedan. Držite strogu granicu između produkcione grane (`main`) i demo grane (`release/demo-public`) i nikada ne commitujte lokalne radne/marketing fajlove zajedno sa produkcionim fixevima.

### 9.3. Git autentifikacija preko Credential Manager-a ili SSH ključa (bez tokena u `.git/config`)
- **Pravilo od prvog dana:** Nikada ne čuvajte stari GitHub PAT token direktno u `origin` URL-u (`https://user:ghp_...@github.com/...`). Koristite čist HTTPS URL sa Git Credential Manager-om ili SSH ključem, a ako menjate GitHub Actions workflow fajlove, osigurajte da token ima `workflow` scope.

---

## 10. QA disciplina i rad sa AI agentima

### 10.1. Database-First pravilo pre svakog E2E testa
- **Pravilo od prvog dana:** Kada testirate funkcionalnost koja zavisi od baze, prvo proverite tabele, kolonske dozvole (`relacl`/`attacl`), funkcije (`pg_proc`), indekse i RLS na **stvarnom** ciljnom okruženju. Besmisleno je vrteti Playwright E2E suite ako baza već nema odgovarajući RPC potpis ili dozvolu.

### 10.2. Pošteno izveštavanje statusa (`MOCK` vs `TEST` vs `PROD`)
- **Pravilo od prvog dana:** Nikada ne proglašavajte produkciju spremnom na osnovu testova koji su presreli i mockovali serverske odgovore. U svakom izveštaju jasno odvojite:
  - `CONTRACT / MOCK PASS` (provera UI-ja i ugovora),
  - `TEST E2E PASS` (stvarni upisi na izolovanoj test bazi),
  - `PROD READ-ONLY VERIFIED`,
  - `PROD E2E PASS`.

### 10.3. Obavezna matrica pregledača i rezolucija pre svakog release-a
- **Pravilo od prvog dana:** Svaka UI promena prolazi automatizovanu Playwright proveru na `320px` (ili `360px`), `390px`, `768px` i `1280px`/`1440px` uz zahteve: `scrollWidth <= innerWidth`, `0` JS `pageerror` izuzetaka, vidljive/nepreklapajuće kontrole i stvarno proveren empty/error/populated state. Za svaku ispravljenu P0/P1 grešku dodajte ciljani regresioni test (pozitivan, negativan i paralelni `Barrier` test za konkurentnost).

---

## 11. Brza Go-Live ček-lista (Pre-Launch Gate)

Pre prvog puštanja novog projekta u produkciju potvrdite svaku stavku:

1. **Baza i privilegije:** `rowsecurity = true` na svim javnim tabelama; `REVOKE ALL FROM PUBLIC` na tabelama i osetljivim RPC-ovima; uske kolonske privilegije (nema `TABLE UPDATE` na brojačima/statusima); sva `SECURITY DEFINER` tela imaju `SET search_path = ''`; nema duplih/zastarelih RPC overload-a; `UNIQUE` kolone nemaju statički `DEFAULT`.
2. **Auth i MFA:** Jedinstvena serverska MFA provera za admin akcije; singleflight refresh tokena i čišćenje na `401/403`; admin DOM sakriven dok MFA nije otključana; nema testnih/hardkodovanih tajni nigde u kodu ili Edge funkcijama.
3. **Poslovna logika i konkurentnost:** Kritični upisi zaštićeni sa `pg_advisory_xact_lock` ili doslednim `FOR UPDATE` redosledom; dvoklik na dugmadima blokiran; uspeh u UI-ju tek posle `{ success: true }`.
4. **Email i pozadinski poslovi:** Outbox sa idempotency ključem i automatskim `pg_cron` dispečerom; webhook verifikovan zvaničnim potpisom provajdera; tajne očišćene iz `template_vars`.
5. **Frontend, Mobilni i PWA:** `0px` horizontalnog preliva na `360px`, `390px`, `768px`, `1280px`; TOTP i modali ne prelaze ivice na `360px`; tabele na telefonu u karticama; `logout()` zatvara sve modale; fallback za mape/spoljne servise; usklađene verzije `sw.js` i stvarne dimenzije ikona.
6. **Infra i SEO:** `HSTS`, validan `CSP`, pravi `404`, `www -> apex` `301` sa očuvanim query parametrima, čisti `robots.txt` i `sitemap.xml`, potpuno odvojeni `test`, `demo` i `prod`.

---

## 12. Copy-paste blok za `AGENTS.md` novog projekta

```markdown
## Obavezna pravila kvaliteta i bezbednosti (od prvog dana)

1. **Izolacija okruženja:** Testovi, E2E i mutacioni upisi idu ISKLJUČIVO na TEST bazu. `localhost` mora blokirati slučajno pisanje u PROD. Demo režim je dozvoljen samo na eksplicitnoj allowlist listi demo domena sa 0 mrežnih poziva ka bazi. Svaki PROD upis traži proveru šeme, dokaz na TEST-u, minimalan rollback i izričito odobrenje vlasnika.
2. **PostgreSQL & RLS disciplina:** Bez statičkih `DEFAULT` vrednosti na `UNIQUE` kolonama i bez `count + 1` za PK. Briši stare RPC overload-e pri promeni potpisa. Sve `SECURITY DEFINER` funkcije moraju imati `SET search_path = ''` i kvalifikovane pozive (`pg_catalog.btrim`). Primeni `REVOKE ALL FROM PUBLIC`, uske kolonske privilegije i `&select=...` kod `Prefer: return=representation`. Štiti paralelne upise sa `pg_advisory_xact_lock` i jednim redosledom `FOR UPDATE`.
3. **Auth & Admin zaštita:** Koristi jednu kanonsku AAL2 MFA funkciju u svim admin RLS/RPC pravilima (nikad `user_metadata`). Obezbedi singleflight refresh tokena, čišćenje na `401/403` i `logout()` koji zatvara sve modale. Admin shell je sakriven dok autentifikacija ne prođe. Nema hardkodovanih bypass tajni ni testnih kredencijala u kodu.
4. **FE/BE ugovor:** Backend vraća `{ success: boolean, error }`; frontend proverava i HTTP status i `data.success === true`, zaključava dugmad protiv dvoklika, ne koristi tihe fallback-ove sa lažnim uspehom i čuva usklađenost kroz ugovorni test.
5. **Email & Spoljni servisi:** Transakcioni `email_outbox` sa automatskim cron-om, Svix/HMAC webhook verifikacijom i čišćenjem tajni iz šablona. Obavezan fallback za spoljne servise (npr. tile serveri). Ne pretvaraj API greške u `0`.
6. **Mobilni UX & PWA:** Testiraj `360px`, `390px`, `768px` i `1280px` (`scrollWidth <= innerWidth`, `0 pageerror`). Koristi `100dvh`, `min-height: 0`, `minmax(0, 1fr)`, bez `user-scalable=no`. TOTP, modali i admin tabele (kartice na telefonu) moraju biti potpuno upotrebljivi na `360px`. Drži verzije u `index.html` i `sw.js` sinhronizovanim.
7. **Privatnost & Infra:** Checkbox saglasnosti nije unapred čekiran; server validira saglasnost (`DEFAULT NULL`), šifarnike i rate-limit za sve uloge. Podesi `CSP`, `HSTS`, pravi `404`, edge `301` (`www -> apex`) i tačne `robots.txt`/`sitemap.xml`. U izveštajima strogo razdvajaj `MOCK PASS`, `TEST E2E PASS`, `PROD READ-ONLY VERIFIED` i `PROD E2E PASS`.
```
