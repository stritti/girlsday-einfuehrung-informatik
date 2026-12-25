[![CI](https://github.com/stritti/girlsday-einfuehrung-informatik/actions/workflows/ci.yml/badge.svg)](https://github.com/stritti/girlsday-einfuehrung-informatik/actions/workflows/ci.yml)
[![GitHub license](https://img.shields.io/github/license/stritti/girlsday-einfuehrung-informatik.svg)](https://github.com/stritti/girlsday-einfuehrung-informatik/blob/main/LICENSE)
[![JavaScript Style Guide](https://img.shields.io/badge/code_style-standard-brightgreen.svg)](https://standardjs.com)

[![Twitter](https://img.shields.io/twitter/url/https/github.com/stritti/girlsday-einfuehrung-informatik.svg?style=social)](https://twitter.com/intent/tweet?text=Wow:&url=https%3A%2F%2Fgithub.com%2Fstritti%2Fgirlsday-einfuehrung-informatik)

# Einführung in die Informatik

**Deutsch:** HTML-basierte Präsentation: **"Eine Einführung in die Informatik"**.

## [▶ Präsentation starten](https://stritti.github.io/girlsday-einfuehrung-informatik)

> Diese Präsentation ist komplett in Deutsch gehalten. Sie ist auf Teenager (Mädchen) ab dem 10. Lebensjahr ausgerichtet und soll ihnen den Spaß an der Informatik zeigen. Um die Hürden möglichst niedrig zu halten, ist der Inhalt auf Deutsch.

**English:** Presentation in HTML: **"An introduction to computer science"**.

> This presentation is completely in German. It is aimed at teenagers from the age of 10 and should show them the fun of computer science. To keep the hurdles as low as possible, the content is in German.

# Workshop

Der Inhalt dieser Präsentation ist für einen eintägigen Workshop mit jugendlichen Mädchen ab der 5. Klasse gedacht.

Dabei kann sicher nicht in die komplette Tiefe der Programmierung abgetaucht werden. Der Tag soll vielmehr den
Spaß an der Informatik fördern und mit möglichst anschaulichen Mitteln zeigen, dass das gar nicht so
kompliziert ist, wie viele sich das vorstellen.

Diese Präsentation war erstmals Grundlage für den [Girls' Day 2025](https://www.girls-day.de/) bei der [Sybit GmbH](https://www.sybit.de).

## micro:bit Cheat Sheet

Für den Workshop haben wir das **[micro:bit Cheat Sheet (Word)](./docs/microbit-cheat-sheet.docx)** / **[micro:bit Cheat Sheet (pdf)](./docs/microbit-cheat-sheet.pdf)** mit den wichtigsten Block-Elementen erstellt.

# Interessante Links

- BBC micro:bit: http://microbit.org/

  Homepage zum BBC micro:bit (deutsch/englisch)

- MakeCode für micro:bit: https://makecode.microbit.org/

  Browserbasierte Entwicklungsumgebung für den BBC micro:bit (deutsch/engl.)

- Awesome micro:bit: https://github.com/carlosperate/awesome-microbit

  Liste von Interessanten Links zum micro:bit (engl.)

- Code Kingdoms: https://www.microbit.co.uk/app/#create:tomwku

  Alternative Entwicklungsumgebung, die grafisch, jedoch näher am Quellcode ist.

- Einige Infokarten zu speziellen Themen: https://www.maplin.co.uk/microbit

# Entwicklung

Um die Präsentation selbst anzupassen und weiter zu entwickeln, sind folgende Voraussetzungen und Befehle notwendig:

## Voraussetzungen

[node.js](https://nodejs.org/de/) (Version siehe `.nvmrc`), danach im Hauptverzeichnis:

- `npm ci`

## Befehle

- `npm start`: Entwicklungsserver mit Live-Aktualisierung unter http://localhost:3000
- `npm test`: Code-Stil prüfen
- `npm run build`: Präsentation nach `dist/` bauen
- `npm run preview`: gebaute Präsentation lokal ansehen

Die gebaute Präsentation muss über einen Webserver geöffnet werden, nicht direkt als Datei.

## PR-Vorschau

Pull Requests aus Branches dieses Repositories werden unter `…/pr-preview/pr-<Nummer>/` veröffentlicht und beim Schließen wieder entfernt. Der Link steht als Kommentar im PR. PRs aus Forks und von Dependabot erhalten keine Vorschau.

## Besondere Features/Erweiterungen

- eigenes jQuery-Plugin zum automatischen Rendern der Quellcode-Blocks als SVGs (`js/jquery.makecode-blocks.js`)
- CSS-Style Klassen
  _ `responsive` für Bilder: diese werden dann in maximaler Größe in dem Step angezeigt.
  _ `vignette` für Bilder: erzeugt abgedunkelten Rand (Vignette) um ein Bild.
  _ `ìmg-title` für Text: erzeugt ein halbtransparentes Overlay über responsiven (vollflächigen) Bildern.
  _ `img-source` erzeugt eine Quellenangabe am unteren Rand des Steps.

## Verwendete Bibliotheken

- [jQuery](https://jquery.com/), MIT license
- [impress.js](https://github.com/bartaz/impress.js), MIT License
- [Vite](https://vite.dev/), MIT License
- [Twemoji](https://github.com/twitter/twemoji), Grafiken unter CC BY 4.0
- [Neucha](https://fonts.google.com/specimen/Neucha) und [Patrick Hand SC](https://fonts.google.com/specimen/Patrick+Hand+SC), SIL Open Font License

# Pull-Requests sind willkommen

Verbesserungen an dem Workshop sind als [Pull-Request](https://github.com/stritti/girlsday-einfuehrung-informatik/pulls) herzlich willkommen.

# Danksagung

- Vielen Dank an meine Arbeitgeber [Sybit GmbH](https://www.sybit.de), dass ich als Talent Scout junge Menschen für die Informatik begeistern darf!
- Herzlichen Dank an die BBC, die mit dem [BBC micro:bit](http://microbit.org/) eine großartige Plattform für das Vermitteln der Programmierung initiiert hat.
- Dankeschön an Microsoft, die mit [MakeCode für micro:bit](https://makecode.microbit.org/) eine großartige Online IDE auf Blocks-basis zur Verfügung stellt.
  - Klasse, dass ich da auch bei der [Übersetzung ins Deutsche](https://makecode.com/translate) mithelfen konnte!
  - Großartig ist auch der Support des Teams bei der Erstellung dieses Projektes (z.B. [hier](https://github.com/Microsoft/pxt-microbit/issues/623))
- [impress.js](http://github.com/bartaz/impress.js) für die großartige Grundlage zur Erstellung von Präsentationen.
- Herzlichen Dank all denen, die so schöne Fotos zur freien Verfügung bereitstellen (z.B. auf [Pixabay](https://pixabay.com) )!

# Lizenz

[MIT License](LICENSE)

[⬆ nach oben](#einführung-in-die-informatik)
