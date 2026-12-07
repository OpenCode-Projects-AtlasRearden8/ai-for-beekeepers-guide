# Photo Labels and a Searchable Camera Roll

Your phone camera is the best beekeeping notebook you already own, and the worst one if you never name the pictures. A photo taken on August 14 of a mite board is evidence. The same photo, named `IMG_2048.jpg` and buried under vacation pictures, is a mystery.

This guide gives you a simple naming system, a folder structure, an inspection photo routine, and a few careful AI prompts for captions and timelines. It also covers the privacy habits that keep your apiary location out of public view.

## Why photo names matter

A good file name answers four questions before you open the image:

1. When was it taken?
2. Which hive was it?
3. What kind of photo is it?
4. Which one in a series is it?

A name like this does all four:

```text
20260814_H03_mitecount_01.jpg
```

- `20260814` — August 14, 2026, so the files sort by date.
- `H03` — the hive code from your record system.
- `mitecount` — the subject.
- `01` — the first photo in that series.

Use the same date format every time: `YYYYMMDD`. Do not use `8-14-26` in one folder and `2026-08-14` in another. Sorting is the whole point.

## A short list of photo types

Use a small, consistent vocabulary. These are enough for most hobby yards:

- `inspection` — a wide shot of the open hive or the frame layout.
- `brood` — brood pattern, eggs, larvae, or capped cells.
- `queen` — the queen, a queen cell, or a marked queen.
- `mitecount` — the mite board, wash jar, or count result.
- `pest` — small hive beetle, wax moth, ant trail, or other concern.
- `swarm` — a cluster, bait hive, or captured swarm.
- `equipment` — a repair, a broken frame, or a setup.
- `harvest` — a super, extractor, or honey house note.
- `label` — a product label or treatment record. Keep these photos private.
- `site` — a wide yard shot for wind, shade, or drainage notes. Keep these private.

If you cannot decide between two types, pick the one you would search for later. Consistency matters more than a perfect taxonomy.

## The folder structure

Keep photos in the same `apiary` folder as your records, or in a parallel `apiary-photos` folder. Use a year, a hive, and a dated event:

```text
apiary-photos/
  2026/
    H03/
      2026-08-14_mitecount/
        20260814_H03_mitecount_01.jpg
        20260814_H03_mitecount_02.jpg
      2026-08-21_inspection/
        20260821_H03_inspection_01.jpg
```

The folder date uses hyphens because folders are easier to read that way. The file date uses no hyphens because it sorts cleanly. Both are fine as long as you are consistent.

If you take a yard-wide photo that covers several hives, put it in a `yard` folder and name it with the yard code:

```text
20260814_N_site_01.jpg
```

## The inspection photo routine

Take five photos at every inspection. It sounds like a lot, but it takes less than a minute and saves hours later.

1. **The wide shot.** Stand back and photograph the whole hive with the lid on or just opened. This helps you remember the setup and the weather.
2. **The frame layout.** Photograph the top of the open box so you can see how many frames are drawn and where the cluster sits.
3. **The brood frame.** Choose a representative frame. Do not pick only the prettiest one. The record is more useful if it shows the real pattern.
4. **The queen or queen sign.** If you see the queen, take the photo. If you see eggs or young larvae, take a close photo of those instead.
5. **The concern.** If something looks off, photograph it before you move frames around. Take a second photo with a coin or a ruler for scale if size matters.

If you keep a small whiteboard or a laminated card in your kit, write the hive code and date on it and put it in the first photo. That single habit makes a camera roll self-documenting.

A simple kit:

- A whiteboard marker and a small laminated card
- A spray bottle of water for cleaning hands, not for the camera
- A zipper bag for the phone on dusty days
- A spare battery or a charged power bank in the truck

## The mite-count photo protocol

Mite counts are easy to lose track of because the result is a number, not a frame. Photograph the process, not just the jar.

- Photograph the open hive and the frame you sampled.
- Photograph the sample container before you shake or wash.
- Photograph the white mite board or the wash result.
- Photograph the count sheet with the number written on it.
- Record the method, sample size, and count in the hive record the same day.
- Name the files `YYYYMMDD_Hxx_mitecount_01.jpg` and up.

Do not rely on the photo to remember the count. Write the number down. The photo is a backup, not the record.

## AI prompts for photos

AI cannot reliably diagnose a brood disease from a photo. It can help you name, describe, and organize photos. It can also help you write alt text so your notes are accessible. Keep the prompts grounded in facts you provide.

### Prompt 1: Generate a file-name list

```text
I took these photos during a hive inspection. Generate file names using this pattern:
YYYYMMDD_Hxx_type_01.jpg
Allowed types: inspection, brood, queen, mitecount, pest, swarm, equipment, harvest.
Do not invent dates or hive codes. If a detail is missing, ask me before naming.
Return a numbered list of old name -> new name.

Inspection date: [DATE]
Hive code: [CODE]
Photos, in order:
[LIST OF PHOTOS WITH SHORT DESCRIPTIONS]

End with: "Rename only after you confirm the list."
```

### Prompt 2: Write a caption for one photo

```text
Write a plain-English caption for a beekeeping photo, using only the facts below.
Do not diagnose disease. Do not identify a queen unless I say I saw one.
Keep it under 40 words. Include the date and hive code.
Add one line of alt text for a screen reader.

Date: [DATE]
Hive: [CODE]
What I saw: [FACTS]
What I did: [ACTION]

End with: "Check the original record before sharing."
```

### Prompt 3: Build a photo timeline from file names

```text
Here is a list of renamed beekeeping photo files. Group them by hive and date,
then summarize the timeline in plain language.
Do not add events that are not in the file names.
Point out any gaps longer than 14 days.

File list:
[PASTE FILE NAMES]

End with: "This timeline is based on file names only."
```

### Prompt 4: Draft a mentor message with photo references

```text
Draft a short message to my local beekeeping mentor. I will attach two photos.
Describe only what I tell you. Ask one specific question.
Do not diagnose. Do not recommend a treatment.
Include the hive code, date, and the photo file names so we can refer to them.
Keep it under 120 words.

Hive: [CODE]
Date: [DATE]
What I saw: [FACTS]
Photos: [FILE NAMES]
My question: [QUESTION]

End with: "Please confirm with your local inspector or extension educator."
```

## What AI should not do with photos

Avoid these requests:

- "Diagnose this brood pattern."
- "Tell me what disease this is."
- "Is this mite count high enough to treat?"
- "Identify the queen in this photo."
- "Tell me the dose for this product based on the label photo."

A photo can be blurry, lit badly, or show one frame instead of the whole hive. A confident answer from a chatbot is not a diagnosis. If you are worried, take more photos, write a careful description, and contact your county extension office or state inspector. Many extension offices and bee labs offer diagnostic services.

## Privacy: the photo is a map

Beekeeping photos can reveal your location. A wide shot may show a house, a fence line, a street sign, or a unique outbuilding. A phone photo may contain GPS coordinates in its metadata. Before you post or share:

- Crop or avoid identifiable buildings, vehicles, and street signs.
- Remove location metadata from a copy of the photo. Most phones have a share option that strips location, but check the result. On a computer, photo tools and file inspectors can show whether GPS data is present.
- Do not post a photo of a hive label with your address.
- Do not post a photo of a shipping label, receipt, or product order.
- Ask before sharing a photo that shows another person or another beekeeper's yard.
- Keep the original private. Share a scrubbed copy.

If you use a cloud AI tool, upload only the copy you are comfortable sharing. The safest habit is to describe the photo in text and keep the image local.

## Backups and renaming

Once a month, sit down with the month's photos and do a 20-minute cleanup:

1. Delete blurry duplicates.
2. Rename the keepers with the date-hive-type pattern.
3. Move them into the right hive folder.
4. Confirm the photos are backed up with the rest of the records.
5. Write one line in the monthly closeout: "Photos reviewed: yes."

If you use a command line, a batch rename tool can speed this up, but do not run a bulk rename until you have tested it on a copy. A mistaken pattern can scramble a whole season.

A safe manual method:

- Select the photos for one inspection.
- Rename the first one with the full pattern.
- Let the operating system auto-number the rest if it supports it.
- Move the group into the dated folder.
- Spot-check three files to confirm the names and dates.

## A photo label sheet

If you prefer paper, print the [photo label sheet](../site/printables/photo-labels.html). Write the date, hive code, and type on a label, and place it in the frame of the first photo. This is especially useful when you are sampling multiple hives in one session and the photos start to blur together.

The label sheet also gives you a place to write the count or observation before you photograph it. A label in the photo is a simple, local-first metadata system that works even if the phone's clock is wrong.

## A quick weekly photo habit

- **At the hive:** take the five-photo set.
- **In the truck:** rename the files while the inspection is fresh.
- **At home:** move the files into the hive folder and add one line to the record.
- **Once a week:** scan the folder for unnamed or duplicate files.
- **Once a month:** back up and clean up.

That is the whole system. It is not glamorous, but it makes August easier.

## When a photo is the record

Sometimes a photo is the only record you have: a swarm on a branch, a cracked frame, a label you want to remember. In those cases, write a short companion note in the same folder:

```text
2026-08-14_H03_mitecount.txt
Date: 2026-08-14
Hive: H03
Method: alcohol wash
Sample: half cup, about 300 bees
Count: 9 mites
Decision: check local threshold and call mentor
Photos: 20260814_H03_mitecount_01.jpg through _04.jpg
```

A tiny text file costs nothing and makes the photos useful without opening them. The [hive records guide](02-hive-records-and-ai.md) shows where to put the same information in the main log.

Next: [Myth-checking drills and a study plan](05-myth-checking-and-study.md).
