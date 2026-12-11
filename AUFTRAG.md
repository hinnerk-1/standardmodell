# Übergabe-Prompt: Teilchenkammer – das Standardmodell (Physik, Sek II)

Diesen Text als ersten Auftrag an Claude Code oder Codex geben. Erst lesen, dann `git pull`, dann am Stand im Repo weiterarbeiten. Gemeinsame Regeln: [DESIGNREGELN.md](https://github.com/hinnerk-1/nw-lernseiten/blob/main/DESIGNREGELN.md) im Repo hinnerk-1/nw-lernseiten (verbindlich, besonders Regel 9 „Ein Blick, ohne Scrollen“).

## Ziel
Interaktive Lernseite für Lernende der Sek II: Die 17 Elementarteilchen des Standardmodells als antippbares, rundes System in einer Nebelkammer. Lernende sehen, wie Teilchen geordnet sind (Materie in drei Generationen, Austauschteilchen, Higgs), welche Ladungen sie tragen und welche Spur sie hinterlassen.

## Inhalt
1. **Zentrales System (Held, ein Bildschirm):** runde Nebelkammer, von innen nach außen gelesen: Higgs im Zentrum, Austauschteilchen (γ, g, Z, W) im inneren Ring, Leptonen im mittleren, Quarks im äußeren Ring; drei Sektoren = drei Generationen. Ansichten: Gruppen, Masse (logarithmisch), elektrische Ladung, Spin, Kräfte (welche Ladungen ein Teilchen trägt → an welcher Wechselwirkung es teilnimmt).
2. **Antippen:** Name als Etikett in der Kammer, nur das gewählte Tröpfchen leuchtet; die Kammer zeichnet die typische Spur (geladen = Tröpfchenspur, neutral = unsichtbar/gestrichelt, Quarks/Gluonen = Jet, schwere Teilchen = Zerfall). Daneben (Handy: darunter) Steckbrief mit gezeichneter Alltagsszene, Schild, Satz und Grenze des Vergleichs.
3. **Baukasten:** Hadronen aus Quarks und Antiquarks (Proton uud, Neutron udd, Pionen, Λ …), elektrische Ladung rechnet mit, Farbneutralität wird geprüft.
4. **Übungen** mit sofortiger Rückmeldung, Antwort in der Kammer antippen; Ladung von Hadronen.
5. **Stolpersteine** als Karten (Zitat, Aufdecken, Erklärbild): erst Beispiel, dann kurze Erklärung, dann Fachbegriff. Recherche in `RECHERCHE.md`.

## Gestaltung
Organische Umgebung: Nebelkammer – Alkoholnebel, Tröpfchenspuren wie Fäden im Tau. Die Umgebung ist Mittel zum Zweck: Spuren zeigen Ladung (Krümmungsrichtung), Masse/Lebensdauer (Länge, Knick), Neutralität (keine Spur). Eigene Farben (dunkle Pflaume, Nebelsilber, Gruppenfarben), Schriften Noto Serif Display / Fira Sans / Fira Mono (eigene, nicht die der Zelle). Orientierung an der Codesonne (rundes System als Held, fast fotorealistisch, sparsames Leuchten), ohne sie zu kopieren.

Lehren aus früheren Modellen (nicht wiederholen):
- kein Website-Kopf mit Navigation; System + Steuerung + Wirkung (Etikett, Szene, Werte) auf einem Bildschirm bei 1180×820, 820×1180, 390×844;
- Mausrad scrollt immer die Seite, kein Zoom nötig;
- nur das gewählte Element leuchtet; gewählte Knöpfe mit lesbarem Kontrast (Selektoren eng fassen);
- Fachbegriffe mit Quelle prüfen; Szenen stimmig zeichnen;
- nur bei Änderung rendern, Pixelbudget.

## Technik
Statisch ohne Build: `index.html`, `style.css`, `daten.js`, `szenen.js`, `kammer.js`, `seite.js`. Repo `hinnerk-1/standardmodell` (öffentlich), GitHub Pages aus `main` /: https://hinnerk-1.github.io/standardmodell/. Push über gh-Helfer im Repo. Commits deutsch, kurz.

## Stand (11.12.2026)
Fertig und online: Nebelkammer (Canvas, 17 Tröpfchen, Ansichten Gruppen/Masse/Ladung/Spin/Kräfte, Spuren je Teilchen, gelegentliche Höhenstrahlungs-Myonen), Etikett mit Führungslinie, Steckbrief mit 15 gezeichneten Alltagsszenen und Grenze des Vergleichs, Lernweg in 4 Schritten, Baukasten (Baryonen, Antibaryonen, Mesonen, Farbneutralität), Übungen in der Kammer (Kräfte, Steckbrief) und Ladung von Hadronen, 10 Stolpersteine mit Erklärbild.

## Geprüft
Bildschirmfotos in Chrome bei 1180×820, 820×1180 und 390×844: gewähltes Teilchen in allen Ansichten, Übung in der Kammer (falsche Antwort), Baukasten (Pion), aufgedeckte Stolpersteine, ganze Seite. Mausrad-Test: nach Klick in die Kammer scrollt die Seite weiter. Keine Seitenfehler.

## Offen / Ideen
- Auf echtem iPhone/iPad Tippen auf die Tröpfchen prüfen.
- Optional: Antiteilchen in der Kammer umschaltbar; Feynman-Diagramm-Ansicht mit Hinweis „keine Bahnen“.
