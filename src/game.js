/* ============================================================
   DINO EVOLUTION – Spiellogik
   ------------------------------------------------------------
   Aufbau dieser Datei:
     1. Einstellungen  – alle Zahlen zum Ausprobieren
     2. Spielzustand   – was gerade auf der Karte ist
     3. Steuerung      – Tastatur
     4. Logik          – bewegen, fressen, evolvieren
     5. Zeichnen       – alles auf den Bildschirm malen
     6. Hauptschleife  – läuft ca. 60x pro Sekunde
   ============================================================ */

/* ---------- 1. EINSTELLUNGEN ---------- */

const WELT = { breite: 2600, hoehe: 2000 };

// Die fünf Evolutionsstufen. groesse = wie groß der Dino gemalt wird.
const STUFEN = [
  { name: 'Schlüpfling', groesse: 28, tempo: 175, epZiel: 25,  farbe: '#8fd96b' },
  { name: 'Jungtier',    groesse: 40, tempo: 195, epZiel: 75,  farbe: '#5fbf5a' },
  { name: 'Jäger',       groesse: 54, tempo: 210, epZiel: 160, farbe: '#3f9e6a' },
  { name: 'Raptor',      groesse: 68, tempo: 228, epZiel: 300, farbe: '#c98a3c' },
  { name: 'T-Rex',       groesse: 92, tempo: 242, epZiel: null, farbe: '#b8503c' },
];

const EINSTELLUNGEN = {
  energieMax: 100,
  energieVerlustProSekunde: 2.0,   // normaler Hunger
  sprintVerlustProSekunde: 6.0,    // zusätzlich beim Sprinten
  sprintTempoFaktor: 1.55,

  anzahlPflanzen: 45,
  anzahlKreaturen: 16,
  anzahlFelsen: 22,

  pflanzeEnergie: 10,
  pflanzeEp: 4,

  schadenDurchJaeger: 28,
  unverwundbarSekunden: 1.2,

  beuteFluchtTempo: 0.85,   // Beute ist etwas langsamer als du -> einholbar
  jaegerJagdTempo: 0.92,    // Jäger sind etwas langsamer als du -> entkommbar
  sichtweite: 320,          // ab hier reagieren andere Dinos auf dich
};

/* ---------- 2. SPIELZUSTAND ---------- */

const leinwand = document.getElementById('spielfeld');
const ctx = leinwand.getContext('2d');

let spieler, pflanzen, kreaturen, felsen;
let spielLaeuft = false;
let spielzeit = 0;
let meldung = null;          // kurzer Text mitten im Bild, z.B. "EVOLUTION!"
let meldungZeit = 0;

const kamera = { x: 0, y: 0 };

function zufall(min, max) { return min + Math.random() * (max - min); }
function ganzzahl(min, max) { return Math.floor(zufall(min, max + 1)); }
function begrenzen(wert, min, max) { return Math.max(min, Math.min(max, wert)); }
function abstand(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

// Sucht eine Position, die weit genug vom Spieler entfernt ist.
function freiePosition(mindestAbstand) {
  for (let versuch = 0; versuch < 40; versuch++) {
    const punkt = { x: zufall(60, WELT.breite - 60), y: zufall(60, WELT.hoehe - 60) };
    if (!spieler || abstand(punkt, spieler) > mindestAbstand) return punkt;
  }
  return { x: zufall(60, WELT.breite - 60), y: zufall(60, WELT.hoehe - 60) };
}

function neueKreatur(stufe) {
  const pos = freiePosition(520);
  return {
    x: pos.x,
    y: pos.y,
    stufe: stufe,
    blickRichtung: 1,
    // Beute läuft ohne Grund umher – diese Richtung wechselt ab und zu
    schlenderX: zufall(-1, 1),
    schlenderY: zufall(-1, 1),
    schlenderRest: zufall(1, 3),
  };
}

// Baut eine komplett neue Runde auf.
function spielStarten() {
  spieler = {
    x: WELT.breite / 2,
    y: WELT.hoehe / 2,
    stufe: 0,
    ep: 0,
    energie: EINSTELLUNGEN.energieMax,
    blickRichtung: 1,
    unverwundbar: 0,
  };

  pflanzen = [];
  for (let i = 0; i < EINSTELLUNGEN.anzahlPflanzen; i++) {
    pflanzen.push(freiePosition(120));
  }

  kreaturen = [];
  for (let i = 0; i < EINSTELLUNGEN.anzahlKreaturen; i++) {
    kreaturen.push(neueKreatur(ganzzahl(0, 2)));
  }

  felsen = [];
  for (let i = 0; i < EINSTELLUNGEN.anzahlFelsen; i++) {
    const pos = freiePosition(200);
    felsen.push({ x: pos.x, y: pos.y, groesse: zufall(50, 110) });
  }

  spielzeit = 0;
  meldung = null;
  spielLaeuft = true;
  overlayVerstecken();
}

/* ---------- 3. STEUERUNG ---------- */

const tasten = {};
window.addEventListener('keydown', (e) => {
  tasten[e.key.toLowerCase()] = true;
  // Leertaste/Enter startet ebenfalls, wenn das Overlay sichtbar ist
  if (!spielLaeuft && (e.key === ' ' || e.key === 'Enter')) spielStarten();
});
window.addEventListener('keyup', (e) => { tasten[e.key.toLowerCase()] = false; });

// Liest die Tastatur aus und gibt eine Richtung zurück (Länge max. 1).
function eingabeRichtung() {
  let x = 0, y = 0;
  if (tasten['a'] || tasten['arrowleft'])  x -= 1;
  if (tasten['d'] || tasten['arrowright']) x += 1;
  if (tasten['w'] || tasten['arrowup'])    y -= 1;
  if (tasten['s'] || tasten['arrowdown'])  y += 1;

  const laenge = Math.hypot(x, y);
  if (laenge > 0) { x /= laenge; y /= laenge; }   // schräg ist sonst schneller
  return { x, y };
}

/* ---------- 4. LOGIK ---------- */

function spielerAktualisieren(dt) {
  const stufe = STUFEN[spieler.stufe];
  const richtung = eingabeRichtung();
  const sprintet = (tasten['shift'] || tasten['shiftleft']) && spieler.energie > 5
                   && (richtung.x !== 0 || richtung.y !== 0);

  const tempo = stufe.tempo * (sprintet ? EINSTELLUNGEN.sprintTempoFaktor : 1);
  spieler.x = begrenzen(spieler.x + richtung.x * tempo * dt, 20, WELT.breite - 20);
  spieler.y = begrenzen(spieler.y + richtung.y * tempo * dt, 20, WELT.hoehe - 20);

  if (richtung.x !== 0) spieler.blickRichtung = richtung.x > 0 ? 1 : -1;

  // Hunger
  let verlust = EINSTELLUNGEN.energieVerlustProSekunde;
  if (sprintet) verlust += EINSTELLUNGEN.sprintVerlustProSekunde;
  spieler.energie -= verlust * dt;

  if (spieler.unverwundbar > 0) spieler.unverwundbar -= dt;
  if (spieler.energie <= 0) spielVerloren();
}

function kreaturenAktualisieren(dt) {
  const spielerStufe = STUFEN[spieler.stufe];

  for (const k of kreaturen) {
    const kStufe = STUFEN[k.stufe];
    const istBeute = k.stufe <= spieler.stufe;
    const entfernung = abstand(k, spieler);

    let zielX = 0, zielY = 0, tempo;

    if (entfernung < EINSTELLUNGEN.sichtweite) {
      // Richtung vom Spieler weg (Beute) oder zum Spieler hin (Jäger)
      const vorzeichen = istBeute ? -1 : 1;
      zielX = ((spieler.x - k.x) / entfernung) * vorzeichen;
      zielY = ((spieler.y - k.y) / entfernung) * vorzeichen;
      tempo = istBeute
        ? spielerStufe.tempo * EINSTELLUNGEN.beuteFluchtTempo
        : spielerStufe.tempo * EINSTELLUNGEN.jaegerJagdTempo;
    } else {
      // Niemand in der Nähe: gemütlich umherlaufen
      k.schlenderRest -= dt;
      if (k.schlenderRest <= 0) {
        k.schlenderX = zufall(-1, 1);
        k.schlenderY = zufall(-1, 1);
        k.schlenderRest = zufall(1, 3);
      }
      zielX = k.schlenderX;
      zielY = k.schlenderY;
      tempo = kStufe.tempo * 0.35;
    }

    k.x = begrenzen(k.x + zielX * tempo * dt, 20, WELT.breite - 20);
    k.y = begrenzen(k.y + zielY * tempo * dt, 20, WELT.hoehe - 20);
    if (Math.abs(zielX) > 0.01) k.blickRichtung = zielX > 0 ? 1 : -1;
  }
}

function zusammenstoesse() {
  const spielerRadius = STUFEN[spieler.stufe].groesse / 2;

  // Pflanzen fressen
  for (let i = pflanzen.length - 1; i >= 0; i--) {
    if (abstand(pflanzen[i], spieler) < spielerRadius + 16) {
      pflanzen.splice(i, 1);
      pflanzen.push(freiePosition(400));          // wächst woanders nach
      energieGeben(EINSTELLUNGEN.pflanzeEnergie);
      epGeben(EINSTELLUNGEN.pflanzeEp);
    }
  }

  // Andere Dinos: fressen oder gefressen werden
  for (let i = 0; i < kreaturen.length; i++) {
    const k = kreaturen[i];
    const kRadius = STUFEN[k.stufe].groesse / 2;
    if (abstand(k, spieler) > spielerRadius + kRadius - 6) continue;

    if (k.stufe <= spieler.stufe) {
      // Beute gefressen
      energieGeben(18 + k.stufe * 7);
      epGeben(8 + k.stufe * 9);
      kreaturen[i] = neueKreatur(ganzzahl(0, Math.min(4, spieler.stufe + 2)));
    } else if (spieler.unverwundbar <= 0) {
      // Von einem größeren Dino erwischt
      spieler.energie -= EINSTELLUNGEN.schadenDurchJaeger;
      spieler.unverwundbar = EINSTELLUNGEN.unverwundbarSekunden;
      // Rückstoß, damit man nicht sofort erneut getroffen wird
      const weg = Math.max(1, abstand(k, spieler));
      spieler.x = begrenzen(spieler.x + ((spieler.x - k.x) / weg) * 90, 20, WELT.breite - 20);
      spieler.y = begrenzen(spieler.y + ((spieler.y - k.y) / weg) * 90, 20, WELT.hoehe - 20);
      meldungZeigen('Aua!', 0.8);
      if (spieler.energie <= 0) spielVerloren();
    }
  }
}

function energieGeben(menge) {
  spieler.energie = Math.min(EINSTELLUNGEN.energieMax, spieler.energie + menge);
}

function epGeben(menge) {
  spieler.ep += menge;
  const ziel = STUFEN[spieler.stufe].epZiel;
  if (ziel !== null && spieler.ep >= ziel) evolvieren();
}

function evolvieren() {
  spieler.stufe++;
  spieler.energie = EINSTELLUNGEN.energieMax;
  const name = STUFEN[spieler.stufe].name;
  if (spieler.stufe === STUFEN.length - 1) {
    meldungZeigen('DU BIST EIN T-REX!', 3);
  } else {
    meldungZeigen('EVOLUTION: ' + name, 2);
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

function kameraFolgen() {
  kamera.x = begrenzen(spieler.x - leinwand.width / 2, 0, Math.max(0, WELT.breite - leinwand.width));
  kamera.y = begrenzen(spieler.y - leinwand.height / 2, 0, Math.max(0, WELT.hoehe - leinwand.height));
}

function bodenMalen() {
  const kachel = 128;
  const vonX = Math.floor(kamera.x / kachel) * kachel;
  const vonY = Math.floor(kamera.y / kachel) * kachel;

  for (let x = vonX; x < kamera.x + leinwand.width + kachel; x += kachel) {
    for (let y = vonY; y < kamera.y + leinwand.height + kachel; y += kachel) {
      if (bilder.boden) {
        ctx.drawImage(bilder.boden, x - kamera.x, y - kamera.y, kachel, kachel);
      } else {
        // Platzhalter: leichtes Schachbrett aus zwei Grüntönen
        const hell = ((x / kachel) + (y / kachel)) % 2 === 0;
        ctx.fillStyle = hell ? '#33502e' : '#2d4728';
        ctx.fillRect(x - kamera.x, y - kamera.y, kachel, kachel);
      }
    }
  }
}

// Malt ein Bild, das bei Blickrichtung -1 gespiegelt wird.
function figurMalen(name, welt, groesse, blickRichtung, ersatzFarbe) {
  const bildX = welt.x - kamera.x;
  const bildY = welt.y - kamera.y;

  ctx.save();
  ctx.translate(bildX, bildY);
  if (blickRichtung < 0) ctx.scale(-1, 1);
  bildMalen(ctx, name, 0, 0, groesse, ersatzFarbe);
  ctx.restore();
}

function weltMalen() {
  bodenMalen();

  // Weltrand sichtbar machen
  ctx.strokeStyle = 'rgba(0,0,0,.5)';
  ctx.lineWidth = 8;
  ctx.strokeRect(-kamera.x, -kamera.y, WELT.breite, WELT.hoehe);

  for (const f of felsen) {
    figurMalen('fels', f, f.groesse, 1, '#6b6b63');
  }
  for (const p of pflanzen) {
    figurMalen('pflanze', p, 34, 1, '#5ec24a');
  }

  // Alles, was einen "Körper" hat, nach Tiefe sortieren (weiter unten = weiter vorn)
  const figuren = kreaturen.concat([spieler]);
  figuren.sort((a, b) => a.y - b.y);

  for (const f of figuren) {
    const stufe = STUFEN[f.stufe];
    const istSpieler = (f === spieler);

    if (istSpieler && spieler.unverwundbar > 0 && Math.floor(spieler.unverwundbar * 10) % 2 === 0) {
      continue; // blinkt nach einem Treffer
    }

    // Schatten
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath();
    ctx.ellipse(f.x - kamera.x, f.y - kamera.y + stufe.groesse * 0.42,
                stufe.groesse * 0.36, stufe.groesse * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();

    const bildName = (istSpieler ? 'dino_stufe_' : 'kreatur_stufe_') + f.stufe;
    figurMalen(bildName, f, stufe.groesse, f.blickRichtung, stufe.farbe);

    // Kleines Zeichen über fremden Dinos: essbar oder gefährlich?
    if (!istSpieler) {
      const gefaehrlich = f.stufe > spieler.stufe;
      ctx.fillStyle = gefaehrlich ? '#ff5a4a' : '#8ef07a';
      ctx.font = 'bold 18px Verdana';
      ctx.textAlign = 'center';
      ctx.fillText(gefaehrlich ? '!' : '•',
                   f.x - kamera.x, f.y - kamera.y - stufe.groesse * 0.6);
    }
  }

  // Meldung in der Bildmitte
  if (meldung && meldungZeit > 0) {
    ctx.textAlign = 'center';
    ctx.font = 'bold 42px Trebuchet MS';
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fillText(meldung, leinwand.width / 2 + 3, leinwand.height * 0.3 + 3);
    ctx.fillStyle = '#ffe98a';
    ctx.fillText(meldung, leinwand.width / 2, leinwand.height * 0.3);
  }
}

/* ---------- Anzeige oben links ---------- */

const hudStufe   = document.getElementById('hud-stufe');
const hudEnergie = document.getElementById('hud-energie');
const hudEp      = document.getElementById('hud-ep');
const hudZeit    = document.getElementById('hud-zeit');

function hudAktualisieren() {
  const stufe = STUFEN[spieler.stufe];
  hudStufe.textContent = stufe.name;

  const energieProzent = begrenzen(spieler.energie / EINSTELLUNGEN.energieMax, 0, 1) * 100;
  hudEnergie.style.width = energieProzent + '%';

  if (stufe.epZiel === null) {
    hudEp.style.width = '100%';
  } else {
    const vorher = spieler.stufe === 0 ? 0 : STUFEN[spieler.stufe - 1].epZiel;
    const anteil = (spieler.ep - vorher) / (stufe.epZiel - vorher);
    hudEp.style.width = begrenzen(anteil, 0, 1) * 100 + '%';
  }

  const minuten = Math.floor(spielzeit / 60);
  const sekunden = Math.floor(spielzeit % 60);
  hudZeit.textContent = minuten + ':' + String(sekunden).padStart(2, '0');
}

/* ---------- Start- / Game-Over-Fenster ---------- */

const overlay      = document.getElementById('overlay');
const overlayTitel = document.getElementById('overlay-titel');
const overlayText  = document.getElementById('overlay-text');
const overlayHilfe = document.getElementById('overlay-hilfe');
const overlayKnopf = document.getElementById('overlay-knopf');

overlayKnopf.addEventListener('click', spielStarten);

function overlayVerstecken() { overlay.classList.add('versteckt'); }

function spielVerloren() {
  spielLaeuft = false;
  const minuten = Math.floor(spielzeit / 60);
  const sekunden = Math.floor(spielzeit % 60);

  overlayTitel.textContent = 'Game Over';
  overlayText.innerHTML =
    'Dein Dino hat es bis zur Stufe <b>' + STUFEN[spieler.stufe].name + '</b> geschafft.<br>' +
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

    spielerAktualisieren(dt);
    kreaturenAktualisieren(dt);
    zusammenstoesse();
    kameraFolgen();
    hudAktualisieren();
  }

  ctx.clearRect(0, 0, leinwand.width, leinwand.height);
  if (spieler) weltMalen();

  requestAnimationFrame(schleife);
}

/* ---------- Los geht's ---------- */

leinwandAnpassen();
bilderLaden(() => {
  // Spieler schon anlegen, damit im Hintergrund des Startbildschirms etwas zu sehen ist
  spielStarten();
  spielLaeuft = false;
  overlay.classList.remove('versteckt');
  requestAnimationFrame(schleife);
});
