# Trebuj: Pravila za agente

Ova pravila važe za sav rad u repozitorijumu projekta **`Trebuj`** (B2B portal za veleprodaje i HoReCa poručivanje). Pročitaj ih pre svake izmene koda, baze podataka ili marketinškog materijala. Izričite instrukcije vlasnika za konkretan zadatak imaju prednost nad opštim smernicama, dok granice bezbednosti, dozvola i zabrana neodobrenih upisa u produkciju ostaju na snazi bez izuzetka.

---

## 1. Prioriteti projekta (P0 do P3)

1. **P0: Validacija tržišta i ključni tok poručivanja**
   - Potvrda stvarnih pilot dobavljača pre masivnog razvoja aplikacije.
   - Privatni link kupca bez instalacije (PWA), prikaz isključivo ugovorenog cenovnika i rabata za tog kupca, funkcija „Ponovi prošlu porudžbinu“, atomsko i idempotentno snimanje porudžbine (zaštita od duplog klika i trke zahteva) i tačna jutarnja zbirna lista za proizvodnju i magacin.
2. **P0: Bezbednost i multi-tenant izolacija podataka**
   - Stroga PostgreSQL RLS izolacija po dobavljaču i kupcu: nijedan dobavljač niti kupac nikada ne sme videti tuđe cene, rabate, kontakte ili porudžbine.
   - AAL2/MFA autorizacija za superadmina (`is_superadmin_mfa()`).
   - Zabrana zajedničkih ili unapred upisanih podrazumevanih PIN kodova (`DEFAULT`) i slabih tokena; obavezni kriptografski nasumični tokeni i jedinstveni indeksi.
   - Sve `SECURITY DEFINER` funkcije moraju imati `SET search_path = ''`, `REVOKE ALL FROM PUBLIC` i najmanje potrebne privilegije.
   - Ugrađena zaštita na `localhost` i `127.0.0.1` okruženjima od prvog dana tako da lokalni testovi nikada ne mogu da pišu u produkcionu bazu.
3. **P1: Operativa dobavljača**
   - Brz uvoz kataloga, kupaca i rabata iz Excel/CSV tabele za nekoliko minuta.
   - Pravila rute (*cut-off* krajnje vreme za sutrašnju dostavu i minimalni iznos porudžbine).
   - Generisanje PDF otpremnice i čist Excel/CSV izvoz za fakturisanje i SEF.
   - Automatska email i outbox obaveštenja sa jasnim praćenjem statusa isporuke (`queued`, `sent`, `delivered`).
4. **P2: Izolovani klikabilni prikaz (demo)**
   - Odvojen domen i grana sa eksplicitnom listom dozvoljenih domena (*allowlist*) i strogo `0` zahteva ka produkcionoj bazi, namenjen prodajnim pozivima i terenskim partnerima.
5. **P3: Kozmetika i složene ERP integracije**
   - U fazi 1 strogo bez custom dvosmernih ERP konektora (Pantheon, BizniSoft, Lidder i slični) kako projekat ne bi skliznuo u spor i skup agencijski rad po meri.
   - Ne prekidati P0 funkcionalne zadatke zbog vizuelnog doterivanja ili novih sporednih opcija. Nikada ne proglašavati spremnost za puštanje dok je bilo koji ključni realni tok blokiran.

---

## 2. Kontinuitet sesije i upravljanje projektom

- Na početku svake nove sesije prvo pročitaj `PROJECT_STATUS.md` i `README.md`.
- Potvrdi trenutnu Git granu, izmene u radnom stablu, ciljnu okolinu objave i to da li zadatak zavisi od `TEST` ili `PROD` baze podataka.
- Ranije `PASS` beleške tretiraj kao istorijski dokaz za taj trenutak, a ne kao garanciju da kasnija izmena radi bez provere.
- Čuvaj korisničke izmene i nepovezane fajlove u radnom stablu. Nikada ih ne prepisuj niti briši radi pojednostavljenja zadatka.
- Ažuriraj `PROJECT_STATUS.md` isključivo nakon smislenog i stvarno verifikovanog koraka.
- Ne ponavljaj već završene istrage bez novih dokaza.

---

## 3. Izbor modela i zabrana nenajavljenih podagenata

- **Hydrogen Low:** sitne, izolovane izmene i jednostavno sređivanje teksta ili stilova.
- **Hydrogen Medium (podrazumevano):** rutinski frontend i backend razvoj i manji, jasno ograničeni zadaci.
- **Hydrogen High:** zahtevnije otklanjanje grešaka, izmene kroz više fajlova, integracija formi i RPC funkcija, ciljani E2E testovi i međuslojne funkcionalne ispravke.
- **Hydrogen Extra:** izuzetno složeni problemi tek kada High nije dovoljan; nikada kao rutinski izbor.
- **Argon High:** kritične bezbednosne, RLS i MFA odluke, složene migracije baze, analiza konkurentnosti i nezavisna revizija rizičnih izmena.
- **Orchestrator (Argon):** samo kada je izričito izabran za ograničen zadatak kome koristi Argon planiranje uz Hydrogen implementaciju.

Pravila u `AGENTS.md` daju preporuku za izbor modela, ali ne upravljaju biračem modela. Nikada nemoj tvrditi da si proverio aktivni model ako to nije stvarno vidljivo.

Strogo je zabranjeno pokretanje `/swarm`, podagenata i paralelnih timova agenata osim kada vlasnik to izričito zatraži.

---

## 4. Obim, brzina i kvalitet koda

- Pravi najmanju ispravnu izmenu koja rešava verifikovani uzrok problema.
- Bez nepovezanih refaktora, kozmetičkih izmena, novih funkcija ili nadogradnji zavisnosti ako nisu izričito tražene.
- Drži zadatke kratkim i jasno ograničenim, uz sažete izveštaje zasnovane na stvarnim dokazima.
- Testiraj relevantno ponašanje i predvidljive regresije; ne preskači bezbednosne provere radi uštede vremena.
- Ako te blokira šema baze, dozvola ili spoljna zavisnost, prijavi blokadu i stani; nikada ne izmišljaj prolaz testa.

---

## 5. Pravilo „Prvo baza podataka“ i stroga granica TEST / PROD

Od prvog dana projekta koriste se strogo odvojeni **TEST** i **PROD** Supabase projekti.

1. Pre bilo kakve izmene proveri stvarno stanje ciljne baze: tabele, ograničenja, podrazumevane vrednosti, RLS politike, potpise RPC funkcija, dozvole i migracije.
2. Uporedi `TEST` i `PROD` (read-only) sa očekivanim ugovorom aplikacije.
3. Ako je `TEST` zastareo ili neusklađen, prvo popravi i verifikuj SQL na `TEST` bazi.
4. Svaku migraciju verifikuj na `TEST` bazi uključujući negativne slučajeve, duple/ponovljene zahteve (dupli klik), paralelnu trku i ne-regresivni rollback.
5. Tek posle uspešne SQL provere pokreći frontend i API E2E testove.
6. Svaki `PROD` upis (DDL, DML, migracije, RLS, Auth/admin dozvole, Storage, funkcije, trigeri, tajne, čišćenje i kreiranje test zapisa) zahteva **izričito odobrenje vlasnika**.

Pre traženja odobrenja za `PROD` upis obavezno dostavi: (1) tačan SQL ili izmenu, (2) razlog, (3) pogođene objekte i zapise, (4) rizike i bezbedan rollback. `PROD` MCP pristup ostaje isključivo `read_only=true`. Nikada ne zaobilazi `read_only=true` preko CLI-ja, alternativnih konekcija ili sporednih skripti.

---

## 6. Funkcionalno testiranje i dokazi

- Za forme i tok poručivanja proveri: validaciju unosa, tačan potpis RPC funkcije, stvarni upis u `TEST` bazi, odbijanje grešaka i prikaz potvrde korisniku **tek nakon potvrđenog uspeha na serveru**.
- Za multi-tenant podatke obavezno proveri negativne scenarije: pokušaj pristupa tuđem katalogu, tuđim cenama/rabatima, tuđim porudžbinama i neautorizovanim admin RPC pozivima.
- Stanja email obaveštenja prati odvojeno: `queued`, `sent` i `delivered` nisu isto; nikada ne zaključuj isporuku samo na osnovu `sent` statusa.
- Kritične ekrane na telefonu i računaru proveravaj ciljano bez nepotrebnih masovnih snimaka ekrana tokom P0 rada.
- Nikada ne predstavljaj test sa presretnutim ili lažiranim odgovorima servera (*mock*) kao dokaz da živa produkcija radi.
- Uvek jasno razdvojeno prijavljuj: `TEST PASS`, `PROD READ-ONLY VERIFIED` i `PROD E2E PASS`.

---

## 7. Bezbednost grana i objava

- Produkciona aplikacija i izolovani demo centar imaju odvojene grane i domene objave (nikada ne guraj demo izmene na produkcionu granu niti obrnuto).
- Ne objavljuj frontend izmenu koja zavisi od nove SQL migracije pre nego što je kompatibilna migracija odobrena i primenjena na produkciji.
- Pre svakog commita i slanja na granu proveri `git diff`, relevantne testove i ciljni domen.
- Posle svake objave proveri žive fajlove, verziju keša i kritični tok bezbednim read-only metodama.

---

## 8. B2B outreach, marketing i bezbednost naloga (naučeno iz Scheday projekta)

1. **Kanali za B2B veleprodaje i HoReCa dobavljače:**
   - Primarni kanali za kontaktiranje dobavljača su **kratak telefonski poziv radnim danom od `10:00` do `14:30`** i **lični, konkretan email** vlasniku ili šefu prodaje.
   - **Strogo zabranjeno:** masovni hladni WhatsApp talasi i šablonske kopiraj/nalepi poruke na novim brojevima, kao i masovno slanje hladnih Instagram DM poruka (visok rizik od blokade broja i ograničenja Meta naloga).
   - Oglasne i poslovne naloge držati strogo čiste od automatizacije; **nikada ne pokretati skripte koje skeniraju, otvaraju ili povlače podatke sa `facebook.com` ili `instagram.com` sa vlasnikovog računara i IP adrese**.
2. **Pravopis i ton komunikacije (stroga srpska latinica):**
   - Bez nepotrebnih crtica (`—`, `–`, `-`) u rečenicama i naslovima; koristi dvotačku, zarez, tačku ili tačku u sredini (`•`).
   - Bez `, ili` sa zarezom ispred `ili`.
   - Koristi pravilne srpske navodnike `„...“`.
   - Naziv brenda uvek piši **`Trebuj`** (uz domene `trebuj.rs` / `trebuj.app`).
   - U porukama ka tradicionalnim domaćim dobavljačima izbegavaj reč `demo`; umesto toga piši prirodno *„Da li želite da Vam pošaljem kratak primer kako izgleda na telefonu?“* ili *„mogu da Vam pokažem uživo na primeru Vašeg cenovnika“*.

---

## 9. Obavezan izveštaj po završetku zadatka

Na kraju svakog zadatka daj kratak, činjeničan izveštaj u 4 tačke:
1. Uzrok problema i tačni izmenjeni fajlovi ili objekti.
2. `TEST` rezultati i eventualni `PROD` dokazi (jasno razdvojeni).
3. Commit, grana i URL/status objave ako je objava zaista urađena.
4. Preostali rizici, blokade i potrebna odobrenja ili akcije vlasnika.
