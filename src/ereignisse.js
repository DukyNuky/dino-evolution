/* ============================================================
   TAG, NACHT UND BESONDERE EREIGNISSE
   ------------------------------------------------------------
   Zwei Dinge sorgen dafür, dass eine Runde nicht immer gleich
   abläuft:

   1. Ein Tag-Nacht-Wechsel. Nachts sehen dich die anderen Dinos
      schlechter - dafür sind die Jäger schneller unterwegs.

   2. Alle ein bis zwei Minuten passiert etwas Besonderes:
      eine Herde zieht durch, es blüht überall, eine Dürre kommt
      oder Meteoriten schlagen ein.
   ============================================================ */

const TAGESLAENGE = 150;        // Sekunden für einen kompletten Tag-Nacht-Zyklus

const EREIGNISSE = {
  herdenzug: {
    name: 'Herdenzug',
    text: 'Eine Herde zieht vorbei – jetzt gibt es viel zu fressen!',
    dauer: 30, farbe: '#8ed96b',
  },
  bluete: {
    name: 'Blütezeit',
    text: 'Überall sprießen Pflanzen.',
    dauer: 35, farbe: '#6fd45a',
  },
  duerre: {
    name: 'Dürre',
    text: 'Das Wasser wird knapp – du wirst schneller durstig.',
    dauer: 40, farbe: '#e8b04a',
  },
  meteoriten: {
    name: 'Meteoritenschauer',
    text: 'Achtung, Einschläge! Weiche den roten Kreisen aus.',
    dauer: 28, farbe: '#ff5a4a',
  },
};

const EREIGNIS_IDS = Object.keys(EREIGNISSE);

let tageszeit = 0.25;           // 0 = Mitternacht, 0.5 = Mittag
let aktuellesEreignis = null;   // { id, rest }
let bisNaechstesEreignis = 45;
let meteoriten = [];            // { x, y, warnung, radius }

function ereignisseZuruecksetzen() {
  tageszeit = 0.25;             // Spielstart am Morgen
  aktuellesEreignis = null;
  bisNaechstesEreignis = zufall(40, 60);
  meteoriten = [];
}

/* ---------- Tag und Nacht ---------- */

// 0 = tiefste Nacht, 1 = heller Mittag
function helligkeit() {
  return 0.5 - 0.5 * Math.cos(tageszeit * Math.PI * 2);
}

function istNacht() { return helligkeit() < 0.35; }

function tageszeitName() {
  const h = helligkeit();
  if (h < 0.2) return 'Nacht';
  if (h < 0.45) return tageszeit < 0.5 ? 'Morgengrauen' : 'Abenddämmerung';
  return 'Tag';
}

/* ---------- Wirkungen, die das Spiel abfragt ---------- */

// Nachts bemerken dich die anderen Dinos später.
function sichtweiteFaktor() {
  return 0.55 + 0.45 * helligkeit();
}

// Nachts sind die Jäger etwas schneller.
function jaegerTempoFaktor() {
  return istNacht() ? 1.10 : 1.0;
}

// Bei Dürre wird man schneller durstig.
function durstFaktor() {
  return ereignisLaeuft('duerre') ? 2.0 : 1.0;
}

// Bei Dürre bringt Trinken weniger.
function trinkFaktor() {
  return ereignisLaeuft('duerre') ? 0.45 : 1.0;
}

function ereignisLaeuft(id) {
  return aktuellesEreignis !== null && aktuellesEreignis.id === id;
}

function ereignisName() {
  return aktuellesEreignis ? EREIGNISSE[aktuellesEreignis.id].name : null;
}

/* ---------- Ablauf ---------- */

// `beginnt` wird mit der Ereignis-Kennung aufgerufen, sobald eines
// startet - game.js setzt dann z.B. neue Pflanzen auf die Karte.
function ereignisseAktualisieren(dt, spieler, beginnt) {
  tageszeit = (tageszeit + dt / TAGESLAENGE) % 1;

  if (aktuellesEreignis) {
    aktuellesEreignis.rest -= dt;
    if (aktuellesEreignis.rest <= 0) {
      aktuellesEreignis = null;
      bisNaechstesEreignis = zufall(45, 80);
    }
  } else {
    bisNaechstesEreignis -= dt;
    if (bisNaechstesEreignis <= 0) {
      const id = EREIGNIS_IDS[ganzzahl(0, EREIGNIS_IDS.length - 1)];
      aktuellesEreignis = { id: id, rest: EREIGNISSE[id].dauer };
      meteoriten = [];
      beginnt(id, EREIGNISSE[id]);
    }
  }

  meteoritenAktualisieren(dt, spieler);
}

/* ---------- Meteoriten ---------- */

const METEORIT = {
  vorwarnung: 1.6,        // Sekunden, in denen der rote Kreis blinkt
  radius: 95,
  schaden: 34,
  abstandProSekunde: 0.9, // wie oft ungefähr einer fällt
};

function meteoritenAktualisieren(dt, spieler) {
  if (ereignisLaeuft('meteoriten') && Math.random() < METEORIT.abstandProSekunde * dt) {
    // In der Nähe des Spielers einschlagen, damit man auch ausweichen muss
    meteoriten.push({
      x: begrenzen(spieler.x + zufall(-420, 420), 40, WELT.breite - 40),
      y: begrenzen(spieler.y + zufall(-320, 320), 40, WELT.hoehe - 40),
      warnung: METEORIT.vorwarnung,
      radius: METEORIT.radius,
      eingeschlagen: 0,
    });
  }

  for (let i = meteoriten.length - 1; i >= 0; i--) {
    const m = meteoriten[i];
    if (m.warnung > 0) {
      m.warnung -= dt;
      if (m.warnung <= 0) m.eingeschlagen = 0.45;   // kurzer Blitz beim Aufschlag
    } else {
      m.eingeschlagen -= dt;
      if (m.eingeschlagen <= 0) meteoriten.splice(i, 1);
    }
  }
}

// Liefert den Schaden, den der Spieler durch frische Einschläge nimmt.
// Trifft nur im Moment des Aufschlags, nicht während der Vorwarnung.
function meteoritenSchaden(spieler) {
  let schaden = 0;
  for (const m of meteoriten) {
    if (m.warnung > 0 || m.getroffen) continue;
    if (Math.hypot(m.x - spieler.x, m.y - spieler.y) < m.radius) {
      schaden += METEORIT.schaden;
      m.getroffen = true;    // jeder Einschlag trifft höchstens einmal
    }
  }
  return schaden;
}

/* ---------- Zeichnen ---------- */

function meteoritenMalen(ctx, sichtbarPruefen) {
  for (const m of meteoriten) {
    if (!sichtbarPruefen(m.x, m.y, m.radius + 40)) continue;

    if (m.warnung > 0) {
      // Warnkreis blinkt schneller, je näher der Einschlag rückt
      const takt = Math.sin(m.warnung * 18) * 0.5 + 0.5;
      ctx.strokeStyle = 'rgba(255, 90, 74, ' + (0.5 + 0.5 * takt) + ')';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 90, 74, ' + (0.10 + 0.12 * takt) + ')';
      ctx.fill();
    } else {
      const anteil = Math.max(0, m.eingeschlagen / 0.45);
      ctx.fillStyle = 'rgba(255, 190, 90, ' + anteil * 0.85 + ')';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius * (1.15 - 0.15 * anteil), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// Dunkler Schleier über der ganzen Szene, je nach Tageszeit.
function nachtSchleierMalen(ctx, breite, hoehe) {
  const dunkel = 1 - helligkeit();
  if (dunkel < 0.05) return;
  // Nachts blau, in der Dämmerung eher warm-orange
  const daemmerung = dunkel > 0.35 && dunkel < 0.75;
  ctx.fillStyle = daemmerung
    ? 'rgba(70, 40, 60, ' + dunkel * 0.42 + ')'
    : 'rgba(18, 26, 62, ' + dunkel * 0.62 + ')';
  ctx.fillRect(0, 0, breite, hoehe);
}
