# NationConnect / JaiiDeep Core Rules

This repository contains baseline application logic for the NationConnect sovereign citizen portal and JaiiDeep demo authentication model.

## Implemented Highlights

- Strict login priority order:
  1. Developer key / reserved creator identifier
  2. Random or non-registered visitor bypass
  3. Registered dummy users with 12-digit Aadhaar check
- Safe, controlled errors as defined in the system prompt.
- Session roles mapped to `creator`, `user`, and `visitor` destinations.
- Data-mode utility for `STANDARD` / `HIGH_SYNC` style snapshots that returns `Information Loading` when sector confidence is incomplete.
- Verified news card validator enforcing mandatory source/category metadata.

## Run checks

```bash
node tests/authentication.test.js
```
