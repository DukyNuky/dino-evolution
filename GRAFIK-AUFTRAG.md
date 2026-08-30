# Grafik-Auftrag für die Bild-KI

Dieses Dokument ist als **Auftrag an eine Bild-KI** gedacht. Es beschreibt alle
Grafiken, die das Spiel "Dino Evolution" braucht. Aktuell liegen im Ordner
`assets/sprites/` einfache Platzhalter. Sie sollen 1:1 ersetzt werden.

---

## Regeln für ALLE Bilder

| Punkt | Vorgabe |
|---|---|
| **Dateiformat** | PNG mit **transparentem Hintergrund** (außer Bodenkachel) |
| **Größe** | 512 × 512 Pixel (quadratisch), das Spiel skaliert selbst herunter |
| **Perspektive** | Seitenansicht, Figur schaut **nach rechts** |
| **Ausrichtung** | Figur mittig im Bild, ca. 10 % Rand ringsum frei lassen |
| **Stil** | Freundlicher Cartoon-Stil, kräftige Farben, klare dunkle Umrisslinie, keine feinen Details |
| **Zielgruppe** | Kinder – niedlich statt gruselig, **kein Blut, keine Wunden** |
| **Beleuchtung** | Licht von oben, weicher Schatten, keine harten Reflexe |
| **Dateiname** | Exakt wie unten angegeben – Kleinschreibung, keine Leerzeichen |

> **Wichtig:** Alle Dinos müssen **denselben Stil und dieselbe Strichstärke** haben,
> damit sie nebeneinander stimmig aussehen. Am besten alle in einem Durchgang erzeugen.

---

## 1. Der Spieler-Dino – 5 Evolutionsstufen

Es ist **derselbe Dino**, der immer größer und stärker wird. Man soll ihn über alle
Stufen hinweg wiedererkennen (gleiche Grundfarbe-Familie, gleiche Augenform).

| Datei | Stufe | Beschreibung |
|---|---|---|
| `dino_stufe_0.png` | Schlüpfling | Winziges Baby-Dino, riesige Augen, runder Körper, Reste der Eierschale als Mütze auf dem Kopf. Hellgrün. |
| `dino_stufe_1.png` | Jungtier | Etwas größer, längerer Hals und Schwanz, immer noch niedlich, neugieriger Blick. Mittelgrün. |
| `dino_stufe_2.png` | Jäger | Schlanker, muskulöser, erste kleine Zähne sichtbar, aufmerksame Haltung. Dunkelgrün mit Türkis-Stich. |
| `dino_stufe_3.png` | Raptor | Schnelle Raubsaurier-Form, kräftige Hinterbeine, Sichelkralle am Fuß, kleine Federn an Armen und Schwanzspitze. Orange-braun. |
| `dino_stufe_4.png` | T-Rex | Mächtiger Tyrannosaurus, riesiger Kopf, kurze Arme, breite Standbeine, selbstbewusste Pose. Rot-braun. |

## 2. Andere Dinos auf der Karte – 5 Stufen

Das sind die **anderen** Dinos: kleinere sind Beute, größere jagen den Spieler.
Sie sollen sich auf einen Blick vom Spieler unterscheiden – deshalb bitte
**andere Grundfarben** (Blau-, Lila- und Grautöne) und **andere Dino-Arten**.

| Datei | Stufe | Beschreibung |
|---|---|---|
| `kreatur_stufe_0.png` | winzig | Kleines Eidechsen-Dino, hellblau, ängstlicher Blick. |
| `kreatur_stufe_1.png` | klein | Kleiner Dino mit Rückenplatten (Mini-Stegosaurus), blau-grau. |
| `kreatur_stufe_2.png` | mittel | Dino mit Nackenschild und Horn (Mini-Triceratops), violett. |
| `kreatur_stufe_3.png` | groß | Langhals-Dino (Brachiosaurus-Art), dunkelblau, ruhig. |
| `kreatur_stufe_4.png` | riesig | Bedrohlicher Raubsaurier mit Kamm auf dem Kopf, dunkelgrau-violett, gefährlich aber **nicht blutig**. |

## 3. Umgebung

| Datei | Größe | Beschreibung |
|---|---|---|
| `pflanze.png` | 512×512, transparent | Saftiger grüner Farnbusch mit ein paar roten Beeren. Das ist die Nahrung – soll appetitlich und gut sichtbar sein. |
| `fels.png` | 512×512, transparent | Grauer, runder Findling mit etwas Moos, leichter Schatten am Boden. Reine Deko. |
| `boden.png` | **512×512, KACHELBAR** | Grasboden von oben. **Muss nahtlos kachelbar sein** (linke Kante passt an rechte, obere an untere). Gedämpftes Grün, ein paar Grasbüschel und kleine Steinchen, **kein** auffälliges Muster – es wird hundertfach nebeneinander gelegt. |

---

## Später / optional (noch nicht nötig)

- `ei.png` – ein Dino-Ei für den Spielstart
- `wasser.png` – kachelbare Wasserfläche für einen See
- `hintergrund_titel.png` – 1920×1080 Urzeit-Landschaft für den Startbildschirm
- `symbol_energie.png`, `symbol_evolution.png` – kleine Icons (128×128) für die Anzeige
- `icon.png` – 512×512 Programmsymbol für die Windows-/Linux-App

---

## Einbau ins Spiel (macht der Programmierer)

Die fertigen PNG-Dateien kommen in den Ordner `assets/sprites/`.
Danach in der Datei `src/assets.js` in der Liste `BILDER_LISTE` die Endung
`.svg` durch `.png` ersetzen – fertig. Es muss sonst **nichts** am Code geändert werden.
