#!/usr/bin/env python3
"""Cap dimensions and recompress downloaded images for fast web delivery.

Wix originals can be 4000px+ / multiple MB. For a static site served straight
from a CDN we cap the longest edge and re-encode at a sensible quality. This
keeps LCP low without pulling in a build-time image pipeline.
"""
import os
from PIL import Image

IMG_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images")
MAX_EDGE = 1800          # px; nothing on the site is shown larger than this
JPEG_Q = 82
PNG_OPTIMIZE = True

saved = 0
for name in sorted(os.listdir(IMG_DIR)):
    path = os.path.join(IMG_DIR, name)
    ext = name.lower().rsplit(".", 1)[-1]
    if ext not in ("jpg", "jpeg", "png", "webp"):
        continue
    before = os.path.getsize(path)
    try:
        with Image.open(path) as im:
            im.load()
            w, h = im.size
            scale = MAX_EDGE / max(w, h)
            resized = scale < 1.0
            if resized:
                im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)

            if ext in ("jpg", "jpeg"):
                if im.mode not in ("RGB", "L"):
                    im = im.convert("RGB")
                im.save(path, "JPEG", quality=JPEG_Q, optimize=True, progressive=True)
            elif ext == "png":
                im.save(path, "PNG", optimize=PNG_OPTIMIZE)
            elif ext == "webp":
                im.save(path, "WEBP", quality=JPEG_Q, method=6)
    except Exception as exc:  # noqa: BLE001
        print(f"SKIP  {name}: {exc}")
        continue
    after = os.path.getsize(path)
    saved += before - after
    flag = " (resized)" if resized else ""
    if before - after > 1024:
        print(f"{name}: {before // 1024} KB -> {after // 1024} KB{flag}")

print(f"\nTotal saved: {saved // 1024} KB")
