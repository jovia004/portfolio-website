# Vendored libraries

Third-party code copied into this repo so the site has no runtime CDN dependency.
Each folder keeps its original MIT license file. Do not edit these files; replace them from upstream instead.

| Folder | What | Upstream | Version |
|---|---|---|---|
| `liquid-glass-js/` | WebGL "liquid glass" refraction for buttons and shapes (`container.js`) | https://github.com/dashersw/liquid-glass-js | `main`, files copied 2026-12-08 (`button.js` is included but not loaded) |
| `html2canvas/` | Takes the page snapshot that the glass refracts | https://github.com/niklasvh/html2canvas | 1.4.1 |

How they are used: see the "Liquid glass" script at the bottom of `index.html`.
Elements with `data-glass="pill"` or `data-glass="circle"` get a WebGL glass layer; the page still looks good with plain CSS glass if WebGL is unavailable.

## Local patch

`liquid-glass-js/container.js` has one small edit, marked `LOCAL PATCH` in the file: `ignoreElements` also skips any element with a `data-glass-ignore` attribute. `index.html` sets that attribute on every `.btn`, so dark neighbouring buttons are left out of the page snapshot and cannot bleed into the glass. Re-apply it if you replace the file from upstream.
