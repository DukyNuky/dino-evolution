/* ============================================================
   FÄHIGKEITEN  (Taste E)
   ------------------------------------------------------------
   Jeder Evolutionsweg hat seine eigene Spezialfähigkeit. Dadurch
   spielen sich die drei Wege wirklich unterschiedlich und nicht
   nur "gleich, aber mit anderen Zahlen".

     Schlüpfling    Verstecken – Jäger verlieren dich aus den Augen
     Pflanzenfresser Einigeln  – unverwundbar, dafür bewegungsunfähig
     Jäger          Ansprung   – kurzer Satz nach vorn, beißt härter
     Flieger        Aufstieg   – kurz in die Luft, nichts erreicht dich

   Ablauf: Taste drücken -> "aktiv" für ein paar Sekunden ->
   danach "Abklingzeit", bis sie wieder bereit ist.
   ============================================================ */

const FAEHIGKEITEN = {
  verstecken: {
    name: 'Verstecken',
    kurz: 'Ducken – Jäger übersehen dich',
    dauer: 3.0,
    abklingzeit: 9,
    farbe: '#8ed96b',
  },
  einigeln: {
    name: 'Einigeln',
    kurz: 'Unverwundbar, aber du kannst dich nicht bewegen',
    dauer: 2.5,
    abklingzeit: 11,
    farbe: '#6fd45a',
  },
  ansprung: {
    name: 'Ansprung',
    kurz: 'Satz nach vorn – reißt auch größere Beute',
    dauer: 0.6,
    abklingzeit: 5,
    tempoFaktor: 2.8,
    bissBonus: 1,
    farbe: '#e8894a',
  },
  aufstieg: {
    name: 'Aufstieg',
    kurz: 'Ab in die Luft – nichts kann dich erwischen',
    dauer: 3.5,
    abklingzeit: 10,
    tempoFaktor: 1.25,
    farbe: '#5aa8d9',
  },
};

// Setzt die Fähigkeit auf Anfang (bei Spielstart und nach jeder Evolution).
function faehigkeitZuruecksetzen(spieler) {
  spieler.faehigkeitAktiv = 0;    // Sekunden, die sie noch wirkt
  spieler.faehigkeitPause = 0;    // Sekunden, bis sie wieder einsatzbereit ist
}

function aktuelleFaehigkeit(spieler) {
  const id = FORMEN[spieler.form].faehigkeit;
  return id ? FAEHIGKEITEN[id] : null;
}

function faehigkeitBereit(spieler) {
  return aktuelleFaehigkeit(spieler) !== null &&
         spieler.faehigkeitAktiv <= 0 && spieler.faehigkeitPause <= 0;
}

// Wird beim Tastendruck aufgerufen. Gibt zurück, ob es geklappt hat.
function faehigkeitEinsetzen(spieler) {
  if (!faehigkeitBereit(spieler)) return false;
  const f = aktuelleFaehigkeit(spieler);
  spieler.faehigkeitAktiv = f.dauer;
  spieler.faehigkeitPause = f.dauer + f.abklingzeit;
  return true;
}

function faehigkeitAktualisieren(spieler, dt) {
  if (spieler.faehigkeitAktiv > 0) spieler.faehigkeitAktiv -= dt;
  if (spieler.faehigkeitPause > 0) spieler.faehigkeitPause -= dt;
}

// --- Die Wirkungen. game.js fragt hier nach, statt selbst zu rechnen. ---

function faehigkeitLaeuft(spieler, id) {
  return spieler.faehigkeitAktiv > 0 && FORMEN[spieler.form].faehigkeit === id;
}

// Jäger sollen dich nicht bemerken
function istVersteckt(spieler)  { return faehigkeitLaeuft(spieler, 'verstecken'); }

// Nichts kann dir gerade etwas anhaben
function istGeschuetzt(spieler) {
  return faehigkeitLaeuft(spieler, 'einigeln') || faehigkeitLaeuft(spieler, 'aufstieg');
}

// Beim Einigeln bleibt man stehen, beim Ansprung ist man sehr schnell
function tempoFaktorDurchFaehigkeit(spieler) {
  if (faehigkeitLaeuft(spieler, 'einigeln')) return 0;
  if (faehigkeitLaeuft(spieler, 'ansprung')) return FAEHIGKEITEN.ansprung.tempoFaktor;
  if (faehigkeitLaeuft(spieler, 'aufstieg')) return FAEHIGKEITEN.aufstieg.tempoFaktor;
  return 1;
}

// Beim Aufstieg schwebt man über Wasser, Sumpf und Lava hinweg
function schwebtGerade(spieler) { return faehigkeitLaeuft(spieler, 'aufstieg'); }

// Der Ansprung reißt auch Beute, die eigentlich eine Nummer zu groß ist
function bissBonusDurchFaehigkeit(spieler) {
  return faehigkeitLaeuft(spieler, 'ansprung') ? FAEHIGKEITEN.ansprung.bissBonus : 0;
}
