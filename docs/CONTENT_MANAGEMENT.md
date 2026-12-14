# Content management

## Draft curriculum import

Run `pnpm --filter @study/api exec node scripts/import-curriculum.mjs /absolute/path/to/curriculum.json` against local D1. The [training example](../infrastructure/templates/curriculum.example.json) illustrates identifiers, stream membership, locales, order and outcome codes. Use unique syllabus, stream, unit, topic and outcome IDs per snapshot. The importer checks source URL format for non-demo drafts; academic reviewers must verify provenance and rights.

Curriculum publication is a separate controlled academic operation. In local development, inspect imported records and approved lessons before changing a syllabus from draft to published. Remote curriculum publication with source validation and coverage gates is future work.

## Lesson review

Register three local accounts and assign the appropriate role with `node scripts/grant-local-role.mjs email@example.com content_author`. The other roles are `academic_reviewer` and `platform_admin`. Sign in and open [the local editorial workspace](http://localhost:3000/editorial).

Authors create a draft, record an HTTPS source, rights holder and usage terms, then submit it for review. A separate reviewer can request changes with a comment or approve. A platform administrator other than the author publishes the approved lesson. The API records an audit entry and an editorial event in the same transaction as each change. Practice answer keys never belong in lesson text, and assessment-only questions have a separate visibility scope.
