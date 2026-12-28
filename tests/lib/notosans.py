# Creates notosans.json: letters drawn from the Noto Sans font file, so the reader is also tested with other shapes than its own
# Usage: python notosans.py <NotoSans-Regular.ttf>
import json, sys
from PIL import Image, ImageDraw, ImageFont

font = ImageFont.truetype(sys.argv[1], 12.5, layout_engine=ImageFont.Layout.BASIC)
glyphs = []

for chr in "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789[]:.,'!?-":
    width = max(1, round(font.getlength(chr)))
    image = Image.new("L", (width + 1, 13), 0)
    ImageDraw.Draw(image).text((0, 9), chr, font=font, fill=255, anchor="ls")
    glyphs.append({"chr": chr, "width": width, "pixels": [image.getpixel((x, y)) for x in range(width + 1) for y in range(13)]})

with open("notosans.json", "w") as file:
    file.write("[\n" + ",\n".join(json.dumps(glyph, separators=(",", ":")) for glyph in glyphs) + "\n]\n")
