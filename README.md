# AI for Beekeepers

A plain-English, local-first beginner manual for hobby beekeepers who want AI help with hive records, seasonal checklists, photo labels, and source-checked study.

This is not a hive app and not a chatbot that tells you what to do with your bees. It is a small, practical system you can print, keep in a binder, and use offline. AI is a note organizer, study partner, and question drafter. The product label, your university extension office, your state inspector, and a local mentor stay in charge.

Built and maintained by **Asdale Dynamics, LLC**.

## Who it is for

Hobby beekeepers with about one to ten hives, especially second- and third-year keepers. It is also useful for club mentors who want a shared record format. You do not need a subscription, a cloud account, or a smartphone to use the paper system.

## The problem it solves

A four-hive keeper has inspection notes in a pocket notebook, mite-count photos in a phone camera roll, and treatment dates in a half-finished spreadsheet. In late summer, the records do not line up. Treatment withdrawal dates get missed, swarm prep happens late, and conflicting forum advice makes a nervous keeper freeze.

This manual gives you one record format, one photo naming habit, one seasonal rhythm, and one source-checking method. The goal is fewer loose ends, not more software.

## What is inside

### Chapters

1. [Start Here: A Calm Way to Keep Hive Records With AI](docs/01-start-here.md) — setup, privacy, source ladder, weekly rhythm.
2. [Hive Records and AI Prompts](docs/02-hive-records-and-ai.md) — a one-page field list, a full sample entry, seven copy-paste prompts, spreadsheet layout, backups.
3. [Seasonal Checklists and Swarm Prep](docs/03-seasonal-checklists.md) — six seasons, swarm timelines, mite-monitoring notes, local adaptation.
4. [Photo Labels and a Searchable Camera Roll](docs/04-photos-and-labels.md) — date-hive-type naming, inspection photo routine, safe caption prompts, privacy.
5. [Myth-Checking Drills and a Study Plan](docs/05-myth-checking-and-study.md) — the CLAIM method, eight realistic drills, a six-week low-energy plan.
6. [Printable Sheets and Forms](docs/06-printables.md) — how to use the paper forms.
7. [How to Verify Sources](docs/sources.md) — extension starting points, local group finder, verification log.

The chapters total well over 3,000 words and link to each other locally.

### Printable forms

Open the local website and print from a browser:

- [Inspection sheet](site/printables/inspection-sheet.html)
- [Swarm-prep checklist](site/printables/swarm-prep.html)
- [Mite-count log](site/printables/mite-log.html)
- [Seasonal checklist](site/printables/seasonal-checklist.html)
- [Photo label sheet](site/printables/photo-labels.html)
- [Source-check log](site/printables/source-log.html)
- [Study plan and decision log](site/printables/study-plan.html)

### Starter file

- [`templates/hive-log.csv`](templates/hive-log.csv) — a simple inspection log with three sample rows. Open it in any spreadsheet program.

## Usage

The project has no runtime dependencies. Node.js 18 or newer is enough for the build, tests, and local server.

```bash
# 1. Run the offline checks and rebuild the static site
npm test

# 2. Rebuild only the static site
npm run build

# 3. Start a local web server
npm run serve
```

Then open <http://localhost:8080>.

You can also open the guide without a server:

```bash
# macOS
open site/index.html

# Linux
xdg-open site/index.html

# Windows
start site\index.html
```

Or read the Markdown directly, starting here:

```bash
sed -n '1,80p' docs/01-start-here.md
```

For the printable forms, open the page and press `Ctrl+P` or `Cmd+P`. The print stylesheet hides the site navigation and footer.

## How to use the manual in a week

1. Read [Start Here](docs/01-start-here.md) and set up hive codes and one binder tab.
2. Print the [inspection sheet](site/printables/inspection-sheet.html) and use it at the next hive check.
3. Skim the [seasonal checklist](site/printables/seasonal-checklist.html) for the current month.
4. Rename this week's hive photos using the [date-hive-type pattern](docs/04-photos-and-labels.md).
5. Run one [myth-checking drill](docs/05-myth-checking-and-study.md) on a claim you have heard.
6. Save one university extension source in the [source log](site/printables/source-log.html).

## Project layout

```text
.
├── docs/                  Markdown chapters and source guide
├── site/                  Static HTML guide, styles, printable forms
│   └── printables/        Print-ready inspection and planning sheets
├── scripts/
│   ├── build-site.mjs     Markdown-to-HTML static site builder
│   └── serve.mjs          Small dependency-free local server
├── templates/             CSV starter log
├── tests/                 Offline content and link checks
├── idea.md                Problem statement and build verdict
├── LICENSE                MIT
└── package.json           Build, test, and serve scripts
```

## Verification and tests

`npm test` does two things:

1. Builds the static site from `docs/`.
2. Runs the Node test suite offline.

The tests check that:

- `idea.md` has the required problem statement and a `BUILD` verdict.
- The license and copyright line are exact.
- The README has a Usage section with runnable commands and credits Asdale Dynamics, LLC.
- There are at least three chapters, with more than 3,000 words total.
- Local Markdown and HTML links resolve.
- The printable forms exist and contain the required sections.
- No forbidden unfinished-content markers remain in the published files.
- The static site has accessible page structure and a working build.

No network access is required for the build or tests.

## Source policy

Beekeeping is local, and AI can be confidently wrong. The manual teaches a source ladder:

1. Product label and state law
2. University extension and government bee labs
3. State apiarist or inspector
4. Local club or experienced mentor
5. Books and respected magazines
6. Forums and social media
7. AI output

Every prompt that touches health, treatment, or law includes a verification line. The guide deliberately avoids treatment doses, regional mite thresholds, and legal interpretations. Check the [source guide](docs/sources.md) and your local extension office before acting.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

See [LICENSE](LICENSE) for the full text.

## Disclaimer

This project is educational. It is not veterinary or medical advice. It does not replace the product label, your state apiary inspector, your county extension office, or a local beekeeping mentor. If you suspect a disease or a safety problem, contact a qualified local expert.
