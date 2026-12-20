---
name: feature-spec
description: Start the next roadmap phase of Silk Road Kitchen - make a git branch and write the feature spec (plan.md, requirements.md, validation.md) after asking questions. Use when the user says "next phase", "spec the next feature" or "/feature-spec".
---

# Feature spec for the next roadmap phase

1. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and look at
   the design in `docs/wireframes/` and `docs/uml/`.
2. Find the first phase in `specs/roadmap.md` that is not marked ✅.
3. Make a git branch for it: `phase-N-short-name`.
4. Ask the user questions about the feature, grouped under three headings:
   **plan**, **requirements**, **validation**. Do not write any file before the
   user has answered.
5. Create `specs/YYYY-MM-DD-feature-name/` (today's date) with:
   - `plan.md` — a series of numbered task groups;
   - `requirements.md` — scope, decisions, context;
   - `validation.md` — a checklist of things the user can actually check in the
     app to know the phase can be merged (`npx tsc --noEmit` is always the first item).
6. Show the three files to the user and wait for approval before writing code.
