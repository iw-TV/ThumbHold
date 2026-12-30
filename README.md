# ThumbHold

Konfigurator für interaktive „Leg deine Daumen hierhin“-Kurzvideos (TikTok, Reels, Shorts). Läuft komplett im Browser: kein Upload, kein Konto, kein Abo. [English version](README.en.md)

**[ThumbHold öffnen](https://iw-tv.github.io/ThumbHold/)**

![Vier Schritte am Handy: Umschlag, Karte kommt heraus, Daumen auflegen, der Panda fliegt](docs/auspacken.jpg)

## Was es kann

- **Zwei Phasen:** Das Tier steht ruhig vor hellem Grund, zwei Daumenfelder pulsieren. Dann hebt es ab und fliegt auf dich zu. Die Pfoten liegen genau unter den Daumen und bleiben dort, nur der Körper schwingt.
- **Motive:** Roter Panda, Eule, Schwein, eigener Kopf auf einem Overall oder ein eigenes Tier als PNG.
- **Dein Kopf:** Foto wählen, per Oval oder Freihand ausschneiden, fertig. Ohne KI, das Foto verlässt das Gerät nicht.
- **Szene:** Wiese oder eigenes Bild, Licht (Tag, Abend, Nacht), Bewegung und Tempo.
- **Texte:** Start, Flug, Schluss und eine Zusatzzeile. Zeilenumbruch und Größe passen sich an.
- **Testen:** Vollbild, beide Daumen auflegen und halten. Am Rechner Maus oder Leertaste.
- **Teilen:** als Link mit Umschlag zum Auspacken (mit QR-Code), als GIF für Chats oder als MP4 (H.264) in 1080p oder 720p, ohne Ton.
- **Prompts:** Vorlagen und PNG-Schablonen, um passende Tiere und Hintergründe mit einem Bild-Generator zu erstellen.

## Der Link zum Auspacken

Wer den Link öffnet, findet einen Umschlag. Nach dem Öffnen legt man beide Daumen auf und fliegt selbst, live im Browser. Wer nicht halten kann oder mag, tippt auf „Ohne Halten abspielen“.

```mermaid
flowchart LR
  A[Du stellst alles ein] --> B[Alles wird in den Link gepackt]
  B --> C[Du schickst den Link]
  C --> D[Der Browser packt ihn aus]
  D --> E[Umschlag öffnen und fliegen]
```

- Der Inhalt steht hinter dem `#` im Link. Diesen Teil schickt der Browser nicht an den Server, gespeichert wird nichts.
- **Wer den Link hat, kann ihn öffnen.** Er ist gepackt, nicht verschlüsselt. Schreib keine Geheimnisse hinein.
- Links gelten 24 Stunden. Das prüft die Seite beim Öffnen, es ist aber kein Schloss: Mit Technikwissen lässt sich ein alter Link noch lesen.
- **Eigene Bilder kommen nie in den Link.** Der Link enthält nur Texte und Einstellungen, und es gibt keinen Server, der Bilder speichert. Statt deines Kopfs oder Tiers erscheint der Panda, statt deines Hintergrunds die Wiese. Mit deinen Bildern geht es als GIF oder Video.

## Starten

`index.html` doppelklicken. Kein Server, kein Build.

Für GitHub Pages: Repository kopieren (Fork), dann Settings > Pages > Source: GitHub Actions. Jeder Push auf `main` geht danach online.

## Aufbau

```
thumbhold/
├── index.html          Seite
├── style.css           Gestaltung
├── app.js              Oberfläche, Texte DE/EN, Kopf ausschneiden
├── engine.js           Zeichnet jedes Bild als Funktion der Zeit
├── export.js           Video-Export
├── gif.js              GIF-Export
├── link.js             Packt alles in den Link und liest ihn wieder
├── p/                  Zwischenseite, damit Messenger einen Umschlag als Vorschau zeigen
├── prompts.js          Prompt-Vorlagen
├── assets.js           Bilder und Schriften, erzeugt aus assets/ und fonts/
├── assets/  fonts/     Quelldateien
├── lib/                MP4-Container und QR-Code (beide MIT)
├── legal.html          Impressum, Datenschutz, Lizenzen (DE/EN)
└── tools/              pack-assets.py packt Bilder ein, mark-ai.py kennzeichnet KI-Bilder
```

Eigene Kopie? Dann `SITE` in `app.js` und die Adressen in `index.html` und `p/index.html` anpassen.

Bilder in `assets/` geändert? Danach `python3 tools/mark-ai.py assets/*` (nur bei KI-Bildern) und `python3 tools/pack-assets.py` ausführen.

Bei einer eigenen Kopie auch Name und Kontakt in `legal.html` ersetzen.

## Technik

Vanilla JavaScript und Canvas 2D. Der Export rechnet jedes Bild einzeln über WebCodecs, dadurch ruckelt nichts, auch auf langsamen Geräten. Wo WebCodecs fehlt, nimmt `canvas.captureStream()` mit `MediaRecorder` in Echtzeit auf (MP4 oder WebM, je nach Browser).

## Eigene Tiere

PNG im Format 864 x 1152 (3:4), transparent. Einfarbiger Hintergrund wird automatisch entfernt. Im Flugbild sollten die Vorderpfoten weit nach links und rechts reichen: Die äußersten Stellen des Motivs werden als Pfoten erkannt.

## Bilder

Die Tier- und Hintergrundbilder sind KI-generiert, erstellt mit Nano Banana (Google Gemini). Kein Foto, kein echtes Tier. Für das Repository wurden sie zugeschnitten und verkleinert.

- Google beansprucht laut seinen [Nutzungsbedingungen](https://policies.google.com/terms?hl=de) kein Eigentum an solchen Bildern, kann anderen aber gleiche oder ähnliche erzeugen.
- KI-Bilder dürfen nicht als von Menschen gemacht ausgegeben werden, um andere zu täuschen, siehe [Richtlinie zur unzulässigen Nutzung](https://policies.google.com/terms/generative-ai/use-policy?hl=de). Bitte den Hinweis stehen lassen, wenn du die Bilder weitergibst. In den Dateien steht er auch maschinenlesbar (IPTC-Feld „Digital Source Type“).
- Google untersagt außerdem, damit KI-Modelle zu entwickeln.

Du darfst die Bilder frei nutzen, ändern und weitergeben. Soweit Rechte daran bestehen, gilt auch hier MIT. Einzelheiten und Rechtslage: [ASSETS-LICENSE.md](ASSETS-LICENSE.md).

## Kontakt

Tobias Vatheuer, München: [LinkedIn](https://de.linkedin.com/in/tobias-vatheuer-aa22851a0). Ein privates Projekt, ohne Verbindung zu meinem Arbeitgeber.

## Lizenz

Code: MIT, siehe [LICENSE](LICENSE). Bilder: siehe [ASSETS-LICENSE.md](ASSETS-LICENSE.md). Schriften und andere fremde Teile behalten ihre eigenen Lizenzen, aufgelistet in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Vibe Coding mit Claude. Tiere und Wiese sind KI-generiert, siehe [Bilder](#bilder).
