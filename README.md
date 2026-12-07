# Trebuj: B2B portal za veleprodaje i HoReCa poručivanje

Ovaj dokument objedinjuje kompletno istraživanje tržišta u Srbiji, analizu konkurencije, donete strateške odluke za projekat **`Trebuj`**, opseg prve verzije proizvoda i spisak od `20` proverenih dobavljača spremnih za validacione razgovore.

---

## 1. Sažetak projekta: jednostavno objašnjenje procesa (primer „čika Marka“)

Zamisli malu poslastičarnicu, pržionicu kafe ili veleprodaju ambalaže koju drži **čika Marko**, a koja svakog dana razvozi robu u `30` kafića, restorana ili salona po gradu.

### Kako to danas izgleda (haos bez aplikacije)
Uveče kada se lokali zatvaraju (u `22h`, `23h`, pa i ujutru u `6h`), Marku kreće zatrpavanje na telefonu:
- Kafić „Sunce“ piše na Viber: *„E brate, pošalji sutra isto kao u utorak, samo 2 čizkejka više i bez kroasana.“*
- Kafić „Lipa“ šalje glasovnu poruku od minut dok u pozadini trešti muzika.
- Restoran „Park“ zove na telefon dok Marko vozi kombi.
- Četvrti šalje trebovanje na email.

Ujutru Marko ili njegova radnica sedi sa papirom i **ručno sabira**:
- koliko ukupno kroasana treba da ispeče ili spakuje za sve kupce zajedno,
- šta ide u kutiju za „Sunce“, a šta za „Lipu“,
- ko ima kakav popust (jer „Sunce“ ima `15%` rabata, a „Lipa“ `10%`).

Bar dva puta nedeljno neko nešto zaboravi, vozač odnese pogrešnu kutiju, a knjigovođa opet mora sve ručno da prekucava da bi napravio fakturu.

### Kako to izgleda sa našim alatom (u 3 koraka)
1. **Marko jednom ubaci robu (`5` minuta):** u program uveze spisak svojih artikala i spisak od `30` stalnih kupaca iz Excel tabele, sa ugovorenim rabatima za svakog kupca. Sistem svakom kupcu napravi njegov **privatni link** (kao mali ključ od prodavnice samo za taj lokal).
2. **Kupac naruči za `15` sekundi (bez instalacije):** konobar, šef kuhinje ili vlasnik salona uveče otvori taj link na svom telefonu, bez skidanja aplikacije i bez pamćenja lozinki. Odmah vidi samo Markove proizvode sa **svojim sniženim cenama**, klikne **„Ponovi prošlu porudžbinu“**, doda `+2 čizkejka` i potvrdi.
3. **Program ujutru sve sam sabere:** Marko na ekranu vidi dve čiste tabele:
   - **Zbirna lista za proizvodnju i magacin:** *„Danas ukupno spremiti: 140 kroasana, 22 čizkejka, 18 kg kafe.“*
   - **Spisak za vozača i fakturisanje:** pojedinačne stavke po kupcu sa cenama, spremne za štampu otpremnice ili izvoz za knjigovođu i SEF.

---

## 2. Zašto baš B2B portal (i zašto je odbačen eTurista)

Na početku je odlučeno da se **odustane od Grupe 2 i Grupe 3** iz šireg istraživanja tržišta (nišni dvostrani marketplace modeli i P2P platforme) zbog problema „kokoška i jaje“, zaobilaženja provizije direktnim dogovorom i pravnih ili osiguravajućih prepreka. Unutar Grupe 1 (čist B2B SaaS) detaljno su upoređene dve najjače opcije:

| Kriterijum | B2B portal za male veleprodaje (bez ERP-a) | Digitalni vodič + `eTurista` za apartmane |
| :--- | :--- | :--- |
| **Postojeća konkurencija u Srbiji** | Postoji za velike ERP sisteme i HoReCa multi-vendor; **prazan prostor za male nišne dobavljače bez ERP-a** | **Oštra i jeftina:** `Smart Scan` (`599 RSD/mes`), `Prijava Gosta` (`8` do `15 RSD` po gostu), `Check-in Assist` (već ima i QR vodič) |
| **Realan mesečni prihod po klijentu (ARPU)** | **`35` do `79 €`** po dobavljaču | **`5` do `12 €`** po malom domaćinu |
| **Potrebno klijenata za `5.000 €` MRR** | **Oko `80` do `120` firmi** | Oko `450` do `900` domaćina |
| **Tehnički i pravni rizik** | **Nizak:** čist SaaS bez državnih API-ja i pasoša | **Visok:** nedokumentovan državni API, kredencijali za `eTurista`, ZZPL odgovornost za slike pasoša i JMBG |
| **Odliv klijenata (Churn)** | **Veoma nizak** (kupci se naviknu na poručivanje) | Srednji/sezonski (pauziranje van sezone) |
| **Širenje u region (HR, BiH, CG)** | **Identičan proizvod bez lokalnih barijera** | Svaka država ima drugi državni sistem (`eVisitor`, `RB90`, `eTurista`) |

### Ključne brojke srpskog tržišta (2025/2026)
- **Privredna baza (APR `2025/2026`):** više od `136.000` do `140.000` privrednih društava (DOO i slični) i preko `360.000` preduzetnika.
- **Trgovina na veliko (RZS `2025/2026`):** u užoj oblasti trgovine na veliko (osim motornih vozila) stabilno radi oko `115.000` do `125.000` zaposlenih, uz prosečne neto zarade oko `120.000 RSD`.
- **Naplata u Srbiji:** **Stripe i dalje zvanično ne podržava firme registrovane u Srbiji**, pa se pretplata rešava preko domaćih faktura ili **NBS IPS QR instant plaćanja** (gde je trgovačka provizija oko `0,3` do `0,5%`, a mesečni obim je premašio `12,3` miliona transakcija).

---

## 3. Analiza konkurencije u Srbiji i naše pozicioniranje

Na domaćem tržištu postoje tri grupe rešenja, a između njih ostaje čist nepokriven segment:

1. **Enterprise B2B i agencijska custom ERP rešenja:**
   - **Igrači:** `B2Bee` (`b2bee.net`, domaći startap sa `2,5M €` investicija za velike FMCG/HoReCa distributere), `Selltico B2B` (`selltico.com`), `NaručiPortal` (`naruciportal.rs`), `BizCore` (`bizcore.rs`), kao i agencije (`ECOM01`, `NetFactory`, `Pantheon`/`BizniSoft` dodaci).
   - **Cena:** obično **`3.500` do `10.000+ €`** jednokratno + mesečno održavanje i višemesečna integracija sa ERP-om.
   - **Zašto ne pokrivaju našu metu:** preskupo i presporo za male firme koje nemaju ERP ni IT odeljenje.
2. **HoReCa multi-vendor aplikacije:**
   - **Igrači:** `Deestr` (`deestr.com`, besplatno za ugostitelje, za dobavljače od **`49 €/mes`** uz `30` dana probe) i `Sirvis` (`sirvis.rs`, *shop-in-shop* model po ugovoru).
   - **Zašto ne pokrivaju našu metu:** mnogi dobavljači ne žele da stoje na istoj polici odmah pored direktnog konkurenta sa cenama, a ove platforme su fokusirane primarno na klasičnu HoReCa hranu i piće.
3. **Sopstveni portali velikih distributera (isključeni iz naše liste za kontakt):**
   - `SCB`, `WFC` (`wfc.rs`), `Maxi Frutta` (`maxifrutta.co.rs`), `Corp JVJV`, `Alexandar Cosmetics`.

### Naša tačna niša
**Privatni brendirani mini B2B portal bez ERP-a** (`firma.trebuj.rs`) za male i srednje dobavljače sa `10` do `150` stalnih kupaca, koji katalog vode u Excelu, puštaju sistem za `15` minuta i ne žele da plaćaju hiljade evra agencijama niti da dele ekran sa konkurencijom.

Posebno jake niše van osnovne distribucije pića:
- snabdevači frizerskih, kozmetičkih i stomatoloških ordinacija *(direktna sinergija sa mrežom i iskustvom iz `Scheday` projekta)*,
- male pekare, poslastičarnice i proizvođači kolača za kafiće i restorane,
- HoReCa ambalaža i papirna galanterija,
- male pržionice kafe i lokalni specijalizovani distributeri,
- veleprodaje cveća i cvećarskog repromaterijala.

---

## 4. MVP opseg (Verzija 1) i tehnički pravac

### Pet ključnih funkcija za prvu verziju
1. **Privatni PWA link bez instalacije i pamćenja lozinki:** kupac ulazi preko svog jedinstvenog linka, PIN-a ili magičnog linka na telefonu.
2. **Individualni cenovnici i rabati po kupcu:** svaki kupac vidi isključivo svoj asortiman i svoje ugovorene cene ili rabat.
3. **Dugme „Ponovi prošlu porudžbinu“:** jednim klikom učitava prethodnu narudžbinu, menja dve količine i šalje za `15` sekundi.
4. **Pravila rute (*cut-off* vreme i minimalni iznos):** npr. *„Porudžbine za sutrašnju dostavu primaju se do 18:00, minimalni iznos 6.000 RSD“*, uz automatski podsetnik kupcima pre isteka roka.
5. **Jutarnja zbirna lista + izvoz za fakturisanje:** jednim klikom ukupne količine po artiklu za proizvodnju/magacin + pojedinačna specifikacija po kupcu (PDF otpremnica i Excel/CSV za knjigovođu i SEF) + brzi unos za prodavca kada neko ipak pozove telefonom.

### Šta namerno izostavljamo u Verziji 1
- **Strogo bez dvosmernih custom ERP integracija** (Pantheon, Lidder, BizniSoft) dok ne obezbedimo prvih `20` do `30` plaćenih firmi.
- **Strogo bez otvorenog multi-vendor marketplace-a** (svaki dobavljač ima sopstveni izolovani prostor).

### Planirani tehnički stek (proveren u praksi)
- **Frontend:** PWA bez instalacije (`HTML` / `CSS` / `vanilla JS`), responzivno za telefon i računar.
- **Hosting i deploy:** Cloudflare Pages (odvojene produkciona i demo grana).
- **Backend i baza:** Supabase (`PostgreSQL` + striktna multi-tenant RLS izolacija + `Edge Functions` + `Resend` email outbox), strogo odvojeni `TEST` i `PROD` projekti od prvog dana.
- **Naplata:** NBS IPS QR kod i mesečna faktura.

---

## 5. Poslovni model i cenovnik za testiranje u razgovorima

- **Za kupce dobavljača (kafiće, salone, ordinacije, radnje):** **`0 RSD` zauvek**.
- **Za dobavljače (ilustrativni paketi za proveru tokom Faze 1):**
  - **Start (`29 € / mes`):** do `25` aktivnih B2B kupaca, brz uvoz iz Excela, zbirna lista za magacin, PDF/CSV izvoz.
  - **Pro (`49 € / mes`):** do `100` B2B kupaca, individualni rabati po kupcu, minimalni iznosi i rokovi dostave, podsetnici pred krajnji rok.
  - **Biznis (`89 € / mes`):** neograničeno kupaca + nalozi za terenske komercijaliste.
- **Jedinična ekonomija:** sa prosečnom pretplatom od `49 €` mesečno, za **`5.000 €` mesečnog prihoda (MRR)** potrebno je oko **`100` aktivnih dobavljača**.

---

## 6. Spisak 20 proverenih dobavljača za kontakt (5 niša)

Velike sisteme sa sopstvenim B2B aplikacijama ili ERP portalima namerno smo izostavili. Ispod je `20` malih i srednjih firmi u Srbiji sa kojima vredi obaviti validacione razgovore.

### Niša A: HoReCa ambalaža i papirna galanterija
1. **Vlaški Promet** (Novi Sad, Milutina Bojića 8)
   - *Asortiman:* kutije za picu i burgere, kese za dostavu, podmetači, papirna galanterija.
   - *Signal:* naručivanje ide ručno preko komercijale, telefona i emaila.
   - *Kontakt:* `063/777-92-91` • `info@vlaskipromet.rs` • `vlaskipromet.rs`
2. **Gastro Pak** (Beograd, Maksima Gorkog 47)
   - *Asortiman:* PET/PP posude, kraft i alu ambalaža, čaše i papirna galanterija za restorane i dostavu.
   - *Signal:* sajt ima samo „listu za upit“, nakon čega ručno šalju ponude.
   - *Kontakt:* `prodaja@gastropak.rs` • `gastropak.rs`
3. **Motospeed** (Beograd, Ustanička 128b / magacin Zemun)
   - *Asortiman:* uvoz i veleprodaja ambalaže za hranu, kutija za picu i burgere, papirne galanterije.
   - *Kontakt:* `011/30-47-050`, `063/274-923` • `office@motospeedbgd.com` • `motospeedbgd.com`
4. **TM-Horeca Yug** (Novi Beograd / Novi Sad)
   - *Asortiman:* HoReCa ambalaža za ketering i dostavu, posuđe, papirna galanterija i higijena.
   - *Kontakt:* `+381 66 802 5977` • `sales@tm-horeca.rs` • `tm-horeca.rs`
5. **Euro Pak Sistem** (Novi Sad)
   - *Asortiman:* plastična, kartonska i aluminijumska ambalaža za restorane i brzu hranu.
   - *Kontakt:* `europaksistem.rs` (kontakt forma i telefon na sajtu)

### Niša B: Veleprodaja kolača, torti i peciva za kafiće i restorane
6. **Bioled** (Beograd / distribucija cela Srbija)
   - *Asortiman:* smrznute torte (`15+` vrsta), sitni kolači (`30+` vrsta), mafini i pecivo za HoReCa.
   - *Signal:* na sajtu imaju B2C shop, a HoReCa veleprodaja ide zasebno ručno.
   - *Kontakt:* `+381 62 240 927`, `+381 62 240 929` • `office@bioled.rs` • `bioled.rs`
7. **Pekara Lav • Veleprodaja** (Beograd / Novi Sad)
   - *Asortiman:* burger zemičke, koktel peciva, pite, rolati i kolači za kafiće, restorane i igraonice.
   - *Kontakt:* `069/351-081` (radnim danima `09` do `17h`) • `lavcakes.rs`
8. **Eretz Bakery** (Beograd / Novi Sad)
   - *Asortiman:* B2B snabdevanje kafića, restorana i hotela svežim pecivom, kroasanima i kolačima.
   - *Kontakt:* `eretzbakery.rs`

### Niša C: Pržionice kafe i lokalni HoReCa distributeri pića i voća
9. **M-S Hermes** (Novi Sad, Gavrila Principa 18)
   - *Asortiman:* HoReCa distribucija pića, vina, piva, mleka i sirupa za kafiće i restorane.
   - *Signal:* imaju namensku email adresu `trebovanja@mshermes.rs` za ručno slanje trebovanja.
   - *Kontakt:* `021/523-381` • `trebovanja@mshermes.rs` • `m-shermes.rs`
10. **Arum Horeca** (Beograd, Zemun / Altina)
    - *Asortiman:* sveže voće i povrće, voćni pirei, smuti program, pića i azijska hrana za restorane i kafiće.
    - *Kontakt:* `065/6101-010`, `062/200-770`, `011/3774-705` • `arum@horeca.rs` • `horeca.rs`
11. **Dren Horeca** (Beograd)
    - *Asortiman:* distribucija alkoholnih i bezalkoholnih pića za klubove, kafiće i restorane.
    - *Kontakt:* `060/0868-004` • `ivana.babic@drenhoreca.rs`
12. **Indijana Coffee** (Beograd / Novi Sad / Niš)
    - *Asortiman:* specialty pržionica, veleprodaja kafe u pakovanjima od `1 kg` za kafiće i barista oprema.
    - *Kontakt:* `indijana.rs`
13. **Breva Roastery** (Pirot / HoReCa dostava za celu Srbiju)
    - *Asortiman:* mikropržionica specialty kafe i HoReCa blendova po meri za kafiće.
    - *Kontakt:* `breva.coffee`

### Niša D: Veleprodaja za salone lepote i stomatologiju
14. **Profy Team** (Beograd, Lomina 21)
    - *Asortiman:* sitan potrošni materijal, aparati i oprema za frizerske, kozmetičke i šminkerske salone.
    - *Kontakt:* `+381 62 85 18 393` • `info.profyteam@gmail.com` • `frizerskaoprema-srbija.rs`
15. **Herba Market** (Beograd, Gvozdićeva 4 / Novi Sad, Braće Ribnikar 56)
    - *Asortiman:* profesionalna kozmetika za kosu, farbe, pribor i alat za frizerske salone.
    - *Kontakt:* BG `062/467-691`, `011/382-0731` • NS `062/467-692`, `021/529-382` • `herba-market.co.rs`
16. **Commex Dental** (Novi Sad, Kornelija Stankovića 31)
    - *Asortiman:* veleprodaja stomatološkog potrošnog materijala i opreme.
    - *Kontakt:* veleprodaja `060/6511-073`, `060/6511-075`, `021/511-073` • `commex@eunet.rs` • `commexdental.com`
17. **K&H Dental** (Novi Sad, Kozaračka 18)
    - *Asortiman:* uvoz i veleprodaja stomatološkog i zubotehničkog materijala.
    - *Kontakt:* `063/529-713`, `021/506-320`
18. **Profident** (Čačak / dostava cela Srbija)
    - *Asortiman:* stomatološki potrošni materijal i oprema za ordinacije.
    - *Kontakt:* `060/0444-860`, `032/557-6584` • `info@stomatoloskaoprema.rs` • `stomatoloskaoprema.rs`

### Niša E: Veleprodaja cveća i cvećarskog repromaterijala
19. **Direct Commerce** (Beograd, Vodovodska 166E)
    - *Asortiman:* uvoz i veleprodaja repromaterijala za cvećare (papiri, kutije, trake, dehidrirano cveće).
    - *Kontakt:* `+381 64 393-8668` • `prodaja@directcommerce.rs` • `directcommerce.rs`
20. **Flowerworld** (Novi Sad, Mileve Simić 25) *(alternativa za celu Srbiju: **Florela**, Kraljevo, `+381 36 391-212`, `office@florela.rs`)*
    - *Asortiman:* veleprodaja rezanog cveća, zelenila i dodataka za cvećare.
    - *Kontakt:* `+381 21 210-01-14` • `flowerworldns@gmail.com` • `flowerworld.rs`

---

## 7. Validacioni plan za 7 dana (pre pisanja produkcionog koda)

### Kanal kontakta
- **Kratak telefonski poziv** radnim danom od `10:00` do `14:30` ili **ličan, konkretan email** direktoru odnosno šefu prodaje.
- Ne slati masovne hladne WhatsApp poruke i ne koristiti reč `demo` u prvom razgovoru.

### Skripta za prvi razgovor
> *„Dobar dan, zovem kratko u vezi sa jednim praktičnim pitanjem oko prijema veleprodajnih porudžbina. Pravimo jednostavan domaći online katalog za manje veleprodaje i HoReCa dobavljače u Srbiji gde svaki Vaš stalni kupac preko linka na telefonu vidi samo svoje cene i jednim klikom ponovi porudžbinu, a Vi ujutru dobijete gotov zbirni spisak za magacin i fakturisanje, bez ručnog prepisivanja iz Vibera i mejlova.*
>
> *Pre nego što završimo prvu verziju, pričamo sa desetak dobavljača u Srbiji da vidimo šta Vam stvarno smeta u praksi. Kako Vam stalni kupci danas najčešće šalju trebovanja: telefonom, Viberom ili već imate svoj portal?“*

### Četiri kvalifikaciona pitanja
1. *Koliko stalnih B2B kupaca imate i koliko porudžbina dnevno ili nedeljno primate?* (Idealno: `15` do `150` kupaca.)
2. *Da li imate različite cene ili rabate za različite kupce?* (Ako kažu `da`, običan WooCommerce web-šop im ne završava posao.)
3. *Koji program koristite za fakturisanje i da li Vam je obavezno da portal automatski skida lager, ili je dovoljno da dobijete zbirni spisak i Excel/CSV za fakturu?*
4. *Ako bismo Vam za dva dana besplatno ubacili cenovnik iz Vašeg Excela i dali `30` dana probe bez obaveze, a posle toga da košta `39 €` mesečno, da li biste to testirali sa `5` Vaših najredovnijih kupaca?*

### GO / NO-GO kriterijum
- Pozvati ili kontaktirati `15` do `20` firmi sa spiska.
- **GO signal:** najmanje `3` do `4` firme potvrde problem i daju svoj Excel cenovnik za besplatnu `30`-dnevnu probu.

---

## 8. Linkovi za ručnu proveru Meta Ad Library oglasa (Incognito prozor)

Radi očuvanja Meta naloga, ove linkove otvarati ručno u privatnom (Incognito) prozoru pretraživača bez automatizovanih skripti:

- **Pojam `B2B portal`:** https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=RS&media_type=all&q=B2B%20portal&search_type=keyword_unordered
- **Pojam `veleprodaja`:** https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=RS&media_type=all&q=veleprodaja&search_type=keyword_unordered
- **`Deestr`:** https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=RS&media_type=all&q=Deestr&search_type=keyword_unordered
- **`NaručiPortal`:** https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=RS&media_type=all&q=naruciportal&search_type=keyword_unordered
- **`B2Bee`:** https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=RS&media_type=all&q=B2Bee&search_type=keyword_unordered
- **`Sirvis`:** https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=RS&media_type=all&q=Sirvis&search_type=keyword_unordered
- **`Selltico`:** https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=RS&media_type=all&q=Selltico&search_type=keyword_unordered

---

## 9. Naziv brenda i domeni

### Zvanično izabran naziv: **`Trebuj`**
- **Planirani domeni:** `trebuj.rs` / `trebuj.app` (potrebna konačna provera dostupnosti i zakup u RNIDS/registru).
- **Zašto `Trebuj`:** dva sloga, autentična reč iz svakodnevnog govora ugostitelja i veletrgovaca širom Srbije, Hrvatske, BiH i Crne Gore (*„šaljem trebovanje“*). Zvuči kao direktna akcija i nema ga zauzetog kao prepoznatljivog B2B SaaS brenda.

### Rezervne opcije i zauzeti nazivi (beleška)
- **Rezervni kandidati (ako bude potrebno za dodatne domene):** `Veleday` (`veleday.rs` / `veleday.app`), `Velelink` (`velelink.rs`), `Trebovnik` (`trebovnik.rs`), `Naručio` (`narucio.rs`).
- **Zauzeti nazivi koje treba izbeći:** `Ordex` (`ordex.rs`), `Stavka` (`stavka.rs`), `B2BLink` (`b2blink.rs`), `Poruci.rs` / `Poruci.app`, `Nabavko` (`nabavko.rs`), `Zbir` (`3bir.rs`), `Orday` (`orday.app`).
