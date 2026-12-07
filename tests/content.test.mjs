import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(relativePath) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function walk(relativeDir) {
  const start = path.join(root, relativeDir);
  const files = [];
  for (const entry of readdirSync(start)) {
    const full = path.join(start, entry);
    const relative = path.relative(root, full);
    if (statSync(full).isDirectory()) {
      files.push(...walk(relative));
    } else {
      files.push(relative);
    }
  }
  return files;
}

function words(text) {
  return (text.match(/[A-Za-z0-9][A-Za-z0-9'’_-]*/g) || []).length;
}

function markdownLinks(text) {
  return [...text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1].trim());
}

function htmlLinks(text) {
  return [...text.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1].trim());
}

function isExternalOrFragment(href) {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("#") ||
    href.startsWith("data:") ||
    href.startsWith("javascript:")
  );
}

test("idea.md contains the required concrete problem statement and BUILD verdict", () => {
  const idea = read("idea.md");
  assert.match(idea, /^Problem: .{80,}$/m);
  assert.match(idea, /^Who: .{20,}$/m);
  assert.match(idea, /^Today: .{60,}$/m);
  assert.match(idea, /^Alternatives: .{60,}$/m);
  assert.match(idea, /^Why this wins: .{60,}$/m);
  assert.match(idea, /^VERDICT: BUILD$/m);
  assert.doesNotMatch(idea, /^VERDICT: REJECT/m);
  assert.match(idea, /varroa|mite/i);
  assert.match(idea, /HiveTracks|hive-log/i);
});

test("LICENSE is MIT with the exact Asdale Dynamics copyright line", () => {
  const license = read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.match(license, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
  assert.match(license, /Permission is hereby granted, free of charge/);
  assert.match(license, /THE SOFTWARE IS PROVIDED "AS IS"/);
  assert.equal(
    (license.match(/Copyright \(c\) 2026 Asdale Dynamics, LLC/g) || []).length,
    1,
  );
});

test("README has a Usage section, runnable commands, and the required credit", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /npm test/);
  assert.match(readme, /npm run build/);
  assert.match(readme, /npm run serve/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
  assert.match(readme, /MIT License/);
  assert.match(readme, /http:\/\/localhost:8080/);
  assert.match(readme, /What makes this different/i);
  assert.match(readme, /Verification approach/i);
  assert.match(readme, /For club mentors/i);
  assert.match(readme, /Penn State Extension/);
  assert.match(readme, /local-verification-card\.html/);
  assert.ok(words(readme) > 900, "README should be substantive");
});

test("there are at least three real chapters and more than 3,000 total words", () => {
  const docs = readdirSync(path.join(root, "docs")).filter((file) => file.endsWith(".md"));
  assert.ok(docs.length >= 3, `expected 3+ docs, found ${docs.length}`);
  const total = docs.reduce((sum, file) => sum + words(read(`docs/${file}`)), 0);
  assert.ok(total > 3000, `expected >3000 words, found ${total}`);
  for (const file of docs) {
    assert.ok(words(read(`docs/${file}`)) > 250, `${file} is too thin`);
  }
});

test("the chapters cover records, seasons, photos, myth-checking, printables, and sources", () => {
  const one = read("docs/01-start-here.md");
  const two = read("docs/02-hive-records-and-ai.md");
  const three = read("docs/03-seasonal-checklists.md");
  const four = read("docs/04-photos-and-labels.md");
  const five = read("docs/05-myth-checking-and-study.md");
  const six = read("docs/06-printables.md");
  const sources = read("docs/sources.md");

  assert.match(one, /20-minute setup/i);
  assert.match(one, /source ladder/i);
  assert.match(one, /Privacy rules/i);
  assert.match(one, /How this manual was checked/i);
  assert.match(two, /sample entry/i);
  assert.match(two, /weekly 15-minute review/i);
  assert.match(two, /Prompt 1: Clean up rough notes/i);
  assert.match(two, /treatment calendar/i);
  assert.match(two, /Verify the health fields with a human/i);
  assert.match(three, /swarm season/i);
  assert.match(three, /mite monitoring/i);
  assert.match(three, /late summer and fall/i);
  assert.match(three, /Verify the calendar locally before the season/i);
  assert.match(four, /20260814_H03_mitecount_01\.jpg/);
  assert.match(four, /privacy/i);
  assert.match(five, /CLAIM method/i);
  assert.match(five, /Drill 1/i);
  assert.match(five, /Drill 8/i);
  assert.match(five, /six-week study plan/i);
  assert.match(five, /20-minute club drill/i);
  assert.match(five, /Build a low-energy study plan/i);
  assert.match(six, /Inspection sheet/i);
  assert.match(six, /Swarm-prep checklist/i);
  assert.match(six, /Mite-count log/i);
  assert.match(six, /Source-check log/i);
  assert.match(six, /Myth-checking drill worksheet/i);
  assert.match(six, /Local verification card/i);
  assert.match(sources, /University extension/i);
  assert.match(sources, /local beekeeping groups/i);
  assert.match(sources, /verification log/i);
  assert.match(sources, /Topic-by-topic starting points/i);
});

test("local Markdown links resolve", () => {
  const markdownFiles = [
    "README.md",
    ...readdirSync(path.join(root, "docs"))
      .filter((file) => file.endsWith(".md"))
      .map((file) => `docs/${file}`),
  ];

  const missing = [];
  for (const file of markdownFiles) {
    const base = path.dirname(path.join(root, file));
    for (const href of markdownLinks(read(file))) {
      if (isExternalOrFragment(href)) continue;
      const clean = href.split("#")[0];
      if (!clean) continue;
      const target = path.resolve(base, clean);
      if (!existsSync(target)) {
        missing.push(`${file} -> ${href}`);
      }
    }
  }
  assert.deepEqual(missing, [], `broken local Markdown links:\n${missing.join("\n")}`);
});

test("local HTML links and assets resolve", () => {
  const htmlFiles = walk("site").filter((file) => file.endsWith(".html"));
  assert.ok(htmlFiles.length >= 8, "expected the site and printable pages to exist");
  const missing = [];
  for (const file of htmlFiles) {
    const base = path.dirname(path.join(root, file));
    for (const href of htmlLinks(read(file))) {
      if (isExternalOrFragment(href)) continue;
      const clean = href.split("#")[0];
      if (!clean) continue;
      const target = path.resolve(base, clean);
      if (!existsSync(target)) {
        missing.push(`${file} -> ${href}`);
      }
    }
  }
  assert.deepEqual(missing, [], `broken local HTML links:\n${missing.join("\n")}`);
});

test("the static site was built with every chapter and the starter CSV", () => {
  const docs = readdirSync(path.join(root, "docs")).filter((file) => file.endsWith(".md"));
  for (const file of docs) {
    const page = file.replace(/\.md$/i, ".html");
    assert.ok(existsSync(path.join(root, "site", page)), `missing site/${page}`);
  }
  assert.ok(existsSync(path.join(root, "site", "index.html")));
  assert.ok(existsSync(path.join(root, "site", "printables", "index.html")));
  assert.ok(existsSync(path.join(root, "site", "templates", "hive-log.csv")));
  assert.equal(
    read("site/templates/hive-log.csv"),
    read("templates/hive-log.csv"),
  );
  assert.match(read("site/index.html"), /Keep calmer hive records/);
  assert.match(read("site/02-hive-records-and-ai.html"), /Prompt 1: Clean up rough notes/);
});

test("all HTML pages have basic accessible structure and the required credit", () => {
  const htmlFiles = walk("site").filter((file) => file.endsWith(".html"));
  for (const file of htmlFiles) {
    const html = read(file);
    assert.match(html, /^<!doctype html>/i, `${file} needs a doctype`);
    assert.match(html, /<html lang="en">/i, `${file} needs a language`);
    assert.match(html, /<meta name="viewport"/i, `${file} needs a viewport`);
    assert.match(html, /<title>[^<]+<\/title>/i, `${file} needs a title`);
    assert.match(html, /Asdale Dynamics, LLC/, `${file} needs the credit`);
    assert.match(html, /<main\b/i, `${file} needs a main landmark`);
  }
});

test("the printable forms exist and contain their required sections", () => {
  const expected = {
    "inspection-sheet.html": [
      "Hive Inspection Sheet",
      "Queen seen",
      "Withdrawal end date",
      "Next step",
    ],
    "swarm-prep.html": ["Two weeks before", "One week before", "Day of swarm"],
    "mite-log.html": ["Mite-Count Log", "Threshold source", "Follow-up"],
    "seasonal-checklist.html": ["Late winter and early spring", "Swarm season", "Winter"],
    "photo-labels.html": ["Photo Label Sheet", "YYYYMMDD", "TYPE"],
    "source-log.html": ["Source-Check Log", "university extension", "Local confirmation"],
    "study-plan.html": ["Six-week plan", "Decision log", "CLAIM method"],
    "myth-drill.html": ["Myth-Checking Drill Worksheet", "Capture the claim", "Mark the decision"],
    "local-verification-card.html": [
      "Local Verification Card",
      "County extension office",
      "Local mite monitoring method",
    ],
  };

  for (const [file, needles] of Object.entries(expected)) {
    const full = path.join(root, "site", "printables", file);
    assert.ok(existsSync(full), `missing printable ${file}`);
    const html = read(`site/printables/${file}`);
    assert.match(html, /class="print-sheet"/, `${file} needs the print layout`);
    assert.match(html, /href="index\.html"/, `${file} needs a link back to all forms`);
    for (const needle of needles) {
      assert.ok(html.includes(needle), `${file} is missing "${needle}"`);
    }
  }

  const index = read("site/printables/index.html");
  for (const file of Object.keys(expected)) {
    assert.ok(index.includes(file), `printables index does not link ${file}`);
  }
});

test("the source guide names university extension organizations and root URLs", () => {
  const sources = read("docs/sources.md");
  const names = [
    "Penn State Extension",
    "University of Minnesota Extension",
    "Ohio State University Extension",
    "University of Georgia Extension",
    "Mississippi State University Extension",
    "University of Florida IFAS Extension",
    "USDA Agricultural Research Service",
  ];
  for (const name of names) {
    assert.ok(sources.includes(name), `missing source ${name}`);
  }
  const urls = [
    "https://extension.psu.edu/",
    "https://extension.umn.edu/",
    "https://ohioline.osu.edu/",
    "https://extension.uga.edu/",
    "https://extension.msstate.edu/",
    "https://edis.ifas.ufl.edu/",
    "https://www.ars.usda.gov/",
  ];
  for (const url of urls) {
    assert.ok(sources.includes(url), `missing root URL ${url}`);
  }
  assert.match(sources, /state apiarist|state inspector/i);
});

test("the website works without external stylesheets, scripts, or web fonts", () => {
  const htmlFiles = walk("site").filter((file) => file.endsWith(".html"));
  for (const file of htmlFiles) {
    const html = read(file);
    assert.doesNotMatch(html, /https?:\/\/[^"']+\.css/i);
    assert.doesNotMatch(html, /https?:\/\/[^"']+\.js/i);
    assert.doesNotMatch(html, /@import\s+url/i);
  }
  const css = read("site/style.css");
  assert.match(css, /@media print/);
  assert.match(css, /\.print-sheet/);
  assert.match(css, /\.check-list/);
});

test("published files contain no unfinished-content markers or obvious secrets", () => {
  const files = [
    "README.md",
    "idea.md",
    "LICENSE",
    ...walk("docs"),
    ...walk("site"),
    ...walk("templates"),
  ].filter((file) => !file.includes("node_modules"));

  const forbidden = [
    /\bTODO\b/,
    /\bTBD\b/,
    /Lorem ipsum/i,
    /coming soon/i,
    /\bplaceholder\b/i,
    /\bFIXME\b/i,
    /\bstub\b/i,
  ];
  const secretPatterns = [
    /sk-[A-Za-z0-9]{20,}/,
    /AKIA[0-9A-Z]{16}/,
    /ghp_[A-Za-z0-9]{30,}/,
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  ];

  for (const file of files) {
    const text = read(file);
    for (const pattern of forbidden) {
      assert.doesNotMatch(text, pattern, `${file} contains ${pattern}`);
    }
    for (const pattern of secretPatterns) {
      assert.doesNotMatch(text, pattern, `${file} may contain a secret`);
    }
  }
});

test("the project has no GitHub Actions workflow and no runtime dependencies", () => {
  assert.equal(existsSync(path.join(root, ".github", "workflows")), false);
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.scripts.build, "node scripts/build-site.mjs");
  assert.equal(pkg.scripts.test, "node scripts/build-site.mjs && node --test tests/*.test.mjs");
  assert.equal(pkg.scripts.serve, "node scripts/serve.mjs");
  assert.equal(pkg.license, "MIT");
  assert.equal(pkg.author, "Asdale Dynamics, LLC");
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
});

test("the CSV starter has a header and filled sample rows", () => {
  const csv = read("templates/hive-log.csv").trim();
  const lines = csv.split(/\r?\n/);
  assert.ok(lines.length >= 4, "expected a header and at least three sample rows");
  assert.match(lines[0], /^date,time,hive_code/);
  assert.match(lines[1], /2026-04-12/);
  assert.match(lines[2], /2026-05-18/);
  assert.match(lines[3], /2026-08-14/);
  for (const line of lines.slice(1)) {
    assert.ok(line.split(",").length >= 20, "sample rows should be populated");
  }
});
