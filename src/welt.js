/* ============================================================
   DIE WELT UND IHRE VIER GEBIETE
   ------------------------------------------------------------
   Die Karte ist in vier gleich große Felder aufgeteilt:

        +-------------+-------------+
        |    WALD     |   WÜSTE     |    <- oben
        |  (sicher)   |  (heiß)     |
        +-------------+-------------+
        |   SUMPF     |   VULKAN    |
        |  (zäh)      | (tödlich)   |    <- unten
        +-------------+-------------+

   Je weiter man sich vom Wald entfernt, desto gefährlicher wird
   es – aber desto mehr Evolutionspunkte gibt es auch.
   ============================================================ */

const WELT = { breite: 4800, hoehe: 3600 };

const GEBIETE = {
  wald: {
    name: 'Der Wald',
    hinweis: 'Sicher. Viel zu fressen.',
    bodenBild: 'boden_wald',
    farbeA: '#33502e', farbeB: '#375430',
    pflanzenDichte: 1.6,    // im Vergleich zum Durchschnitt
    maxMacht: 2,            // stärkster Dino, der hier auftaucht
    minMacht: 1,            // schwächster Dino, der hier auftaucht
    tempoFaktor: 1.0,
    hitzeFaktor: 1.0,       // wie schnell die Energie sinkt
    epBonus: 1.0,
    lavaSchaden: 0,
  },
  wueste: {
    name: 'Die Wüste',
    hinweis: 'Heiß! Die Energie schwindet doppelt so schnell.',
    bodenBild: 'boden_wueste',
    farbeA: '#b39a5e', farbeB: '#a88f55',
    pflanzenDichte: 0.35,
    maxMacht: 4,
    minMacht: 2,            // schwächster Dino, der hier auftaucht
    tempoFaktor: 1.0,
    hitzeFaktor: 2.0,
    epBonus: 1.4,
    lavaSchaden: 0,
  },
  sumpf: {
    name: 'Der Sumpf',
    hinweis: 'Zäher Boden – hier läuft es sich schwer.',
    bodenBild: 'boden_sumpf',
    farbeA: '#3a4535', farbeB: '#33402f',
    pflanzenDichte: 1.0,
    maxMacht: 3,
    minMacht: 2,            // schwächster Dino, der hier auftaucht
    tempoFaktor: 0.72,
    hitzeFaktor: 1.0,
    epBonus: 1.2,
    lavaSchaden: 0,
  },
  vulkan: {
    name: 'Das Vulkangebiet',
    hinweis: 'Lebensgefahr! Aber hier wächst man am schnellsten.',
    bodenBild: 'boden_vulkan',
    farbeA: '#4a2f2a', farbeB: '#412923',
    pflanzenDichte: 0.2,
    maxMacht: 5,
    minMacht: 3,            // schwächster Dino, der hier auftaucht
    tempoFaktor: 1.0,
    hitzeFaktor: 1.5,
    epBonus: 1.8,
    lavaSchaden: 5,         // Energie pro Sekunde, außer man fliegt
  },
};

// Sagt, in welchem Gebiet ein Punkt liegt.
function gebietAn(x, y) {
  const rechts = x >= WELT.breite / 2;
  const unten  = y >= WELT.hoehe / 2;
  if (!rechts && !unten) return GEBIETE.wald;
  if ( rechts && !unten) return GEBIETE.wueste;
  if (!rechts &&  unten) return GEBIETE.sumpf;
  return GEBIETE.vulkan;
}

// Der Spieler startet mitten im sicheren Wald.
const STARTPUNKT = { x: WELT.breite * 0.25, y: WELT.hoehe * 0.25 };
