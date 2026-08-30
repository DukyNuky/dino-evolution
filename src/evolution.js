/* ============================================================
   DER EVOLUTIONS-BAUM
   ------------------------------------------------------------
   Jede Form ist ein Eintrag in dieser Liste. "naechste" sagt,
   zu welchen Formen man sich von hier aus entwickeln kann.
   Stehen dort mehrere, darf der Spieler auswählen.

   Bedeutung der Werte:
     macht      1-5  Wer wen frisst. Gleich oder kleiner = Beute.
     groesse    wie groß der Dino gemalt wird (Pixel)
     tempo      Laufgeschwindigkeit
     maxEnergie wie viel Energie maximal in den Bauch passt
     panzer     0-1  Anteil des Schadens, der abprallt (0.5 = halber Schaden)
     biss       0-2  wie viele Macht-Stufen ÜBER der eigenen man noch fressen kann
     fliegt     true = kein Sumpf-Bremsen, kein Lava-Schaden, fliegt über Wasser
     schwimmt   true = im Wasser genauso schnell wie an Land
     faehigkeit Spezialfähigkeit auf Taste E (siehe faehigkeiten.js)
     epZiel     Evolutionspunkte bis zur nächsten Stufe (null = Endform)
   ============================================================ */

const FORMEN = {

  /* ---------- Start ---------- */
  schluepfling: {
    name: 'Schlüpfling',
    beschreibung: 'Frisch aus dem Ei. Klein, hungrig und ziemlich wehrlos.',
    macht: 1, groesse: 28, tempo: 175, maxEnergie: 100,
    panzer: 0, biss: 0, fliegt: false, schwimmt: false,
    faehigkeit: 'verstecken',
    epZiel: 30, farbe: '#8fd96b',
    naechste: ['blattfresser', 'kleiner_jaeger', 'gleiter'],
  },

  /* ---------- Zweig 1: Pflanzenfresser (dick und zäh) ---------- */
  blattfresser: {
    name: 'Blattfresser',
    beschreibung: 'Ruhig und gemütlich. Viel Platz im Bauch, dicke Haut.',
    macht: 2, groesse: 44, tempo: 175, maxEnergie: 130,
    panzer: 0.20, biss: 0, fliegt: false, schwimmt: false,
    faehigkeit: 'einigeln',
    epZiel: 90, farbe: '#5fbf5a',
    naechste: ['panzerruecken'],
  },
  panzerruecken: {
    name: 'Panzerrücken',
    beschreibung: 'Knochenplatten auf dem Rücken. Angriffe tun kaum noch weh.',
    macht: 3, groesse: 60, tempo: 180, maxEnergie: 160,
    panzer: 0.35, biss: 0, fliegt: false, schwimmt: false,
    faehigkeit: 'einigeln',
    epZiel: 200, farbe: '#4a9c52',
    naechste: ['stegosaurus', 'ankylosaurus'],
  },
  stegosaurus: {
    name: 'Stegosaurus',
    beschreibung: 'Stachelschwanz und Rückenplatten. Groß, satt und sicher.',
    macht: 4, groesse: 80, tempo: 190, maxEnergie: 190,
    panzer: 0.45, biss: 0, fliegt: false, schwimmt: false,
    faehigkeit: 'einigeln',
    epZiel: null, farbe: '#3d8a5f',
    naechste: [],
  },
  ankylosaurus: {
    name: 'Ankylosaurus',
    beschreibung: 'Eine wandelnde Festung mit Keulenschwanz. Fast nichts geht durch.',
    macht: 5, groesse: 84, tempo: 170, maxEnergie: 220,
    panzer: 0.60, biss: 0, fliegt: false, schwimmt: false,
    faehigkeit: 'einigeln',
    epZiel: null, farbe: '#6b7a4a',
    naechste: [],
  },

  /* ---------- Zweig 2: Jäger (schnell und gefährlich) ---------- */
  kleiner_jaeger: {
    name: 'Kleiner Jäger',
    beschreibung: 'Flink und mutig. Beißt auch mal etwas Größeres.',
    macht: 2, groesse: 40, tempo: 205, maxEnergie: 100,
    panzer: 0, biss: 1, fliegt: false, schwimmt: false,
    faehigkeit: 'ansprung',
    epZiel: 90, farbe: '#3f9e6a',
    naechste: ['raptor'],
  },
  raptor: {
    name: 'Raptor',
    beschreibung: 'Sichelkrallen und Höchstgeschwindigkeit. Der beste Jäger im Rudel.',
    macht: 3, groesse: 56, tempo: 230, maxEnergie: 110,
    panzer: 0.10, biss: 1, fliegt: false, schwimmt: false,
    faehigkeit: 'ansprung',
    epZiel: 200, farbe: '#c98a3c',
    naechste: ['tyrannosaurus', 'spinosaurus'],
  },
  tyrannosaurus: {
    name: 'Tyrannosaurus',
    beschreibung: 'Der König. Nichts auf dieser Karte ist noch eine Gefahr für dich.',
    macht: 5, groesse: 92, tempo: 235, maxEnergie: 150,
    panzer: 0.25, biss: 1, fliegt: false, schwimmt: false,
    faehigkeit: 'ansprung',
    epZiel: null, farbe: '#b8503c',
    naechste: [],
  },
  spinosaurus: {
    name: 'Spinosaurus',
    beschreibung: 'Segel am Rücken, riesiges Maul. Frisst selbst die größten Brocken.',
    macht: 4, groesse: 88, tempo: 245, maxEnergie: 130,
    panzer: 0.15, biss: 2, fliegt: false, schwimmt: true,
    faehigkeit: 'ansprung',
    epZiel: null, farbe: '#8f4a7a',
    naechste: [],
  },

  /* ---------- Zweig 3: Flieger (schnell, aber zerbrechlich) ---------- */
  gleiter: {
    name: 'Gleiter',
    beschreibung: 'Hautsegel zwischen den Armen. Sehr schnell, aber wenig Ausdauer.',
    macht: 2, groesse: 36, tempo: 235, maxEnergie: 80,
    panzer: 0, biss: 0, fliegt: false, schwimmt: false,
    faehigkeit: 'aufstieg',
    epZiel: 90, farbe: '#5aa8d9',
    naechste: ['flugsaurier'],
  },
  flugsaurier: {
    name: 'Flugsaurier',
    beschreibung: 'Jetzt geht es wirklich in die Luft. Sumpf und Lava sind dir egal.',
    macht: 3, groesse: 48, tempo: 265, maxEnergie: 85,
    panzer: 0, biss: 0, fliegt: true, schwimmt: false,
    faehigkeit: 'aufstieg',
    epZiel: 200, farbe: '#4a8fd9',
    naechste: ['pteranodon', 'quetzalcoatlus'],
  },
  pteranodon: {
    name: 'Pteranodon',
    beschreibung: 'Der schnellste Dino der Welt. Niemand bekommt dich zu fassen.',
    macht: 4, groesse: 66, tempo: 285, maxEnergie: 95,
    panzer: 0, biss: 1, fliegt: true, schwimmt: false,
    faehigkeit: 'aufstieg',
    epZiel: null, farbe: '#3d6fc4',
    naechste: [],
  },
  quetzalcoatlus: {
    name: 'Quetzalcoatlus',
    beschreibung: 'So groß wie ein Flugzeug. Jagt aus der Luft und fürchtet nichts.',
    macht: 5, groesse: 80, tempo: 270, maxEnergie: 110,
    panzer: 0.20, biss: 1, fliegt: true, schwimmt: false,
    faehigkeit: 'aufstieg',
    epZiel: null, farbe: '#5a4ac4',
  naechste: [],
  },
};

// Diese Formen können andere Dinos auf der Karte haben (nach Macht sortiert).
const KREATUR_FORMEN = ['kreatur_1', 'kreatur_2', 'kreatur_3', 'kreatur_4', 'kreatur_5'];

// Werte für die fremden Dinos. Sie brauchen weniger Eigenschaften als der Spieler.
// meidetWasser: Diese Dinos gehen nicht ins Wasser. Deshalb ist ein
// Fluss ein guter Fluchtweg - nur der Kammjäger folgt dir hinein.
const KREATUREN = {
  kreatur_1: { name: 'Eidechsen-Dino', macht: 1, groesse: 30, tempo: 180, farbe: '#7fc9e8', meidetWasser: true },
  kreatur_2: { name: 'Plattenrücken',  macht: 2, groesse: 44, tempo: 190, farbe: '#6a9fd4', meidetWasser: true },
  kreatur_3: { name: 'Hornschild',     macht: 3, groesse: 58, tempo: 205, farbe: '#9a7ad4', meidetWasser: true },
  kreatur_4: { name: 'Langhals',       macht: 4, groesse: 76, tempo: 200, farbe: '#4a5fa8', meidetWasser: true },
  kreatur_5: { name: 'Kammjäger',      macht: 5, groesse: 90, tempo: 230, farbe: '#6b5a7a', meidetWasser: false },
};
