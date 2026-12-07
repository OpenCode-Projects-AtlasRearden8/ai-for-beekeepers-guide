# Hive Records and AI Prompts

A hive record is not a diary. It is a short, repeatable note that helps you compare this inspection to the last one. The best record is written while the hive is open or within ten minutes of closing it, when the details are still fresh. The second-best record is one you reconstruct that evening from a voice memo and a photo. The record that never gets written is the one that causes trouble in August.

This guide gives you a one-page system, a sample entry, a weekly review, and a set of AI prompts that turn rough notes into useful records. The prompts are written to keep AI in its lane: organize, summarize, ask questions, and flag gaps. They are not written to diagnose, dose, or decide.

## Why records fail

Most record systems fail for one of five reasons:

1. **The fields change every time.** One week you write about brood, the next about honey, the next about a weird beetle. Without fixed fields, you cannot compare.
2. **The record lives away from the hive.** If the notebook is in the house and the bees are in the yard, the note becomes a memory test.
3. **Photos are separate from notes.** A photo named `IMG_4821.jpg` is almost useless three months later.
4. **There is no review loop.** You write notes but never read them, so the same problem repeats.
5. **The notes are too vague.** "Hive looks good" feels reassuring and tells you nothing. "6 frames of bees, 3 frames of brood, eggs seen, no queen seen, 2 frames of honey, no mite check" gives you something to compare.

This system fixes those five problems with a fixed sheet, a clipboard, a naming habit, and a 15-minute weekly review.

## The one-page hive card

Each hive gets a page or a tab. At the top of the page, write:

- Hive code: `H01`
- Yard: `North`
- Hive type and size: `10-frame Langstroth, two deeps`
- Installation date or queen event: `Installed nuc 2026-04-12`
- Current queen mark and color, if known: `Blue, 2025`
- Known temperament: `Calm`
- Allergies or site notes: `Near fence; keep entrance clear`

Below that, use the same fields for every inspection. You can print the [inspection sheet](../site/printables/inspection-sheet.html) or copy this list into a notebook:

- Date and start time
- Weather: temperature, wind, sky, nectar flow notes
- Hive code and box count
- Queen seen? Eggs? Young larvae? Queen cells?
- Frames of bees, brood, food, and drawn comb
- Brood pattern notes: solid, spotty, chilled, drone-heavy
- Pests or disease signs: mites, small hive beetles, wax moths, ants, chalkbrood, sacbrood, deformed wings
- Supers and excluder status
- Actions taken: added box, removed box, fed, treated, requeened, marked queen
- Treatment product, dose, date, withdrawal period end date, and supers status
- Next step and next inspection target date
- One question for a mentor or extension office

The fields are boring on purpose. Boring fields are comparable.

## A sample entry that actually says something

Here is a realistic late-spring entry for a four-hive yard. The notes are rough; the cleaned record follows.

**Rough notes, written on the truck tailgate:**

> H03 5/18 10:20 72F light wind sunny. Opened, bees calm. 8 frames bees. Saw eggs and small larvae, no queen. 4 frames brood, decent pattern, a few empty cells. 3 frames honey, 1 pollen. No queen cups. Mite check not done, forgot jar. Added second deep? No, added super. Need to check mites next week. H02 swarmed? saw bees hanging on fence, check.

**Cleaned record:**

| Field | Entry |
| --- | --- |
| Date and time | 2026-05-18, 10:20 |
| Weather | 72 F, light wind, sunny, good flying |
| Hive | H03, one deep plus one super |
| Queen | Not seen |
| Eggs and larvae | Eggs and young larvae seen; brood present |
| Queen cells | None seen |
| Frames of bees | About 8 |
| Brood frames | 4, mostly solid with a few empty cells |
| Food frames | 3 honey, 1 pollen |
| Pests and disease | None noted |
| Supers | One super added |
| Actions | Added super; mite check deferred |
| Treatment | None |
| Next step | Mite check on 2026-05-25; look for queen cells; confirm super acceptance |
| Question for mentor | Is a 4-frame brood pattern with a few empties normal for this time of year here? |

That record now supports a real conversation. It also reminds you that you forgot the mite jar. The next entry can fix that.

## The weekly 15-minute review

Pick one evening a week. Put the binder and phone on the table. Set a timer for 15 minutes. Answer five questions:

1. **What changed since the last review?** Look for new queen cells, sudden brood gaps, a drop in food, or a new pest.
2. **What is due next?** Mite check, feeding, super addition, treatment withdrawal date, equipment repair.
3. **What did I fail to record?** Fill the gap now, while you remember. Write "not checked" rather than guessing.
4. **What question needs a human?** Write it down and send it to your mentor or extension office.
5. **What is the one next action for each hive?** One sentence per hive.

If you do this weekly, the monthly and seasonal reviews become easy. If you skip it for a month, the review becomes an archaeology project.

## Where AI helps

AI is useful when you give it a clear job and a clear boundary. The prompts below are designed for a chat assistant. They work best if you paste only de-identified notes. Replace your name, address, and exact location with a hive code and a general region.

Each prompt includes a **verification line**. That line is not decoration. It tells the AI to mark uncertainty and tells you what to check yourself.

### Prompt 1: Clean up rough notes into a record

Use this after an inspection. Paste the raw notes and the field list. The AI should not invent missing details.

```text
You are helping me turn rough beekeeping notes into a structured hive record.
Do not diagnose disease and do not recommend a treatment or dose.
Use only the facts I give you. If a field is missing, write "not recorded" instead of guessing.
Return a Markdown table with these fields:
date, time, weather, hive code, queen seen, eggs or larvae, queen cells,
frames of bees, brood frames, food frames, pests or disease signs, supers,
actions, treatment, withdrawal end date, next step, question for a mentor.

My rough notes:
[PASTE ROUGH NOTES HERE]

After the table, list up to three missing facts I should record next time.
End with: "Verify any health or treatment decision with your product label,
university extension source, and local beekeeping mentor."
```

Why it works: it forbids invention and makes missing information visible. That is exactly what a good record clerk does.

### Prompt 2: Compare two inspections without diagnosing

This prompt helps you see changes. It does not ask for a conclusion.

```text
Compare these two hive inspections. Do not diagnose a disease or recommend treatment.
List what changed in plain language under these headings:
bees, brood, queen signs, food, pests, equipment, actions.
Then list three questions I should ask a local mentor or extension educator.
If the notes do not support a comparison, say so.

Inspection 1:
[PASTE RECORD]

Inspection 2:
[PASTE RECORD]

End with: "This is a record comparison, not a diagnosis."
```

Why it works: AI is good at spotting a missing field or a changed number. It is not good at knowing what your local inspector would conclude.

### Prompt 3: Find gaps before you close the notebook

```text
Here is my inspection record. Act as a careful record reviewer, not a beekeeper.
Point out fields that are vague, missing, or internally inconsistent.
Do not add facts. Do not diagnose. Do not recommend treatment.
Suggest a better wording for any vague note, using only the information present.
Return two lists: "Gaps to fill at the next inspection" and "Wording to improve."

Record:
[PASTE RECORD]

End with: "I will verify any health decision with my product label,
university extension source, and local mentor."
```

This is a surprisingly useful prompt. It catches "looks good" and turns it into a real question.

### Prompt 4: Build a treatment calendar from the label, not from memory

Do not ask AI for a dose. Read the label yourself, then ask AI to organize the dates you provide.

```text
I will give you the exact product label information and the date I applied it.
Do not add a dose, a product recommendation, or a legal interpretation.
Create a calendar table with: application date, label withdrawal period,
earliest date supers may go back on, next allowed application date if the label states one,
and a reminder to re-read the label.
If any date is ambiguous, write "check label" instead of calculating a guess.

Product name: [NAME]
Label information I copied: [PASTE EXACT LABEL TEXT]
Application date: [DATE]
Supers on or off at application: [ON/OFF]

End with: "The label is the authority. Verify with the label and local extension."
```

Why it works: date arithmetic is a good use of a computer. Deciding whether a product is legal or appropriate is not.

### Prompt 5: Draft a question for a human

```text
Turn my messy question into a short, clear message I can send to my county
extension office or local beekeeping mentor.
Include: my general region, hive count, what I observed, what I already checked,
and the specific decision I need help with.
Do not give me an answer. Do not diagnose. Keep it under 150 words.
Remove any personal details except a general region.

My messy question:
[PASTE QUESTION]

End with: "Please confirm with your local inspector or extension educator."
```

A clear question gets a better answer. This prompt is often the most valuable one in the whole manual.

### Prompt 6: Turn an extension bulletin into a study guide

Use a bulletin you have saved locally. Paste a short excerpt or your own summary. Do not paste a whole copyrighted document into a public tool.

```text
Using only the text below, create a one-page study guide with:
five key terms, five true-or-false questions, and three "ask your local expert" questions.
Do not add facts that are not in the text. Mark any uncertain point as "check the source."
At the end, cite the source title and organization exactly as I gave them.

Source title: [TITLE]
Organization: [ORGANIZATION]
Text:
[PASTE SHORT EXCERPT OR YOUR SUMMARY]

End with: "Study aid only. Verify with the original source."
```

### Prompt 7: Prepare a club-friendly monthly summary

This is for a club newsletter or a mentor check-in. Remove all personal and location details first.

```text
Summarize these de-identified hive records into a one-page monthly note for a
local beekeeping club. Include: number of hives, inspections completed,
queen events, swarm or queen-cell observations, mite monitoring status,
treatments recorded, and open questions.
Do not include names, addresses, coordinates, or apiary locations.
Do not diagnose or recommend treatment.
Use plain English and keep it under 300 words.

Records:
[PASTE DE-IDENTIFIED RECORDS]

End with: "Verify local recommendations with your extension office and club mentors."
```

## Prompt guardrails that prevent trouble

Add these lines to any beekeeping prompt when you are unsure:

- "Do not invent a fact. If the note does not say it, write 'not recorded.'"
- "Do not give a treatment dose, withdrawal period, or legal opinion."
- "Mark uncertainty with 'check locally.'"
- "Use only the information I provide."
- "Ask me for missing information before summarizing."
- "This is for record organization and study, not diagnosis."

If an AI answer includes a specific dose, a diagnosis, or a claim about your state law, stop. Check the label and a local expert before you do anything.

## A simple spreadsheet layout

If you prefer a spreadsheet, keep one row per inspection and one tab per year. Use these columns in this order:

```text
date, time, hive_code, yard, weather_temp_f, weather_notes, boxes,
queen_seen, eggs, larvae, queen_cells, frames_bees, frames_brood,
frames_food, brood_pattern, pests, supers, actions, treatment_product,
treatment_date, withdrawal_end, next_step, next_date, question
```

A CSV starter with three sample rows is included at [`templates/hive-log.csv`](../templates/hive-log.csv). Open it in any spreadsheet program, or copy it into a new sheet. Replace the sample rows with your own. Keep the column order so your notes stay comparable.

Rules for the spreadsheet:

- One row per inspection, not one row per hive per year.
- Use `YYYY-MM-DD` dates so sorting works.
- Use `not checked` instead of leaving a cell blank when you meant to check.
- Do not put a formula in the withdrawal date unless you have checked the label and tested the formula on a sample row.
- Keep a paper backup of the current month. Spreadsheets get corrupted; notebooks get rained on. Two simple systems beat one fragile one.

## Backups without the cloud

You do not need a subscription to keep records safe. Use the 3-2-1 idea in a small way:

- **3 copies:** paper sheet, computer file, and a photo of the paper sheet.
- **2 kinds of media:** paper and digital.
- **1 copy off-site:** a USB drive in a safe place, or a family member's house, or a sealed folder that goes to the club meeting.

Once a month, export the spreadsheet to CSV and copy the year folder to the USB drive. Name the backup `apiary-backup-2026-08`. Do not overwrite the only copy. Keep the last three months.

If you use a cloud AI tool, remember that your prompt may be stored or reviewed by the provider. De-identify first. The safest default is to keep the full records local and paste only the minimum text needed for a summary.

## Monthly closeout

At the end of each month, spend 20 minutes on a closeout:

1. Count inspections per hive. A hive with no inspection is a question.
2. Check the treatment log against the label and the calendar.
3. Confirm that withdrawal end dates are recorded and visible.
4. Review the photo folder for the month. Rename any stray photos.
5. Update the seasonal checklist with what actually happened.
6. Write one paragraph: "What surprised me this month?"
7. Ask one question to a human.

This closeout is also a good time to run the [monthly source check](05-myth-checking-and-study.md) on any advice you are tempted to follow.

## Annual closeout

At the end of the year, write a one-page audit per hive:

- Installation or requeen date
- Total inspections
- Queen events
- Swarm or queen-cell events
- Mite monitoring dates and counts
- Treatments and withdrawal dates
- Feeding dates and amounts
- Honey harvested, if any
- Equipment changes
- What worked
- What will change next year
- What will stop

Keep the audit at the front of the next year's tab. It is the most useful page you will write all year.

## Verify the health fields with a human

Some record fields are observations: date, weather, frames of bees, eggs seen, food stores. Write them down and compare them over time. Other fields carry more weight: a suspected disease, a treatment product, a dose, a withdrawal date, or a legal sales question. Those are not just record fields. They are decisions.

Use this three-part check before you act:

1. **The label.** Read the product label yourself. Write the product name, the date, the supers status, and the withdrawal end date in the record. If the label is ambiguous, write "check label" and stop.
2. **The extension source.** Find the university extension or government bee-lab page for the topic. Save it in the source log with the date. Do not rely on a search-result snippet.
3. **The local human.** Ask your county extension office, state inspector, or a respected club mentor. Write who you asked and what they said.

The [local verification card](../site/printables/local-verification-card.html) is a one-page place to keep those contacts. The [source guide](sources.md) has the starting points and a claim-check table.

## Common record mistakes

- **Recording only problems.** Record the baseline too. "No mites seen" is a data point.
- **Using "fine" as a note.** Fine compared to what? Use numbers and specific observations.
- **Forgetting the queen question.** You do not have to see the queen, but you should record whether you saw eggs or young larvae.
- **Forgetting supers.** Record when supers go on and come off, especially around treatments.
- **Guessing a date.** Write "not recorded" and move on. A guess in a treatment log is worse than a gap.
- **Letting photos float free.** Rename them the same day. The [photo guide](04-photos-and-labels.md) gives you a naming pattern.
- **Asking AI for a diagnosis.** Use AI to organize the description, then ask a human who can inspect the frame.

## A note on health decisions

If you see signs that worry you, take clear photos, write a careful description, and contact your county extension office or state inspector. Many extension offices and bee labs offer diagnostic services. Do not mail live bees without instructions. Do not apply a treatment because a chatbot suggested it. The label, the local expert, and the law come first.

The next guide turns this record system into a seasonal rhythm: [Seasonal checklists and swarm prep](03-seasonal-checklists.md).
