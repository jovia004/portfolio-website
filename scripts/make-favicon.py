#!/usr/bin/env python3
"""Draws the site icons: favicon.svg (modern browsers), favicon.ico (16/32/48 px, older browsers and
the /favicon.ico request) and apple-touch-icon.png (180 px, iPhone home screen).
Run from the repo root:  python3 scripts/make-favicon.py   (needs Pillow)"""
from PIL import Image, ImageDraw, ImageFont

TEXT, NAVY, RED = "#f1faee", "#1d3557", "#e63946"   # honeydew on deep space blue, strawberry-red underline
LETTERS = "JV"

open("favicon.svg", "w").write(f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="{NAVY}"/>
  <text x="32" y="40" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif"
        font-size="28" font-weight="700" letter-spacing="-1" fill="{TEXT}">{LETTERS}</text>
  <rect x="22" y="47" width="20" height="4" rx="2" fill="{RED}"/>
</svg>
""")

def draw(size, radius_ratio=14 / 64):
    s = size * 4                                     # draw large, then shrink for smooth edges
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * radius_ratio), fill=NAVY)
    font = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", int(s * 0.44), index=1)  # bold
    box = d.textbbox((0, 0), LETTERS, font=font)
    w, h = box[2] - box[0], box[3] - box[1]
    d.text(((s - w) / 2 - box[0], s * 0.40 - h / 2 - box[1]), LETTERS, font=font, fill=TEXT)
    d.rounded_rectangle((s * 0.34, s * 0.73, s * 0.66, s * 0.795), radius=int(s * 0.03), fill=RED)
    return img.resize((size, size), Image.LANCZOS)

draw(48).save("favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
touch = Image.new("RGB", (180, 180), NAVY)          # iOS adds its own rounded corners; no transparency
touch.paste(draw(180, radius_ratio=0), (0, 0), draw(180, radius_ratio=0))
touch.save("apple-touch-icon.png")
print("wrote favicon.svg, favicon.ico, apple-touch-icon.png")
