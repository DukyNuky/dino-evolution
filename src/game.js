/* ============================================================
   DINO EVOLUTION – Spiellogik
   ------------------------------------------------------------
   Die Daten liegen in eigenen Dateien:
     evolution.js  → alle Dino-Formen und ihr Stammbaum
     welt.js       → Größe der Karte und die vier Gebiete
     assets.js     → welche Bilddatei zu welchem Ding gehört

   Diese Datei enthält:
     1. Einstellungen  – Zahlen zum Ausprobieren
     2. Spielzustand
     3. Steuerung
     4. Logik          – bewegen, fressen, evolvieren
     5. Zeichnen
     6. Hauptschleife
   ============================================================ */

/* ---------- 1. EINSTELLUNGEN ---------- */

const EINSTELLUNGEN = {
  energieVerlustProSekunde: 2.0,   // Grundhunger (mal Hitze des Gebiets)
  sprintVerlustProSekunde: 6.0,
  sprintTempoFaktor: 1.55,

  anzahlPflanzen: 420,
  anzahlKreaturen: 300,
  anzahlFelsen: 110,

  // Der Dino soll immer ungefähr so groß auf dem Bildschirm erscheinen.
  // Die Kamera zoomt dafür heraus, je größer man wird.
  zielGroesseAufSchirm: 60,
  zoomMin: 1.0,
  zoomMax: 1.8,
  zoomTempo: 1.5,          // wie schnell der Zoom nachzieht

  pflanzeEnergie: 10,
  pflanzeEp: 4,

  // Durst: zweite Leiste neben der Energie. Läuft sie leer, verliert
  // man zusätzlich Energie - deshalb muss man regelmäßig ans Wasser.
  durstMax: 100,
  durstProSekunde: 1.6,
  trinkenProSekunde: 45,
  schadenBeiDurst: 6,

  anzahlFische: 80,
  fischEnergie: 15,
  fischEp: 7,
  fischTempo: 70,

  wasserBremse: 0.45,       // so langsam sind Landdinos im Wasser

  schadenDurchJaeger: 28,
  unverwundbarSekunden: 1.2,

  beuteFluchtTempo: 0.85,   // Beute ist langsamer als du -> einholbar
  jaegerJagdTempo: 0.92,    // Jäger sind langsamer als du -> entkommbar
  sichtweite: 340,
  sicherheitsAbstand: 520,   // so weit weg tauchen gefährliche Dinos frühestens auf
};

/* ---------- 2. SPIELZUSTAND ---------- */

const leinwand = document.getElementById('spielfeld');
const ctx = leinwand.getContext('2d');

let spieler, pflanzen, kreaturen, felsen, fische;
let spielLaeuft = false;
let spielzeit = 0;
let meldung = null;
let meldungZeit = 0;
let letztesGebiet = null;

const kamera = { x: 0, y: 0, zoom: 1.8 };

function zufall(min, max) { return min + Math.random() * (max - min); }
function ganzzahl(min, max) { return Math.floor(zufall(min, max + 1)); }
function begrenzen(w, min, max) { return Math.max(min, Math.min(max, w)); }
function abstand(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

// Kurzzugriff auf die aktuelle Form des Spielers
function form() { return FORMEN[spieler.form]; }

// Wie stark der Spieler beim Fressen ist. Der Ansprung des Jägers
// zählt kurzzeitig eine Stufe extra.
function fressMacht() {
  return form().macht + form().biss + bissBonusDurchFaehigkeit(spieler);
}

function freiePosition(mindestAbstand) {
  for (let versuch = 0; versuch < 40; versuch++) {
    const p = { x: zufall(60, WELT.breite - 60), y: zufall(60, WELT.hoehe - 60) };
    if (!spieler || abstand(p, spieler) > mindestAbstand) return p;
  }
  return { x: zufall(60, WELT.breite - 60), y: zufall(60, WELT.hoehe - 60) };
}

// Sucht eine Position und wählt dazu passend einen Dino aus,
// der in diesem Gebiet vorkommen darf.
//
// Harmlose Beute darf ruhig in der Nähe auftauchen - sonst wirkt die
// Welt leer. Gefährliche Dinos dagegen erst ab großem Abstand, damit
// man nicht unvermittelt neben einem Jäger steht.
function neueKreatur(mindestAbstand) {
  for (let versuch = 0; versuch < 30; versuch++) {
    const p = { x: zufall(60, WELT.breite - 60), y: zufall(60, WELT.hoehe - 60) };
    const entfernung = spieler ? abstand(p, spieler) : Infinity;
    if (entfernung < mindestAbstand) continue;

    if (istWasser(p.x, p.y)) continue;      // niemand startet mitten im See

    const gebiet = gebietAn(p.x, p.y);
    // Zweimal würfeln und den schwächeren nehmen: dadurch sind kleine
    // Dinos häufig und die richtig großen bleiben etwas Besonderes.
    const wurf1 = ganzzahl(gebiet.minMacht - 1, gebiet.maxMacht - 1);
    const wurf2 = ganzzahl(gebiet.minMacht - 1, gebiet.maxMacht - 1);
    const art = KREATUR_FORMEN[Math.min(wurf1, wurf2)];

    if (spieler && KREATUREN[art].macht > fressMacht() &&
        entfernung < EINSTELLUNGEN.sicherheitsAbstand) continue;

    return {
      x: p.x, y: p.y, art: art,
      blickRichtung: 1,
      schlenderX: zufall(-1, 1),
      schlenderY: zufall(-1, 1),
      schlenderRest: zufall(1, 3),
    };
  }

  // Hat nach 30 Versuchen nichts gepasst: irgendwo weit weg absetzen
  const p = freiePosition(EINSTELLUNGEN.sicherheitsAbstand);
  return {
    x: p.x, y: p.y, art: KREATUR_FORMEN[gebietAn(p.x, p.y).minMacht - 1],
    blickRichtung: 1,
    schlenderX: zufall(-1, 1),
    schlenderY: zufall(-1, 1),
    schlenderRest: zufall(1, 3),
  };
}

// Fische leben im Wasser und schwimmen gemächlich umher.
function neuerFisch() {
  const p = zufallsPunktImWasser();
  return {
    x: p.x, y: p.y,
    richtungX: zufall(-1, 1), richtungY: zufall(-1, 1),
    rest: zufall(1, 3),
    blickRichtung: 1,
  };
}

// Pflanzen wachsen dort dichter, wo die Dichte des Gebiets hoch ist.
function neuePflanze(mindestAbstand) {
  for (let versuch = 0; versuch < 25; versuch++) {
    const p = freiePosition(mindestAbstand);
    if (istWasser(p.x, p.y)) continue;        // im See wächst nichts
    if (Math.random() < gebietAn(p.x, p.y).pflanzenDichte / 1.6) return p;
  }
  return freiePosition(mindestAbstand);
}

function spielStarten() {
  spieler = {
    x: STARTPUNKT.x,
    y: STARTPUNKT.y,
    form: 'schluepfling',
    ep: 0,
    energie: FORMEN.schluepfling.maxEnergie,
    durst: EINSTELLUNGEN.durstMax,
    blickRichtung: 1,
    unverwundbar: 0,
  };
  faehigkeitZuruecksetzen(spieler);

  // Flüsse und Seen werden jedes Mal neu gewürfelt - dadurch sieht
  // die Karte in jeder Runde anders aus.
  wasserErzeugen();
  ereignisseZuruecksetzen();

  pflanzen = [];
  for (let i = 0; i < EINSTELLUNGEN.anzahlPflanzen; i++) pflanzen.push(neuePflanze(120));

  kreaturen = [];
  for (let i = 0; i < EINSTELLUNGEN.anzahlKreaturen; i++) kreaturen.push(neueKreatur(150));

  felsen = [];
  for (let i = 0; i < EINSTELLUNGEN.anzahlFelsen; i++) {
    const p = freiePosition(200);
    if (istWasser(p.x, p.y)) continue;       // keine Felsen mitten im See
    felsen.push({ x: p.x, y: p.y, groesse: zufall(50, 120) });
  }

  fische = [];
  for (let i = 0; i < EINSTELLUNGEN.anzahlFische; i++) fische.push(neuerFisch());

  minikarteWasserBild = null;      // wird beim nächsten Zeichnen neu erstellt

  spielzeit = 0;
  meldung = null;
  letztesGebiet = gebietAn(spieler.x, spieler.y);
  spielLaeuft = true;
  overlay.classList.add('versteckt');
  evolutionFenster.classList.add('versteckt');
}

/* ---------- 3. STEUERUNG ---------- */

const tasten = {};
window.addEventListener('keydown', (e) => {
  tasten[e.key.toLowerCase()] = true;

  // Spezialfähigkeit auslösen
  if (spielLaeuft && e.key.toLowerCase() === 'e') {
    if (faehigkeitEinsetzen(spieler)) {
      meldungZeigen(aktuelleFaehigkeit(spieler).name + '!', 1.0);
    }
  }
  const wartetAufEvolution = !evolutionFenster.classList.contains('versteckt');
  if (!spielLaeuft && !wartetAufEvolution && (e.key === ' ' || e.key === 'Enter')) {
    spielStarten();
  }
});
window.addEventListener('keyup', (e) => { tasten[e.key.toLowerCase()] = false; });

function eingabeRichtung() {
  let x = 0, y = 0;
  if (tasten['a'] || tasten['arrowleft'])  x -= 1;
  if (tasten['d'] || tasten['arrowright']) x += 1;
  if (tasten['w'] || tasten['arrowup'])    y -= 1;
  if (tasten['s'] || tasten['arrowdown'])  y += 1;
  const laenge = Math.hypot(x, y);
  if (laenge > 0) { x /= laenge; y /= laenge; }
  return { x, y };
}

/* ---------- 4. LOGIK ---------- */

function spielerAktualisieren(dt) {
  const f = form();
  const gebiet = gebietAn(spieler.x, spieler.y);
  const richtung = eingabeRichtung();
  const laeuft = richtung.x !== 0 || richtung.y !== 0;
  const sprintet = (tasten['shift'] || tasten['shiftleft']) && spieler.energie > 5 && laeuft;

  faehigkeitAktualisieren(spieler, dt);

  // "Schweben" heißt: über allem drüber - als Flieger dauerhaft,
  // beim Aufstieg für ein paar Sekunden.
  const schwebt = f.fliegt || schwebtGerade(spieler);
  const imWasser = istWasser(spieler.x, spieler.y);

  // Wie sehr bremst der Untergrund?
  let gelaende = 1;
  if (!schwebt) {
    if (imWasser) gelaende = f.schwimmt ? 1 : EINSTELLUNGEN.wasserBremse;
    else gelaende = gebiet.tempoFaktor;
  }

  const tempo = f.tempo * gelaende
              * (sprintet ? EINSTELLUNGEN.sprintTempoFaktor : 1)
              * tempoFaktorDurchFaehigkeit(spieler);

  spieler.x = begrenzen(spieler.x + richtung.x * tempo * dt, 20, WELT.breite - 20);
  spieler.y = begrenzen(spieler.y + richtung.y * tempo * dt, 20, WELT.hoehe - 20);
  if (richtung.x !== 0) spieler.blickRichtung = richtung.x > 0 ? 1 : -1;

  /* --- Durst --- */
  spieler.durst -= EINSTELLUNGEN.durstProSekunde * gebiet.hitzeFaktor * durstFaktor() * dt;

  // Am oder im Wasser wird automatisch getrunken
  const amWasser = wasserInDerNaehe(spieler.x, spieler.y, f.groesse / 2 + 26);
  if (amWasser) {
    spieler.durst += EINSTELLUNGEN.trinkenProSekunde * trinkFaktor() * dt;
  }
  spieler.durst = begrenzen(spieler.durst, 0, EINSTELLUNGEN.durstMax);

  /* --- Energie --- */
  let verlust = EINSTELLUNGEN.energieVerlustProSekunde * gebiet.hitzeFaktor;
  if (sprintet) verlust += EINSTELLUNGEN.sprintVerlustProSekunde;
  if (!schwebt) verlust += gebiet.lavaSchaden;
  if (spieler.durst <= 0) verlust += EINSTELLUNGEN.schadenBeiDurst;   // verdurstet langsam
  spieler.energie -= verlust * dt;

  if (spieler.unverwundbar > 0) spieler.unverwundbar -= dt;

  /* --- Meteoriteneinschlag --- */
  const einschlag = meteoritenSchaden(spieler);
  if (einschlag > 0 && !istGeschuetzt(spieler)) {
    spieler.energie -= einschlag * (1 - f.panzer);
    spieler.unverwundbar = EINSTELLUNGEN.unverwundbarSekunden;
    meldungZeigen('Getroffen!', 1.0);
  }

  // Hinweis beim Betreten eines neuen Gebiets
  if (gebiet !== letztesGebiet) {
    letztesGebiet = gebiet;
    meldungZeigen(gebiet.name + ' – ' + gebiet.hinweis, 2.5);
  }

  if (spieler.energie <= 0) spielVerloren();
}

// Fische schwimmen gemächlich im Wasser umher und bleiben darin.
function fischeAktualisieren(dt) {
  for (const fi of fische) {
    fi.rest -= dt;
    if (fi.rest <= 0) {
      fi.richtungX = zufall(-1, 1);
      fi.richtungY = zufall(-1, 1);
      fi.rest = zufall(1, 3);
    }

    const neuX = fi.x + fi.richtungX * EINSTELLUNGEN.fischTempo * dt;
    const neuY = fi.y + fi.richtungY * EINSTELLUNGEN.fischTempo * dt;

    // Nur bewegen, solange es Wasser bleibt - sonst umdrehen
    if (istWasser(neuX, neuY)) {
      fi.x = neuX;
      fi.y = neuY;
      if (Math.abs(fi.richtungX) > 0.01) fi.blickRichtung = fi.richtungX > 0 ? 1 : -1;
    } else {
      fi.richtungX = -fi.richtungX;
      fi.richtungY = -fi.richtungY;
    }
  }
}

function kreaturenAktualisieren(dt) {
  const meineMacht = fressMacht();
  const meinTempo = form().tempo;
  // Nachts bemerken sie dich später, und wer sich versteckt, wird gar nicht gesehen
  const reichweite = EINSTELLUNGEN.sichtweite * sichtweiteFaktor();
  const unsichtbar = istVersteckt(spieler);

  for (const k of kreaturen) {
    const daten = KREATUREN[k.art];
    const istBeute = daten.macht <= meineMacht;
    const entfernung = abstand(k, spieler);

    let zielX, zielY, tempo;

    if (!unsichtbar && entfernung < reichweite && entfernung > 0.1) {
      const vorzeichen = istBeute ? -1 : 1;   // fliehen oder jagen
      zielX = ((spieler.x - k.x) / entfernung) * vorzeichen;
      zielY = ((spieler.y - k.y) / entfernung) * vorzeichen;
      tempo = istBeute
        ? meinTempo * EINSTELLUNGEN.beuteFluchtTempo
        : meinTempo * EINSTELLUNGEN.jaegerJagdTempo * jaegerTempoFaktor();
    } else {
      k.schlenderRest -= dt;
      if (k.schlenderRest <= 0) {
        k.schlenderX = zufall(-1, 1);
        k.schlenderY = zufall(-1, 1);
        k.schlenderRest = zufall(1, 3);
      }
      zielX = k.schlenderX;
      zielY = k.schlenderY;
      tempo = daten.tempo * 0.35;
    }

    const neuX = begrenzen(k.x + zielX * tempo * dt, 20, WELT.breite - 20);
    const neuY = begrenzen(k.y + zielY * tempo * dt, 20, WELT.hoehe - 20);

    // Die meisten Dinos gehen nicht ins Wasser. Deshalb ist ein Fluss
    // ein guter Fluchtweg - nur der Kammjäger folgt dir hinein.
    if (daten.meidetWasser && istWasser(neuX, neuY)) {
      k.schlenderX = -k.schlenderX;
      k.schlenderY = -k.schlenderY;
      continue;                       // bleibt am Ufer stehen
    }

    k.x = neuX;
    k.y = neuY;
    if (Math.abs(zielX) > 0.01) k.blickRichtung = zielX > 0 ? 1 : -1;
  }
}

function zusammenstoesse() {
  const f = form();
  const meinRadius = f.groesse / 2;
  const gebiet = gebietAn(spieler.x, spieler.y);

  // Pflanzen fressen
  for (let i = pflanzen.length - 1; i >= 0; i--) {
    if (abstand(pflanzen[i], spieler) < meinRadius + 16) {
      pflanzen.splice(i, 1);
      pflanzen.push(neuePflanze(500));
      energieGeben(EINSTELLUNGEN.pflanzeEnergie);
      epGeben(EINSTELLUNGEN.pflanzeEp * gebiet.epBonus);
    }
  }

  // Fische fressen (nur erreichbar, wo Wasser ist)
  for (let i = fische.length - 1; i >= 0; i--) {
    if (abstand(fische[i], spieler) < meinRadius + 14) {
      fische.splice(i, 1);
      fische.push(neuerFisch());
      energieGeben(EINSTELLUNGEN.fischEnergie);
      epGeben(EINSTELLUNGEN.fischEp * gebiet.epBonus);
    }
  }

  // Andere Dinos
  const meineMacht = fressMacht();
  for (let i = 0; i < kreaturen.length; i++) {
    const k = kreaturen[i];
    const daten = KREATUREN[k.art];
    if (abstand(k, spieler) > meinRadius + daten.groesse / 2 - 6) continue;

    if (daten.macht <= meineMacht) {
      energieGeben(18 + daten.macht * 7);
      epGeben((8 + daten.macht * 9) * gebiet.epBonus);
      kreaturen[i] = neueKreatur(400);
    } else if (spieler.unverwundbar <= 0 && !istGeschuetzt(spieler)) {
      // Der Panzer fängt einen Teil des Schadens ab
      spieler.energie -= EINSTELLUNGEN.schadenDurchJaeger * (1 - f.panzer);
      spieler.unverwundbar = EINSTELLUNGEN.unverwundbarSekunden;
      const weg = Math.max(1, abstand(k, spieler));
      spieler.x = begrenzen(spieler.x + ((spieler.x - k.x) / weg) * 90, 20, WELT.breite - 20);
      spieler.y = begrenzen(spieler.y + ((spieler.y - k.y) / weg) * 90, 20, WELT.hoehe - 20);
      meldungZeigen('Aua!', 0.8);
      if (spieler.energie <= 0) { spielVerloren(); return; }
    }
  }
}

function energieGeben(menge) {
  spieler.energie = Math.min(form().maxEnergie, spieler.energie + menge);
}

function epGeben(menge) {
  spieler.ep += menge;
  const ziel = form().epZiel;
  if (ziel !== null && spieler.ep >= ziel) evolutionAnbieten();
}

/* ---------- Evolution ---------- */

const evolutionFenster = document.getElementById('evolution');
const evolutionKarten  = document.getElementById('evolution-karten');

function evolutionAnbieten() {
  const moeglich = form().naechste;
  if (moeglich.length === 0) return;

  if (moeglich.length === 1) {
    formSetzen(moeglich[0]);
    return;
  }

  // Mehrere Wege: Spiel anhalten und den Spieler wählen lassen
  spielLaeuft = false;
  evolutionKarten.innerHTML = '';

  const jetzt = form();
  for (const id of moeglich) {
    const neu = FORMEN[id];
    const karte = document.createElement('div');
    karte.className = 'karte';
    karte.innerHTML =
      '<h3>' + neu.name + '</h3>' +
      '<div class="text">' + neu.beschreibung + '</div>' +
      '<ul>' +
        zeile('Größe',  neu.groesse,    jetzt.groesse,    28, 92) +
        zeile('Tempo',  neu.tempo,      jetzt.tempo,      170, 285) +
        zeile('Bauch',  neu.maxEnergie, jetzt.maxEnergie, 80, 220) +
        zeile('Panzer', neu.panzer,     jetzt.panzer,     0, 0.6) +
      '</ul>';
    karte.addEventListener('click', () => {
      formSetzen(id);
      evolutionFenster.classList.add('versteckt');
      spielLaeuft = true;
    });
    evolutionKarten.appendChild(karte);
  }

  evolutionFenster.classList.remove('versteckt');
}

// Eine Zeile auf der Auswahlkarte: Sternchen für den Wert,
// dazu ein Pfeil, ob es besser oder schlechter wird als bisher.
function zeile(bezeichnung, wert, wertBisher, min, max) {
  const anteil = begrenzen((wert - min) / (max - min), 0, 1);
  const volle = Math.max(1, Math.round(anteil * 5));   // nie ganz leer anzeigen
  const sterne = '★'.repeat(volle) + '☆'.repeat(5 - volle);

  let pfeil = '';
  if (wert > wertBisher)      pfeil = ' <span class="hoch">▲</span>';
  else if (wert < wertBisher) pfeil = ' <span class="runter">▼</span>';

  return '<li>' + bezeichnung + ': <b>' + sterne + '</b>' + pfeil + '</li>';
}

function formSetzen(id) {
  spieler.form = id;
  spieler.ep = 0;                        // für die nächste Stufe wird neu gesammelt
  spieler.energie = FORMEN[id].maxEnergie;
  const neu = FORMEN[id];
  if (neu.epZiel === null) {
    meldungZeigen('ENDFORM ERREICHT: ' + neu.name.toUpperCase(), 3.5);
  } else {
    meldungZeigen('EVOLUTION: ' + neu.name, 2);
  }
}

/* ---------- Was bei einem Ereignis passiert ---------- */

// Wird von ereignisse.js aufgerufen, sobald ein Ereignis beginnt.
function ereignisBeginnt(id, daten) {
  meldungZeigen(daten.text, 3.5);
  if (id === 'herdenzug') herdeAnlocken();
  if (id === 'bluete') pflanzenSpriessen();
}

// Eine Herde harmloser Dinos zieht in deiner Nähe vorbei. Es werden
// vorhandene Dinos versetzt, damit nicht immer mehr auf der Karte sind.
function herdeAnlocken() {
  const schwach = KREATUR_FORMEN[begrenzen(fressMacht() - 1, 0, KREATUR_FORMEN.length - 1)];

  for (let i = 0; i < 26; i++) {
    const winkel = zufall(0, Math.PI * 2);
    const weite = zufall(240, 640);
    const x = begrenzen(spieler.x + Math.cos(winkel) * weite, 40, WELT.breite - 40);
    const y = begrenzen(spieler.y + Math.sin(winkel) * weite, 40, WELT.hoehe - 40);
    if (istWasser(x, y)) continue;

    kreaturen[ganzzahl(0, kreaturen.length - 1)] = {
      x: x, y: y, art: schwach,
      blickRichtung: 1,
      schlenderX: zufall(-1, 1), schlenderY: zufall(-1, 1),
      schlenderRest: zufall(1, 3),
    };
  }
}

// Rund um den Spieler wachsen auf einen Schlag viele Pflanzen nach.
function pflanzenSpriessen() {
  for (let i = 0; i < 110; i++) {
    const winkel = zufall(0, Math.PI * 2);
    const weite = zufall(80, 700);
    const x = begrenzen(spieler.x + Math.cos(winkel) * weite, 40, WELT.breite - 40);
    const y = begrenzen(spieler.y + Math.sin(winkel) * weite, 40, WELT.hoehe - 40);
    if (istWasser(x, y)) continue;
    pflanzen[ganzzahl(0, pflanzen.length - 1)] = { x: x, y: y };
  }
}

function meldungZeigen(text, sekunden) {
  meldung = text;
  meldungZeit = sekunden;
}

/* ---------- 5. ZEICHNEN ---------- */

function leinwandAnpassen() {
  leinwand.width = window.innerWidth;
  leinwand.height = window.innerHeight;
}
window.addEventListener('resize', leinwandAnpassen);

// Wie viel Welt gerade auf den Bildschirm passt (hängt vom Zoom ab).
function sichtBreite() { return leinwand.width / kamera.zoom; }
function sichtHoehe()  { return leinwand.height / kamera.zoom; }

function kameraFolgen(dt) {
  // Zoom so wählen, dass der eigene Dino immer gut zu erkennen ist.
  const gewuenscht = begrenzen(
    EINSTELLUNGEN.zielGroesseAufSchirm / form().groesse,
    EINSTELLUNGEN.zoomMin, EINSTELLUNGEN.zoomMax);
  // Nicht springen, sondern weich nachziehen
  kamera.zoom += (gewuenscht - kamera.zoom) * Math.min(1, EINSTELLUNGEN.zoomTempo * dt);

  kamera.x = begrenzen(spieler.x - sichtBreite() / 2, 0, Math.max(0, WELT.breite - sichtBreite()));
  kamera.y = begrenzen(spieler.y - sichtHoehe() / 2, 0, Math.max(0, WELT.hoehe - sichtHoehe()));
}

// Ab hier wird in Weltkoordinaten gemalt - die Kamera erledigt
// Verschieben und Zoomen für uns.
function kameraAnlegen() {
  ctx.setTransform(kamera.zoom, 0, 0, kamera.zoom, -kamera.x * kamera.zoom, -kamera.y * kamera.zoom);
}
// Zurück zu Bildschirmkoordinaten (für Minikarte und Meldungen).
function kameraAufheben() { ctx.setTransform(1, 0, 0, 1, 0, 0); }

// Ist dieser Punkt gerade auf dem Bildschirm? Spart Rechenzeit.
function sichtbar(x, y, rand) {
  return x > kamera.x - rand && x < kamera.x + sichtBreite() + rand &&
         y > kamera.y - rand && y < kamera.y + sichtHoehe() + rand;
}

function bodenMalen() {
  const kachel = 128;
  const vonX = Math.floor(kamera.x / kachel) * kachel;
  const vonY = Math.floor(kamera.y / kachel) * kachel;
  const bisX = kamera.x + sichtBreite() + kachel;
  const bisY = kamera.y + sichtHoehe() + kachel;

  for (let x = vonX; x < bisX; x += kachel) {
    for (let y = vonY; y < bisY; y += kachel) {
      const gebiet = gebietAn(x + kachel / 2, y + kachel / 2);
      const bild = bilder[gebiet.bodenBild];
      if (bild) {
        // +1 Pixel, damit zwischen den Kacheln keine feinen Linien aufblitzen
        ctx.drawImage(bild, x, y, kachel + 1, kachel + 1);
      } else {
        const hell = ((x / kachel) + (y / kachel)) % 2 === 0;
        ctx.fillStyle = hell ? gebiet.farbeA : gebiet.farbeB;
        ctx.fillRect(x, y, kachel + 1, kachel + 1);
      }
    }
  }
}

function figurMalen(name, welt, groesse, blickRichtung, ersatzFarbe) {
  ctx.save();
  ctx.translate(welt.x, welt.y);
  if (blickRichtung < 0) ctx.scale(-1, 1);
  bildMalen(ctx, name, 0, 0, groesse, ersatzFarbe);
  ctx.restore();
}

function schattenMalen(f, groesse) {
  ctx.fillStyle = 'rgba(0,0,0,.28)';
  ctx.beginPath();
  ctx.ellipse(f.x, f.y + groesse * 0.42, groesse * 0.36, groesse * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
}

function weltMalen() {
  kameraAnlegen();
  bodenMalen();
  wasserMalen(ctx, sichtbar, spielzeit);

  ctx.strokeStyle = 'rgba(0,0,0,.5)';
  ctx.lineWidth = 8;
  ctx.strokeRect(0, 0, WELT.breite, WELT.hoehe);

  for (const f of felsen) {
    if (sichtbar(f.x, f.y, 120)) figurMalen('fels', f, f.groesse, 1, '#6b6b63');
  }
  for (const p of pflanzen) {
    if (sichtbar(p.x, p.y, 60)) figurMalen('pflanze', p, 34, 1, '#5ec24a');
  }
  for (const fi of fische) {
    if (sichtbar(fi.x, fi.y, 40)) figurMalen('fisch', fi, 26, fi.blickRichtung, '#e8c14a');
  }

  // Alle Figuren nach Tiefe sortieren: weiter unten = weiter vorn
  const nahe = kreaturen.filter((k) => sichtbar(k.x, k.y, 140));
  const figuren = nahe.concat([spieler]);
  figuren.sort((a, b) => a.y - b.y);

  const meineMacht = fressMacht();

  for (const fig of figuren) {
    const istSpieler = (fig === spieler);
    const daten = istSpieler ? form() : KREATUREN[fig.art];

    if (istSpieler && spieler.unverwundbar > 0 &&
        Math.floor(spieler.unverwundbar * 10) % 2 === 0) {
      continue;   // blinkt nach einem Treffer
    }

    schattenMalen(fig, daten.groesse);

    // Läuft gerade eine Fähigkeit? Dann leuchtet ein Ring um den Dino.
    if (istSpieler && spieler.faehigkeitAktiv > 0) {
      const f = aktuelleFaehigkeit(spieler);
      ctx.strokeStyle = f.farbe;
      ctx.globalAlpha = 0.5 + 0.4 * Math.sin(spielzeit * 12);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(fig.x, fig.y, daten.groesse * 0.7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const bildName = istSpieler ? 'dino_' + spieler.form : fig.art;
    figurMalen(bildName, fig, daten.groesse, fig.blickRichtung, daten.farbe);

    if (!istSpieler) {
      // Zeichen über dem Kopf: Beute oder Gefahr? Gegen den Zoom
      // ausgeglichen, damit es immer gleich groß bleibt.
      const gefaehrlich = daten.macht > meineMacht;
      ctx.save();
      ctx.translate(fig.x, fig.y - daten.groesse * 0.6);
      ctx.scale(1 / kamera.zoom, 1 / kamera.zoom);
      ctx.fillStyle = gefaehrlich ? '#ff5a4a' : '#8ef07a';
      ctx.font = 'bold 18px Verdana';
      ctx.textAlign = 'center';
      ctx.fillText(gefaehrlich ? '!' : '\u2022', 0, 0);
      ctx.restore();
    }
  }

  meteoritenMalen(ctx, sichtbar);

  kameraAufheben();
  nachtSchleierMalen(ctx, leinwand.width, leinwand.height);
  minikarteMalen();

  if (meldung && meldungZeit > 0) {
    ctx.textAlign = 'center';
    ctx.font = 'bold 38px Trebuchet MS';
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fillText(meldung, leinwand.width / 2 + 3, leinwand.height * 0.28 + 3);
    ctx.fillStyle = '#ffe98a';
    ctx.fillText(meldung, leinwand.width / 2, leinwand.height * 0.28);
  }
}

// Das Wasser der Übersichtskarte wird einmal pro Runde vorgezeichnet.
// Es jedes Bild neu zu malen wäre bei hunderten Kreisen Verschwendung.
let minikarteWasserBild = null;

function minikarteWasserVorbereiten(breite, hoehe) {
  minikarteWasserBild = document.createElement('canvas');
  minikarteWasserBild.width = Math.ceil(breite);
  minikarteWasserBild.height = Math.ceil(hoehe);
  const mctx = minikarteWasserBild.getContext('2d');
  const skalaX = breite / WELT.breite;
  const skalaY = hoehe / WELT.hoehe;

  mctx.fillStyle = WASSER.farbeTief;
  for (const k of wasserKreise) {
    mctx.beginPath();
    mctx.arc(k.x * skalaX, k.y * skalaY, Math.max(0.8, k.r * skalaX), 0, Math.PI * 2);
    mctx.fill();
  }
}

// Kleine Übersichtskarte unten rechts - bei dieser Weltgröße
// verliert man sonst schnell die Orientierung.
function minikarteMalen() {
  const breite = 170;
  const hoehe = breite * (WELT.hoehe / WELT.breite);
  const links = leinwand.width - breite - 18;
  const oben  = leinwand.height - hoehe - 18;
  const skalaX = breite / WELT.breite;
  const skalaY = hoehe / WELT.hoehe;

  for (const gebiet of [GEBIETE.wald, GEBIETE.wueste, GEBIETE.sumpf, GEBIETE.vulkan]) {
    const rechts = (gebiet === GEBIETE.wueste || gebiet === GEBIETE.vulkan);
    const unten  = (gebiet === GEBIETE.sumpf  || gebiet === GEBIETE.vulkan);
    ctx.fillStyle = gebiet.farbeA;
    ctx.fillRect(links + (rechts ? breite / 2 : 0), oben + (unten ? hoehe / 2 : 0),
                 breite / 2, hoehe / 2);
  }

  if (!minikarteWasserBild) minikarteWasserVorbereiten(breite, hoehe);
  ctx.drawImage(minikarteWasserBild, links, oben);

  ctx.strokeStyle = 'rgba(255,255,255,.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(links, oben, breite, hoehe);

  // Gefährliche Dinos als rote Punkte
  const meineMacht = fressMacht();
  for (const k of kreaturen) {
    if (KREATUREN[k.art].macht <= meineMacht) continue;
    ctx.fillStyle = 'rgba(255,90,74,.75)';
    ctx.fillRect(links + k.x * skalaX - 1, oben + k.y * skalaY - 1, 3, 3);
  }

  ctx.fillStyle = '#ffe98a';
  ctx.beginPath();
  ctx.arc(links + spieler.x * skalaX, oben + spieler.y * skalaY, 4, 0, Math.PI * 2);
  ctx.fill();
}

/* ---------- Anzeige oben links ---------- */

const hudStufe   = document.getElementById('hud-stufe');
const hudEnergie = document.getElementById('hud-energie');
const hudEp      = document.getElementById('hud-ep');
const hudZeit      = document.getElementById('hud-zeit');
const hudGebiet    = document.getElementById('hud-gebiet');
const hudDurst     = document.getElementById('hud-durst');
const hudTageszeit = document.getElementById('hud-tageszeit');
const hudEreignis  = document.getElementById('hud-ereignis');

const kastenFaehigkeit = document.getElementById('faehigkeit');
const faehigkeitName   = document.getElementById('faehigkeit-name');
const faehigkeitKurz   = document.getElementById('faehigkeit-kurz');
const faehigkeitFuell  = document.getElementById('faehigkeit-fuellung');

function hudAktualisieren() {
  const f = form();
  hudStufe.textContent = f.name;
  hudGebiet.textContent = gebietAn(spieler.x, spieler.y).name;

  hudEnergie.style.width = begrenzen(spieler.energie / f.maxEnergie, 0, 1) * 100 + '%';
  hudDurst.style.width = begrenzen(spieler.durst / EINSTELLUNGEN.durstMax, 0, 1) * 100 + '%';
  hudEp.style.width = (f.epZiel === null)
    ? '100%'
    : begrenzen(spieler.ep / f.epZiel, 0, 1) * 100 + '%';

  const minuten = Math.floor(spielzeit / 60);
  const sekunden = Math.floor(spielzeit % 60);
  hudZeit.textContent = minuten + ':' + String(sekunden).padStart(2, '0');
  hudTageszeit.textContent = tageszeitName();

  const laufendes = ereignisName();
  hudEreignis.textContent = laufendes || '';
  hudEreignis.classList.toggle('versteckt', laufendes === null);

  faehigkeitAnzeigen();
}

// Der Kasten unten in der Mitte: Name der Fähigkeit und wie weit
// sie schon wieder aufgeladen ist.
function faehigkeitAnzeigen() {
  const f = aktuelleFaehigkeit(spieler);
  if (!f) { kastenFaehigkeit.classList.add('versteckt'); return; }

  kastenFaehigkeit.classList.remove('versteckt');
  faehigkeitName.textContent = f.name;
  faehigkeitKurz.textContent = f.kurz;

  const aktiv = spieler.faehigkeitAktiv > 0;
  const laedt = !aktiv && spieler.faehigkeitPause > 0;

  kastenFaehigkeit.classList.toggle('aktiv', aktiv);
  kastenFaehigkeit.classList.toggle('laedt', laedt);

  let anteil = 1;
  if (aktiv) anteil = spieler.faehigkeitAktiv / f.dauer;
  else if (laedt) anteil = 1 - spieler.faehigkeitPause / (f.dauer + f.abklingzeit);
  faehigkeitFuell.style.width = begrenzen(anteil, 0, 1) * 100 + '%';
}

/* ---------- Start- / Game-Over-Fenster ---------- */

const overlay      = document.getElementById('overlay');
const overlayTitel = document.getElementById('overlay-titel');
const overlayText  = document.getElementById('overlay-text');
const overlayHilfe = document.getElementById('overlay-hilfe');
const overlayKnopf = document.getElementById('overlay-knopf');

overlayKnopf.addEventListener('click', spielStarten);

function spielVerloren() {
  spielLaeuft = false;
  const minuten = Math.floor(spielzeit / 60);
  const sekunden = Math.floor(spielzeit % 60);

  overlayTitel.textContent = 'Game Over';
  overlayText.innerHTML =
    'Dein Dino war ein <b>' + form().name + '</b>.<br>' +
    'Überlebt: <b>' + minuten + ':' + String(sekunden).padStart(2, '0') + '</b> Minuten';
  overlayHilfe.style.display = 'none';
  overlayKnopf.textContent = 'Nochmal spielen';
  overlay.classList.remove('versteckt');
}

/* ---------- 6. HAUPTSCHLEIFE ---------- */

let letzteZeit = 0;

function schleife(jetzt) {
  // dt = vergangene Sekunden seit dem letzten Bild.
  // Damit läuft das Spiel auf schnellen und langsamen PCs gleich schnell.
  const dt = Math.min((jetzt - letzteZeit) / 1000, 0.05);
  letzteZeit = jetzt;

  if (spielLaeuft) {
    spielzeit += dt;
    if (meldungZeit > 0) meldungZeit -= dt;
    ereignisseAktualisieren(dt, spieler, ereignisBeginnt);
    spielerAktualisieren(dt);
    kreaturenAktualisieren(dt);
    fischeAktualisieren(dt);
    zusammenstoesse();
    kameraFolgen(dt);
    hudAktualisieren();
  }

  ctx.clearRect(0, 0, leinwand.width, leinwand.height);
  if (spieler) weltMalen();

  requestAnimationFrame(schleife);
}

/* ---------- Los geht's ---------- */

leinwandAnpassen();
bilderLaden(() => {
  spielStarten();
  spielLaeuft = false;                      // Startbildschirm zeigen
  overlay.classList.remove('versteckt');
  requestAnimationFrame(schleife);
});
