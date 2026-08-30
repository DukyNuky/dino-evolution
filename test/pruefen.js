/* ============================================================
   PRÜFSKRIPT  –  Aufruf:  npm test
   ------------------------------------------------------------
   Sucht typische Flüchtigkeitsfehler in den Spieldaten, z.B.
   einen Dino, der auf eine Form verweist, die es nicht gibt,
   oder eine Bilddatei, die im Ordner fehlt.
   Es startet das Spiel nicht – es liest nur die Daten.
   ============================================================ */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const wurzel = path.join(__dirname, '..');
const umgebung = { console };
vm.createContext(umgebung);

for (const datei of ['assets.js', 'evolution.js', 'welt.js', 'faehigkeiten.js', 'ereignisse.js']) {
  vm.runInContext(fs.readFileSync(path.join(wurzel, 'src', datei), 'utf8'), umgebung, datei);
}

// Mit `const` deklarierte Werte landen nicht am globalen Objekt,
// deshalb holen wir sie einzeln als Ausdruck aus dem Kontext.
function hole(name) { return vm.runInContext(name, umgebung); }
const FORMEN         = hole('FORMEN');
const KREATUREN      = hole('KREATUREN');
const KREATUR_FORMEN = hole('KREATUR_FORMEN');
const GEBIETE        = hole('GEBIETE');
const BILDER_LISTE   = hole('BILDER_LISTE');
const WELT           = hole('WELT');
const STARTPUNKT     = hole('STARTPUNKT');
const FAEHIGKEITEN   = hole('FAEHIGKEITEN');
const EREIGNISSE     = hole('EREIGNISSE');

const fehler = [];
function pruefe(bedingung, text) { if (!bedingung) fehler.push(text); }

/* --- Der Evolutions-Baum --- */
let endformen = 0;
for (const [id, f] of Object.entries(FORMEN)) {
  pruefe(typeof f.name === 'string' && f.name.length > 0, `${id}: hat keinen Namen`);
  pruefe(f.macht >= 1 && f.macht <= 5, `${id}: macht muss zwischen 1 und 5 liegen (ist ${f.macht})`);
  pruefe(f.maxEnergie > 0, `${id}: maxEnergie muss größer als 0 sein`);
  pruefe(f.panzer >= 0 && f.panzer < 1, `${id}: panzer muss zwischen 0 und 1 liegen`);
  pruefe(Array.isArray(f.naechste), `${id}: naechste fehlt`);
  pruefe(BILDER_LISTE['dino_' + id] !== undefined, `${id}: kein Bild "dino_${id}" in BILDER_LISTE`);
  pruefe(typeof f.schwimmt === 'boolean', `${id}: schwimmt fehlt oder ist kein true/false`);
  pruefe(f.faehigkeit === null || FAEHIGKEITEN[f.faehigkeit] !== undefined,
    `${id}: unbekannte Fähigkeit "${f.faehigkeit}"`);

  for (const naechste of f.naechste || []) {
    pruefe(FORMEN[naechste] !== undefined, `${id}: verweist auf unbekannte Form "${naechste}"`);
  }

  if (f.epZiel === null) {
    endformen++;
    pruefe(f.naechste.length === 0, `${id}: ist Endform (epZiel null), hat aber noch Nachfolger`);
  } else {
    pruefe(f.epZiel > 0, `${id}: epZiel muss größer als 0 sein`);
    pruefe(f.naechste.length > 0, `${id}: hat epZiel, aber keinen Nachfolger – Sackgasse!`);
  }
}
pruefe(FORMEN.schluepfling !== undefined, 'Die Startform "schluepfling" fehlt');
pruefe(endformen > 0, 'Es gibt keine einzige Endform');

/* --- Ist jede Form vom Start aus erreichbar? --- */
const erreicht = new Set();
(function laufen(id) {
  if (erreicht.has(id) || !FORMEN[id]) return;
  erreicht.add(id);
  FORMEN[id].naechste.forEach(laufen);
})('schluepfling');
for (const id of Object.keys(FORMEN)) {
  pruefe(erreicht.has(id), `${id}: vom Schlüpfling aus nicht erreichbar – kein Weg dorthin`);
}

/* --- Die anderen Dinos --- */
for (const art of KREATUR_FORMEN) {
  pruefe(KREATUREN[art] !== undefined, `KREATUR_FORMEN nennt "${art}", das es in KREATUREN nicht gibt`);
  pruefe(BILDER_LISTE[art] !== undefined, `${art}: kein Bild in BILDER_LISTE`);
}
for (const art of KREATUR_FORMEN) {
  pruefe(typeof KREATUREN[art].meidetWasser === 'boolean',
    `${art}: meidetWasser fehlt oder ist kein true/false`);
}
pruefe(KREATUR_FORMEN.some((art) => !KREATUREN[art].meidetWasser),
  'Kein einziger Dino traut sich ins Wasser - dann wäre Wasser ein sicherer Dauerparkplatz');

KREATUR_FORMEN.forEach((art, i) => {
  pruefe(KREATUREN[art].macht === i + 1,
    `${art}: sollte macht ${i + 1} haben (Reihenfolge in KREATUR_FORMEN), hat aber ${KREATUREN[art].macht}`);
});

/* --- Die Gebiete --- */
for (const [id, g] of Object.entries(GEBIETE)) {
  pruefe(BILDER_LISTE[g.bodenBild] !== undefined, `Gebiet ${id}: Bodenbild "${g.bodenBild}" fehlt in BILDER_LISTE`);
  pruefe(g.maxMacht >= 1 && g.maxMacht <= KREATUR_FORMEN.length,
    `Gebiet ${id}: maxMacht ${g.maxMacht} passt nicht zu ${KREATUR_FORMEN.length} Dino-Arten`);
  pruefe(g.tempoFaktor > 0, `Gebiet ${id}: tempoFaktor muss größer als 0 sein`);
  pruefe(g.minMacht >= 1 && g.minMacht <= g.maxMacht,
    `Gebiet ${id}: minMacht ${g.minMacht} muss zwischen 1 und maxMacht ${g.maxMacht} liegen`);
}
pruefe(GEBIETE.wald.maxMacht <= 2, 'Der Wald ist das Startgebiet und sollte harmlos bleiben (maxMacht höchstens 2)');
pruefe(STARTPUNKT.x > 0 && STARTPUNKT.x < WELT.breite &&
       STARTPUNKT.y > 0 && STARTPUNKT.y < WELT.hoehe, 'STARTPUNKT liegt außerhalb der Welt');

/* --- Fähigkeiten --- */
for (const [id, f] of Object.entries(FAEHIGKEITEN)) {
  pruefe(f.dauer > 0, `Fähigkeit ${id}: dauer muss größer als 0 sein`);
  pruefe(f.abklingzeit > 0, `Fähigkeit ${id}: abklingzeit muss größer als 0 sein`);
  pruefe(typeof f.kurz === 'string' && f.kurz.length > 0,
    `Fähigkeit ${id}: Kurzbeschreibung fehlt (wird im Spiel angezeigt)`);
}
// Jeder Evolutionsweg soll eine eigene Fähigkeit haben
const benutzt = new Set(Object.values(FORMEN).map((f) => f.faehigkeit).filter(Boolean));
for (const id of Object.keys(FAEHIGKEITEN)) {
  pruefe(benutzt.has(id), `Fähigkeit ${id}: wird von keiner einzigen Form benutzt`);
}

/* --- Ereignisse --- */
for (const [id, e] of Object.entries(EREIGNISSE)) {
  pruefe(e.dauer > 0, `Ereignis ${id}: dauer muss größer als 0 sein`);
  pruefe(typeof e.text === 'string' && e.text.length > 0, `Ereignis ${id}: Text fehlt`);
}

/* --- Liegen alle Bilddateien wirklich im Ordner? --- */
for (const [name, datei] of Object.entries(BILDER_LISTE)) {
  const pfad = path.join(wurzel, 'assets', 'sprites', datei);
  pruefe(fs.existsSync(pfad), `Bild "${name}": Datei assets/sprites/${datei} fehlt`);
}

/* --- Ergebnis --- */
if (fehler.length === 0) {
  console.log('Alles in Ordnung.');
  console.log(`  ${Object.keys(FORMEN).length} Dino-Formen (${endformen} Endformen)`);
  console.log(`  ${KREATUR_FORMEN.length} andere Dino-Arten`);
  console.log(`  ${Object.keys(GEBIETE).length} Gebiete`);
  console.log(`  ${Object.keys(FAEHIGKEITEN).length} Fähigkeiten, ${Object.keys(EREIGNISSE).length} Ereignisse`);
  console.log(`  ${Object.keys(BILDER_LISTE).length} Bilder, alle vorhanden`);
} else {
  console.log(`${fehler.length} Problem(e) gefunden:\n`);
  fehler.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
