/* ============================================================
   FLÜSSE UND SEEN
   ------------------------------------------------------------
   Wasser besteht aus vielen überlappenden Kreisen. Ein Fluss ist
   einfach eine lange Kette davon, ein See ein paar große.

   Damit das Spiel nicht bei jedem Bild alle Kreise durchrechnen
   muss, wird die Karte einmal in ein grobes Raster übertragen.
   Die Frage "ist hier Wasser?" ist danach sofort beantwortet.

   Wasser im Spiel:
     - Landdinos werden stark gebremst und können darin nicht jagen
       -> ein Fluss ist ein guter Fluchtweg!
     - Schwimmer (Spinosaurus) sind darin so schnell wie an Land
     - Flieger überfliegen alles
     - Am Wasser trinkt man seinen Durst weg
     - Im Wasser schwimmen Fische, die man fressen kann
   ============================================================ */

const WASSER = {
  zellGroesse: 40,          // Auflösung des Rasters
  anzahlFluesse: 3,
  anzahlSeen: 6,
  flussBreite: [46, 78],    // von ... bis
  seeGroesse: [110, 240],
  freiUmStart: 340,         // so viel Platz bleibt um den Startpunkt trocken

  farbeTief:  '#2f6d94',
  farbeHell:  '#4f96bd',
  farbeUfer:  '#a8996b',
};

let wasserKreise = [];    // { x, y, r }
let wasserReflexe = [];   // Lichtpunkte auf der Oberfläche
let wasserRaster = null;  // schnelles Nachschlagewerk
let rasterSpalten = 0, rasterZeilen = 0;

// Legt Flüsse und Seen neu an. Wird bei jedem Spielstart aufgerufen,
// damit die Karte jedes Mal anders aussieht.
function wasserErzeugen() {
  wasserKreise = [];

  // --- Flüsse: laufen quer über die Karte und schlängeln sich dabei ---
  for (let i = 0; i < WASSER.anzahlFluesse; i++) {
    const waagerecht = Math.random() < 0.5;
    const breite = zufall(WASSER.flussBreite[0], WASSER.flussBreite[1]);

    // Start- und Zielpunkt an gegenüberliegenden Rändern
    let x, y, zielX, zielY;
    if (waagerecht) {
      x = 0;                 y = zufall(0.15, 0.85) * WELT.hoehe;
      zielX = WELT.breite;   zielY = zufall(0.15, 0.85) * WELT.hoehe;
    } else {
      x = zufall(0.15, 0.85) * WELT.breite;  y = 0;
      zielX = zufall(0.15, 0.85) * WELT.breite; zielY = WELT.hoehe;
    }

    const schritte = 150;
    // Zwei überlagerte Wellen ergeben einen natürlicher wirkenden Lauf
    const welle1 = zufall(1.5, 3.5), welle2 = zufall(4, 8);
    const staerke1 = zufall(180, 420), staerke2 = zufall(40, 120);
    const versatz = zufall(0, Math.PI * 2);

    for (let s = 0; s <= schritte; s++) {
      const t = s / schritte;
      const schlangenlinie =
        Math.sin(t * welle1 * Math.PI + versatz) * staerke1 +
        Math.sin(t * welle2 * Math.PI + versatz * 2) * staerke2;

      let px = x + (zielX - x) * t;
      let py = y + (zielY - y) * t;
      if (waagerecht) py += schlangenlinie; else px += schlangenlinie;

      // Der Fluss wird zur Mitte hin etwas breiter
      const r = breite / 2 * (0.75 + 0.5 * Math.sin(t * Math.PI));
      kreisHinzufuegen(px, py, r);
    }
  }

  // --- Seen: ein großer Kreis mit ein paar kleineren am Rand ---
  for (let i = 0; i < WASSER.anzahlSeen; i++) {
    const mx = zufall(0.1, 0.9) * WELT.breite;
    const my = zufall(0.1, 0.9) * WELT.hoehe;
    const r = zufall(WASSER.seeGroesse[0], WASSER.seeGroesse[1]);
    kreisHinzufuegen(mx, my, r);
    const zipfel = ganzzahl(3, 6);
    for (let z = 0; z < zipfel; z++) {
      const winkel = zufall(0, Math.PI * 2);
      const weite = zufall(r * 0.4, r * 0.9);
      kreisHinzufuegen(mx + Math.cos(winkel) * weite,
                       my + Math.sin(winkel) * weite,
                       r * zufall(0.35, 0.65));
    }
  }

  rasterFuellen();
  reflexeVerteilen();
}

// Lichtreflexe auf dem Wasser. Sie liegen bewusst NICHT auf den
// Mittelpunkten der Kreise - sonst sieht man dem Fluss an, dass er
// aus einer Kette von Kreisen zusammengesetzt ist.
function reflexeVerteilen() {
  wasserReflexe = [];
  for (let i = 0; i < wasserKreise.length; i += 3) {
    const k = wasserKreise[i];
    const winkel = zufall(0, Math.PI * 2);
    const weite = zufall(0, k.r * 0.5);
    const x = k.x + Math.cos(winkel) * weite;
    const y = k.y + Math.sin(winkel) * weite;
    if (!istWasser(x, y)) continue;
    wasserReflexe.push({
      x: x, y: y,
      breite: zufall(k.r * 0.3, k.r * 0.8),
      hoehe: zufall(k.r * 0.10, k.r * 0.22),
      versatz: zufall(0, Math.PI * 2),
    });
  }
}

// Nimmt einen Kreis auf - außer er läge zu nah am Startpunkt.
function kreisHinzufuegen(x, y, r) {
  if (x < -r || y < -r || x > WELT.breite + r || y > WELT.hoehe + r) return;
  const zumStart = Math.hypot(x - STARTPUNKT.x, y - STARTPUNKT.y);
  if (zumStart < WASSER.freiUmStart + r) return;   // Startgebiet bleibt trocken
  wasserKreise.push({ x, y, r });
}

// Überträgt alle Kreise einmalig in ein Raster aus Ja/Nein-Feldern.
function rasterFuellen() {
  rasterSpalten = Math.ceil(WELT.breite / WASSER.zellGroesse);
  rasterZeilen  = Math.ceil(WELT.hoehe / WASSER.zellGroesse);
  wasserRaster = new Uint8Array(rasterSpalten * rasterZeilen);

  for (const k of wasserKreise) {
    const vonS = Math.max(0, Math.floor((k.x - k.r) / WASSER.zellGroesse));
    const bisS = Math.min(rasterSpalten - 1, Math.floor((k.x + k.r) / WASSER.zellGroesse));
    const vonZ = Math.max(0, Math.floor((k.y - k.r) / WASSER.zellGroesse));
    const bisZ = Math.min(rasterZeilen - 1, Math.floor((k.y + k.r) / WASSER.zellGroesse));

    for (let s = vonS; s <= bisS; s++) {
      for (let z = vonZ; z <= bisZ; z++) {
        // Mittelpunkt der Zelle im Kreis? Dann ist die Zelle Wasser.
        const mx = (s + 0.5) * WASSER.zellGroesse;
        const my = (z + 0.5) * WASSER.zellGroesse;
        if (Math.hypot(mx - k.x, my - k.y) <= k.r) wasserRaster[z * rasterSpalten + s] = 1;
      }
    }
  }
}

// Die zentrale Frage: steht an dieser Stelle Wasser?
function istWasser(x, y) {
  if (!wasserRaster) return false;
  const s = Math.floor(x / WASSER.zellGroesse);
  const z = Math.floor(y / WASSER.zellGroesse);
  if (s < 0 || z < 0 || s >= rasterSpalten || z >= rasterZeilen) return false;
  return wasserRaster[z * rasterSpalten + s] === 1;
}

// Ist Wasser in Reichweite? Wird fürs Trinken gebraucht.
function wasserInDerNaehe(x, y, reichweite) {
  if (istWasser(x, y)) return true;
  // Vier Punkte ringsum reichen als Prüfung völlig aus
  return istWasser(x + reichweite, y) || istWasser(x - reichweite, y) ||
         istWasser(x, y + reichweite) || istWasser(x, y - reichweite);
}

// Sucht eine Stelle im Wasser - für die Fische.
function zufallsPunktImWasser() {
  for (let versuch = 0; versuch < 60; versuch++) {
    const k = wasserKreise[ganzzahl(0, wasserKreise.length - 1)];
    if (!k) break;
    const winkel = zufall(0, Math.PI * 2);
    const weite = zufall(0, k.r * 0.7);
    const p = { x: k.x + Math.cos(winkel) * weite, y: k.y + Math.sin(winkel) * weite };
    if (istWasser(p.x, p.y)) return p;
  }
  return { x: STARTPUNKT.x, y: STARTPUNKT.y };
}

/* ---------- Zeichnen ---------- */

// Erst alle Ufer, dann alles Wasser - sonst würde das Ufer eines
// Kreises über das Wasser des Nachbarkreises malen.
function wasserMalen(ctx, sichtbarPruefen, zeit) {
  const sichtbare = wasserKreise.filter((k) => sichtbarPruefen(k.x, k.y, k.r + 40));
  if (sichtbare.length === 0) return;

  ctx.fillStyle = WASSER.farbeUfer;
  for (const k of sichtbare) {
    ctx.beginPath();
    ctx.arc(k.x, k.y, k.r + 9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = WASSER.farbeTief;
  for (const k of sichtbare) {
    ctx.beginPath();
    ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Heller Schimmer, der langsam über das Wasser wandert
  ctx.fillStyle = WASSER.farbeHell;
  ctx.globalAlpha = 0.22;
  for (const r of wasserReflexe) {
    if (!sichtbarPruefen(r.x, r.y, r.breite + 20)) continue;
    const welle = Math.sin(zeit * 1.3 + r.versatz);
    ctx.beginPath();
    ctx.ellipse(r.x, r.y, r.breite * (0.9 + 0.1 * welle), r.hoehe,
                0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
