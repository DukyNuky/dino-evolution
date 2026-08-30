# 🦕 Dino Evolution

Ein Dino-Evolutionsspiel für **Windows und Linux**.
Du startest als frisch geschlüpfter Mini-Dino, frisst dich durch die Urzeit
und entwickelst dich Stufe für Stufe zum T-Rex.

> Erstes Programmierprojekt – der aktuelle Stand ist ein **spielbarer Prototyp**
> mit Platzhalter-Grafiken.

---

## Spielen

### Schnell testen (ohne Installation)
Die Datei `src/index.html` einfach **im Browser öffnen** (Doppelklick).
Das ist der schnellste Weg, um eine Änderung sofort zu sehen.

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

### Spielregeln
- **Grüne Pflanzen** kannst du immer fressen – sie geben Energie und Evolutionspunkte.
- Dinos mit einem **grünen Punkt** über dem Kopf sind **Beute**.
- Dinos mit einem **roten `!`** sind **größer als du** und jagen dich – lauf weg!
- Deine **Energie** sinkt ständig. Fällt sie auf null, ist die Runde vorbei.
- Genug Evolutionspunkte = nächste Stufe: **Schlüpfling → Jungtier → Jäger → Raptor → T-Rex**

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
│   └── game.js          → das eigentliche Spiel  ← hier passiert alles
├── assets/sprites/      → alle Grafiken (aktuell Platzhalter)
├── FRAGEN.md            → Fragenkatalog zur Spielgestaltung
└── GRAFIK-AUFTRAG.md    → Auftrag für die Bild-KI
```

### Wo schraubt man am besten herum?
In `src/game.js` ganz oben stehen unter **`STUFEN`** und **`EINSTELLUNGEN`**
alle wichtigen Zahlen – Tempo, Größe, Hunger, Anzahl der Dinos. Dort kann man
gefahrlos Werte ändern und sofort sehen, was passiert.

---

## Mitmachen

- **Spielideen?** → in [FRAGEN.md](FRAGEN.md) eintragen
- **Grafiken?** → [GRAFIK-AUFTRAG.md](GRAFIK-AUFTRAG.md) an eine Bild-KI geben,
  die fertigen PNGs nach `assets/sprites/` legen und in `src/assets.js`
  die Endung `.svg` auf `.png` ändern

---

## Technik

HTML5-Canvas + JavaScript, verpackt mit [Electron](https://www.electronjs.org/).
Vorteil: derselbe Code läuft im Browser zum schnellen Testen **und** als
Desktop-Programm unter Windows und Linux.

*Hinweis:* `npm start` startet mit `--no-sandbox`, weil Electrons Sandbox unter
Linux sonst zusätzliche Systemrechte bräuchte. Für ein rein lokales Spiel ohne
Internetinhalte ist das unproblematisch.
