# Curriculum model

Country, board, qualification and examination identify governing bodies and programmes. Each syllabus belongs to an exam and can be draft, published or archived. Each subject and medium has its own ordered offering. Published references and demo learning workspaces use separate curriculum records. The public reference routes require the A/L exam to be enabled and the parent syllabus to be published. O/L stays disabled.

## NIE A/L editions effective from 2017

| Subject | Outline rows per medium | Detailed competency rows per medium | Official PDFs |
| --- | ---: | ---: | --- |
| Biology | 10 | 96 | [English](https://nie.lk/pdffiles/tg/eALSyl%20Biology.pdf) · [Sinhala](https://nie.lk/pdffiles/tg/sALSyl%20Biology.pdf) · [Tamil](https://nie.lk/pdffiles/tg/tALSyl%20Biology.pdf) |
| Chemistry | 14 | 69 | [English](https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf) · [Sinhala](https://nie.lk/pdffiles/tg/sALSyl%20Chemistry.pdf) · [Tamil draft](https://nie.lk/pdffiles/tg/tALSyl%20Chemistry.pdf) |
| Physics | 11 | 62 | [English](https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf) · [Sinhala](https://nie.lk/pdffiles/tg/sALSyl%20Physics.pdf) · [Tamil](https://nie.lk/pdffiles/tg/tALSyl%20Physics.pdf) |
| Combined Mathematics | 46 | 144 | [English](https://nie.lk/pdffiles/tg/eALSyl%20ComMaths.pdf) · [Sinhala](https://nie.lk/pdffiles/tg/sALSyl%20ComMaths.pdf) · [Tamil](https://nie.lk/pdffiles/tg/tALSyl%20ComMaths.pdf) |

The import stores 243 outline rows and 1,113 detailed competency-to-topic and page mappings. Combined Mathematics keys include the component. Proposed term-plan-only references have their own status and PDF link. Labels and concept notes are original summaries; the source PDFs remain on the publisher's site. This import maps each detailed competency-level row, and does not import full learning-outcome prose, confirm applicability by exam year, or change demo enrollment.

### Edition differences

- Chemistry teaching allocations differ. For example, the English outline gives Atomic Structure 35 periods while Sinhala and Tamil give 33. Chemistry 14.8 appears at the end of a proposed term range and has no separate row in the detailed tables. The Tamil Chemistry cover says **Draft**. The Ministry of Education hosts an identical binary, so Luma marks both explorer and tutor references as draft and limits the tutor to source lookup for it. [Ministry course citation](https://e-thaksalawa.moe.gov.lk/lcms/mod/resource/view.php?id=13325)
- Biology’s detailed tables include 96 rows, including the rows some PDF text extractors omit. The Sinhala edition prints 8.1.2 twice. The first occurrence aligns with 8.1.1 in the other editions. Both printed and aligned codes are preserved.
- Sinhala Physics prints 8.8 for the row aligned with 8.6 and repeats 11.6 for the row aligned with 11.7. The explorer and tutor show those printed codes beside the aligned codes.
- Combined Mathematics retains the proposed plan codes and period allocations per medium. For example, English Part I lists 22.3 in the term plan but the detailed table stops at 22.2. English and Tamil term plans reference additional Statistics codes past the 5.5 row in the detailed table. The proposed-plan links do not imply that a corresponding detailed competency exists.

### Reproducing the import

The three [checked-in manifests](../infrastructure/curriculum) pin direct NIE URL filenames and SHA-256 fingerprints. As of December 11, 2026, all 12 PDF fingerprints were checked against the official file downloads. Run `pnpm db:import:al --verify --check-only` to recheck without changing D1. Run `pnpm db:migrate` and `pnpm db:import:al --verify` to apply locally. Fresh `pnpm setup` uses the pinned manifests without making a network request to NIE. The import targets only the local Wrangler database, and provisioning does not occur.

## Learning-outcome references

Every detailed competency maps to the pages containing its learning-outcome column in its own NIE PDF. There are 1,113 mapped sections, covering 371 competency records per medium. Mappings include continuation pages and retain the original edition and, where applicable, the Combined Mathematics component. For example, English Physics 2.1 spans PDF pages 13 and 14. Term-plan-only codes have no outcome link.

The [outcome map](../infrastructure/curriculum/al-nie-2017.outcome-map.json) is tied to the same PDF fingerprints as the syllabuses. It records source pages, with explicit page lists for discontinuous sections. The importer checks that every detailed competency has exactly one outcome section, that citations begin on the mapped competency's page, and that every summary points into its own section. Text extraction located table cells and the visually ambiguous rows were checked against rendered PDF pages.

The [study summary corpus](../infrastructure/curriculum/al-nie-2017.outcome-focus.json) covers all 371 mapped competencies in English, Sinhala and Tamil. Each entry gives a concise study focus for its mapped section. Localized summaries use the aligned competency codes, with links to the complete learning outcomes in the corresponding NIE edition. The [48 detailed paraphrases](../infrastructure/curriculum/al-nie-2017.outcome-summaries.json) remain available alongside these summaries. The importer requires one study summary for each mapped section and excludes proposed term-plan-only references.

The explorer shows each study summary alongside the mapped pages. The tutor searches study summaries and the existing detailed paraphrases for outcome questions, uses them for competency-code lookups, and can retrieve a matching study summary when a concept question has no concept note. Tamil Chemistry continues to use the NIE syllabus marked Draft. [NIE Tamil Chemistry syllabus](https://nie.lk/pdffiles/tg/tALSyl%20Chemistry.pdf)

The [outcome practice corpus](../infrastructure/curriculum/al-nie-2017.outcome-practice.json) adds one original practice question per mapped competency in each medium. Its worked solutions give the reasoning and then the conclusion. The tutor reveals these on demand and cites the same medium's outcome pages for syllabus alignment. Questions are available without model calls. They are self-checked and do not affect scored practice records.

## Detailed Physics map

[Physics syllabus map](PHYSICS_SYLLABUS_MAP.md) breaks the English edition into units, competencies, levels, a nested topic tree, practicals and learning outcomes, with stable IDs for attaching content. [Source files and format](../infrastructure/curriculum/physics/README.md). It is not yet imported into D1.
