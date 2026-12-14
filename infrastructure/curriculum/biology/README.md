# Biology syllabus map (source file)

`al-nie-2017.biology.txt` is the file you edit. Run `pnpm map:biology` to rebuild
`al-nie-2017.biology.map.json` and `docs/BIOLOGY_SYLLABUS_MAP.md`.

Source: NIE G.C.E. (A/L) Biology syllabus, implemented from 2017, English edition
(https://nie.lk/pdffiles/tg/eALSyl%20Biology.pdf), SHA-256
`a3ce550b92dbd59506801d7802d81620d7d40abe6f73afded25350ced2bb5665`.
Transcribed on 2026-12-12 from PDF pages 8 to 89. No Biology teacher has reviewed it yet.

Unit titles and period totals follow the syllabus: 10 units, 96 competency levels,
600 periods. Topics, level titles and learning outcomes are short paraphrases, and some
short lists are merged into one line. ` [P]` marks the practicals printed in bold.

The first draft came from the PDF text layer. That layer drops some words that are
visible on the page (for example the outcomes of level 5.5.3), so every page from 8 to
89 was then read as an image against the transcription and the gaps were filled.

A second check used OCR (Apple Vision) on the same pages. It compared words by page,
outcome counts by level (differences were checked by hand against the OCR lines and
page images) and period counts by level (88 by OCR, the other 8 on the page images).
It found no further missing topics or outcomes. Short paraphrases cannot be checked
word for word this way.

Known problem in the source:

- The term table's level counts (16, 17, 12, 23, 14 and 12, total 94) do not match the
  96 detailed levels. The map uses the term table's level ranges.

The line format and ID rules are the same as Physics: see
`infrastructure/curriculum/physics/README.md`. IDs use `BIO`.
