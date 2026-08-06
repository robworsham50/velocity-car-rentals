# Velocity Car Rentals

A fictional demo website — static HTML/CSS/JS, no build step — with a **config-driven Playwright smoke test suite** wired to CI.

Verified: **72/72 passing** across Chromium, Firefox, WebKit, and mobile Safari in 48s.

---

## Quick start

```bash
npm install
npx playwright install --with-deps chromium

npm test              # all 4 browser projects
npm run test:chrome   # chromium only (fastest)
npm run report        # open the HTML report
```

No server to start. `playwright.config.ts` launches a bundled static server automatically.

To view the site by itself:

```bash
npm run serve         # http://localhost:4173/velocity-car-rentals/
```

---

## The suite

`smoke.config.json` is **the only file you should need to edit.** Add a page to that array and you get 4 more tests — page load, global elements, SEO, and a11y — with zero code changes.

18 tests per browser, in 7 categories:

| # | Category | Checks |
|---|---|---|
| 1 | Pages load | HTTP status, landed path, title, heading, key elements, console errors, load time |
| 2 | Global elements | header / nav / footer on every critical page |
| 3 | Forms | every field fills, submits, success state actually renders |
| 4 | Broken links | crawls internal links, reports its own cap |
| 5 | SEO | canonical (+ expected host), meta description, single `h1`, forbidden strings, `robots.txt` |
| 6 | A11y basics | `lang`, image `alt`, optional skip link |
| 7 | Error handling | missing page returns a real 404, not a soft 200 |

### Why it's pointed at localhost by default

The suite runs against a local static server that mounts the site at `/velocity-car-rentals/` — the **same path GitHub Pages serves a project site from**. A bare `/` mount would let root-absolute asset paths pass locally and 404 in production.

To smoke the deployed site instead:

```bash
BASE_URL=https://robworsham50.github.io/velocity-car-rentals npm run test:chrome
```

Setting `BASE_URL` suppresses the local server entirely. That's deliberate: a green local run must never be mistaken for a verified deployment.

### The local server is not `http-server`

`scripts/static-server.js` is ~90 lines with no dependencies, because off-the-shelf static servers return their **own** generic 404 body. The suite specifically checks that a missing page returns HTTP 404 with real content — so the local server has to match Pages' contract on exactly that case, or the check would be testing the server rather than the site.

---

## What the guards are for

Each one exists because of a real failure that produced a **false result** — a test that passed while the site was broken, or failed while it was fine. They're commented inline in `tests/smoke.spec.ts`; don't remove one without reading the comment.

- `domcontentloaded`, never `networkidle` — analytics beacons poll forever, so `networkidle` never fires
- Overlays hidden before interaction — a full-screen scrim silently eats every click and looks exactly like a broken button
- Landed path asserted, not just status — geo/locale redirects return **200 at a different path**
- `expect(locator)` never bare `.count()` — `.count()` doesn't auto-wait and returns 0 for a form that is merely slow
- `<select>` uses `selectOption`, not `.fill()` — `.fill()` throws on a dropdown
- Phone fields typed, not filled — masking libraries ignore programmatic `.fill()`
- Nav asserted `toBeAttached()`, not `toBeVisible()` — mobile collapses nav behind a toggle
- Success state asserted after submit — an unacknowledged submit makes users submit twice
- Link crawl logs its cap — a silent truncation reads as full coverage
- `robots.txt` `Disallow: /` check — correct on staging, deindexes the site in production
- `seo.expectedHost` — catches a canonical still pointing at a staging host after cutover

### Verified by deliberately breaking things

Each of these was injected, confirmed to fail with an actionable message, then reverted:

| Injected fault | Result |
|---|---|
| `robots.txt` → `Disallow: /` | ❌ *"robots.txt contains "Disallow: /" for all agents"* |
| Canonical → a staging host | ❌ *"Canonical points at the wrong host: …"* |
| Success message never unhidden | ❌ *"No visible confirmation after submit… users resubmit when unacknowledged"* |
| Nav link → a missing page | ❌ *"Broken links: 404 …/deals-page-moved.html"* |

A suite that has never failed hasn't been tested.

---

## Safety defaults

- **Forms:** `submit: true` is set for the contact form because its handler is **client-side only** (`preventDefault`, no `fetch`) — nothing leaves the browser. Any form with a real backend should start at `submit: false`.
- **`successApiPattern: null`** — there's no network call to inspect. The moment a real backend is added, set it: many form endpoints return **HTTP 200 on failure**, so the status code alone will report success for data that was silently dropped.
- **Credentials** come from env vars with a hard error if unset — never a silent fallback.

---

## CI

Two pipelines, same suite, no code differences.

**GitHub Actions** (`.github/workflows/smoke.yml`) — primary. Runs on push, PR, and nightly at 11:00 UTC. `workflow_dispatch` exposes `target` (`local` / `pages`) and `browsers` (`chromium` / `all`). Results render in the run summary; reports upload on failure with traces.

**Azure DevOps** (`azure-pipelines.yml`) — kept working so the suite is portable to an ADO estate. Publishes to the **Tests tab** via the JUnit reporter. Needs a GitHub service connection; setup steps are in the file header.

`.github/workflows/pages.yml` deploys the site to GitHub Pages. **Pages must be enabled once manually:** Settings → Pages → Source → **GitHub Actions**. Until then, the `pages` target has nothing to hit — run `local`.

Both pipelines: publish results with `always()` (a red build with no detail is useless), cache browser binaries, install only the engines that will run, and set `forbidOnly` in CI so a stray `test.only` can't skip the suite and still report green.
