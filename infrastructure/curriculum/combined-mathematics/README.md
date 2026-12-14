# Combined Mathematics syllabus maps (source files)

`al-nie-2017.pure.txt` (Combined Mathematics I) and `al-nie-2017.applied.txt`
(Combined Mathematics II) are the files you edit. Run `pnpm map:maths` to rebuild the
two `.map.json` files and `docs/COMBINED_MATHS_*_SYLLABUS_MAP.md`.

Source: NIE G.C.E. (A/L) Combined Mathematics syllabus, implemented from 2017, English
edition (https://nie.lk/pdffiles/tg/eALSyl%20ComMaths.pdf), SHA-256
`adeb309c8b5d4fbb08a8be06e2414520bb9fb9b101fc638f21dca55b63b7385b`.
Transcribed on 2026-12-12 from rendered images of PDF pages 20 to 77. No Mathematics
teacher has reviewed it yet. The basic course on PDF pages 13 and 14 has no competency
levels and is not included.

The two parts number their competencies separately, so each part is its own map.
A "unit" is a competency. Unit titles are ours; the syllabus prints none.
Topics, level titles and learning outcomes are short paraphrases. Formulas use Unicode.
Obvious spelling slips are corrected; slips that change meaning are marked with `!` notes.

On the same day every page from 20 to 77 was read a second time against the
transcription. Outcome and top-level content bullet counts were also compared with the
PDF text layer; nested content could only be checked by eye.

Known problems in the source:

- Applied: levels add to 282 periods, the summary table prints 287. Level 2.15 prints no
  period count and is stored as 0.
- Pure: levels add to 313 periods, matching the summary table. The term table's figures
  for units 18, 20–21, 22, 23 and 24 differ from the detailed levels; see the unit notes.
- The term tables list 22.3, 24.5 and 5.6 to 5.9, which the detailed syllabus does not
  have, and leave out 23.7 and 24.4.

The line format and ID rules are the same as Physics: see
`infrastructure/curriculum/physics/README.md`. IDs use `CM1` (Pure) and `CM2` (Applied).
