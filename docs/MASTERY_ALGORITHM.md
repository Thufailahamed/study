# Mastery algorithm

The app records lesson completion separately from practice attempts. Displayed practice accuracy is correct answers divided by submitted answers. This includes repeated attempts and is unsuitable as a mastery estimate.

The planned deterministic outcome calculation uses recent scored evidence, repeated-attempt weighting, question difficulty, time decay and retention checks. Persist algorithm version and evidence, test against teacher judgment, and recompute as rules change. Flashcard reviews currently use a bounded rule-based interval with retry keys and persisted review history. FSRS and mastery-based prioritization are future work.
