"""Derive the 1280px and 1920px artwork from the 4K sources.

Run from the project root: python scripts/resize-artwork.py  (needs Pillow)
"""
from pathlib import Path

from PIL import Image

IMAGES = Path("public/images")
SOURCES = {
    "kage-ronin-4k.webp": "kage-ronin",
    "kage-landscape-4k.webp": "kage-landscape",
    "kage-ronin-layer.webp": "kage-ronin-layer",
    "kage-grass-layer.webp": "kage-grass-layer",
}

for source, stem in SOURCES.items():
    with Image.open(IMAGES / source) as image:
        for width in (1280, 1920):
            height = round(image.height * width / image.width)
            smaller = image.resize((width, height), Image.LANCZOS)
            target = IMAGES / f"{stem}-{width}.webp"
            smaller.save(target, "WEBP", quality=82, method=6)
            print(target, target.stat().st_size)
