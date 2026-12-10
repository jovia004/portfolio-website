#!/usr/bin/env python3
"""
Draws the animated workflow diagrams shown behind each project card.

Run:   python3 scripts/make-workflows.py
Writes one SVG per project into assets/workflows/. No dependencies.

Each diagram is a list of nodes (boxes) and edges (connector paths) on a 360 x 440 canvas.
The SVGs animate on their own: connectors flow, a dot travels along each one, and a soft
highlight steps down the boxes in order. The page pauses all of it for visitors who prefer
reduced motion. Only public, non-confidential detail goes in here (it is published as-is).
"""
import os

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'workflows')
W, H = 360, 440
L, R, FULL = (30, 140), (190, 140), (30, 300)      # x, width of left half, right half, full row
CYCLE = 8.0                                         # seconds for the highlight to walk the diagram

COLORS = {'step': '#457b9d', 'pass': '#2a9d8f', 'fail': '#e63946', 'gate': '#285a78'}


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def node(col, y, h, title, sub='', kind='step'):
    x, w = col
    return dict(x=x, y=y, w=w, h=h, title=title, sub=sub, kind=kind)


def chip(x, y, w, title):
    return dict(x=x, y=y, w=w, h=30, title=title, sub='', kind='chip')


def edge(d, kind='step', dot=True, arrow=True):
    return dict(d=d, kind=kind, dot=dot, arrow=arrow)


def render(slug, label, nodes, edges):
    uid = slug.replace('-', '')
    out = []
    out.append(f'<svg xmlns="http://www.w3.org/2000/svg" class="wf" viewBox="14 8 {W - 28} {H - 8}" role="img" '
               f'aria-labelledby="t-{uid}" preserveAspectRatio="xMidYMid meet">')
    out.append(f'<title id="t-{uid}">{esc(label)}</title>')
    out.append('<style>'
               '.wf text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#1d3557}'
               '.wf .wf-t{font-size:12.5px;font-weight:700}.wf .wf-s{font-size:10px;fill:#34496a}'
               '.wf .wf-c{font-size:10.5px;font-weight:700}'
               '.wf .wf-box{fill:#fff;fill-opacity:.86;stroke-width:1.3}'
               '.wf .wf-e{fill:none;stroke-width:1.6;stroke-dasharray:5 5;stroke-linecap:round;'
               'animation:wf-flow 1.1s linear infinite}'
               '.wf .wf-g{fill:none;stroke:#3a86a8;stroke-width:3;opacity:0;animation:wf-glow ' + str(CYCLE) + 's ease-in-out infinite}'
               '@keyframes wf-flow{to{stroke-dashoffset:-20}}'
               '@keyframes wf-glow{0%{opacity:0}5%{opacity:.75}14%{opacity:0}100%{opacity:0}}'
               '@media (prefers-reduced-motion:reduce){.wf .wf-e,.wf .wf-g{animation:none}}'
               '</style>')
    out.append('<defs>')
    for k, c in COLORS.items():
        out.append(f'<marker id="a-{uid}-{k}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" '
                   f'orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>')
    out.append('</defs>')

    # connectors first, so boxes sit on top of them
    for i, e in enumerate(edges):
        c = COLORS[e['kind']]
        marker = f' marker-end="url(#a-{uid}-{e["kind"]})"' if e['arrow'] else ''
        out.append(f'<path class="wf-e" d="{e["d"]}" stroke="{c}"{marker}/>')
        if e['dot']:
            begin = round((i * 0.37) % 1.6, 2)
            out.append(f'<circle r="3" fill="{c}"><animateMotion dur="1.8s" begin="{begin}s" repeatCount="indefinite" '
                       f'path="{e["d"]}"/></circle>')

    order = [n for n in nodes]
    for i, n in enumerate(order):
        x, y, w, h = n['x'], n['y'], n['w'], n['h']
        kind = n['kind']
        rx = 15 if kind == 'chip' else 12
        stroke = {'pass': COLORS['pass'], 'fail': COLORS['fail'], 'gate': COLORS['gate']}.get(kind, '#a8dadc')
        delay = round(i * CYCLE * 0.85 / len(order), 2)
        out.append(f'<rect class="wf-g" x="{x - 2}" y="{y - 2}" width="{w + 4}" height="{h + 4}" rx="{rx + 2}" '
                   f'style="animation-delay:{delay}s"/>')
        out.append(f'<rect class="wf-box" x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" stroke="{stroke}"/>')
        cx = x + w / 2
        if kind == 'chip':
            out.append(f'<text class="wf-c" x="{cx}" y="{y + h / 2 + 4}" text-anchor="middle">{esc(n["title"])}</text>')
            continue
        if kind in ('pass', 'fail', 'gate'):
            mark = {'pass': '✓', 'fail': '✕', 'gate': '◆'}[kind]
            out.append(f'<circle cx="{x + 14}" cy="{y + 14}" r="7" fill="{COLORS[kind]}"/>'
                       f'<text x="{x + 14}" y="{y + 17.5}" text-anchor="middle" style="font-size:9px;font-weight:700;fill:#fff">{mark}</text>')
        lines = [s for s in n['sub'].split('\n') if s] if n['sub'] else []
        block = 13 + 13 * len(lines)
        ty = y + (h - block) / 2 + 11
        out.append(f'<text class="wf-t" x="{cx}" y="{ty}" text-anchor="middle">{esc(n["title"])}</text>')
        for j, s in enumerate(lines):
            out.append(f'<text class="wf-s" x="{cx}" y="{ty + 14 + 13 * j}" text-anchor="middle">{esc(s)}</text>')

    out.append('</svg>')
    path = os.path.join(OUT, slug + '.svg')
    with open(path, 'w') as f:
        f.write('\n'.join(out) + '\n')
    print('wrote', os.path.relpath(path))


def split(y_from, y_to, x_from=180):
    """one connector splitting into the left and right halves of the next row"""
    mid = (y_from + y_to) / 2
    return [edge(f'M{x_from} {y_from} V{mid} H100 V{y_to}'), edge(f'M{x_from} {y_from} V{mid} H260 V{y_to}')]


def merge(y_from, y_to, kinds=('step', 'step')):
    mid = (y_from + y_to) / 2
    return [edge(f'M100 {y_from} V{mid} H180 V{y_to}', kinds[0]), edge(f'M260 {y_from} V{mid} H180 V{y_to}', kinds[1])]


def down(y_from, y_to, x=180, kind='step'):
    return edge(f'M{x} {y_from} V{y_to}', kind)


os.makedirs(OUT, exist_ok=True)

# Cross-database data validation
n = [
    node(FULL, 14, 40, 'Daily run', 'scheduled, configurable sample size'),
    node(FULL, 78, 40, 'Pick a sample of records', 'today → last 3 days → last 7 days'),
    node(L, 142, 44, 'Primary DB', 'read the records'),
    node(R, 142, 44, 'Shadow DB', 'read the same records'),
    node(FULL, 212, 40, 'Map columns', 'column mapping + skip rules'),
    node(FULL, 276, 40, 'Compare field by field', 'flat fields and JSON paths'),
    node(L, 340, 40, 'Match', 'logged as clean', 'pass'),
    node(R, 340, 40, 'Mismatch', 'field-level diff', 'fail'),
    node(FULL, 398, 34, 'HTML + PDF diff report'),
]
e = [down(54, 78)] + split(118, 142) + merge(186, 212) + [down(252, 276)]
e += [edge('M180 316 V328 H100 V340', 'pass'), edge('M180 316 V328 H260 V340', 'fail')]
e += merge(380, 398, ('pass', 'fail'))
render('cross-db-data-validation', 'Workflow: daily cross-database data validation', n, e)

# Playwright UI suite
chips = ['Login', 'Products', 'Cart', 'Checkout', 'Bugs']
n = [
    node(FULL, 14, 40, 'Push or pull request', 'GitHub Actions starts the run'),
    node(FULL, 78, 40, 'Install + type check', 'npm ci · TypeScript check'),
    node(FULL, 142, 40, 'Log in once per account', 'setup step saves each session'),
    node(FULL, 206, 40, 'Run the specs in parallel', 'page objects · fixtures · seeded cart'),
] + [chip(30 + i * 61, 270, 56, c) for i, c in enumerate(chips)] + [
    node(L, 324, 40, 'Pass', 'HTML report kept', 'pass'),
    node(R, 324, 40, 'Fail', 'retried twice in CI', 'fail'),
    node(FULL, 390, 40, 'Report uploaded', 'traces + videos on failure'),
]
e = [down(54, 78), down(118, 142), down(182, 206)]
e += [edge(f'M180 246 V258 H{30 + i * 61 + 28} V270', dot=(i % 2 == 0)) for i in range(5)]
e += [edge(f'M{30 + i * 61 + 28} 300 V312 H180', dot=False, arrow=False) for i in range(5)]
e += [edge('M180 312 H100 V324', 'pass'), edge('M180 312 H260 V324', 'fail')]
e += merge(364, 390, ('pass', 'fail'))
render('playwright-ui-suite', 'Workflow: Playwright UI suite in CI', n, e)

# Playwright API suite
n = [
    node(L, 14, 52, 'Pull request', 'type check\n@smoke: 9 tests'),
    node(R, 14, 52, 'Main · daily', 'type check\nfull suite: 39 tests'),
    node(FULL, 90, 40, 'Fresh request context per test', 'own cookie jar · auth cached per worker'),
    node(FULL, 154, 40, 'Call the API through a typed client', '4 public services'),
    node(FULL, 218, 40, 'Validate the body with a schema', 'zod contract for every response'),
    node(L, 282, 40, 'Contract holds', 'status + schema OK', 'pass'),
    node(R, 282, 40, 'Contract drift', 'exact field reported', 'fail'),
    node(FULL, 344, 34, 'Teardown deletes the test data'),
    node(FULL, 400, 32, 'JUnit + HTML reports in CI'),
]
e = merge(66, 90) + [down(130, 154), down(194, 218)]
e += [edge('M180 258 V270 H100 V282', 'pass'), edge('M180 258 V270 H260 V282', 'fail')]
e += merge(322, 344, ('pass', 'fail')) + [down(378, 400)]
render('playwright-api-suite', 'Workflow: Playwright API suite with contract checks', n, e)

# LLM evaluation harness
n = [
    node(FULL, 14, 40, '40 written test cases', 'instruction · hallucination · tone · refusal'),
    node(L, 78, 46, 'Recorded mode', 'offline fixtures'),
    node(R, 78, 46, 'Live mode', 'calls the model API'),
    node(FULL, 148, 40, 'Model under test answers', 'one pytest test per case'),
    node(FULL, 212, 40, 'Graders score each answer', 'deterministic checks + optional LLM judge'),
    node(FULL, 276, 40, 'Metrics', 'pass rate · hallucination rate · refusals'),
    node(FULL, 340, 36, 'Release gate', 'pass rate ≥ 90%', 'gate'),
    node(L, 400, 32, 'Gate passes', '', 'pass'),
    node(R, 400, 32, 'Gate fails', '', 'fail'),
]
e = split(54, 78) + merge(124, 148) + [down(188, 212), down(252, 276), down(316, 340, kind='gate')]
e += [edge('M180 376 V388 H100 V400', 'pass'), edge('M180 376 V388 H260 V400', 'fail')]
render('llm-eval-harness', 'Workflow: LLM evaluation harness with a release gate', n, e)

# AI test-case assistant (card currently hidden on the site)
n = [
    node(FULL, 14, 40, 'Sprint ticket', 'story + acceptance criteria'),
    node(FULL, 78, 40, 'LLM readiness check', 'flags missing or vague criteria'),
    node(L, 142, 44, 'Not ready', 'sent back with gaps', 'fail'),
    node(R, 142, 44, 'Ready', 'on to test design', 'pass'),
    node(FULL, 212, 40, 'Draft test cases', 'one or more per acceptance criterion'),
    node(FULL, 276, 40, 'Human review', 'approve, edit or reject every case'),
    node(FULL, 340, 40, 'Coverage check', 'cases mapped to each criterion'),
    node(FULL, 400, 32, 'Plan posted to the tracker + CSV'),
]
e = [down(54, 78), edge('M180 118 V130 H100 V142', 'fail'), edge('M180 118 V130 H260 V142', 'pass')]
e += [edge('M30 164 H18 V34 H30', 'fail', dot=False), edge('M260 186 V199 H180 V212', 'pass')]
e += [down(252, 276), down(316, 340), down(380, 400)]
render('ai-test-case-assistant', 'Workflow: AI test-case assistant with human review', n, e)
