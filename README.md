# John Vianny

**AI-Powered QA Engineer** · QA Lead · Tiruchirappalli, Tamil Nadu, India

I lead quality for product and microservices teams. I build the automation, performance and CI/CD safety nets that let teams ship faster, with fewer surprises in production. I have 10+ years across web, API and microservices platforms, and I use AI agents to take on repetitive QA work while I keep the judgement, the risk calls and the sign-off.

## What I do

- **Test automation:** UI and API frameworks with Playwright, Selenium and Cypress, wired into CI.
- **Performance testing:** load and stress testing with JMeter and k6, with thresholds that gate releases.
- **Quality leadership:** test strategy, release validation, defect triage, and mentoring QA teams.
- **AI-assisted QA:** LLM-driven test design, custom MCP agents, and evaluation harnesses for AI features.

## How I use AI in QA

1. **Understand:** agents read requirements and flag gaps before testing starts.
2. **Design:** draft test cases from acceptance criteria; I review every one.
3. **Automate:** generate and maintain API and UI tests wired into CI.
4. **Triage:** summarise failures and logs so root causes surface faster.

## Selected work

| Project | What it is |
|---|---|
| [Cross-DB data validation](https://github.com/jovia004/cross-db-data-validation) | Compares records between two databases during a service migration and produces HTML and PDF diff reports. |
| AI test-case assistant | Checks ticket readiness with an LLM, drafts test cases from acceptance criteria, and keeps a human approving every case. Case study coming soon. |
| [Playwright UI suite](https://github.com/jovia004/playwright-ui-suite) | 32 TypeScript tests with page objects and fixtures, running in GitHub Actions on every push. |
| [Playwright API suite](https://github.com/jovia004/playwright-api-suite) | 39 API tests against four public services with schema contract checks, and a CI summary that reports flaky tests. |
| [LLM evaluation harness](https://github.com/jovia004/llm-eval-harness) | 40 pytest cases scoring instruction following, hallucination, tone and refusal behaviour, with a release gate for CI. |

## Experience

- **Quality Assurance Lead**, Nomni (previously Liven), 2024 to present
- **Senior QA Engineer**, Vaken Technologies, 2020 to 2024
- **Junior Engineer, QA**, Infoview Technologies, 2018 to 2020
- **Engineering Trainee, QA**, Infoview Technologies, 2016 to 2018

## Get in touch

- Email: [jovia004@gmail.com](mailto:jovia004@gmail.com)
- LinkedIn: [linkedin.com/in/johnvianny4](https://www.linkedin.com/in/johnvianny4)
- GitHub: [github.com/jovia004](https://github.com/jovia004)

---

## About this repository

This repo is the source of my portfolio website. It is a plain static site. The only build step is one small script that writes link-preview tags (see below).

| File | Purpose |
|---|---|
| `content.js` | All text and links. This is the only file I edit to update the site. |
| `style.css` | Colours, fonts and layout. The palette is the variables at the top. |
| `index.html` | The page skeleton. `app.js` builds the page from `content.js`; `glass.js` adds the liquid-glass effect. (Scripts live in their own files so the Content-Security-Policy can allow only this site's scripts.) |
| `404.html`, `robots.txt`, `sitemap.xml` | Not-found page, crawler rules and sitemap. If the site address changes, update it in `robots.txt` and `sitemap.xml`. |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Site icons, drawn by `scripts/make-favicon.py`. |
| `docs/` | QA reports. Not published to the site. |
| `scripts/` | `build-meta.js` writes the link-preview tags and the no-JavaScript fallback into `index.html`; `make-og-image.py` draws `og-image.png`; `make-favicon.py` draws the site icons. |
| `og-image.png` | The 1200x630 picture shown when the site link is shared. |
| `vendor/` | Third-party libraries for the liquid-glass effect ([liquid-glass-js](https://github.com/dashersw/liquid-glass-js) and html2canvas, both MIT). See `vendor/README.md`. |

**Run it locally**

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

**Link previews**

Social sites and search crawlers do not run JavaScript, so the title and description are also written into real `<meta>` tags. After changing `meta` in `content.js`, run:

```bash
node scripts/build-meta.js
```

Set `meta.url` in `content.js` to the live address once deployed (or let the host provide a `URL` environment variable, as Netlify does) so `og:url` and `og:image` are included.

**Deploying (Netlify)**

`netlify.toml` holds all the settings. In Netlify choose Add new site, then Import an existing project, pick this repo, and deploy; nothing else needs filling in. Each merge to `main` redeploys. Netlify supplies the site address to the build, so link previews get `og:url` and `og:image` automatically. With a custom domain, also set `meta.url` in `content.js` and run `node scripts/build-meta.js`.

Anything in `[square brackets]` in `content.js` is a placeholder I have not filled in yet.
