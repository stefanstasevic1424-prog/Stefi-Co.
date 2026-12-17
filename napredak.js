// feature/prikaz-napretka
// Racuna procenat zavrsenih zadataka za ucenje

function izracunajNapredak(zavrseno, ukupno) {
    if (ukupno <= 0) {
        return 0;
    }
    return Math.round((zavrseno / ukupno) * 100);
}

// Brzi primer koriscenja
const zavrseniZadaci = 3;
const ukupnoZadataka = 5;
console.log(`Napredak ucenja: ${izracunajNapredak(zavrseniZadaci, ukupnoZadataka)}%`);
