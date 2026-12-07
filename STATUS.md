# STATUS

## What was built

A complete beginner manual and local static site for hobby beekeepers who want AI help without giving up paper, privacy, or source-checking.

- `idea.md` with a concrete four-hive late-summer record problem and a `VERDICT: BUILD` decision.
- Seven Markdown documents in `docs/` (15,852 words total):
  - start-here setup, privacy, and source ladder
  - hive records, a sample entry, and seven copy-paste AI prompts
  - seasonal and swarm checklists with a local adaptation page
  - photo naming, inspection photo routine, and privacy
  - the CLAIM method, eight myth-checking drills, and a six-week study plan
  - printable-form instructions
  - source verification with university extension starting points
- A dependency-free static site builder in `scripts/build-site.mjs` that turns the docs into HTML in `site/`.
- A small local server in `scripts/serve.mjs` for previewing the site.
- Seven print-ready forms in `site/printables/`:
  - inspection sheet
  - swarm-prep checklist
  - mite-count log
  - seasonal checklist
  - photo label sheet
  - source-check log
  - study plan and decision log
- A starter CSV inspection log in `templates/hive-log.csv` with three filled sample rows.
- An MIT `LICENSE` with the exact required copyright line and README credit.
- Offline tests in `tests/content.test.mjs`.

## How to run it

From the project folder:

```bash
npm test
npm run serve
```

Then open <http://localhost:8080>. The printable forms are at <http://localhost:8080/printables/index.html>.

You can also open `site/index.html` directly, or read `docs/01-start-here.md` without a server. The project has no runtime dependencies; Node.js 18 or newer is enough for the build, tests, and server.

## Verification results

- `npm test` passed: 15 tests, 15 pass, 0 fail.
- The build produced 7 chapter pages plus the site index.
- All local Markdown links resolve.
- All local HTML links and assets resolve.
- The README Usage section, exact license line, and Asdale Dynamics, LLC credit are present.
- The chapters contain more than 3,000 words; actual total is 15,852.
- All seven printable forms exist and contain their required sections.
- No unfinished-content markers or obvious secret patterns were found in published files.
- No `.github/workflows` files were added.
- No runtime or development dependencies are declared.
- Server smoke test returned HTTP 200 for the site index and the inspection sheet.
- University extension root URLs used in the source guide returned HTTP 200 during verification on 2026-12-07: Penn State, Minnesota, Ohio State, Georgia, Mississippi State, Florida IFAS, USDA ARS, and Cornell CALS.
- The repository was initialized and committed locally with a plain commit message. No remote was configured, and nothing was pushed.

## Known gaps

- The tests verify structure, links, word count, required content, and basic safety markers. They do not independently verify every beekeeping claim against live research; the manual deliberately teaches a verification workflow and avoids exact treatment doses or regional thresholds.
- Printable pagination depends on the browser and printer. The inspection sheet is designed to fit one page but may spill on some setups; adjust margins or print at a slightly smaller scale.
- There is no automated screenshot or visual-regression test for the HTML site. The site is checked structurally and by local server smoke test.
- External extension sites can change their URLs. The guide links to stable root domains and tells the reader to save and date sources.
- The guide does not include a photo batch-renaming utility. It teaches a manual naming system that works on any phone or computer.
- The guide is educational, not veterinary or legal advice. Local extension offices, state inspectors, product labels, and club mentors remain the authority.
