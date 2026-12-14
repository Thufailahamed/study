# Database schema

```mermaid
erDiagram
  COUNTRY ||--o{ BOARD : contains
  BOARD ||--o{ QUALIFICATION : issues
  QUALIFICATION ||--o{ EXAM : assesses
  EXAM ||--o{ SYLLABUS : versions
  SYLLABUS ||--o{ STREAM : lists
  STREAM ||--o{ STREAM_SUBJECT : offers
  SUBJECT ||--o{ STREAM_SUBJECT : appears
  SYLLABUS ||--o{ SYLLABUS_SUBJECT : maps
  SUBJECT ||--o{ SYLLABUS_SUBJECT : versioned_as
  SYLLABUS_SUBJECT ||--o{ UNIT : orders
  UNIT ||--o{ TOPIC : orders
  TOPIC ||--o{ TOPIC : nests
  TOPIC ||--o{ OUTCOME : defines
  TOPIC ||--o{ LESSON : contains
  LESSON ||--o{ LESSON_OUTCOME : maps
  OUTCOME ||--o{ LESSON_OUTCOME : aligns
  USER ||--o{ SESSION : authenticates
  USER ||--o{ ENROLLMENT : selects
  USER ||--o{ LESSON_PROGRESS : completes
  USER ||--o{ REVIEW : recalls
  USER ||--o{ PRACTICE_ATTEMPT : submits
  TOPIC ||--o{ QUESTION : assesses
  TOPIC ||--o{ FLASHCARD : reviews
```

Use stable identifiers for identity and version/locale columns for mutable academic records. Restrict learner mutations by session user ID. D1 SQL migrations are the source of applied schema history.
