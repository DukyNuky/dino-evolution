/* ============================================================
   BILDER-VERZEICHNIS
   ------------------------------------------------------------
   Hier steht, welche Bilddatei zu welchem Ding im Spiel gehört.
   Wenn die Grafik-KI neue Bilder liefert, muss NUR hier der
   Dateiname geändert werden (z.B. von .svg auf .png).
   Fehlt eine Datei, malt das Spiel automatisch einen bunten
   Platzhalter – es stürzt also nie ab.
   ============================================================ */

const BILDER_ORDNER = '../assets/sprites/';

const BILDER_LISTE = {
  // Der Spieler in seinen fünf Evolutionsstufen
  dino_stufe_0: 'dino_stufe_0.svg',
  dino_stufe_1: 'dino_stufe_1.svg',
  dino_stufe_2: 'dino_stufe_2.svg',
  dino_stufe_3: 'dino_stufe_3.svg',
  dino_stufe_4: 'dino_stufe_4.svg',

  // Andere Dinos auf der Karte (Beute oder Jäger)
  kreatur_stufe_0: 'kreatur_stufe_0.svg',
  kreatur_stufe_1: 'kreatur_stufe_1.svg',
  kreatur_stufe_2: 'kreatur_stufe_2.svg',
  kreatur_stufe_3: 'kreatur_stufe_3.svg',
  kreatur_stufe_4: 'kreatur_stufe_4.svg',

  // Umgebung
  pflanze: 'pflanze.svg',
  boden: 'boden.svg',
  fels: 'fels.svg',
};

// Hier landen die fertig geladenen Bilder: bilder.pflanze, bilder.boden, ...
const bilder = {};

// Lädt alle Bilder aus der Liste. Ruft danach `fertig()` auf.
function bilderLaden(fertig) {
  const namen = Object.keys(BILDER_LISTE);
  let offen = namen.length;

  if (offen === 0) { fertig(); return; }

  namen.forEach((name) => {
    const bild = new Image();
    bild.onload = () => { bilder[name] = bild; abhaken(); };
    bild.onerror = () => { bilder[name] = null; abhaken(); }; // Platzhalter wird gemalt
    bild.src = BILDER_ORDNER + BILDER_LISTE[name];
  });

  function abhaken() {
    offen--;
    if (offen === 0) fertig();
  }
}

// Malt ein Bild mittig auf die Position x, y.
// Wenn das Bild fehlt, wird stattdessen ein farbiger Kreis gemalt.
function bildMalen(ctx, name, x, y, groesse, ersatzFarbe) {
  const bild = bilder[name];
  if (bild) {
    ctx.drawImage(bild, x - groesse / 2, y - groesse / 2, groesse, groesse);
  } else {
    ctx.fillStyle = ersatzFarbe || '#cc44aa';
    ctx.beginPath();
    ctx.arc(x, y, groesse / 2, 0, Math.PI * 2);
    ctx.fill();
  }
}
