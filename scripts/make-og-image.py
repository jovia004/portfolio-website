#!/usr/bin/env python3
"""Draws og-image.png (1200x630), the picture shown in link previews.
Edit the three constants, then run:  python3 scripts/make-og-image.py   (needs Pillow)"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

NAME, TITLE, TAGLINE = "John Vianny", "AI-Powered QA Engineer", "Test automation  ·  Quality leadership  ·  Agentic QA"
W, H = 1200, 630
BG, TEXT, ACCENT, STEEL, FROST, RED = "#f1faee", "#1d3557", "#285a78", "#457b9d", "#a8dadc", "#e63946"

img = Image.new("RGB", (W, H), BG)
glow = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(glow)
d.ellipse((620, -140, 1340, 580), fill=FROST)
d.ellipse((-200, 330, 420, 900), fill="#bfe3e4")
d.ellipse((780, 380, 1180, 760), fill="#f4cfd2")
img = glow.filter(ImageFilter.GaussianBlur(110))

# glass card
card = Image.new("RGBA", (W, H), (0, 0, 0, 0))
cd = ImageDraw.Draw(card)
cd.rounded_rectangle((70, 70, W - 70, H - 70), radius=44, fill=(255, 255, 255, 150), outline=(255, 255, 255, 235), width=3)
img = Image.alpha_composite(img.convert("RGBA"), card)
d = ImageDraw.Draw(img)

def font(size, bold=True):
    for p, idx in (("/System/Library/Fonts/Helvetica.ttc", 1 if bold else 0),
                   ("/Library/Fonts/Arial Bold.ttf", 0),
                   ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 0)):
        if os.path.exists(p):
            try: return ImageFont.truetype(p, size, index=idx)
            except Exception: pass
    return ImageFont.load_default()

d.text((130, 150), NAME.upper(), font=font(34), fill=ACCENT, spacing=0)
d.text((130, 215), "AI-Powered", font=font(104), fill=TEXT)
d.text((130, 330), "QA Engineer", font=font(104), fill=STEEL)
d.rounded_rectangle((132, 470, 212, 478), radius=4, fill=RED)
d.text((130, 505), TAGLINE, font=font(30, False), fill=ACCENT)
img.convert("RGB").save(os.path.join(os.path.dirname(__file__), "..", "og-image.png"), optimize=True)
print("Wrote og-image.png")
