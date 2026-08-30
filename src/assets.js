/* ============================================================
   BILDER-VERZEICHNIS
   ------------------------------------------------------------
   Hier steht, welche Bilddatei zu welchem Ding im Spiel gehört.
   Wenn die Grafik-KI neue Bilder liefert, muss NUR hier der
   Dateiname geändert werden (z.B. von .svg auf .png).
   Fehlt eine Datei, malt das Spiel einen bunten Platzhalter –
   es stürzt also nie ab.
   ============================================================ */

const BILDER_ORDNER = '../assets/sprites/';

const BILDER_LISTE = {
  // --- Der Spieler: Start ---
  dino_schluepfling:   'dino_schluepfling.svg',

  // --- Zweig Pflanzenfresser ---
  dino_blattfresser:   'dino_blattfresser.svg',
  dino_panzerruecken:  'dino_panzerruecken.svg',
  dino_stegosaurus:    'dino_stegosaurus.svg',
  dino_ankylosaurus:   'dino_ankylosaurus.svg',

  // --- Zweig Jäger ---
  dino_kleiner_jaeger: 'dino_kleiner_jaeger.svg',
  dino_raptor:         'dino_raptor.svg',
  dino_tyrannosaurus:  'dino_tyrannosaurus.svg',
  dino_spinosaurus:    'dino_spinosaurus.svg',

  // --- Zweig Flieger ---
  dino_gleiter:        'dino_gleiter.svg',
  dino_flugsaurier:    'dino_flugsaurier.svg',
  dino_pteranodon:     'dino_pteranodon.svg',
  dino_quetzalcoatlus: 'dino_quetzalcoatlus.svg',

  // --- Andere Dinos auf der Karte ---
  kreatur_1: 'kreatur_1.svg',
  kreatur_2: 'kreatur_2.svg',
  kreatur_3: 'kreatur_3.svg',
  kreatur_4: 'kreatur_4.svg',
  kreatur_5: 'kreatur_5.svg',

  // --- Böden der vier Gebiete (müssen kachelbar sein) ---
  boden_wald:   'boden_wald.svg',
  boden_wueste: 'boden_wueste.svg',
  boden_sumpf:  'boden_sumpf.svg',
  boden_vulkan: 'boden_vulkan.svg',

  // --- Umgebung ---
  pflanze: 'pflanze.svg',
  fels:    'fels.svg',
  fisch:   'fisch.svg',
};

// Hier landen die fertig geladenen Bilder: bilder.pflanze, bilder.fels, ...
const bilder = {};

// Lädt alle Bilder aus der Liste und ruft danach `fertig()` auf.
function bilderLaden(fertig) {
  const namen = Object.keys(BILDER_LISTE);
  let offen = namen.length;
  if (offen === 0) { fertig(); return; }

  namen.forEach((name) => {
    const bild = new Image();
    bild.onload  = () => { bilder[name] = bild;  abhaken(); };
    bild.onerror = () => { bilder[name] = null;  abhaken(); };  // Platzhalter wird gemalt
    bild.src = BILDER_ORDNER + BILDER_LISTE[name];
  });

  function abhaken() {
    offen--;
    if (offen === 0) fertig();
  }
}

// Malt ein Bild mittig auf die Position x, y.
// Fehlt das Bild, wird stattdessen ein farbiger Kreis gemalt.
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
