"""Builds our patched pixel font from Jersey 10 (@fontsource/jersey-10).

The only change: the capital A gets a round top like the O instead of a pointed one,
including the accented forms (Ä, Á, À, Â, Ã, Å). The font is renamed to "BitFrost Jersey"
and stays under the SIL Open Font License (see OFL.txt next to the output file).

Usage (needs Python 3 with `pip install fonttools brotli`):

    python3 scripts/patch-font.py

Pixel grid of the new A (1 pixel = 75 font units, row 0 = baseline):

    .#####.   row 9
    #######   row 8
    ###.###   row 7
    ##...##   rows 4-6
    #######   rows 2-3
    ##...##   rows 0-1
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import ttProgram

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'node_modules/@fontsource/jersey-10/files/jersey-10-latin-400-normal.woff2'
TARGET = ROOT / 'src/lib/assets/fonts/bitfrost-jersey-latin.woff2'
FAMILY = 'BitFrost Jersey'

# Outer contour clockwise, counter (hole) counter-clockwise, as TrueType expects
NEW_A = [
    [(0, 0), (0, 675), (75, 675), (75, 750), (450, 750), (450, 675), (525, 675),
     (525, 0), (375, 0), (375, 150), (150, 150), (150, 0)],
    [(150, 300), (375, 300), (375, 525), (300, 525), (300, 600), (225, 600),
     (225, 525), (150, 525)],
]
A_GLYPHS = ['A', 'Adieresis', 'Aacute', 'Agrave', 'Acircumflex', 'Atilde', 'Aring']


def contours_of(glyph, glyf):
    coords, ends, _ = glyph.getCoordinates(glyf)
    out, start = [], 0
    for end in ends:
        out.append([tuple(p) for p in coords[start:end + 1]])
        start = end + 1
    return out


def set_contours(glyph, contours, glyf):
    points = [p for c in contours for p in c]
    ends, n = [], 0
    for c in contours:
        n += len(c)
        ends.append(n - 1)
    glyph.coordinates = type(glyph.getCoordinates(glyf)[0])(points)
    glyph.endPtsOfContours = ends
    glyph.flags = bytearray([1] * len(points))  # all on-curve, pixel font
    glyph.numberOfContours = len(contours)
    glyph.program = ttProgram.Program()  # drop hinting for the changed outline
    glyph.program.fromBytecode(b'')
    glyph.recalcBounds(glyf)


def main():
    font = TTFont(SOURCE)
    glyf = font['glyf']
    old_a = [sorted(c) for c in contours_of(glyf['A'], glyf)]

    for name in A_GLYPHS:
        glyph = glyf[name]
        # keep accents and other extra contours, swap only the A body
        extra = [c for c in contours_of(glyph, glyf) if sorted(c) not in old_a]
        if len(extra) == len(contours_of(glyph, glyf)):
            raise SystemExit(f'{name}: A body not found, source font changed?')
        set_contours(glyph, NEW_A + extra, glyf)

    for record in font['name'].names:
        if record.nameID in (1, 16):
            record.string = FAMILY
        elif record.nameID == 4:
            record.string = f'{FAMILY} Regular'
        elif record.nameID == 6:
            record.string = FAMILY.replace(' ', '') + '-Regular'
        elif record.nameID == 3:
            record.string = f'{FAMILY}; patched from Jersey 10 by BitFrost Studio'

    TARGET.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = 'woff2'
    font.save(TARGET)
    print(f'wrote {TARGET.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
