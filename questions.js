// Generated question bank (similar topics, not identical)
const MODULES = [
  {
    "id": "Modul1",
    "title": "Uvod u baze podataka"
  },
  {
    "id": "Modul2",
    "title": "Osnove SQL-a"
  },
  {
    "id": "Modul3",
    "title": "Napredni SQL"
  },
  {
    "id": "Modul4",
    "title": "MS SQL Server"
  },
  {
    "id": "Modul5",
    "title": "Baze podataka u cloud-u"
  },
  {
    "id": "Modul6",
    "title": "Windows Server 2025"
  }
];

const QUESTION_BANK = {
  "mc": [
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "U modeliranju baze podataka, što najbolje opisuje 'atribut' entiteta?",
      "choices": [
        "Svojstvo entiteta (npr. 'DatumRođenja')",
        "Veza između dva entiteta",
        "Skup svih tablica u bazi"
      ],
      "answer": 0,
      "explanation": "Atribut je pojedinačno svojstvo koje opisuje entitet; u relacijskom modelu često postaje stupac."
    },
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "Koja tvrdnja najtočnije opisuje primarni ključ (PRIMARY KEY)?",
      "choices": [
        "Može sadržavati NULL i duplikate, ali ubrzava pretragu",
        "Jedinstveno identificira redak i ne dopušta NULL",
        "Uvijek je sastavljen od najmanje 2 stupca"
      ],
      "answer": 1,
      "explanation": "Primarni ključ mora biti jedinstven i ne smije biti NULL; može biti i sastavljeni (više stupaca), ali ne mora."
    },
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "Što je glavna korist normalizacije (npr. do 3NF)?",
      "choices": [
        "Smanjuje redundanciju i anomalije pri unosu/izmjeni",
        "Povećava broj duplikata radi bržeg čitanja",
        "Automatski šifrira osjetljive podatke"
      ],
      "answer": 0,
      "explanation": "Normalizacija prvenstveno cilja smanjiti ponavljanje podataka i probleme pri INSERT/UPDATE/DELETE anomalijama."
    },
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "Koja je najčešća posljedica pogrešno odabranog tipa podataka (npr. tekst umjesto datuma)?",
      "choices": [
        "Teže validacije i sporiji upiti/veće zauzeće",
        "Baza prestane raditi nakon prvog unosa",
        "Automatski nastane primarni ključ"
      ],
      "answer": 0,
      "explanation": "Krivi tip podataka često znači više prostora, lošiju izvedbu i pogrešne rezultate (sortiranje, usporedbe)."
    },
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "U ER dijagramu, odnos 1:N znači da...",
      "choices": [
        "jedan zapis u A može imati više povezanih zapisa u B",
        "svaki zapis u A mora imati točno jedan zapis u B",
        "A i B imaju isti broj zapisa"
      ],
      "answer": 0,
      "explanation": "1:N = jedan 'roditelj' prema više 'djece'; u relacijskom modelu to se obično rješava stranim ključem na N strani."
    },
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "Koja kombinacija najbolje opisuje razliku između OLTP i OLAP sustava?",
      "choices": [
        "OLTP: transakcije i puno malih upisa; OLAP: analitika i agregacije",
        "OLTP: samo izvještaji; OLAP: samo unos podataka",
        "OLTP i OLAP su isto, samo različiti nazivi"
      ],
      "answer": 0,
      "explanation": "OLTP je operativni rad (transakcije), OLAP je analiza (agregacije, izvještaji)."
    },
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "Što radi FOREIGN KEY ograničenje?",
      "choices": [
        "Održava referencijalni integritet između tablica",
        "Ubrzava backup baze",
        "Sprječava CREATE TABLE naredbe"
      ],
      "answer": 0,
      "explanation": "FOREIGN KEY osigurava da vrijednosti u stupcu postoje u referenciranoj tablici (ili su NULL ako je dopušteno)."
    },
    {
      "module": "Modul1",
      "type": "mc",
      "prompt": "U kontekstu baze podataka, 'indeks' je najbliže...",
      "choices": [
        "strukturi koja ubrzava pretraživanje/sortiranje nad stupcima",
        "obaveznoj kopiji cijele tablice na disku",
        "pravilu koje zabranjuje DELETE"
      ],
      "answer": 0,
      "explanation": "Indeks je dodatna struktura podataka (npr. B-tree) koja pomaže bržem pronalaženju redaka."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "Koja SQL klauzula se tipično koristi za sortiranje rezultata upita?",
      "choices": [
        "ORDER BY",
        "GROUP BY",
        "HAVING"
      ],
      "answer": 0,
      "explanation": "ORDER BY definira redoslijed prikaza rezultata."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "U SELECT upitu želite ukloniti duplikate u rezultatima. Što dodajete?",
      "choices": [
        "DISTINCT",
        "UNIQUE KEY",
        "NO DUPLICATES"
      ],
      "answer": 0,
      "explanation": "DISTINCT vraća jedinstvene redove u rezultatu."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "Koja naredba mijenja postojeće retke u tablici?",
      "choices": [
        "UPDATE",
        "INSERT",
        "MERGE INTO VIEW"
      ],
      "answer": 0,
      "explanation": "UPDATE mijenja postojeće podatke; INSERT dodaje nove redove."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "Filtriranje redaka na temelju uvjeta radi se pomoću...",
      "choices": [
        "WHERE",
        "FROM",
        "TOP"
      ],
      "answer": 0,
      "explanation": "WHERE postavlja uvjet filtriranja prije GROUP BY/HAVING faze."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "Koji operator je najprikladniji za provjeru pripadnosti skupu vrijednosti (npr. 'A' ili 'B' ili 'C')?",
      "choices": [
        "IN",
        "BETWEEN",
        "LIKE"
      ],
      "answer": 0,
      "explanation": "IN je čitljiv način za listu dozvoljenih vrijednosti."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "Želite dohvatiti prvih 10 redaka iz rezultata u SQL Serveru. Što koristite?",
      "choices": [
        "TOP (10)",
        "LIMIT 10",
        "FIRST 10"
      ],
      "answer": 0,
      "explanation": "U SQL Serveru se standardno koristi TOP (N)."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "Ako uspoređujete tekst s uzorkom i koristite % kao zamjenu za više znakova, koristite...",
      "choices": [
        "LIKE",
        "IS NULL",
        "CHARINDEX"
      ],
      "answer": 0,
      "explanation": "LIKE s % i _ omogućuje usporedbu s uzorcima."
    },
    {
      "module": "Modul2",
      "type": "mc",
      "prompt": "Koja je ispravna namjena INNER JOIN-a?",
      "choices": [
        "Vraća samo redove koji imaju podudaranje u obje tablice",
        "Vraća sve redove lijeve tablice bez obzira na podudaranje",
        "Spaja tablice samo po primarnom ključu"
      ],
      "answer": 0,
      "explanation": "INNER JOIN vraća presjek: samo retke gdje uvjet spajanja uspije."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Koja klauzula filtrira rezultate NAKON grupiranja (agregacije)?",
      "choices": [
        "HAVING",
        "WHERE",
        "ON"
      ],
      "answer": 0,
      "explanation": "HAVING se primjenjuje na agregirane rezultate; WHERE prije GROUP BY."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Što je CTE (Common Table Expression) u SQL Serveru?",
      "choices": [
        "Privremeni imenovani rezultat unutar jednog upita (WITH ...)",
        "Trajno spremljena tablica u bazi",
        "Vrsta indeksa za tekstualna polja"
      ],
      "answer": 0,
      "explanation": "CTE je 'WITH' izraz koji olakšava čitanje i rekurzivne upite; vrijedi samo za naredbu koja slijedi."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Za što se najčešće koristi window funkcija ROW_NUMBER() OVER(...) ?",
      "choices": [
        "Numeriranje redaka unutar particije/redoslijeda",
        "Zbrajanje stupca bez GROUP BY",
        "Brisanje duplikata bez WHERE"
      ],
      "answer": 0,
      "explanation": "ROW_NUMBER daje redni broj prema ORDER BY unutar OVER(), često za deduplikaciju i paginaciju."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Koja je razlika između UNION i UNION ALL?",
      "choices": [
        "UNION uklanja duplikate, UNION ALL ih zadržava",
        "UNION ALL uklanja duplikate, UNION ih zadržava",
        "Nema razlike"
      ],
      "answer": 0,
      "explanation": "UNION radi DISTINCT nad rezultatom (sporije), UNION ALL samo spaja rezultate (brže)."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Koji izolacijski problem rješava SERIALIZABLE u odnosu na READ COMMITTED?",
      "choices": [
        "Sprječava phantom read u tipičnim scenarijima",
        "Omogućuje dirty read radi brzine",
        "Isključivo ubrzava full scan"
      ],
      "answer": 0,
      "explanation": "SERIALIZABLE je najstroži izolacijski nivo i pokušava spriječiti phantom reads (uz cijenu blokada)."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Što će vratiti LEFT JOIN u odnosu na INNER JOIN?",
      "choices": [
        "Sve redove lijeve tablice + podudaranja s desnom",
        "Samo redove koji imaju podudaranje u obje tablice",
        "Samo redove desne tablice"
      ],
      "answer": 0,
      "explanation": "LEFT JOIN zadržava sve iz lijeve tablice; za nepodudaranja u desnoj strani dobijete NULL stupce."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Kada je korisno koristiti subquery u FROM dijelu (derived table)?",
      "choices": [
        "Kad želite prvo izračunati privremeni skup (npr. agregaciju) pa ga dalje spajati/filtrirati",
        "Kad trebate promijeniti collation baze",
        "Kad želite promijeniti recovery model"
      ],
      "answer": 0,
      "explanation": "Derived table je 'pod-upit kao tablica' i pomaže u složenijim transformacijama."
    },
    {
      "module": "Modul3",
      "type": "mc",
      "prompt": "Koja je tipična svrha transakcije (BEGIN TRAN ... COMMIT/ROLLBACK)?",
      "choices": [
        "Osigurati 'sve ili ništa' za skup promjena",
        "Ubrzati SELECT upite bez promjena",
        "Automatski napraviti backup baze"
      ],
      "answer": 0,
      "explanation": "Transakcija grupira operacije i osigurava atomicitet; ROLLBACK vraća stanje prije promjena."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "U SQL Serveru, koja datoteka tipično sadrži transakcijski log baze?",
      "choices": [
        ".ldf",
        ".mdf",
        ".bak"
      ],
      "answer": 0,
      "explanation": ".ldf je log datoteka; .mdf je primarna data datoteka; .bak je backup."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "Koji recovery model omogućuje point-in-time restore uz log backup-e (uobičajeno)?",
      "choices": [
        "FULL",
        "SIMPLE",
        "OFFLINE"
      ],
      "answer": 0,
      "explanation": "FULL recovery model podržava log backup i point-in-time restore (ako imate lanac log backup-a)."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "Što najčešće radi SQL Server Agent?",
      "choices": [
        "Izvršava zakazane poslove (jobove) poput backup-a i ETL-a",
        "Šifrira cijelu bazu bez konfiguracije",
        "Automatski mijenja shemu tablica"
      ],
      "answer": 0,
      "explanation": "SQL Server Agent je servis za raspoređivanje i automatizaciju jobova."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "Koja je dobra praksa za autogrowth postavku data file-a u produkciji?",
      "choices": [
        "Rast u fiksnim MB/GB koracima (ne u postotku)",
        "Uvijek 1% da bude fleksibilno",
        "Isključiti autogrowth zauvijek"
      ],
      "answer": 0,
      "explanation": "Postotak može dovesti do ogromnih skokova na velikim bazama; fiksni korak je predvidljiviji."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "Kako se zove mehanizam koji čuva povijest i statistiku izvršavanja upita radi analize performansi?",
      "choices": [
        "Query Store",
        "Activity Monitor",
        "Database Mail"
      ],
      "answer": 0,
      "explanation": "Query Store bilježi planove i runtime statistike te pomaže u regresijama performansi."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "Koja uloga (role) tipično ima puna administrativna prava nad SQL Server instancom?",
      "choices": [
        "sysadmin",
        "db_datareader",
        "public"
      ],
      "answer": 0,
      "explanation": "sysadmin je server-level fiksna uloga s najvišim ovlastima."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "Što je 'execution plan' najkraće rečeno?",
      "choices": [
        "Plan koraka koje optimizator odabere za izvršenje upita",
        "Popis svih tablica u bazi",
        "Log datoteka za backup"
      ],
      "answer": 0,
      "explanation": "Execution plan prikazuje operatore (scan/seek/join) i procjene; koristan za tuning."
    },
    {
      "module": "Modul4",
      "type": "mc",
      "prompt": "Za što se najčešće koristi indeks tipa 'clustered'?",
      "choices": [
        "Definira fizički/logički poredak podataka u tablici po ključu",
        "Šifrira stupce",
        "Čuva samo NULL vrijednosti"
      ],
      "answer": 0,
      "explanation": "Clustered indeks određuje poredak stranica podataka; tablica može imati samo jedan clustered indeks."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Koji Azure servis je najbliži 'relacijskoj bazi kao usluzi' bez upravljanja OS-om?",
      "choices": [
        "Azure SQL Database",
        "Azure Blob Storage",
        "Azure Virtual Machines (SQL na VM-u)"
      ],
      "answer": 0,
      "explanation": "Azure SQL Database je PaaS relacijska baza gdje Microsoft upravlja platformom/OS-om."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Što je tipična prednost managed PaaS baze u odnosu na SQL na VM-u?",
      "choices": [
        "Automatizirani patching/backup i manje administracije",
        "Potpuna kontrola nad kernel driverima",
        "Nema mrežnih pravila ni autentikacije"
      ],
      "answer": 0,
      "explanation": "PaaS smanjuje ops teret: patching, HA opcije, backup politike itd."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Koja postavka najizravnije ograničava mrežni pristup Azure SQL-u na određene IP adrese?",
      "choices": [
        "Firewall rules",
        "Geo-replication",
        "Transparent Data Encryption"
      ],
      "answer": 0,
      "explanation": "Firewall rules dopuštaju/odbijaju IP raspon(e); ostale opcije nisu mrežna kontrola pristupa."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Ako aplikacija treba globalnu raspodjelu i vrlo nisku latenciju uz NoSQL model, češće birate...",
      "choices": [
        "Azure Cosmos DB",
        "Azure SQL Database",
        "Azure Files"
      ],
      "answer": 0,
      "explanation": "Cosmos DB je distribuirani NoSQL servis s više API-ja i globalnom replikacijom."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Što je 'private endpoint' u Azure kontekstu (pojednostavljeno)?",
      "choices": [
        "Privatna IP adresa u VNet-u za pristup servisu bez javnog interneta",
        "Automatski backup na drugi kontinent",
        "Tip indeksiranja JSON dokumenata"
      ],
      "answer": 0,
      "explanation": "Private endpoint mapira servis na privatnu IP u vašem VNet-u, smanjuje izloženost javnom internetu."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Za kontrolu troškova, kod Azure SQL Database često birate performanse kroz...",
      "choices": [
        "DTU/vCore tier i veličinu",
        "Broj tablica u bazi",
        "Broj kolona u jednoj tablici"
      ],
      "answer": 0,
      "explanation": "Skuplje/jače tier postavke imaju više CPU/memorije/IOPS i više koštaju."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Koja tvrdnja o backup-u u PaaS bazi (npr. Azure SQL Database) je tipično točna?",
      "choices": [
        "Backup se radi automatski po politici, ali i dalje trebate planirati restore scenarije",
        "Backup nikad ne postoji u cloudu",
        "Backup je moguć samo ako imate lokalni disk"
      ],
      "answer": 0,
      "explanation": "PaaS često radi automatske backup-e, ali vi morate znati RPO/RTO i proceduru vraćanja."
    },
    {
      "module": "Modul5",
      "type": "mc",
      "prompt": "Koji je praktičan način povezivanja na Azure SQL s računala u uredu?",
      "choices": [
        "Omogućiti pristup IP adresi u firewallu + koristiti SSMS/Azure Data Studio",
        "Instalirati DHCP na Azure SQL",
        "Zamijeniti SQL jezik s JSON"
      ],
      "answer": 0,
      "explanation": "Najčešće trebate dopustiti IP (ili koristiti Private Link), zatim se spojiti klijentom (SSMS/ADS)."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "Koja je tipična uloga 'Server Managera' u Windows Serveru?",
      "choices": [
        "Dodavanje uloga/features i osnovna administracija",
        "Uređivanje videa",
        "Kreiranje SQL indeksâ"
      ],
      "answer": 0,
      "explanation": "Server Manager služi za upravljanje ulogama, servisima i osnovne postavke servera."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "Windows Admin Center je prvenstveno...",
      "choices": [
        "Web sučelje za centralizirano upravljanje serverima (lokalno/remote)",
        "Zamjena za DNS servis",
        "Alat isključivo za instalaciju drivera"
      ],
      "answer": 0,
      "explanation": "WAC je moderni web-based alat koji omogućuje upravljanje serverima i klasterima."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "U Hyper-V-u, koji virtualni switch najčešće daje VM-u pristup mreži/Internetu kao i hostu?",
      "choices": [
        "External",
        "Private",
        "Internal"
      ],
      "answer": 0,
      "explanation": "External switch veže se na fizički NIC i omogućuje VM-ovima pristup vanjskoj mreži."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "Što je AD DS (Active Directory Domain Services)?",
      "choices": [
        "Uloga za centraliziranu autentikaciju, autorizaciju i direktorij objekata",
        "Alat za defragmentaciju diska",
        "Protokol za streaming videa"
      ],
      "answer": 0,
      "explanation": "AD DS je direktorijska usluga: korisnici, grupe, računala, politike, autentikacija."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "Koji servis je najizravnije zadužen za razrješavanje imena u IP adrese u domeni?",
      "choices": [
        "DNS",
        "DHCP",
        "NTP"
      ],
      "answer": 0,
      "explanation": "DNS je ključan za domenu i razrješavanje; DHCP dodjeljuje IP konfiguraciju, NTP sinkronizira vrijeme."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "Koja PowerShell naredba najčešće prikazuje instalirane uloge/features na serveru?",
      "choices": [
        "Get-WindowsFeature",
        "ipconfig",
        "Get-EventLog"
      ],
      "answer": 0,
      "explanation": "Get-WindowsFeature (na Serveru) prikazuje uloge i feature-e, uključujući instalirane i dostupne."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "Što je 'Group Policy' (GPO) najčešće u praksi?",
      "choices": [
        "Skup pravila za konfiguraciju računala/korisnika centralno kroz domenu",
        "Backup mehanizam za SQL baze",
        "Firewall koji zamjenjuje antivirus"
      ],
      "answer": 0,
      "explanation": "GPO omogućuje centralno nametanje postavki (npr. lozinke, skripte, restrikcije)."
    },
    {
      "module": "Modul6",
      "type": "mc",
      "prompt": "Zašto je sinkronizacija vremena (NTP) važna u domeni?",
      "choices": [
        "Kerberos autentikacija je osjetljiva na vremenski pomak",
        "Jer ubrzava mrežu",
        "Jer mijenja DNS zapise"
      ],
      "answer": 0,
      "explanation": "Kerberos zahtijeva usklađeno vrijeme; veći drift može uzrokovati login probleme."
    }
  ],
  "essay": [
    {
      "module": "Modul1",
      "type": "essay",
      "prompt": "U 5–6 rečenica objasnite što je referencijalni integritet i što se može dogoditi ako ga nemamo.",
      "keypoints": [
        "spominje PK/FK vezu",
        "spominje 'siročad' (orphan) zapise",
        "spominje konzistentnost i točnost",
        "navodi primjer (npr. narudžba bez kupca)"
      ],
      "sampleAnswer": "Referencijalni integritet znači da odnosi između tablica ostaju konzistentni: strani ključ u 'dječjoj' tablici smije sadržavati samo vrijednosti koje postoje kao primarni ključ u 'roditeljskoj' tablici. Time se sprječavaju 'siročad' zapisi, npr. narudžbe bez postojećeg kupca. Bez toga lako dobijemo netočne izvještaje i greške u aplikaciji. U praksi se integritet održava FOREIGN KEY ograničenjima i pravilima ON DELETE/ON UPDATE."
    },
    {
      "module": "Modul1",
      "type": "essay",
      "prompt": "Objasnite razliku između logičkog i fizičkog dizajna baze podataka.",
      "keypoints": [
        "logički: entiteti, atributi, relacije",
        "fizički: tablice, indeksi, particije, datoteke",
        "spominje performanse/pohranu"
      ],
      "sampleAnswer": "Logički dizajn opisuje model podataka neovisno o implementaciji: entitete, atribute, veze i poslovna pravila. Fizički dizajn je implementacija u konkretnom sustavu: tablice, tipovi podataka, indeksi, particije, filegroup-e i parametri pohrane. Logički dizajn se bavi 'što' i 'kako je povezano', a fizički 'kako je spremljeno' i 'kako će raditi brzo'."
    },
    {
      "module": "Modul2",
      "type": "essay",
      "prompt": "Napišite primjer SELECT upita koji filtrira po dva uvjeta i sortira rezultat. Objasnite što radi svaki dio.",
      "keypoints": [
        "SELECT lista stupaca",
        "FROM tablica",
        "WHERE s AND/OR",
        "ORDER BY"
      ],
      "sampleAnswer": "Primjer: SELECT Ime, Prezime FROM Osoba WHERE Grad = 'Zagreb' AND GodinaRođenja >= 2010 ORDER BY Prezime, Ime; Upit dohvaća stupce, čita iz tablice, filtrira redove po uvjetima i na kraju sortira rezultat."
    },
    {
      "module": "Modul2",
      "type": "essay",
      "prompt": "U čemu je razlika između DELETE, TRUNCATE i DROP? Navedite barem jednu tipičnu upotrebu za svaku.",
      "keypoints": [
        "DELETE briše redove uz WHERE i logira",
        "TRUNCATE briše sve redove, brže, reset identity",
        "DROP briše objekt (tablicu)"
      ],
      "sampleAnswer": "DELETE briše odabrane redove (može imati WHERE) i obično detaljno logira promjene. TRUNCATE uklanja sve redove iz tablice, često brže i resetira identity, ali ima ograničenja (FK). DROP uklanja cijeli objekt (npr. tablicu) iz baze. Tipično: DELETE za ciljano čišćenje, TRUNCATE za 'prazni staging', DROP kad objekt više ne treba."
    },
    {
      "module": "Modul3",
      "type": "essay",
      "prompt": "Objasnite razliku između WHERE i HAVING na primjeru agregacije.",
      "keypoints": [
        "WHERE prije grupiranja",
        "HAVING nakon GROUP BY",
        "primjer COUNT/AVG"
      ],
      "sampleAnswer": "WHERE filtrira pojedinačne redove prije grupiranja, npr. samo 'Aktivne' zapise. HAVING filtrira već agregirane grupe, npr. samo one kupce koji imaju više od 5 narudžbi. Primjer: ... WHERE Status='A' GROUP BY KupacId HAVING COUNT(*) > 5."
    },
    {
      "module": "Modul3",
      "type": "essay",
      "prompt": "Što znači ACID u kontekstu transakcija i zašto je bitno?",
      "keypoints": [
        "Atomicity, Consistency, Isolation, Durability",
        "kratko objašnjenje svake",
        "povezuje s rollback/commit"
      ],
      "sampleAnswer": "ACID znači: Atomicity (sve ili ništa), Consistency (pravila baze ostaju zadovoljena), Isolation (paralelne transakcije se ne 'miješaju' na neželjen način) i Durability (commit ostaje trajno zapisan). To je bitno da bi podaci ostali točni čak i uz greške, prekide struje ili paralelni rad više korisnika."
    },
    {
      "module": "Modul4",
      "type": "essay",
      "prompt": "Opišite razliku između full, differential i log backup-a u SQL Serveru i kada biste koristili koji.",
      "keypoints": [
        "full kao baza",
        "differential od zadnjeg full",
        "log od zadnjeg log (lanac)",
        "RPO/RTO spomen"
      ],
      "sampleAnswer": "Full backup je potpuna kopija i polazište za restore. Differential sadrži promjene od zadnjeg full backup-a i često se radi periodično radi bržeg vraćanja. Log backup čuva promjene od zadnjeg log backup-a i omogućuje point-in-time restore (u FULL recovery modelu). Kombinacija full + diff + log daje dobar balans vremena i prostora."
    },
    {
      "module": "Modul4",
      "type": "essay",
      "prompt": "Što biste prvo provjerili kad se neki upit iznenada uspori u SQL Serveru? (Navedite 3–5 stavki.)",
      "keypoints": [
        "execution plan promjena",
        "statistike",
        "indeksi",
        "blocking/locks",
        "IO/CPU čekanja"
      ],
      "sampleAnswer": "Prvo bih usporedio execution plan (je li došlo do promjene plana). Zatim provjerio statistike i je li potrebna aktualizacija. Pogledao bih indekse (fragmentacija, missing index preporuke) i ima li blocking/lockova. Na kraju bih provjerio resurse i wait stats (IO, CPU) te recentne promjene u podacima ili parametrima."
    },
    {
      "module": "Modul5",
      "type": "essay",
      "prompt": "Objasnite razliku između IaaS i PaaS pristupa za SQL u Azure-u.",
      "keypoints": [
        "IaaS: SQL na VM, vi upravljate OS",
        "PaaS: Azure SQL, MS upravlja platformom",
        "spomen patching/HA/backup"
      ],
      "sampleAnswer": "U IaaS-u (npr. VM) vi instalirate i održavate OS i SQL Server: patching, backup, HA dizajn. U PaaS-u (Azure SQL) platformu održava Microsoft, a vi se fokusirate na bazu i podatke (schema, upiti, prava). PaaS često nudi ugrađene backup-e i HA opcije uz manje operativnog posla."
    },
    {
      "module": "Modul5",
      "type": "essay",
      "prompt": "Navedite 3 mjere sigurnosti za Azure SQL Database koje biste postavili prije produkcije.",
      "keypoints": [
        "firewall/IP ili private endpoint",
        "autentikacija (AAD) i least privilege",
        "enkripcija (TDE/Always Encrypted)",
        "auditing/alerts"
      ],
      "sampleAnswer": "Primjer: (1) ograničiti mrežni pristup firewall pravilima ili Private Linkom, (2) postaviti AAD autentikaciju i minimalna prava (least privilege), (3) provjeriti enkripciju (TDE, a po potrebi Always Encrypted), te uključiti auditing i alerting."
    },
    {
      "module": "Modul6",
      "type": "essay",
      "prompt": "Objasnite korake (visoko razine) za dodavanje novog Windows Servera u postojeću AD domenu.",
      "keypoints": [
        "IP/DNS ispravno",
        "join domain",
        "restart",
        "provjera u ADUC/DNS",
        "GPO primjena"
      ],
      "sampleAnswer": "Najprije podesim IP i DNS tako da server koristi domenski DNS. Zatim napravim join u domenu (System Properties / Settings) s domenskim računom koji ima prava. Nakon restarta provjerim da se računalo pojavilo u ADUC-u i da DNS zapisi postoje. Provjerim primjenu GPO-a (gpresult) i osnovnu konekciju/povjerenje."
    },
    {
      "module": "Modul6",
      "type": "essay",
      "prompt": "Koja je razlika između DHCP i DNS servisa i kako zajedno sudjeluju u mreži?",
      "keypoints": [
        "DHCP dodjeljuje IP konfiguraciju",
        "DNS prevodi ime<->IP",
        "dinamički DNS update spomen"
      ],
      "sampleAnswer": "DHCP automatski dodjeljuje IP adresu, masku, gateway i često DNS server klijentima. DNS prevodi imena u IP adrese i obratno. Zajedno omogućuju da računala dobiju konfiguraciju i da se u mreži pristupa servisima po imenu; u domeni se često koristi dinamički update DNS zapisa iz DHCP-a/klijenata."
    }
  ],
  "task": [
    {
      "module": "Modul1",
      "type": "task",
      "prompt": "Modelirajte bazu za 'Školska knjižnica' (Knjiga, Autor, Posudba, Učenik). Nacrtajte entitete i veze te predložite primarne/strane ključeve.",
      "hints": [
        "Razmislite o M:N vezi Knjiga–Autor (spojna tablica).",
        "Posudba veže Učenika i primjerak knjige + datumi.",
        "Definirajte jedinstveni inventarni broj primjerka."
      ]
    },
    {
      "module": "Modul2",
      "type": "task",
      "prompt": "Napišite SQL skriptu koja: (1) kreira tablicu Predmet, (2) ubaci 5 redaka, (3) vrati predmete sortirane po nazivu, filtrirano samo one s više od 30 sati.",
      "hints": [
        "Koristite CREATE TABLE + INSERT INTO.",
        "Za filtriranje koristite WHERE.",
        "Za sortiranje koristite ORDER BY."
      ]
    },
    {
      "module": "Modul3",
      "type": "task",
      "prompt": "Imate tablice Kupac(KupacId, Naziv) i Narudzba(NarudzbaId, KupacId, Iznos). Napišite upit koji vraća kupce i ukupni iznos narudžbi, ali samo za kupce čiji je ukupni iznos > 1000.",
      "hints": [
        "INNER JOIN + GROUP BY.",
        "Filtriranje nakon agregacije ide u HAVING.",
        "SUM(Iznos) kao agregat."
      ]
    },
    {
      "module": "Modul4",
      "type": "task",
      "prompt": "Napišite skriptu koja napravi full backup baze TestDB, zatim differential backup, i objasnite što biste morali imati za point-in-time restore.",
      "hints": [
        "BACKUP DATABASE ... TO DISK=...",
        "BACKUP DATABASE ... WITH DIFFERENTIAL",
        "Za point-in-time treba FULL recovery + log backup lanac."
      ]
    },
    {
      "module": "Modul5",
      "type": "task",
      "prompt": "Zadatak za kući: opišite (ili nacrtajte) arhitekturu aplikacije koja koristi Azure SQL + Blob Storage. Navedite gdje biste postavili firewall/Private Endpoint i kako biste riješili tajne (lozinke).",
      "hints": [
        "Razdvojite podatke: strukturirani vs nestrukturirani.",
        "Spomenite Managed Identity/Key Vault.",
        "Navedite mrežni scenarij (public IP vs private link)."
      ]
    },
    {
      "module": "Modul6",
      "type": "task",
      "prompt": "Postavite plan za instalaciju nove uloge DNS na Windows Serveru i kreiranje forward lookup zone za domenu, uključujući osnovnu provjeru (nslookup).",
      "hints": [
        "Dodavanje role preko Server Managera ili PowerShell-a.",
        "Kreiranje zone i A zapisa.",
        "Test s nslookup/ping po imenu."
      ]
    }
  ]
};
