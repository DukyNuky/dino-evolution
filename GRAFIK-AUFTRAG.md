# Grafik-Auftrag für die Bild-KI

Dieses Dokument ist ein **Auftrag an eine Bild-KI**. Es beschreibt alle Grafiken,
die das Spiel "Dino Evolution" braucht. Im Ordner `assets/sprites/` liegen aktuell
einfache Platzhalter, die 1:1 ersetzt werden sollen.

**Insgesamt 25 Bilder.** Sie lassen sich in vier Paketen abarbeiten (siehe unten).

---

## Regeln für ALLE Bilder

| Punkt | Vorgabe |
|---|---|
| **Dateiformat** | PNG mit **transparentem Hintergrund** (außer die vier Bodenkacheln) |
| **Größe** | 512 × 512 Pixel, quadratisch – das Spiel skaliert selbst herunter |
| **Perspektive** | Seitenansicht, Figur schaut **nach rechts** |
| **Ausrichtung** | Figur mittig, ca. 10 % Rand ringsum frei |
| **Stil** | Freundlicher Cartoon, kräftige Farben, klare dunkle Umrisslinie, wenig Detail |
| **Zielgruppe** | Jugendliche – cool und lebendig, aber **kein Blut, keine Wunden** |
| **Beleuchtung** | Licht von oben, weicher Schatten unter der Figur, keine harten Reflexe |
| **Dateiname** | Exakt wie angegeben – Kleinschreibung, keine Leerzeichen |

> **Wichtig:** Alle Dinos brauchen **denselben Stil und dieselbe Strichstärke**.
> Am besten jedes Paket in einem Durchgang erzeugen.

---

## Paket 1 – Der Spieler (13 Bilder)

Der Spieler startet als Schlüpfling und wählt danach einen von **drei Wegen**.
Innerhalb eines Weges muss man den Dino **wiedererkennen**: gleiche Farbfamilie,
gleiche Augenform, nur größer und mächtiger.

### Start
| Datei | Name | Beschreibung |
|---|---|---|
| `dino_schluepfling.png` | Schlüpfling | Winziges Baby-Dino, riesige Augen, runder Körper, Reste der Eierschale als Mütze auf dem Kopf. Hellgrün. |

### Weg A – Pflanzenfresser (dick, zäh, gepanzert) · Grüntöne
| Datei | Name | Beschreibung |
|---|---|---|
| `dino_blattfresser.png` | Blattfresser | Rundlicher, gemütlicher Dino, kaut an einem Blatt. Dicke Haut, freundlicher Blick. Mittelgrün. |
| `dino_panzerruecken.png` | Panzerrücken | Deutlich größer, erste Knochenplatten auf dem Rücken, stämmige Beine. Dunkleres Grün. |
| `dino_stegosaurus.png` | Stegosaurus | Klassischer Stegosaurus: große Rückenplatten in zwei Reihen, Stachelschwanz. Grün mit Türkis-Stich. |
| `dino_ankylosaurus.png` | Ankylosaurus | Wandelnde Festung: flacher Panzer mit Stacheln, dicke Keule am Schwanzende. Oliv-braun. |

### Weg B – Jäger (schnell, scharfe Zähne) · Orange- und Rottöne
| Datei | Name | Beschreibung |
|---|---|---|
| `dino_kleiner_jaeger.png` | Kleiner Jäger | Schlanker kleiner Raubsaurier, aufmerksame Haltung, erste kleine Zähne. Grün-türkis. |
| `dino_raptor.png` | Raptor | Velociraptor-Form, kräftige Hinterbeine, Sichelkralle am Fuß, Federn an Armen und Schwanzspitze. Orange-braun. |
| `dino_tyrannosaurus.png` | Tyrannosaurus | Mächtiger T-Rex: riesiger Kopf, kurze Arme, breite Standbeine, selbstbewusste Pose. Rot-braun. |
| `dino_spinosaurus.png` | Spinosaurus | Großes Segel auf dem Rücken, langes Krokodilsmaul. Violett-magenta. |

### Weg C – Flieger (sehr schnell, zerbrechlich) · Blau- und Violetttöne
| Datei | Name | Beschreibung |
|---|---|---|
| `dino_gleiter.png` | Gleiter | Kleiner Dino mit Hautsegeln zwischen Armen und Körper, noch am Boden, zum Sprung geduckt. Hellblau. |
| `dino_flugsaurier.png` | Flugsaurier | Jetzt in der Luft: ausgebreitete Flügel, Beine angezogen, schmaler Kopf. Mittelblau. |
| `dino_pteranodon.png` | Pteranodon | Eleganter Flugsaurier mit langem Kopfkamm nach hinten, weit gespannte Flügel. Dunkelblau. |
| `dino_quetzalcoatlus.png` | Quetzalcoatlus | Gigantisch, Spannweite wie ein Flugzeug, langer Hals und Schnabel, beeindruckend. Blau-violett. |

## Paket 2 – Die anderen Dinos (5 Bilder)

Das sind die Dinos, die auf der Karte herumlaufen: kleinere sind Beute, größere jagen.
Sie müssen sich **auf einen Blick vom Spieler unterscheiden** – deshalb bewusst
andere Arten und kühlere Farben. Von 1 (winzig) bis 5 (riesig).

| Datei | Name | Beschreibung |
|---|---|---|
| `kreatur_1.png` | Eidechsen-Dino | Ganz klein, flink, ängstlicher Blick, große Augen. Hellblau. |
| `kreatur_2.png` | Plattenrücken | Kleiner Dino mit kleinen Rückenplatten, gemächlich. Blau-grau. |
| `kreatur_3.png` | Hornschild | Mittelgroß, Nackenschild und ein Horn (Triceratops-Art), wehrhaft. Violett. |
| `kreatur_4.png` | Langhals | Großer Langhals-Dino, sehr ruhig und friedlich, kleiner Kopf. Dunkelblau. |
| `kreatur_5.png` | Kammjäger | Bedrohlicher Raubsaurier mit auffälligem Kamm auf dem Kopf, gefährliche Haltung – **aber nicht blutig**. Dunkelgrau-violett. |

## Paket 3 – Die vier Bodenkacheln (4 Bilder)

**Alle vier müssen nahtlos kachelbar sein** (linke Kante passt an rechte, obere an untere).
Sie werden hundertfach nebeneinandergelegt – deshalb **kein auffälliges Muster und
kein starker Kontrast**, sonst entsteht ein störendes Gitter. Ansicht **von oben**.

| Datei | Gebiet | Beschreibung |
|---|---|---|
| `boden_wald.png` | Wald (sicher) | Sattes, gedämpftes Grün, ein paar Grasbüschel und kleine Blätter. Freundlich. |
| `boden_wueste.png` | Wüste (heiß) | Heller Sandboden, feine Rippel, ein paar Steinchen. Warmes Beige-Ocker. |
| `boden_sumpf.png` | Sumpf (zäh) | Dunkler, feuchter Schlammboden, ein paar Pfützen und Blasen. Graugrün. |
| `boden_vulkan.png` | Vulkan (tödlich) | Dunkles Vulkangestein mit feinen glühenden Rissen. Schwarzbraun mit Orangeglut – **die Glut dezent halten**. |

## Paket 4 – Umgebung (3 Bilder)

| Datei | Beschreibung |
|---|---|
| `pflanze.png` | Saftiger grüner Farnbusch mit ein paar roten Beeren. Das ist die Nahrung – muss appetitlich und **gut sichtbar** sein, auch klein auf dem Bildschirm. |
| `fels.png` | Grauer runder Findling mit etwas Moos. Reine Deko. |
| `fisch.png` | Kleiner Urzeitfisch von der Seite, kräftige Flossen, freundlich. Schwimmt in Flüssen und Seen und wird gefressen. Goldgelb-orange, damit er sich vom blauen Wasser abhebt. |

---

## Später / optional (noch nicht nötig)

- `ei.png` – Dino-Ei für einen Spielstart mit Schlüpf-Animation
- `wasser.png` – kachelbare Wasserfläche für einen See
- `hintergrund_titel.png` – 1920×1080 Urzeit-Landschaft für den Startbildschirm
- `symbol_energie.png`, `symbol_evolution.png` – Icons (128×128) für die Anzeige
- `icon.png` – 512×512 Programmsymbol für die Windows-/Linux-App
- Je 2–3 gebietstypische Pflanzen (Kaktus für die Wüste, Schilf für den Sumpf)
- `wasser.png` – kachelbare Wasseroberfläche. **Achtung:** Flüsse und Seen werden
  aktuell direkt gezeichnet und brauchen kein Bild. Nur nötig, wenn das Wasser
  später eine echte Textur bekommen soll.
- `seerose.png`, `schilf.png` – Deko für die Ufer

---

## Einbau ins Spiel (macht der Programmierer)

1. Die fertigen PNG-Dateien nach `assets/sprites/` legen.
2. In [src/assets.js](src/assets.js) in der Liste `BILDER_LISTE` die Endung
   `.svg` durch `.png` ersetzen.
3. `npm test` ausführen – das meldet sofort, falls eine Datei fehlt
   oder der Name nicht stimmt.

Am Code muss sonst **nichts** geändert werden. Fehlt ein Bild, malt das Spiel
automatisch einen farbigen Platzhalter und stürzt nicht ab.
