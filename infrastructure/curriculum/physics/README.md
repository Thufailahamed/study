# Physics syllabus map (source files)

`al-nie-2017.physics.txt` is the file you edit. Run `pnpm map:physics` to rebuild
`al-nie-2017.physics.map.json` and `docs/PHYSICS_SYLLABUS_MAP.md`.

Source: NIE G.C.E. (A/L) Physics syllabus, implemented from 2017, English edition
(https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf), SHA-256
`a9e1db067f9998a182d9a915434a0b9c557f9413c7c1ecc5fc980710cf19fdb9`.
Transcribed on 2026-12-12 from rendered page images of PDF pages 9 to 70, then checked
level by level against positioned text and bold fonts extracted from the same PDF,
with formulas checked on enlarged renders. No Physics teacher has reviewed it yet.

Topic names follow the syllabus labels with spelling fixed. Where the print sets a
heading and its items at the same indent, the items are nested under the heading.
Other departures from the printed layout are marked with `!` notes. Practicals are
marked on content lines only. Competency statements,
level titles and learning outcomes are short paraphrases, one per printed outcome.
The official wording is on the cited PDF page.

## Line format

| Line | Meaning |
| --- | --- |
| `U\|number\|title\|periods` | Unit |
| `C\|number\|statement` | Competency |
| `L\|code\|title\|periods\|pdf pages` | Competency level |
| `- topic`, `-- subtopic`, `--- item` | Content hierarchy, any depth |
| `[P]` at the end of a content line | Practical (printed in bold in the syllabus) |
| `= text` | Learning outcome |
| `! text` | Note about a problem in the source |
| `T\|periods` | Period count printed in the Tamil edition, where it differs (`-` if blank) |

## Stable IDs

Content, questions and progress attach to these IDs:
`PHY` (subject), `PHY-U02` (unit), `PHY-2.3` (level), `PHY-2.3-t2.1` (topic),
`PHY-2.3-o4` (outcome). Topic and outcome IDs come from position, so **add new lines
at the end of their parent** and never reorder. The build refuses to change what an
existing ID points to unless you pass `--allow-id-changes`.
