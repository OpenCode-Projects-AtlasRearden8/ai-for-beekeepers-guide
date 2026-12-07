import { readFile, writeFile, mkdir, copyFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");
const siteDir = path.join(root, "site");
const templatesDir = path.join(root, "templates");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function rewriteHref(href) {
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("#") ||
    href.startsWith("data:")
  ) {
    return href;
  }

  let next = href;

  if (next.startsWith("../site/")) {
    next = next.slice("../site/".length);
  } else if (next.startsWith("../templates/")) {
    next = `templates/${next.slice("../templates/".length)}`;
  } else if (next.startsWith("templates/")) {
    next = next;
  }

  next = next.replace(/\.md(?=#|$)/i, ".html");
  return next;
}

function inlineMarkup(text) {
  const codeSpans = [];
  let value = escapeHtml(text).replace(/`([^`]+)`/g, (_match, code) => {
    const token = `\u0000CODE${codeSpans.length}\u0000`;
    codeSpans.push(`<code>${code}</code>`);
    return token;
  });

  value = value.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match, label, href) => `<a href="${escapeHtml(rewriteHref(href))}">${label}</a>`,
  );
  value = value.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  value = value.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");

  value = value.replace(/\u0000CODE(\d+)\u0000/g, (_match, index) => codeSpans[Number(index)]);
  return value;
}

function splitTableRow(line) {
  const trimmed = line.trim();
  const withoutEdges = trimmed.replace(/^\|/, "").replace(/\|$/, "");
  return withoutEdges.split("|").map((cell) => cell.trim());
}

function isTableSeparator(line) {
  return /^\s*\|?[\s:-]+\|[\s:|-]*$/.test(line) && line.includes("-");
}

function parseMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const usedIds = new Map();
  let index = 0;
  let title = "";

  function uniqueId(text) {
    const base = slugify(text) || "section";
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim() === "") {
      index += 1;
      continue;
    }

    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      const language = fence[1];
      const codeLines = [];
      index += 1;
      while (index < lines.length && !/^```\s*$/.test(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }
      index += 1;
      const languageClass = language ? ` class="language-${escapeHtml(language)}"` : "";
      html.push(`<pre><code${languageClass}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      if (level === 1 && !title) {
        title = text.replace(/`/g, "");
      }
      const id = uniqueId(text);
      html.push(`<h${level} id="${id}">${inlineMarkup(text)}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^\s*---+\s*$/.test(line)) {
      html.push("<hr>");
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      html.push(`<blockquote><p>${inlineMarkup(quoteLines.join(" "))}</p></blockquote>`);
      continue;
    }

    if (line.includes("|") && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
      const header = splitTableRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes("|") && lines[index].trim() !== "") {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      const headerHtml = header.map((cell) => `<th>${inlineMarkup(cell)}</th>`).join("");
      const rowsHtml = rows
        .map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkup(cell)}</td>`).join("")}</tr>`)
        .join("\n");
      html.push(`<table><thead><tr>${headerHtml}</tr></thead><tbody>${rowsHtml}</tbody></table>`);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
        let item = lines[index].replace(/^\s*[-*]\s+/, "");
        const checkbox = item.match(/^\[([ xX])\]\s+(.*)$/);
        if (checkbox) {
          const checked = checkbox[1].toLowerCase() === "x" ? " checked" : "";
          item = `<span class="checkbox"><input type="checkbox" disabled${checked}> ${inlineMarkup(checkbox[2])}</span>`;
        } else {
          item = inlineMarkup(item);
        }
        items.push(`<li>${item}</li>`);
        index += 1;
      }
      html.push(`<ul>${items.join("\n")}</ul>`);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(`<li>${inlineMarkup(lines[index].replace(/^\s*\d+\.\s+/, ""))}</li>`);
        index += 1;
      }
      html.push(`<ol>${items.join("\n")}</ol>`);
      continue;
    }

    const paragraph = [];
    while (
      index < lines.length &&
      lines[index].trim() !== "" &&
      !/^(#{1,4})\s+/.test(lines[index]) &&
      !/^```/.test(lines[index]) &&
      !/^>\s?/.test(lines[index]) &&
      !/^\s*[-*]\s+/.test(lines[index]) &&
      !/^\s*\d+\.\s+/.test(lines[index]) &&
      !(lines[index].includes("|") && index + 1 < lines.length && isTableSeparator(lines[index + 1]))
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    html.push(`<p>${inlineMarkup(paragraph.join(" "))}</p>`);
  }

  return { title: title || "Beekeeping guide", html: html.join("\n") };
}

function navHtml(currentFile, docPages) {
  const items = [
    `<a href="index.html"${currentFile === "index.html" ? ' aria-current="page"' : ""}>Home</a>`,
    ...docPages.map((doc) => {
      const active = currentFile === doc.file ? ' aria-current="page"' : "";
      return `<a href="${doc.file}"${active}>${escapeHtml(doc.shortTitle)}</a>`;
    }),
    `<a href="printables/index.html">Printables</a>`,
  ];
  return `<nav class="site-nav" aria-label="Guide navigation">${items.join("")}</nav>`;
}

function pageTemplate({ title, description, currentFile, docPages, body, extraClass = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)} | AI for Beekeepers</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="${extraClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark" aria-hidden="true">AB</span>
        <span>AI for Beekeepers</span>
      </a>
      ${navHtml(currentFile, docPages)}
    </div>
  </header>
  <main id="main" class="page">
    ${body}
  </main>
  <footer class="site-footer">
    <p><strong>AI for Beekeepers</strong> is a local-first beginner manual from Asdale Dynamics, LLC.</p>
    <p>Education only. Verify health, treatment, and legal decisions with your product label, university extension office, and local beekeeping mentor.</p>
    <p>Copyright (c) 2026 Asdale Dynamics, LLC. Released under the <a href="https://opensource.org/license/mit">MIT License</a>.</p>
  </footer>
  <script>
    document.querySelectorAll('a[href^="http"]').forEach((link) => {
      link.setAttribute('rel', 'noreferrer noopener');
    });
  </script>
</body>
</html>
`;
}

function docShortTitle(title) {
  return title
    .replace(/^Start Here:.*$/i, "Start Here")
    .replace(/^Hive Records and AI Prompts$/i, "Hive Records")
    .replace(/^Seasonal Checklists and Swarm Prep$/i, "Seasonal Checklists")
    .replace(/^Photo Labels and a Searchable Camera Roll$/i, "Photo Labels")
    .replace(/^Myth-Checking Drills and a Study Plan$/i, "Myth-Checking")
    .replace(/^Printable Sheets and Forms$/i, "Paper Forms")
    .replace(/^How to Verify Sources$/i, "Sources");
}

function indexBody(docPages) {
  const cards = docPages
    .map(
      (doc) => `<article class="card">
        <p class="card-kicker">${escapeHtml(doc.kicker)}</p>
        <h2><a href="${doc.file}">${escapeHtml(doc.title)}</a></h2>
        <p>${escapeHtml(doc.description)}</p>
      </article>`,
    )
    .join("\n");

  return `<section class="hero">
    <p class="eyebrow">A local-first beginner manual</p>
    <h1>Keep calmer hive records, even in swarm season.</h1>
    <p class="lede">A plain-English guide for hobby beekeepers who juggle inspection notes, mite counts, photos, and conflicting forum advice. Use AI to organize and study. Verify every health decision with a real source.</p>
    <div class="hero-actions">
      <a class="button" href="01-start-here.html">Start here</a>
      <a class="button button-secondary" href="printables/inspection-sheet.html">Print an inspection sheet</a>
    </div>
  </section>

  <section class="panel">
    <h2>Run it locally</h2>
    <p>The guide, the printable forms, and the checks all work offline. From the project folder:</p>
    <pre><code>npm test
npm run serve</code></pre>
    <p>Then open <code>http://localhost:8080</code>. You can also open the Markdown files in <code>docs/</code> directly.</p>
  </section>

  <section class="card-grid" aria-label="Guide chapters">
    ${cards}
  </section>

  <section class="panel">
    <h2>What this is not</h2>
    <p>This is education, not veterinary advice. It does not diagnose disease, prescribe a treatment, or replace your product label, state inspector, or county extension office. The AI prompts are written to ask better questions, not to make health decisions.</p>
  </section>

  <section class="panel">
    <h2>Printable forms</h2>
    <ul class="link-list">
      <li><a href="printables/inspection-sheet.html">Inspection sheet</a></li>
      <li><a href="printables/swarm-prep.html">Swarm-prep checklist</a></li>
      <li><a href="printables/mite-log.html">Mite-count log</a></li>
      <li><a href="printables/seasonal-checklist.html">Seasonal checklist</a></li>
      <li><a href="printables/photo-labels.html">Photo label sheet</a></li>
      <li><a href="printables/source-log.html">Source-check log</a></li>
      <li><a href="printables/study-plan.html">Study plan and decision log</a></li>
      <li><a href="printables/myth-drill.html">Myth-checking drill worksheet</a></li>
      <li><a href="printables/local-verification-card.html">Local verification card</a></li>
    </ul>
  </section>`;
}

const descriptions = {
  "01-start-here": "Set up hive codes, a binder, a source folder, and a 20-minute routine that fits a busy week.",
  "02-hive-records-and-ai": "A repeatable inspection record, a sample entry, and seven copy-paste AI prompts that organize without diagnosing.",
  "03-seasonal-checklists": "Broad seasonal jobs, swarm-prep timelines, mite-monitoring notes, and a local adaptation page.",
  "04-photos-and-labels": "A date-hive-type naming system, an inspection photo routine, and safe prompts for captions and timelines.",
  "05-myth-checking-and-study": "The CLAIM method, eight realistic myth-checking drills, and a six-week low-energy study plan.",
  "06-printables": "How to print and use the inspection sheet, swarm list, mite log, photo labels, source log, and audit.",
  sources: "The source ladder, university extension starting points, local group finder, and a reusable verification log.",
};

const kickers = {
  "01-start-here": "Setup",
  "02-hive-records-and-ai": "Records",
  "03-seasonal-checklists": "Season",
  "04-photos-and-labels": "Photos",
  "05-myth-checking-and-study": "Study",
  "06-printables": "Paper",
  sources: "Verification",
};

async function build() {
  await mkdir(siteDir, { recursive: true });
  await mkdir(path.join(siteDir, "printables"), { recursive: true });
  await mkdir(path.join(siteDir, "templates"), { recursive: true });

  const files = (await readdir(docsDir)).filter((file) => file.endsWith(".md")).sort();
  const docPages = [];

  for (const file of files) {
    const source = await readFile(path.join(docsDir, file), "utf8");
    const parsed = parseMarkdown(source);
    const outputFile = file.replace(/\.md$/i, ".html");
    docPages.push({
      file: outputFile,
      slug: file.replace(/\.md$/i, ""),
      title: parsed.title,
      shortTitle: docShortTitle(parsed.title),
      description: descriptions[file.replace(/\.md$/i, "")] || "A chapter in the AI for Beekeepers beginner manual.",
      kicker: kickers[file.replace(/\.md$/i, "")] || "Guide",
      html: parsed.html,
    });
  }

  for (const doc of docPages) {
    const body = `<article class="chapter">
      <p class="eyebrow">${escapeHtml(doc.kicker)}</p>
      ${doc.html}
    </article>`;
    const page = pageTemplate({
      title: doc.title,
      description: doc.description,
      currentFile: doc.file,
      docPages,
      body,
    });
    await writeFile(path.join(siteDir, doc.file), page, "utf8");
  }

  const index = pageTemplate({
    title: "A calm beginner manual for hobby beekeepers",
    description: "Use AI to organize hive records, seasonal checklists, photos, and source-checked study without giving up paper or privacy.",
    currentFile: "index.html",
    docPages,
    body: indexBody(docPages),
    extraClass: "home",
  });
  await writeFile(path.join(siteDir, "index.html"), index, "utf8");

  const csvPath = path.join(templatesDir, "hive-log.csv");
  if (existsSync(csvPath)) {
    await copyFile(csvPath, path.join(siteDir, "templates", "hive-log.csv"));
  }

  const stylePath = path.join(siteDir, "style.css");
  if (!existsSync(stylePath)) {
    throw new Error("site/style.css is missing");
  }

  console.log(`Built ${docPages.length} chapter pages plus the index in site/.`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
