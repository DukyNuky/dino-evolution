# 🦕 Dino Evolution

Ein Dino-Evolutionsspiel für **Windows und Linux**.
Du startest als frisch geschlüpfter Mini-Dino, frisst dich durch die Urzeit
und suchst dir deinen eigenen Weg nach oben: **Panzer-Riese, schneller Jäger
oder Flugsaurier?** Du musst Hunger *und* Durst im Blick behalten, es wird
Nacht, und ab und zu regnet es Meteoriten.

> Erstes Programmierprojekt – aktueller Stand: **spielbarer Prototyp**
> mit Platzhalter-Grafiken.

![Das Spiel](docs/bild_spiel.png)

---

## Spielen

### Schnell testen (ohne Installation)
Die Datei `src/index.html` einfach **im Browser öffnen** (Doppelklick).
Das ist der schnellste Weg, eine Änderung sofort zu sehen.

### Als richtiges Desktop-Programm starten
```bash
npm install     # nur beim allerersten Mal nötig
npm start
```

### Steuerung
| Taste | Wirkung |
|---|---|
| `W` `A` `S` `D` oder Pfeiltasten | bewegen |
| `Shift` | sprinten (verbraucht extra Energie) |
| `E` | **Spezialfähigkeit** – jeder Evolutionsweg hat seine eigene |
| `Leertaste` / `Enter` | Spiel starten / neu starten |

---

## Die Spielregeln

- **Grüne Pflanzen** kannst du immer fressen – sie geben Energie und Evolutionspunkte.
- Dinos mit einem **grünen Punkt** über dem Kopf sind **Beute**.
- Dinos mit einem **roten `!`** sind stärker als du und **jagen dich** – lauf weg!
- Deine **Energie** sinkt ständig. Fällt sie auf null, ist die Runde vorbei.
- Dein **Durst** ebenfalls – geh ans Wasser, dort trinkst du automatisch.
  Ist die Durstleiste leer, verlierst du zusätzlich Energie.
- Die **Übersichtskarte** unten rechts zeigt Gewässer und wo Gefahr lauert.

### Flüsse und Seen

Über die Karte ziehen sich Flüsse und Seen – in jeder Runde neu gewürfelt.

- **Die meisten Jäger gehen nicht ins Wasser.** Ein Fluss ist deshalb der beste
  Fluchtweg, den du hast. Nur der **Kammjäger** folgt dir hinein.
- Landdinos sind im Wasser **stark gebremst**. Der **Spinosaurus** schwimmt als
  einziger normal schnell, **Flieger** schweben einfach darüber.
- Im Wasser leben **Fische** – schnelles Futter, wenn du drankommst.

### Tag, Nacht und Ereignisse

Alle zweieinhalb Minuten wird es einmal Nacht. **Nachts entdecken dich die anderen
Dinos später** – dafür sind die Jäger schneller unterwegs.

Dazu passiert alle ein bis zwei Minuten etwas Besonderes:

| Ereignis | Was passiert |
|---|---|
| **Herdenzug** | Eine Herde harmloser Dinos zieht an dir vorbei – jetzt zuschlagen! |
| **Blütezeit** | Überall sprießen Pflanzen aus dem Boden. |
| **Dürre** | Du wirst doppelt so schnell durstig, und Trinken bringt weniger. |
| **Meteoritenschauer** | Rote Warnkreise am Boden – geh da weg, bevor es einschlägt. |

![Meteoritenschauer](docs/bild_meteor.png)

### Die vier Gebiete

Je weiter du dich vom Wald entfernst, desto gefährlicher wird es –
aber desto schneller wächst du auch.

|  | Gebiet | Besonderheit |
|---|---|---|
| 🌳 | **Wald** (oben links) | Sicher, viel zu fressen. Hier startest du. |
| 🏜️ | **Wüste** (oben rechts) | Heiß – die Energie schwindet doppelt so schnell. Mehr Evolutionspunkte. |
| 🌿 | **Sumpf** (unten links) | Zäher Boden, du läufst langsamer. Flieger stört das nicht. |
| 🌋 | **Vulkan** (unten rechts) | Lebensgefahr durch Lava und riesige Dinos – aber fast doppelte Ausbeute. |

### Der Evolutions-Baum

Nach dem Schlüpfling wählst du einen von drei Wegen. Jeder endet in **zwei
möglichen Endformen** – insgesamt gibt es **13 Formen** zu entdecken.

![Die Auswahl](docs/bild_evolution.png)

```
                    Schlüpfling
                         |
        +----------------+----------------+
        |                |                |
   Blattfresser    Kleiner Jäger       Gleiter
        |                |                |
   Panzerrücken       Raptor         Flugsaurier
        |                |                |
     +--+--+          +--+--+          +--+--+
     |     |          |     |          |     |
  Stego  Anky     T-Rex  Spino    Ptera  Quetzal
```

Jeder Weg spielt sich anders – nicht nur durch andere Zahlen, sondern durch
eine **eigene Fähigkeit auf Taste `E`**:

| Weg | Stärken | Fähigkeit `E` |
|---|---|---|
| **Pflanzenfresser** | riesiger Bauch, dicker Panzer, aber langsam | **Einigeln** – unverwundbar, dafür bewegungsunfähig |
| **Jäger** | schnell, beißt auch Größeres | **Ansprung** – Satz nach vorn, reißt eine Stufe über dir |
| **Flieger** | höchstes Tempo, wenig Ausdauer | **Aufstieg** – kurz in die Luft, nichts erreicht dich |

Der **Schlüpfling** kann sich **verstecken**, bis er sich entschieden hat.

Ab dem **Flugsaurier** machen dir Sumpf, Wasser und Lava nichts mehr aus.

![Nachts](docs/bild_nacht.png)

---

## Windows- und Linux-Version bauen

```bash
npm run build:win     # erzeugt eine .exe für Windows
npm run build:linux   # erzeugt eine .AppImage für Linux
npm run build:all     # beides
```
Die fertigen Dateien landen im Ordner `dist/`.

---

## Aufbau des Projekts

```
dino-evolution/
├── main.js              → öffnet das Programmfenster (Desktop-Version)
├── src/
│   ├── index.html       → Grundgerüst der Seite und Text der Menüs
│   ├── style.css        → Aussehen von Anzeige und Menüs
│   ├── assets.js        → Verzeichnis aller Bilddateien
│   ├── evolution.js     → alle 13 Dino-Formen und ihr Stammbaum
│   ├── welt.js          → Größe der Karte und die vier Gebiete
│   ├── wasser.js        → Flüsse und Seen
│   ├── faehigkeiten.js  → die Spezialfähigkeiten auf Taste E
│   ├── ereignisse.js    → Tag/Nacht und die Zufallsereignisse
│   └── game.js          → die eigentliche Spiellogik
├── assets/sprites/      → alle Grafiken (aktuell Platzhalter)
├── test/pruefen.js      → prüft die Spieldaten auf Fehler
├── FRAGEN.md            → Fragenkatalog zur Spielgestaltung
└── GRAFIK-AUFTRAG.md    → Auftrag für die Bild-KI
```

### Wo schraubt man am besten herum?

- **Zahlen zum Spielgefühl** (Tempo, Hunger, Anzahl der Dinos):
  ganz oben in [src/game.js](src/game.js) unter `EINSTELLUNGEN`.
- **Eine Dino-Form stärker machen** oder eine neue erfinden:
  in [src/evolution.js](src/evolution.js).
- **Ein Gebiet gefährlicher machen**: in [src/welt.js](src/welt.js).
- **Eine Fähigkeit stärker machen** (Dauer, Abklingzeit):
  in [src/faehigkeiten.js](src/faehigkeiten.js).
- **Mehr oder weniger Wasser**: `WASSER` ganz oben in [src/wasser.js](src/wasser.js) –
  `anzahlFluesse`, `anzahlSeen` und `flussBreite`.
- **Wie oft ein Ereignis kommt**: in [src/ereignisse.js](src/ereignisse.js).

Nach jeder Änderung an diesen drei Dateien:

```bash
npm test
```

Das prüft in einer Sekunde, ob alles zusammenpasst – zum Beispiel ob ein Dino
auf eine Form verweist, die es gar nicht gibt, oder ob eine Bilddatei fehlt.

---

## Mitmachen

- **Spielideen?** → in [FRAGEN.md](FRAGEN.md) eintragen
- **Grafiken?** → [GRAFIK-AUFTRAG.md](GRAFIK-AUFTRAG.md) an eine Bild-KI geben,
  die fertigen PNGs nach `assets/sprites/` legen und in
  [src/assets.js](src/assets.js) die Endung `.svg` auf `.png` ändern

---

## Technik

HTML5-Canvas + JavaScript, verpackt mit [Electron](https://www.electronjs.org/).
Vorteil: derselbe Code läuft im Browser zum schnellen Testen **und** als
Desktop-Programm unter Windows und Linux.

*Hinweis:* `npm start` startet mit `--no-sandbox`, weil Electrons Sandbox unter
Linux sonst zusätzliche Systemrechte bräuchte. Für ein rein lokales Spiel ohne
Internetinhalte ist das unproblematisch.
