#!/usr/bin/env python3
"""
Draws the animated workflow diagrams shown behind each project card.

Run:   python3 scripts/make-workflows.py
Writes two SVGs per project into assets/workflows/ (no dependencies):
  <name>.svg         for wider cards (desktop, tablet)
  <name>-narrow.svg  a taller, narrower layout with bigger text, used on phones

Each diagram is a list of rows, top to bottom. A row is one box, two boxes side by side,
or a set of chips. Boxes, text wrapping and connectors are laid out automatically.
The SVGs animate on their own: connectors flow, a dot travels along each one, and a soft
highlight steps down the boxes in order. The page pauses all of it for visitors who prefer
reduced motion. Only public, non-confidential detail goes in here (it is published as-is).
"""
import os

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'workflows')
CYCLE = 8.0   # seconds for the highlight to walk the whole diagram
COLORS = {'step': '#457b9d', 'pass': '#2a9d8f', 'fail': '#e63946', 'gate': '#285a78'}

VARIANTS = {
    # x/w: content left and width; pgap: gap between paired boxes; rgap: gap between rows;
    # tfs/sfs/cfs: title, subtitle and chip font sizes
    'wide':   dict(x=30, w=300, pgap=20, rgap=24, tfs=12.5, sfs=10, cfs=10.5, suffix=''),
    'narrow': dict(x=10, w=240, pgap=12, rgap=22, tfs=14, sfs=11.5, cfs=12, suffix='-narrow'),
}


# ---------- spec helpers ----------
def box(title, sub='', kind='step'):
    return dict(title=title, sub=sub, kind=kind)


def one(b):
    return ('one', [b])


def two(a, b, link='both'):
    """link: which of the two boxes connects to the next row ('both', 'L' or 'R')"""
    return ('two', [a, b], link)


def chips(*names):
    return ('chips', [dict(title=n, sub='', kind='chip') for n in names])


# ---------- text ----------
def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def wrap(text, width_px, fs, bold):
    if not text:
        return []
    per = fs * (0.56 if bold else 0.5)
    limit = max(6, int(width_px / per))
    lines = []
    for seg in text.split('\n'):
        cur = ''
        for word in seg.split(' '):
            trial = (cur + ' ' + word).strip()
            if len(trial) <= limit or not cur:
                cur = trial
            else:
                lines.append(cur)
                cur = word
        if cur:
            lines.append(cur)
    return lines


# ---------- layout + render ----------
def build(slug, label, rows, v, loop=None):
    V = VARIANTS[v]
    X, Wd, tfs, sfs, cfs = V['x'], V['w'], V['tfs'], V['sfs'], V['cfs']
    half = (Wd - V['pgap']) / 2
    lh_t, lh_s = tfs + 3, sfs + 3.5
    placed = []          # per row: the boxes placed in it
    y = 10

    def measure(b, w):
        inner = w - (34 if b['kind'] in ('pass', 'fail', 'gate') else 14)
        b['tl'] = wrap(b['title'], inner, tfs, True)
        b['sl'] = wrap(b['sub'], inner, sfs, False)
        return max(32, 18 + len(b['tl']) * lh_t + len(b['sl']) * lh_s - 3)

    for row in rows:
        kind, items = row[0], row[1]
        if kind == 'one':
            b = dict(items[0]); h = measure(b, Wd)
            b.update(x=X, y=y, w=Wd, h=h); placed.append([b]); y += h
        elif kind == 'two':
            a, c = dict(items[0]), dict(items[1])
            h = max(measure(a, half), measure(c, half))
            a.update(x=X, y=y, w=half, h=h); c.update(x=X + half + V['pgap'], y=y, w=half, h=h)
            placed.append([a, c]); y += h
        else:  # chips: one row across on wide cards, wrapped inside a dashed group on narrow ones
            ch, gap = cfs * 2.4, 6
            out = []
            if v == 'wide':
                n = len(items); w = (Wd - gap * (n - 1)) / n
                for i, c in enumerate(items):
                    c = dict(c); c.update(x=X + i * (w + gap), y=y, w=w, h=ch); out.append(c)
                h = ch
            else:
                pad = 8
                ws = [len(c['title']) * cfs * 0.62 + 22 for c in items]
                lines, cur, cw = [], [], 0
                for c, w in zip(items, ws):
                    if cur and cw + gap + w > Wd - 2 * pad:
                        lines.append(cur); cur, cw = [], 0
                    cur.append((c, w)); cw += (gap if cw else 0) + w
                lines.append(cur)
                yy = y + pad
                for ln in lines:
                    tot = sum(w for _, w in ln) + gap * (len(ln) - 1)
                    xx = X + (Wd - tot) / 2
                    for c, w in ln:
                        c = dict(c); c.update(x=xx, y=yy, w=w, h=ch); out.append(c); xx += w + gap
                    yy += ch + gap
                h = yy - gap + pad - y
            placed.append(out + [dict(kind='group', x=X, y=y, w=Wd, h=h, wide=(v == 'wide'))])
            y += h
        y += V['rgap']
    H = y - V['rgap'] + 10

    cx = X + Wd / 2
    edges = []

    def e(d, k='step', dot=True, arrow=True):
        edges.append(dict(d=d, k=k, dot=dot, arrow=arrow))

    def kof(b):
        return b['kind'] if b['kind'] in ('pass', 'fail', 'gate') else 'step'

    for i in range(len(rows) - 1):
        A, B = placed[i], placed[i + 1]
        ka, kb = rows[i][0], rows[i + 1][0]
        a_bot = (A[-1] if ka == 'chips' else A[0])['y'] + (A[-1] if ka == 'chips' else A[0])['h']
        b_top = (B[-1] if kb == 'chips' else B[0])['y']
        mid = (a_bot + b_top) / 2
        link = rows[i][2] if ka == 'two' else 'both'
        if ka == 'one' and kb == 'one':
            e(f'M{cx} {a_bot} V{b_top}', kof(B[0]))
        elif ka == 'one' and kb == 'two':
            for b in B:
                e(f'M{cx} {a_bot} V{mid} H{b["x"] + b["w"] / 2} V{b_top}', kof(b))
        elif ka == 'two' and kb == 'one':
            for side, a in zip('LR', A):
                if link in ('both', side):
                    e(f'M{a["x"] + a["w"] / 2} {a_bot} V{mid} H{cx} V{b_top}', kof(a))
        elif ka == 'two' and kb == 'two':
            for a, b in zip(A, B):
                e(f'M{a["x"] + a["w"] / 2} {a_bot} V{b_top}', kof(b))
        elif kb == 'chips':
            if B[-1]['wide']:
                for j, c in enumerate(B[:-1]):
                    e(f'M{cx} {a_bot} V{mid} H{c["x"] + c["w"] / 2} V{c["y"]}', dot=(j % 2 == 0))
            else:
                e(f'M{cx} {a_bot} V{b_top}')
        elif ka == 'chips':
            if A[-1]['wide']:
                for c in A[:-1]:
                    e(f'M{c["x"] + c["w"] / 2} {c["y"] + c["h"]} V{mid} H{cx}', dot=False, arrow=False)
                start = f'M{cx} {mid}'
            else:
                start = f'M{cx} {a_bot} V{mid}'
            if kb == 'two':
                for b in B:
                    e(f'{start} H{b["x"] + b["w"] / 2} V{b_top}', kof(b))
            else:
                e(f'{start} V{b_top}')
    if loop:   # e.g. "not ready" goes back to the first box, drawn down the left margin
        fr, to = loop
        a, b = placed[fr][0], placed[to][0]
        lx = X - 12
        e(f'M{a["x"]} {a["y"] + a["h"] / 2} H{lx} V{b["y"] + b["h"] / 2} H{b["x"]}', kof(a), dot=False)

    uid = (slug + V['suffix']).replace('-', '')
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" class="wf" viewBox="{X - 20} 2 {Wd + 40} {H}" role="img" '
         f'aria-labelledby="t-{uid}" preserveAspectRatio="xMidYMid meet">',
         f'<title id="t-{uid}">{esc(label)}</title>',
         '<style>'
         '.wf text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#1d3557}'
         f'.wf .wf-t{{font-size:{tfs}px;font-weight:700}}.wf .wf-s{{font-size:{sfs}px;fill:#34496a}}'
         f'.wf .wf-c{{font-size:{cfs}px;font-weight:700}}'
         '.wf .wf-box{fill:#fff;fill-opacity:.86;stroke-width:1.3}'
         '.wf .wf-grp{fill:#fff;fill-opacity:.35;stroke:#a8dadc;stroke-width:1.2;stroke-dasharray:4 4}'
         '.wf .wf-e{fill:none;stroke-width:1.6;stroke-dasharray:5 5;stroke-linecap:round;animation:wf-flow 1.1s linear infinite}'
         f'.wf .wf-g{{fill:none;stroke:#3a86a8;stroke-width:3;opacity:0;animation:wf-glow {CYCLE}s ease-in-out infinite}}'
         '@keyframes wf-flow{to{stroke-dashoffset:-20}}'
         '@keyframes wf-glow{0%{opacity:0}5%{opacity:.75}14%{opacity:0}100%{opacity:0}}'
         '@media (prefers-reduced-motion:reduce){.wf .wf-e,.wf .wf-g{animation:none}}'
         '</style>', '<defs>']
    for k, c in COLORS.items():
        o.append(f'<marker id="a-{uid}-{k}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" '
                 f'orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>')
    o.append('</defs>')

    for row in placed:          # dashed chip groups sit underneath everything
        for b in row:
            if b['kind'] == 'group' and not b['wide']:
                o.append(f'<rect class="wf-grp" x="{b["x"]}" y="{b["y"]}" width="{b["w"]}" height="{b["h"]}" rx="14"/>')
    for i, ed in enumerate(edges):
        c = COLORS[ed['k']]
        mk = f' marker-end="url(#a-{uid}-{ed["k"]})"' if ed['arrow'] else ''
        o.append(f'<path class="wf-e" d="{ed["d"]}" stroke="{c}"{mk}/>')
        if ed['dot']:
            o.append(f'<circle r="3" fill="{c}"><animateMotion dur="1.8s" begin="{round((i * 0.37) % 1.6, 2)}s" '
                     f'repeatCount="indefinite" path="{ed["d"]}"/></circle>')

    boxes = [b for row in placed for b in row if b['kind'] != 'group']
    for i, b in enumerate(boxes):
        x, yb, w, h, k = b['x'], b['y'], b['w'], b['h'], b['kind']
        rx = h / 2 if k == 'chip' else 12
        stroke = {'pass': COLORS['pass'], 'fail': COLORS['fail'], 'gate': COLORS['gate']}.get(k, '#a8dadc')
        delay = round(i * CYCLE * 0.85 / len(boxes), 2)
        o.append(f'<rect class="wf-g" x="{x - 2}" y="{yb - 2}" width="{w + 4}" height="{h + 4}" rx="{rx + 2}" style="animation-delay:{delay}s"/>')
        o.append(f'<rect class="wf-box" x="{x}" y="{yb}" width="{w}" height="{h}" rx="{rx}" stroke="{stroke}"/>')
        mx = x + w / 2
        if k == 'chip':
            o.append(f'<text class="wf-c" x="{mx}" y="{yb + h / 2 + cfs * 0.36}" text-anchor="middle">{esc(b["title"])}</text>')
            continue
        if k in ('pass', 'fail', 'gate'):
            mark = {'pass': '✓', 'fail': '✕', 'gate': '◆'}[k]
            o.append(f'<circle cx="{x + 14}" cy="{yb + 14}" r="7" fill="{COLORS[k]}"/>'
                     f'<text x="{x + 14}" y="{yb + 17.5}" text-anchor="middle" style="font-size:9px;font-weight:700;fill:#fff">{mark}</text>')
        block = len(b['tl']) * lh_t + len(b['sl']) * lh_s
        ty = yb + (h - block) / 2 + tfs * 0.95
        for j, t in enumerate(b['tl']):
            o.append(f'<text class="wf-t" x="{mx}" y="{ty + j * lh_t}" text-anchor="middle">{esc(t)}</text>')
        sy = ty + len(b['tl']) * lh_t + 0.5
        for j, t in enumerate(b['sl']):
            o.append(f'<text class="wf-s" x="{mx}" y="{sy + j * lh_s}" text-anchor="middle">{esc(t)}</text>')
    o.append('</svg>')

    path = os.path.join(OUT, slug + V['suffix'] + '.svg')
    with open(path, 'w') as f:
        f.write('\n'.join(o) + '\n')
    print('wrote', os.path.relpath(path))


def make(slug, label, rows, loop=None):
    for v in VARIANTS:
        build(slug, label, rows, v, loop)


os.makedirs(OUT, exist_ok=True)

make('cross-db-data-validation', 'Workflow: daily cross-database data validation', [
    one(box('Daily run', 'scheduled, configurable sample size')),
    one(box('Pick a sample of records', 'today → last 3 days → last 7 days')),
    two(box('Primary DB', 'read the records'), box('Shadow DB', 'read the same records')),
    one(box('Map columns', 'column mapping + skip rules')),
    one(box('Compare field by field', 'flat fields and JSON paths')),
    two(box('Match', 'logged as clean', 'pass'), box('Mismatch', 'field-level diff', 'fail')),
    one(box('HTML + PDF diff report')),
])

make('playwright-ui-suite', 'Workflow: Playwright UI suite in CI', [
    one(box('Push or pull request', 'GitHub Actions starts the run')),
    one(box('Install + type check', 'npm ci · TypeScript check')),
    one(box('Log in once per account', 'setup step saves each session')),
    one(box('Run the specs in parallel', 'page objects · fixtures · seeded cart')),
    chips('Login', 'Products', 'Cart', 'Checkout', 'Bugs'),
    two(box('Pass', 'HTML report kept', 'pass'), box('Fail', 'retried twice in CI', 'fail')),
    one(box('Report uploaded', 'traces + videos on failure')),
])

make('playwright-api-suite', 'Workflow: Playwright API suite with contract checks', [
    two(box('Pull request', 'type check\n@smoke: 9 tests'), box('Main · daily', 'type check\nfull suite: 39 tests')),
    one(box('Fresh request context per test', 'own cookie jar · auth cached per worker')),
    one(box('Call the API through a typed client', '4 public services')),
    one(box('Validate the body with a schema', 'zod contract for every response')),
    two(box('Contract holds', 'status + schema OK', 'pass'), box('Contract drift', 'exact field reported', 'fail')),
    one(box('Teardown deletes the test data')),
    one(box('JUnit + HTML reports in CI')),
])

make('llm-eval-harness', 'Workflow: LLM evaluation harness with a release gate', [
    one(box('40 written test cases', 'instruction · hallucination · tone · refusal')),
    two(box('Recorded mode', 'offline fixtures'), box('Live mode', 'calls the model API')),
    one(box('Model under test answers', 'one pytest test per case')),
    one(box('Graders score each answer', 'deterministic checks + optional LLM judge')),
    one(box('Metrics', 'pass rate · hallucination rate · refusals')),
    one(box('Release gate', 'pass rate ≥ 90%', 'gate')),
    two(box('Gate passes', '', 'pass'), box('Gate fails', '', 'fail')),
])

make('jarvis-qa-assistant', 'Workflow: Jarvis, an AI assistant that takes a ticket from analysis to a drafted QA result', [
    one(box('Read the ticket', 'criteria, comments, attached API runs')),
    two(box('Scan merge requests', 'code copies the changed files'), box('Search the code index', 'read-only lookups')),
    one(box('Quote check', 'a finding without an exact quote is dropped', 'gate')),
    one(box('Write test cases', 'tied to criteria, risks and unhappy paths')),
    one(box('QA review', 'coverage facts computed by code')),
    two(box('Gaps', 'cases updated', 'fail'), box('Covered', 'on to automation', 'pass'), link='R'),
    one(box('Automate + run API specs', 'Playwright, test environment only')),
    one(box('Proof + draft comment', 'pass only when a spec ran and passed')),
    one(box('My approval', 'nothing is posted without it', 'gate')),
], loop=(5, 3))

# card currently hidden on the site
make('ai-test-case-assistant', 'Workflow: AI test-case assistant with human review', [
    one(box('Sprint ticket', 'story + acceptance criteria')),
    one(box('LLM readiness check', 'flags missing or vague criteria')),
    two(box('Not ready', 'sent back with gaps', 'fail'), box('Ready', 'on to test design', 'pass'), link='R'),
    one(box('Draft test cases', 'one or more per acceptance criterion')),
    one(box('Human review', 'approve, edit or reject every case')),
    one(box('Coverage check', 'cases mapped to each criterion')),
    one(box('Plan posted to the tracker + CSV')),
], loop=(2, 0))
