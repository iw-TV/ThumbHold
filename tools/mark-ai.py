#!/usr/bin/env python3
"""Schreibt in JPG-, WebP- und PNG-Dateien den genormten Hinweis „mit KI erzeugt“ (IPTC Digital Source Type, als XMP).
Das Bild selbst bleibt unverändert, nur Metadaten kommen dazu. Aufruf: python3 tools/mark-ai.py [--mix] assets/*
--mix: für Collagen und Bildschirmfotos, die KI-Bilder nur enthalten"""
import struct, sys, zlib, pathlib

def xmp(art):
    return (f'<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">'
            f'<rdf:Description rdf:about="" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/" Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/{art}"/>'
            '</rdf:RDF></x:xmpmeta><?xpacket end="w"?>').encode()

def jpg(d, x):
    seg = b'http://ns.adobe.com/xap/1.0/\0' + x
    p = 2
    if d[2:4] == b'\xff\xe0': p = 4 + struct.unpack('>H', d[4:6])[0]   # hinter den JFIF-Kopf
    return d[:p] + b'\xff\xe1' + struct.pack('>H', len(seg) + 2) + seg + d[p:]

def png(d, x):
    body = b'iTXt' + b'XML:com.adobe.xmp\0\0\0\0\0' + x
    return d[:33] + struct.pack('>I', len(body) - 4) + body + struct.pack('>I', zlib.crc32(body)) + d[33:]

def webp(d, x):
    chunk = lambda k, b: k + struct.pack('<I', len(b)) + b + b'\0' * (len(b) & 1)
    rest = d[12:]
    if rest[:4] == b'VP8X':
        rest = rest[:8] + bytes([rest[8] | 4]) + rest[9:]
    else:
        from PIL import Image
        import io
        im = Image.open(io.BytesIO(d)); w, h = im.size
        flag = 4 | (16 if im.mode == 'RGBA' else 0)
        rest = chunk(b'VP8X', bytes([flag, 0, 0, 0]) + struct.pack('<I', w - 1)[:3] + struct.pack('<I', h - 1)[:3]) + rest
    body = b'WEBP' + rest + chunk(b'XMP ', x)
    return b'RIFF' + struct.pack('<I', len(body)) + body

args = sys.argv[1:]
art = 'compositeWithTrainedAlgorithmicMedia' if '--mix' in args else 'trainedAlgorithmicMedia'
for f in map(pathlib.Path, (a for a in args if a != '--mix')):
    d = f.read_bytes()
    if b'digitalsourcetype/' in d: print('schon gekennzeichnet:', f); continue
    how = jpg if d[:2] == b'\xff\xd8' else png if d[:4] == b'\x89PNG' else webp if d[8:12] == b'WEBP' else None
    if not how: print('übersprungen:', f); continue
    f.write_bytes(how(d, xmp(art))); print('gekennzeichnet:', f)
