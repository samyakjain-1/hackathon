# Project: itemized vegetarian/vegan restaurant finder

## What this app does
Given a user's location and diet profile (vegan / vegetarian / pescatarian,
plus specific exclusions like honey, gelatin, dairy, ghee, fish sauce,
Worcestershire, and allergies), find nearby restaurants and show an
ITEMIZED, dish-by-dish breakdown of what's safe to eat — not just a
restaurant-level tag. This is the core differentiator vs. existing apps
like HappyCow, which only tag whole restaurants.

## Stack
Next.js (App Router), TypeScript. Backend logic can live in Next.js API
routes unless a step calls for a separate service.

## Conventions
- Every dish gets: verdict (compliant / non-compliant / needs-confirmation),
  confidence (high / medium / low), flagged_ingredients[], and a one-line
  reasoning string.
- Prefer structured JSON output from any LLM call over free text.
- Write small, testable functions. After any change, tell me exactly how
  to manually verify it (what command to run, what to check in the browser).
- Do not silently swallow errors — if a menu can't be found, return an
  explicit "menu not found" state rather than guessing.
- Commit-sized steps only. Don't combine unrelated changes in one pass.
