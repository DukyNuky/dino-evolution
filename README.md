# 🦕 Dino Evolution

Ein Dino-Evolutionsspiel für **Windows und Linux**.
Du startest als frisch geschlüpfter Mini-Dino, frisst dich durch die Urzeit
und suchst dir deinen eigenen Weg nach oben: **Panzer-Riese, schneller Jäger
oder Flugsaurier?**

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
| `Leertaste` / `Enter` | Spiel starten / neu starten |

---

## Die Spielregeln

- **Grüne Pflanzen** kannst du immer fressen – sie geben Energie und Evolutionspunkte.
- Dinos mit einem **grünen Punkt** über dem Kopf sind **Beute**.
- Dinos mit einem **roten `!`** sind stärker als du und **jagen dich** – lauf weg!
- Deine **Energie** sinkt ständig. Fällt sie auf null, ist die Runde vorbei.
- Die **Übersichtskarte** unten rechts zeigt, wo Gefahr lauert.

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

- **Pflanzenfresser** – langsam, aber riesiger Bauch und dicker Panzer
- **Jäger** – schnell, und beißt auch Dinos, die größer sind als er
- **Flieger** – die höchste Geschwindigkeit, dafür wenig Ausdauer.
  Ab dem Flugsaurier machen dir Sumpf und Lava nichts mehr aus.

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
