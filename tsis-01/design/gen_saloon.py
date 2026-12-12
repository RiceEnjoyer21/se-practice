"""Generate the pixel-art saloon backdrop (inline SVG, 320x180 grid).

Sprites are ASCII maps: one character = one pixel, '.' = transparent.
Horizontal runs of the same colour are merged into one <rect>.
Usage: python gen_saloon.py <out.svg-fragment>
"""
import sys

P = {
    'K': '#140b06', 'k': '#2a1a0e',            # outline / dark
    'H': '#5a3a1e', 'h': '#2a1a0e',            # brown hat, band
    'W': '#e0d2b4', 'w': '#b8a888',            # white / shadow
    'S': '#d9a066', 's': '#a8743f',            # skin
    'E': '#1a0f08', 'M': '#3a2210',            # eyes, moustache
    'R': '#a83232', 'r': '#7a2222',            # red
    'B': '#3a5a8a', 'b': '#2a4064',            # blue
    'V': '#3b2a1a', 'v': '#2d6b4a',            # vest, green visor
    'Y': '#ffc24a', 'y': '#ff9a1a',            # lamp light
    'G': '#9ad0e8',                            # glass
    'D': '#8a6a48', 'd': '#5e4630',            # dog
    'O': '#c9a227', 'o': '#8a6d14',            # brass
    'C': '#f3e5c8', 'c': '#c8b898',            # cards / paper
    'N': '#2b2b2b', 'n': '#555555',            # grey
    'A': '#6b4a2a', 'a': '#4a3018',            # wood
    'L': '#e8dcc0',                            # bone (horns)
}


def sprite(x, y, rows, cls=None, extra='', sc=1):
    out = []
    for j, row in enumerate(rows):
        i = 0
        while i < len(row):
            ch = row[i]
            if ch == '.':
                i += 1
                continue
            k = i
            while k < len(row) and row[k] == ch:
                k += 1
            out.append(f'<rect x="{x + i * sc}" y="{y + j * sc}" width="{(k - i) * sc}" height="{sc}" fill="{P[ch]}"/>')
            i = k
    body = ''.join(out)
    if cls:
        return f'<g class="{cls}"{extra}>{body}</g>'
    return body


def r(x, y, w, h, fill, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"{extra}/>'


COWBOY = lambda hat, band, shirt, shade: [
    '.....' + hat * 4 + '.....',
    '....' + hat * 6 + '....',
    '..' + hat * 2 + band * 6 + hat * 2 + '..',
    '.' + hat * 12 + '.',
    '.....SSSS.....',
    '.....SESE.....',
    '.....SSSS.....',
    '.....MssM.....',
    '......SS......',
    '...' + shirt * 8 + '...',
    '..' + shirt * 3 + 'V' + shirt * 2 + 'V' + shirt * 3 + '..',
    '..' + shirt * 2 + 'VV' + shirt * 2 + 'VV' + shirt * 2 + '..',
    '.S' + shirt * 2 + 'VV' + shade * 2 + 'VV' + shirt * 2 + 'S.',
    '.S.' + shirt + 'VV' + shade * 2 + 'VV' + shirt + '.S.',
]

BARTENDER = [
    '....KKKK....',
    '...KKKKKK...',
    '...SSSSSS...',
    '...SESSES...',
    '...SSSSSS...',
    '...SMMMMS...',
    '....SSSS....',
    '..WWWRRWWW..',
    '.WWKKRRKKWW.',
    '.WWKKWWKKWW.',
    '.SWKKWWKKW..',
    '..WKKWWKKW..',
    '..WKKWWKKW..',
]
POLISH_ARM = [
    '.GG.',
    'GGGG',
    'SGGS',
    '.SS.',
    '.W..',
]

PLAYER_BACK = [   # piano player seen from behind, bowler hat
    '...KKKK...',
    '..KKKKKK..',
    '.KKKKKKKK.',
    '...kkkk...',
    '...SSSS...',
    '..BBBBBB..',
    '.BBBBBBBB.',
    '.BBbBBbBB.',
    '.BBbBBbBB.',
    '.BBBBBBBB.',
    '..aa..aa..',
]
PIANO_HANDS = ['S....S', 'S....S']

POKER = [
    '....vvvv....',
    '..vvvvvvvv..',
    '....SSSS....',
    '....SESE....',
    '....SSSS....',
    '....MSSM....',
    '.....SS.....',
    '..WWWWWWWW..',
    '.WWVWWWWVWW.',
    '.WVVWWWWVVW.',
    'SWVVWWWWVVWS',
    'S.WVWWWWVW.S',
]

DOG = [
    '..dd............',
    '.dDDd...........',
    'dDEDDDDDDDDDd...',
    'dDDDDDDDDDDDDDd.',
    '.DDDDDDDDDDDDDDd',
    '..dd..dd...dd.dd',
]
CAT = [
    '.K...K.',
    '.KK.KK.',
    '.KYKYK.',
    '.KKKKK.',
    '..KKK..',
    '.KKKKK.',
    '.KKKKK.',
    'KKKKKKK',
    '.KK.KK.',
]
CAT_TAIL = ['K', 'K', 'K', 'KK', '.K']
LAMP = [
    '..KK..',
    '.KKKK.',
    'KYYYYK',
    'KYyyYK',
    'KYYYYK',
    '.KKKK.',
]
BUBBLE_DOTS = [
    'WWWWWWWWW',
    'WEWWEWWEW',
    'WWWWWWWWW',
    '..WW.....',
    '..W......',
]
BUBBLE_BANG = [
    'WWWWW',
    'WWRWW',
    'WWRWW',
    'WWWWW',
    'WWRWW',
    'WWWWW',
    '...WW',
    '....W',
]


def scene():
    s = []
    # ---- back wall: striped wallpaper, molding, wainscot -----------------
    s.append(r(0, 0, 320, 180, '#1d0f0f'))
    s.append(r(0, 0, 320, 8, '#140b06'))
    for x in range(0, 320, 40):
        s.append(r(x, 0, 6, 8, '#2a1a0e'))                       # ceiling beams
    s.append(r(0, 8, 320, 2, '#4a2e18'))                          # molding
    s.append(r(0, 10, 320, 100, '#2b1416'))
    for x in range(4, 320, 10):
        s.append(r(x, 10, 2, 100, '#341a1d'))                    # stripes
        for y in range(16, 108, 12):
            s.append(r(x + 5, y, 1, 1, '#4a2228'))               # tiny motif
    s.append(r(0, 108, 320, 2, '#4a2e18'))
    s.append(r(0, 110, 320, 18, '#3b2414'))                       # wainscot
    for x in range(0, 320, 16):
        s.append(r(x + 2, 112, 12, 14, '#33200f'))
        s.append(r(x + 2, 112, 12, 1, '#4a2e18'))
    # ---- floor planks ----------------------------------------------------
    for i, y in enumerate(range(128, 180, 6)):
        s.append(r(0, y, 320, 6, '#4a2e18' if i % 2 else '#3f2614'))
        s.append(r(0, y, 320, 1, '#2a1a0e'))
        off = (i * 23) % 40
        for x in range(off, 320, 40):
            s.append(r(x, y, 1, 6, '#2a1a0e'))
    # ---- doorway with moonlight and swinging doors -----------------------
    s.append(r(6, 46, 40, 82, '#3b2414'))
    s.append(r(10, 50, 32, 78, '#1e2a52'))
    for (x, y) in [(14, 56), (30, 60), (22, 70), (38, 54), (16, 84)]:
        s.append(r(x, y, 1, 1, '#f3e5c8'))
    s.append(sprite(28, 58, ['.WW', 'WWW', 'WWW', '.WW'], ))       # moon
    s.append(r(10, 108, 32, 20, '#2b2a3a'))                       # moonlit floor outside
    doors = []
    for half, x0 in ((0, 11), (1, 27)):
        doors.append(r(x0, 80, 14, 26, '#6b4a2a'))
        for k in range(3):
            doors.append(r(x0 + 2, 83 + k * 7, 10, 4, '#4a3018'))
        doors.append(r(x0, 80, 14, 1, '#8a6a48'))
    s.append('<g class="sl-doors">' + ''.join(doors) + '</g>')
    s.append(r(10, 128, 40, 2, '#1e2a52', ' opacity="0.5"'))      # moonlight spill
    # ---- dog sleeping by the door + zzz --------------------------------
    s.append(sprite(14, 156, DOG, sc=2))
    s.append(sprite(42, 146, ['WWW', '..W', '.W.', 'WWW'], 'sl-z z1'))
    s.append(sprite(48, 140, ['WW', '.W', 'WW'], 'sl-z z2'))
    # ---- framed landscape picture (my own mesas) -----------------------
    s.append(r(56, 28, 40, 26, '#8a6a48'))
    s.append(r(58, 30, 36, 22, '#e08a4a'))
    s.append(r(58, 30, 36, 8, '#f2b06a'))
    s.append(r(58, 42, 36, 10, '#a85a2a'))
    s.append(r(62, 38, 10, 8, '#7a3a2a'))
    s.append(r(78, 36, 12, 10, '#7a3a2a'))
    s.append(r(84, 32, 3, 3, '#fff0b0'))
    # ---- piano with player and candles ---------------------------------
    s.append(r(52, 84, 46, 44, '#3a1f10'))
    s.append(r(52, 84, 46, 3, '#5a3220'))
    s.append(r(56, 90, 38, 12, '#2a160b'))
    for x in range(56, 94, 4):
        s.append(r(x, 90, 1, 12, '#3a1f10'))
    s.append(r(54, 102, 42, 5, '#f3e5c8'))
    for x in range(56, 94, 4):
        s.append(r(x, 102, 2, 3, '#140b06'))
    s.append(r(54, 107, 42, 2, '#2a160b'))
    s.append(r(58, 109, 3, 19, '#2a160b'))
    s.append(r(90, 109, 3, 19, '#2a160b'))
    for x in (58, 88):
        s.append(r(x, 78, 2, 6, '#f3e5c8'))
        s.append(sprite(x, 75, ['Y', 'y', '.'], 'sl-flame'))
    s.append(sprite(65, 98, PLAYER_BACK, sc=2))
    s.append(sprite(63, 104, ['S........S', 'S........S'], 'sl-keys', sc=2))
    s.append(r(66, 120, 18, 3, '#5a3220'))                        # stool
    s.append(r(74, 123, 3, 7, '#2a160b'))
    # ---- wanted poster + dart board ------------------------------------
    s.append(sprite(108, 34, [
        'cCCCCCCCCCCCCCCc',
        'CKK.K.KK.KK.KKCC'.replace('.', 'C'),
        'CCCCCCCCCCCCCCCC',
        'CCCCCwwwwwwCCCCC',
        'CCCCwwwwwwwwCCCC',
        'CCCCwwwwwwwwCCCC',
        'CCCCCwwwwwwCCCCC',
        'CCCCCCwwwwCCCCCC',
        'CCCCCCCCCCCCCCCC',
        'CCKKKKKKKKKKKKCC',
        'CCCCCCCCCCCCCCCC',
        'CCOOOCCCCCCCCCCC',
        'cCCCCCCCCCCCCCCc',
    ]))
    s.append(r(115, 33, 2, 2, '#8a8a8a'))                         # nail
    s.append(sprite(112, 66, [
        '..KKKK..',
        '.KRWWRK.',
        'KRWRRWRK',
        'KWRYYRWK',
        'KWRYYRWK',
        'KRWRRWRK',
        '.KRWWRK.',
        '..KKKK..',
    ]))
    s.append(r(118, 68, 4, 1, '#d8d8d8'))                          # a dart
    # ---- back bar: shelves, bottles, mirror, horns ----------------------
    s.append(r(138, 30, 176, 54, '#24140a'))
    s.append(r(190, 30, 62, 34, '#8a6a48'))
    s.append(r(192, 32, 58, 30, '#3d4a5a'))
    s.append(r(196, 34, 3, 26, '#5d6e80'))                         # reflection streak
    s.append(r(202, 34, 1, 26, '#4d5e70'))
    s.append(sprite(206, 22, [
        'LL.................LL',
        '.LL...............LL.',
        '..LLL..aaaaaaa..LLL..',
        '....LLLaaaaaaaLLL....',
        '.......aaKaaKa.......',
        '........aaaaa........',
    ]))
    bottle_cols = ['#7a9a3a', '#c94a3a', '#c9a227', '#4a8a9a', '#8a5aa0', '#c97a3a', '#3a7a4a']
    n = 0
    for (x0, x1) in ((142, 188), (254, 310)):
        for y in (38, 52, 66):
            s.append(r(x0 - 2, y + 12, x1 - x0 + 4, 2, '#5a3a1e'))  # shelf
            x = x0
            while x + 4 <= x1:
                col = bottle_cols[n % len(bottle_cols)]
                h = 8 + (n * 5) % 4
                s.append(r(x + 1, y + 12 - h, 4, h, col))
                s.append(r(x + 2, y + 12 - h - 3, 2, 3, col))
                s.append(r(x + 2, y + 12 - h + 1, 1, h - 3, '#ffffff', ' opacity="0.35"'))
                if n % 3 == 0:
                    s.append(r(x + 1, y + 12 - h + 3, 4, 3, '#f3e5c8'))  # label
                x += 7
                n += 1
    # ---- bartender behind the counter -----------------------------------
    s.append(sprite(206, 60, BARTENDER, sc=2))
    s.append(sprite(224, 74, POLISH_ARM, 'sl-polish', sc=2))
    # ---- counter ---------------------------------------------------------
    s.append(r(134, 86, 186, 4, '#8a5a34'))
    s.append(r(134, 86, 186, 1, '#a87444'))
    s.append(r(136, 90, 184, 28, '#5a3420'))
    for x in range(140, 320, 22):
        s.append(r(x, 93, 18, 22, '#4a2a18'))
        s.append(r(x, 93, 18, 1, '#6b4226'))
    s.append(r(136, 116, 184, 2, '#c9a227'))                       # brass foot rail
    # glasses on the counter
    for x in (150, 176, 262):
        s.append(sprite(x, 81, ['GGG', 'GYG', 'GGG', '.G.', 'GGG']))
    # ---- cat on the counter ---------------------------------------------
    s.append(sprite(290, 68, CAT, sc=2))
    s.append(sprite(304, 72, CAT_TAIL, 'sl-tail', sc=2))
    # ---- stools ------------------------------------------------------------
    for x in (148, 174, 262, 288):
        s.append(r(x, 118, 12, 3, '#a83232'))
        s.append(r(x, 118, 12, 1, '#c94a4a'))
        s.append(r(x + 5, 121, 2, 13, '#2a1a0e'))
        s.append(r(x + 2, 133, 8, 1, '#2a1a0e'))
    # ---- spittoon ------------------------------------------------------------
    s.append(sprite(196, 124, ['.OOOO.', 'OOOOOO', '.oOOo.', '.oooo.']))
    # ---- hanging lamps with light pools -------------------------------------
    for i, x in enumerate((40, 120, 228, 292)):
        s.append(r(x + 2, 8, 1, 16, '#2a1a0e'))
        glow = ''.join(r(x + 3 - rr, 27 - rr, 2 * rr, 2 * rr, '#ffb000', ' opacity="0.06"')
                       for rr in (6, 10, 14))
        s.append(f'<g class="sl-glow g{i % 2 + 1}">{glow}</g>')
        s.append(sprite(x, 24, LAMP, f'sl-lamp l{i % 2 + 1}'))
    # ---- ceiling fan --------------------------------------------------------
    s.append(r(165, 8, 2, 4, '#2a1a0e'))
    s.append(r(163, 12, 6, 2, '#5a3a1e'))
    s.append(f'<g class="sl-fan">{r(150, 12, 32, 2, "#3b2414")}</g>')
    # ---- table with two talking cowboys --------------------------------------
    s.append(sprite(82, 112, COWBOY('H', 'h', 'R', 'r'), 'sl-cowboy-a', sc=2))
    s.append(sprite(134, 112, COWBOY('W', 'h', 'B', 'b'), 'sl-cowboy-b', sc=2))
    s.append(r(96, 138, 58, 5, '#6b4a2a'))
    s.append(r(96, 138, 58, 1, '#8a6a48'))
    s.append(r(123, 143, 4, 18, '#3b2414'))
    s.append(r(113, 160, 24, 2, '#3b2414'))
    s.append(sprite(114, 132, ['GGG', 'GYG', 'GGG', '.G.', 'GGG']))
    s.append(sprite(132, 132, ['GGG', 'GYG', 'GGG', '.G.', 'GGG']))
    s.append(r(108, 134, 4, 1, '#8a5a34'))                            # cigar
    s.append(r(112, 134, 1, 1, '#ff6a1a'))
    s.append(sprite(102, 100, BUBBLE_DOTS, 'sl-bubble-a', sc=2))
    s.append(sprite(160, 96, BUBBLE_BANG, 'sl-bubble-b', sc=2))
    for k in range(3):
        s.append(f'<g class="sl-smoke s{k + 1}">'
                 + r(112, 130, 2, 2, '#bdbdbd') + r(113, 128, 1, 1, '#9a9a9a') + '</g>')
    # ---- poker table ---------------------------------------------------------
    s.append(sprite(238, 120, POKER, 'sl-poker', sc=2))
    s.append(r(222, 144, 56, 8, '#2d6b4a'))
    s.append(r(220, 146, 60, 4, '#2d6b4a'))
    s.append(r(222, 152, 56, 2, '#5a3420'))
    s.append(r(220, 144, 2, 2, '#5a3420'))
    s.append(r(278, 144, 2, 2, '#5a3420'))
    for x in (228, 234, 260, 266):
        s.append(sprite(x, 145, ['CC', 'CR', 'CC']))
    for x, col in ((244, '#c94a3a'), (247, '#3a5a8a'), (250, '#f3e5c8'), (253, '#c94a3a')):
        s.append(r(x, 147, 2, 2, col))
    s.append(r(228, 154, 3, 16, '#3b2414'))
    s.append(r(269, 154, 3, 16, '#3b2414'))
    s.append(r(260, 139, 4, 1, '#5a3a1e'))                            # pipe
    s.append(r(263, 136, 2, 3, '#3a2210'))
    for k in range(3):
        s.append(f'<g class="sl-smoke s{k + 1} p">'
                 + r(263, 132, 2, 2, '#bdbdbd') + r(265, 130, 1, 1, '#9a9a9a') + '</g>')
    # ---- dust in the lamp light -----------------------------------------------
    for i, (x, y) in enumerate([(118, 34), (126, 42), (226, 36), (290, 40), (42, 36)]):
        s.append(f'<g class="sl-dust d{i % 3 + 1}">' + r(x, y, 1, 1, '#ffe8a8') + '</g>')
    # ---- soft vignette so the panels stay readable -----------------------------
    s.append(r(0, 0, 320, 180, '#000000', ' opacity="0.22"'))
    return ''.join(s)


svg = ('<svg class="backdrop-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" '
       'shape-rendering="crispEdges" preserveAspectRatio="xMidYMid slice">'
       '<!-- generated pixel-art saloon interior: see README (gen_saloon.py) -->'
       + scene() + '</svg>')
open(sys.argv[1], 'w', encoding='utf-8').write(svg)
print(len(svg), 'bytes')
