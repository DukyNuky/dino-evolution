# Fragenkatalog – Dino Evolution

Damit das Spiel so wird, wie ihr es euch vorstellt.
**So benutzt ihr diese Liste:** Bei jeder Frage steht unter *"Aktuell im Prototyp"*,
wie ich es vorläufig gebaut habe. Ihr müsst also nicht alles beantworten –
schreibt einfach nur dahinter, was **anders** sein soll. Alles ohne Antwort bleibt so.

Antworten könnt ihr direkt in diese Datei schreiben oder mir einfach sagen.

**✅ = schon beantwortet und eingebaut.**

---

## A – Das Wichtigste zuerst

**A1. Wie soll sich das Spiel anfühlen?**
- (a) Gemütlich: rumlaufen, fressen, wachsen, kein echter Druck
- (b) Spannend: Hunger und Feinde setzen einen unter Druck
- (c) Knackig: schnelle Reaktion, oft sterben, neu versuchen
> *Aktuell im Prototyp:* (b) – Hunger tickt, große Dinos jagen dich.
> **Antwort:**

**A2. Wie lange soll eine Runde dauern?**
- (a) 2–5 Minuten (schnelle Runden)
- (b) 10–20 Minuten
- (c) Endlos, mit Speicherstand über mehrere Tage
> *Aktuell im Prototyp:* (a)/(b) – man überlebt so lange man kann, ohne Speichern.
> **Antwort:**

**A3. Gibt es ein Ziel, bei dem man gewinnt?**
- (a) Ja: T-Rex werden = gewonnen, Spiel zu Ende
- (b) Nein: Highscore, wie lange man überlebt
- (c) Ja, aber danach geht es weiter
> *Aktuell im Prototyp:* (c) – T-Rex bringt eine Siegesmeldung, dann läuft es weiter.
> **Antwort:**

---

## B – Der Dino

**B1. Spielt man von Anfang an einen Dino, oder schlüpft man aus einem Ei?**
> *Aktuell:* Man startet direkt als geschlüpfter Mini-Dino.
> **Antwort:**

**B2. Wie viele Evolutionsstufen soll es geben?**
> *Aktuell:* 4 Stufen bis zur Endform (Schlüpfling → … → Endform), auf drei Wegen verteilt.
> Mehr Stufen = längere Runden.
> **Antwort:**

**B3. Soll man **entscheiden können**, wohin man sich entwickelt?** ✅
- (a) Nein, eine feste Reihe (einfach)
- (b) Ja, ein Baum: Pflanzenfresser ODER Jäger ODER Flieger
> **Antwort: (b) – ist gebaut.** Drei Wege mit je zwei Endformen, 13 Formen insgesamt.
> Offene Folgefrage: Soll man den Weg **mitten im Spiel noch wechseln** können,
> oder bleibt die Entscheidung endgültig? (Aktuell: endgültig.)
> **Antwort:**

**B4. Was macht den Dino stärker, außer Größe?**
Zum Ankreuzen: schneller · mehr Ausdauer · Rüstung/Panzer · Biss/Angriff · besseres Sehen · länger ohne Fressen auskommen · schwimmen · klettern · brüllen (scheucht andere weg)
> *Aktuell:* Größe, Tempo, Bauchgröße, Panzer und Bissstärke – je nach gewähltem Weg.
> Flieger sind zusätzlich immun gegen Sumpf und Lava.
> **Antwort:**

---

## C – Die Welt

**C1. Wie sieht die Welt aus?** ✅
- (a) Eine offene Wiese/Dschungel-Karte
- (b) Mehrere Gebiete: Wald, Wüste, Sumpf, Vulkan – man wandert weiter
- (c) Level für Level, jedes mit eigenem Ziel
> **Antwort: (b) – ist gebaut.** Vier Gebiete auf einer großen Karte (4800×3600),
> je weiter vom Wald weg, desto gefährlicher und lohnender.
> Offene Folgefrage: Ist die Karte so **zu groß** (viel Laufen) oder genau richtig?
> **Antwort:**

**C2. Soll es Hindernisse geben, die den Weg blockieren?** (Felsen, Wasser, Bäume)
> *Aktuell:* Felsen sind nur Deko, man läuft hindurch.
> **Antwort:**

**C3. Tag und Nacht? Wetter? Jahreszeiten?**
> *Aktuell:* Nein, immer heller Tag. (Die vier Gebiete sehen aber schon verschieden aus.)
> **Antwort:**

---

## D – Gefahr und Gegner

**D1. Was passiert, wenn ein großer Dino dich erwischt?**
- (a) Sofort tot
- (b) Du verlierst Energie und wirst weggeschleudert (mehrere Treffer möglich)
- (c) Du verlierst eine Evolutionsstufe
> *Aktuell:* (b) – 28 Energie Schaden, kurz unverwundbar, dann wieder normal.
> Ein Panzer verringert den Schaden (Ankylosaurus schluckt 60 % davon).
> **Antwort:**

**D2. Soll man aktiv angreifen können (Taste zum Beißen), oder frisst man automatisch beim Berühren?**
> *Aktuell:* Automatisch beim Berühren.
> **Antwort:**

**D3. Soll es einen richtigen Endgegner geben?**
> *Aktuell:* Nein.
> **Antwort:**

**D4. Andere Gefahren außer Dinos?** (Vulkanausbruch, Meteorit, Treibsand, Hitze/Kälte)
> *Aktuell:* Nur Hunger und andere Dinos.
> **Antwort:**

---

## E – Fressen und Wachsen

**E1. Was kann man alles fressen?**
> *Aktuell:* Pflanzen (immer) und alle Dinos, die gleich stark oder schwächer sind.
> Jäger-Formen fressen zusätzlich eine Stufe darüber, der Spinosaurus sogar zwei.
> **Antwort:**

**E2. Soll die Ernährung eine Rolle spielen?** (z.B. nur Fleisch → wird Raubsaurier; nur Pflanzen → wird Langhals)
> *Aktuell:* Nein, alles zählt gleich.
> **Antwort:**

**E3. Der Hunger-Balken – gut oder nervig?**
> *Aktuell:* Energie sinkt langsam, bei 0 ist die Runde vorbei. Fressen füllt auf.
> **Antwort:**

---

## F – Steuerung und Technik

**F1. Wie wird gesteuert?**
- (a) Tastatur WASD/Pfeiltasten (wie jetzt)
- (b) Maus: hinklicken, Dino läuft hin
- (c) Gamepad-Unterstützung
> *Aktuell:* (a) + Shift zum Sprinten.
> **Antwort:**

**F2. Wer spielt das am Ende – nur ihr, oder sollen es Freunde/Verwandte installieren können?**
> *Aktuell:* `npm run build:win` und `build:linux` erzeugen bereits fertige Dateien
> (.exe bzw. .AppImage). Ungetestet, weil ich hier kein Windows habe.
> **Antwort:**

**F3. Zwei Spieler am selben PC (geteilte Tastatur)?**
> *Aktuell:* Nein, ein Spieler.
> **Antwort:**

**F4. Spielstand speichern (Highscore, Fortschritt)?**
> *Aktuell:* Nein, nach dem Schließen ist alles weg.
> **Antwort:**

**F5. Sprache – Deutsch, Englisch oder beides?**
> *Aktuell:* Alles auf Deutsch, auch der Programmcode ist deutsch kommentiert.
> **Antwort:**

---

## G – Drumherum

**G1. Musik und Geräusche?** (Schritte, Fressen, Brüllen, Hintergrundmusik)
> *Aktuell:* Komplett stumm.
> **Antwort:**

**G2. Grafikstil für die Bild-KI?**
- (a) Freundlicher Cartoon, kräftige Farben (kindgerecht)
- (b) Pixel-Art / Retro
- (c) Realistischer, wie im Museum
> *Aktuell:* (a) – so steht es auch im [Grafik-Auftrag](GRAFIK-AUFTRAG.md).
> **Antwort:**

**G3. Soll der Sohn selbst mitprogrammieren?** ✅
> **Antwort: (a) – nur Ideen liefern und testen.** Ich schreibe den Code.
> Falls sich das ändert: Die Werte in `EINSTELLUNGEN` (in [src/game.js](src/game.js))
> sind bewusst so gebaut, dass man dort gefahrlos Zahlen verändern kann.

**G4. Wie alt ist er?** ✅
> **Antwort: 12–15.** Danach ist die Schwierigkeit ausgelegt: Sterben ist möglich,
> der Evolutions-Baum darf ruhig komplex sein.

---

## I – Wasser, Fähigkeiten, Tag und Nacht (neu)

**I1. Wasser – wie soll es sich anfühlen?**
> *Aktuell:* Flüsse und Seen, in jeder Runde neu gewürfelt (etwa 10 % der Karte).
> Landdinos werden darin stark gebremst, die meisten Jäger gehen gar nicht erst
> hinein – ein Fluss ist also ein Fluchtweg. Nur der Kammjäger folgt dir.
> Der Spinosaurus schwimmt normal schnell, Flieger schweben darüber.
> - Soll es **mehr oder weniger** Wasser geben?
> - Soll man im tiefen Wasser irgendwann **ertrinken**, wenn man zu lange bleibt?
>   (Sonst ist Wasser ein sicherer Dauerparkplatz.)
> - Sollen **mehr Dinos schwimmen** können?
> **Antwort:**

**I2. Durst – gute Idee oder lästig?**
> *Aktuell:* Zweite Leiste neben der Energie. Am Wasser trinkt man automatisch.
> In der Wüste wird man doppelt so schnell durstig. Leere Leiste = Energieverlust.
> **Antwort:**

**I3. Die Fähigkeiten auf Taste `E` – fehlt eine?**
> *Aktuell:* Verstecken (Schlüpfling) · Einigeln (Pflanzenfresser) ·
> Ansprung (Jäger) · Aufstieg (Flieger).
> Ideen für weitere: **Brüllen** (scheucht alles weg) · **Graben** (kurz untertauchen) ·
> **Tarnen** (Farbe wechseln) · **Rudel rufen** (Artgenossen helfen dir).
> **Antwort:**

**I4. Nacht – zu dunkel, zu hell, zu lang?**
> *Aktuell:* Ein kompletter Tag dauert 2,5 Minuten. Nachts sehen dich die anderen
> Dinos später, die Jäger sind dafür 10 % schneller.
> **Antwort:**

**I5. Welche Ereignisse fehlen euch?**
> *Aktuell:* Herdenzug · Blütezeit · Dürre · Meteoritenschauer.
> Weitere Ideen: **Vulkanausbruch** · **Nebel** · **Erdbeben** ·
> **Wanderung eines Riesendinos** · **Sonnenfinsternis** · **Hochwasser**
> (Flüsse treten über die Ufer).
> **Antwort:**

**I6. Was fehlt euch spielerisch noch am meisten?**
> Ideen, die noch nicht drin sind:
> - **Nest und Eier** – beim Tod spielt man als eigener Nachwuchs weiter
> - **Rudel** – Artgenossen schließen sich dir an und kämpfen mit
> - **Alpha-Dinos** – seltene, benannte Gegner mit viel Beute
> - **Aufgaben** – kleine Ziele wie "überlebe 2 Minuten im Vulkan"
> - **Höhlen** – Verstecke, in denen man sicher schläft
> - **Ernährung zählt** – wer nur Fleisch frisst, entwickelt sich anders
> **Antwort:**

---

## H – Was als Nächstes?

**Beantwortet:** ✅ Erst spielen & Balance · ✅ Größere Welt (beides erledigt bzw. dran).

**Jetzt seid ihr dran:** Spielt eine Runde und sagt mir zu jedem Punkt kurz
*zu leicht / genau richtig / zu schwer*:

| Frage | Eure Antwort |
|---|---|
| Wie schnell sinkt die Energie? | |
| Wie oft seid ihr gestorben? | |
| Sind die Jäger zu schnell oder zu langsam? | |
| Ist die Karte zu groß (zu viel Laufen)? | |
| Sind genug andere Dinos unterwegs? | |
| Dauert es zu lange bis zur ersten Evolution? | |
| Ist das Vulkangebiet zu tödlich? | |
| Welcher der drei Wege macht am meisten Spaß? | |
| Nervt der Durst, oder macht er es spannender? | |
| Ist genug Wasser auf der Karte? | |
| Ist die Nacht zu dunkel? | |
| Kommen die Ereignisse zu oft / zu selten? | |
| Ist die Fähigkeit auf `E` stark genug? | |

**Und danach – was als Nächstes?**
Sound · Speicherstand & Highscore · Endgegner · Hindernisse (Wasser, Felsen)
· Gamepad · Weg mitten im Spiel wechseln · richtige Grafiken einbauen
> **Antwort:**
