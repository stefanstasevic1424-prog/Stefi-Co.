TEST PLAN – ORGANIZACIJA UČENJA

Projekat: Organizacija učenja
Predmet: Razvoj softverskih projekata
Uloga: QA Tester

TC01 – Pozitivan unos (Dodavanje beleške)

Cilj: Proveriti da li sistem omogućava uspešno dodavanje nove beleške za izabrani predmet.

Koraci:

Otvoriti aplikaciju.
Izabrati opciju „Beleške“.
Kliknuti na dugme „Dodaj belešku“.
Uneti naslov beleške: „Osnove programiranja“.
Uneti tekst beleške.
Izabrati postojeći predmet „Programiranje“.
Kliknuti na dugme „Sačuvaj“.

Očekivani rezultat: Beleška se uspešno čuva u SQL bazi i prikazuje se kao kartica na stranici „Beleške“.

TC02 – Negativan unos (Validacija podsetnika)

Cilj: Proveriti da li sistem sprečava čuvanje podsetnika bez obaveznih podataka.

Koraci:

Otvoriti stranicu „Podsetnici“.
Kliknuti na „Dodaj podsetnik“.
Ostaviti polje „Naslov“ prazno.
Ostaviti polje „Datum контролне“ prazno.
Kliknuti na dugme „Sačuvaj“.

Očekivani rezultat: Forma ne dozvoljava čuvanje podsetnika i prikazuje odgovarajuće poruke o grešci na srpskom jeziku.

TC03 – Izmena i brisanje (Podsetnici)

Cilj: Proveriti da li korisnik može da promeni status i obriše postojeći podsetnik.

Koraci:

Otvoriti stranicu „Podsetnici“.
Izabrati postojeći podsetnik.
Kliknuti na „Izmeni“.
Promeniti status podsetnika u „Završeno“.
Kliknuti na „Sačuvaj“.
Proveriti da li je status promenjen.
Obrisati testni podsetnik.

Očekivani rezultat: Status podsetnika se menja u „Završeno“, a nakon brisanja testni zapis više ne postoji u SQL bazi.

TC04 – Pretraga beleški po ključnoj reči

Cilj: Proveriti funkcionalnost pretrage beleški.

Koraci:

Otvoriti stranicu „Beleške“.
U полje za pretragu uneti ključnu reč „SQL“.
Proveriti prikazane beleške.
Obrisati tekst iz polja za pretragu.
Proveriti da li su ponovo prikazane sve beleške.

Očekivani rezultat: Sistem prikazuje beleške koje sadrže unetu ključnu reč, a nakon brisanja pretrage ponovo prikazuje sve beleške.

REZULTATI TESTIRANJA
Test scenario	Status
TC01 – Dodavanje beleške	Nije testirano
TC02 – Validacija podsetnika	Nije testirano
TC03 – Izmena i brisanje	Nije testirano
TC04 – Pretraga beleški	Nije testirano

Napomena: Status testova promeniti nakon stvarnog testiranja aplikacije.
