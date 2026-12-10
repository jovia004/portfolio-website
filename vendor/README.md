# Vendored libraries

Third-party code copied into this repo so the site has no runtime CDN dependency.
Each folder keeps its original MIT license file. Files are unmodified copies; to update, replace them from upstream.

| Folder | What | Upstream | Version |
|---|---|---|---|
| `liquid-glass-js/` | WebGL "liquid glass" refraction for the two hero orbs (`container.js`) | https://github.com/dashersw/liquid-glass-js | `main`, files copied 2026-12-08 (`button.js` is included but not loaded) |
| `html2canvas/` | Takes the page snapshot that the glass refracts | https://github.com/niklasvh/html2canvas | 1.4.1 |

How they are used: see the "Liquid glass" script at the bottom of `index.html`.
Elements with `data-glass="circle"` (or `"pill"`) get a WebGL glass layer; the page still looks good with plain CSS glass if WebGL is unavailable.
