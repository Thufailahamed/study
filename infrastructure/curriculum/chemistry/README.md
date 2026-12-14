# Chemistry syllabus map (source files)

`al-nie-2017.chemistry.txt` is the file you edit. Run `pnpm map:chemistry` to rebuild
`al-nie-2017.chemistry.map.json` and `docs/CHEMISTRY_SYLLABUS_MAP.md`.

Source: NIE G.C.E. (A/L) Chemistry syllabus, implemented from 2017, English edition
(https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf), SHA-256
`c4bcbb2e4c9bb9ee124a4631fc2048ae7bdf44b216b15dc7fc1da89cd1ffd430`.
Transcribed on 2026-12-12 from PDF pages 9 to 76. A draft was extracted from positioned
text (indent offsets for nesting, italic fonts for practicals), then checked level by
level by hand. Every page was then compared again against a rendered page image, and
nesting, practical marks and outcome counts were corrected to match. No Chemistry
teacher has reviewed it yet.

The syllabus prints experiments in italics. Formulas are also italic, so practical
marks were set by hand. Formulas use Unicode subscripts and superscripts (H₂SO₄, Fe³⁺).
Nesting follows the printed bullets exactly, even where the print's own nesting looks
odd. Printing slips and repeated outcomes are kept as printed and marked with `!` notes.
Competency statements, level titles and learning outcomes are short paraphrases, one
per printed outcome. The official wording is on the cited PDF page.

Known problems in the source, each noted in the text file:

- Unit 1 prints 35 periods; its levels add up to 33. The build accepts 33 for this unit.
- Unit headers in the body print 18 periods for unit 7 and 45 for unit 9; the topic list
  and the levels give 17 and 46.
- The term table lists levels 14.1 to 14.8; unit 14 has seven levels.

The line format and ID rules are the same as Physics: see
`infrastructure/curriculum/physics/README.md`. IDs use the `CHE` prefix
(`CHE-U02`, `CHE-2.3`, `CHE-2.3-t2.1`, `CHE-2.3-o4`).
