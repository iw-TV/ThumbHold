#!/usr/bin/env python3
"""Packt assets/ und fonts/ in assets.js (Data-URIs), damit die App auch per Doppelklick
ohne Server läuft und der Canvas exportierbar bleibt. Aufruf: python3 tools/pack-assets.py"""
import base64, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
mime = {'.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2'}
out = {}
for f in sorted([*(root/'assets').iterdir(), *(root/'fonts').iterdir()]):
    if f.suffix in mime:
        out[f.stem] = f"data:{mime[f.suffix]};base64,{base64.b64encode(f.read_bytes()).decode()}"
(root/'assets.js').write_text('// Erzeugt von tools/pack-assets.py\nwindow.ASSETS = ' + json.dumps(out, indent=1) + ';\n')
print(len(out), 'Dateien', (root/'assets.js').stat().st_size//1024, 'KB')
