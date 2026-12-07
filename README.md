# AI for Beekeepers

A plain-English, local-first beginner manual for hobby beekeepers who want AI help with hive records, seasonal checklists, photo labels, and source-checked study.

This is not a hive app and not a chatbot that tells you what to do with your bees. It is a small, practical system you can print, keep in a binder, and use offline. AI is a note organizer, study partner, and question drafter. The product label, your university extension office, your state inspector, and a local mentor stay in charge.

Built and maintained by **Asdale Dynamics, LLC**.

## At a glance

| The job | The chapter | The paper tool |
| --- | --- | --- |
| Set up records and a source folder | [Start Here](docs/01-start-here.md) | [Local verification card](site/printables/local-verification-card.html) |
| Write a usable inspection record | [Hive Records and AI Prompts](docs/02-hive-records-and-ai.md) | [Inspection sheet](site/printables/inspection-sheet.html) |
| Handle swarm season and seasonal work | [Seasonal Checklists and Swarm Prep](docs/03-seasonal-checklists.md) | [Seasonal checklist](site/printables/seasonal-checklist.html), [swarm-prep checklist](site/printables/swarm-prep.html) |
| Name and find hive photos | [Photo Labels and a Searchable Camera Roll](docs/04-photos-and-labels.md) | [Photo label sheet](site/printables/photo-labels.html) |
| Check conflicting advice and study | [Myth-Checking Drills and a Study Plan](docs/05-myth-checking-and-study.md) | [Myth-checking drill](site/printables/myth-drill.html), [study plan](site/printables/study-plan.html) |
| Track mite counts and sources | [How to Verify Sources](docs/sources.md) | [Mite-count log](site/printables/mite-log.html), [source-check log](site/printables/source-log.html) |

## What makes this different

- **It starts with the paper you already use.** A clipboard sheet and a binder are the primary system. A spreadsheet and a phone camera are optional helpers.
- **It keeps AI in its lane.** The prompts organize notes, compare inspections, draft questions, and build study guides. They do not diagnose, dose, or decide.
- **It treats source-checking as a skill.** Every health, treatment, or legal decision gets a label check, a university extension check, and a local human check.
- **It is local-first.** The site, the forms, and the tests work without an account, a network connection, or a subscription.
- **It is honest about the gaps.** The guide teaches you what to record and what to ask. It deliberately avoids exact treatment doses and regional thresholds because those are local and label-specific.
- **It is tested.** `npm test` rebuilds the site and checks content, links, forms, and basic safety rules offline.

## Who it is for

Hobby beekeepers with about one to ten hives, especially second- and third-year keepers. It is also useful for club mentors who want a shared record format and a short source-checking session for beginners. You do not need a subscription, a cloud account, or a smartphone to use the paper system.

## The problem it solves

A four-hive keeper has inspection notes in a pocket notebook, mite-count photos in a phone camera roll, and treatment dates in a half-finished spreadsheet. In late summer, the records do not line up. Treatment withdrawal dates get missed, swarm prep happens late, and conflicting forum advice makes a nervous keeper freeze.

This manual gives you one record format, one photo naming habit, one seasonal rhythm, and one source-checking method. The goal is fewer loose ends, not more software.

## What is inside

### Chapters

1. [Start Here: A Calm Way to Keep Hive Records With AI](docs/01-start-here.md) — setup, privacy, source ladder, weekly rhythm.
2. [Hive Records and AI Prompts](docs/02-hive-records-and-ai.md) — a one-page field list, a full sample entry, seven copy-paste prompts, spreadsheet layout, backups.
3. [Seasonal Checklists and Swarm Prep](docs/03-seasonal-checklists.md) — six seasons, swarm timelines, mite-monitoring notes, local adaptation.
4. [Photo Labels and a Searchable Camera Roll](docs/04-photos-and-labels.md) — date-hive-type naming, inspection photo routine, safe caption prompts, privacy.
5. [Myth-Checking Drills and a Study Plan](docs/05-myth-checking-and-study.md) — the CLAIM method, eight realistic drills, a 20-minute club session, a six-week low-energy plan.
6. [Printable Sheets and Forms](docs/06-printables.md) — how to use the paper forms.
7. [How to Verify Sources](docs/sources.md) — extension starting points, topic-by-topic search phrases, local group finder, verification log.

The chapters total more than 15,000 words and link to each other locally.

### Printable forms

Open the [printable forms index](site/printables/index.html) or link directly to a page. Press `Ctrl+P` or `Cmd+P` to print.

- [Inspection sheet](site/printables/inspection-sheet.html) — one page per hive per inspection.
- [Swarm-prep checklist](site/printables/swarm-prep.html) — two weeks, one week, and day-of.
- [Mite-count log](site/printables/mite-log.html) — record the method, sample, count, and local threshold source.
- [Seasonal checklist](site/printables/seasonal-checklist.html) — six seasons plus a local adaptation page.
- [Photo label sheet](site/printables/photo-labels.html) — cut-out labels for the first photo of a set.
- [Source-check log](site/printables/source-log.html) — turn bookmarks into a dated library.
- [Study plan and decision log](site/printables/study-plan.html) — a six-week plan plus a CLAIM decision log.
- [Myth-checking drill worksheet](site/printables/myth-drill.html) — one claim per sheet, with source and local-check fields.
- [Local verification card](site/printables/local-verification-card.html) — the names, numbers, and local rules you actually use.

### Starter file

- [`templates/hive-log.csv`](templates/hive-log.csv) — a simple inspection log with three sample rows. Open it in any spreadsheet program.

## Usage

The project has no runtime dependencies and no install step. Node.js 18 or newer is enough for the build, tests, and local server.

```bash
# 1. Run the offline checks and rebuild the static site
npm test

# 2. Rebuild only the static site
npm run build

# 3. Start a local web server on port 8080
npm run serve
```

Then open <http://localhost:8080>. The printable forms are at <http://localhost:8080/printables/index.html>.

If port 8080 is busy:

```bash
PORT=8081 npm run serve
```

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

For the printable forms, open a page and press `Ctrl+P` or `Cmd+P`. The print stylesheet hides the site navigation and footer.

## A 20-minute first session

1. Read [Start Here](docs/01-start-here.md) and write one hive code on a lid label.
2. Print the [inspection sheet](site/printables/inspection-sheet.html) and fill in the top block for one hive.
3. Print the [local verification card](site/printables/local-verification-card.html) and write down your county extension office and one local club contact.
4. Skim the [seasonal checklist](site/printables/seasonal-checklist.html) for the current month.
5. Rename one existing hive photo with the [date-hive-type pattern](docs/04-photos-and-labels.md).
6. Run one [myth-checking drill](docs/05-myth-checking-and-study.md) on a claim you have heard.

That is enough for day one. The weekly review and the monthly closeout are in [Hive Records and AI Prompts](docs/02-hive-records-and-ai.md).

## Verification approach

Beekeeping is local, and AI can be confidently wrong. The manual teaches a source ladder:

1. Product label and state law
2. University extension and government bee labs
3. State apiarist or inspector
4. Local club or experienced mentor
5. Books and respected magazines
6. Forums and social media
7. AI output

Every prompt that touches health, treatment, or law includes a verification line. The guide names university extension starting points, including Penn State Extension, University of Minnesota Extension, Ohio State University Extension's Ohioline, University of Georgia Extension, Mississippi State University Extension, University of Florida IFAS Extension, USDA Agricultural Research Service, and Cornell CALS. It gives topic-by-topic search phrases, a [source-check log](site/printables/source-log.html), and a [local verification card](site/printables/local-verification-card.html) for the people and rules in your area.

The guide does not claim to replace a local expert review of every paragraph. It gives you a workflow for checking the claims that matter, and it deliberately avoids treatment doses, regional mite thresholds, and legal interpretations. If a claim cannot be checked against a university extension source and a local beekeeper, treat it as unverified. Check the [source guide](docs/sources.md) and your local extension office before acting.

## For club mentors

The manual is designed to be used in a 20-minute club segment:

1. Print the [inspection sheet](site/printables/inspection-sheet.html) and the [myth-checking drill worksheet](site/printables/myth-drill.html).
2. Ask each beginner to bring one piece of advice they are unsure about.
3. Use the CLAIM method in [Myth-Checking Drills](docs/05-myth-checking-and-study.md) to check one claim together.
4. Collect the remaining questions and send them to the county extension office in one clear email.
5. Give each person a [local verification card](site/printables/local-verification-card.html) to fill in before the next meeting.

This turns a room full of opinions into a short list of checkable questions.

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
- No GitHub Actions workflow or runtime dependency has been added.

No network access is required for the build or tests.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

See [LICENSE](LICENSE) for the full text.

## Disclaimer

This project is educational. It is not veterinary or medical advice. It does not replace the product label, your state apiary inspector, your county extension office, or a local beekeeping mentor. If you suspect a disease or a safety problem, contact a qualified local expert.
