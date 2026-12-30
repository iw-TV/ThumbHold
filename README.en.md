# ThumbHold

A configurator for interactive "Put your thumbs here" short videos (TikTok, Reels, Shorts). Runs entirely in the browser: no upload, no account, no subscription. [Deutsche Version](README.md)

**[Open ThumbHold](https://iw-tv.github.io/ThumbHold/)**

![Four steps on a phone: envelope, the card comes out, place both thumbs, the panda flies](docs/auspacken.jpg)

## What it does

- **Two phases:** the animal stands calmly on a light background while two thumb pads pulse. Then it takes off and flies towards you, paws pinned under your thumbs.
- **Animals:** red panda, owl, pig, your own head on an overall, or any animal as a PNG.
- **Your head:** pick a photo, cut it out with an oval or freehand. No AI, the photo never leaves the device.
- **Scene, texts, timing:** background, light, motion, four texts, durations and thumb height.
- **Try it:** full screen, place both thumbs and hold. On a computer, hold the mouse button or space bar.
- **Share:** as a link with an envelope to open (with QR code), as a GIF for chats or as an MP4 (H.264), 1080p or 720p, no sound.
- **Prompts:** templates for creating matching animals and backgrounds with an image generator.

## The link

The recipient opens an envelope, places both thumbs and flies, live in the browser. The content sits behind the `#`, a part browsers do not send to the server, so nothing is stored. Anyone with the link can open it: it is packed, not encrypted. Links are valid for 24 hours, which is a check by the page and not a lock. Your own pictures never go into the link: it only holds texts and settings, and there is no server that stores pictures. Recipients see the panda or the meadow instead. Use GIF or MP4 to show your own pictures.

## Run

Double-click `index.html`. No server, no build. For GitHub Pages: Settings > Pages > Source: GitHub Actions. Every push to `main` then goes live.

After changing files in `assets/` or `fonts/`, run `python3 tools/pack-assets.py`.

## How it works

Vanilla JavaScript and Canvas 2D. `engine.js` draws every frame as a pure function of time. `export.js` renders frame by frame with WebCodecs and falls back to `canvas.captureStream()` with `MediaRecorder`.

## Pictures

The animal and background pictures are AI generated, made with Nano Banana (Google Gemini). They are not photos of real animals. They were cropped and scaled down for this repository.

- Under its [Terms of Service](https://policies.google.com/terms?hl=en), Google does not claim ownership of such pictures, but may generate the same or similar ones for others.
- AI pictures must not be passed off as human-made in order to deceive, see the [Prohibited Use Policy](https://policies.google.com/terms/generative-ai/use-policy?hl=en). Please keep this note if you pass the pictures on. The files also carry it in machine-readable form (IPTC field "Digital Source Type").
- Google also does not allow using them to develop AI models.

You may use, change and share the pictures freely. To the extent any rights exist in them, MIT applies here too. Details and legal background: [ASSETS-LICENSE.md](ASSETS-LICENSE.md).

## Contact

Tobias Vatheuer, Munich: [LinkedIn](https://de.linkedin.com/in/tobias-vatheuer-aa22851a0). A private project, not connected to my employer.

## License

Code: MIT, see [LICENSE](LICENSE). Pictures: see [ASSETS-LICENSE.md](ASSETS-LICENSE.md). Fonts and other parts by third parties keep their own licences, listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Vibe coded with Claude. Animals and meadow are AI generated, see [Pictures](#pictures).
