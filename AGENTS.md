# Repository Guidelines

## Project Structure & Module Organization

This repository is currently a minimal scaffold with repository documentation and no application, build, or test code. Keep the root reserved for repository-level documentation and configuration. As the project grows, use a conventional, discoverable layout:

- `src/` for production source code, grouped by feature or domain.
- `tests/` for automated tests that mirror `src/` paths.
- `assets/` for checked-in static resources such as images or fixtures.
- `docs/` for design notes and contributor-facing documentation.

Avoid placing generated output, local caches, credentials, or large binaries under version control. Document any intentional deviation from this layout in `README.md`.

## Project Context

Read [`project.md`](project.md) before planning or implementing product work. It is the source of truth for the restaurant finder’s purpose, technology choices, dish-verdict data requirements, LLM-output preference, error behavior, and manual-verification expectations. When a task conflicts with this guide’s general conventions, follow the more specific instruction in `project.md`.

## Build, Test, and Development Commands

No build system or test runner is configured yet. Before adding application code, select tooling appropriate to the implementation language and document the canonical commands in `README.md`. Aim to provide a small, repeatable command set, for example:

```sh
npm run dev      # start local development
npm test         # run the complete test suite
npm run lint     # check formatting and static analysis
```

Do not introduce a second way to run the same check without a clear reason. Ensure new commands work from the repository root.

## Coding Style & Naming Conventions

Follow the formatter and linter configured for the chosen language; do not hand-format files against their output. Use descriptive, lowercase directory names (`src/auth/`) and language-standard file naming. Prefer focused modules with one clear responsibility. Name tests after observable behavior, such as `creates_session_when_credentials_are_valid`.

Keep configuration files small, commented only where intent is non-obvious, and never commit secrets. Put local values in ignored environment files (for example, `.env.local`) and provide a sanitized `.env.example` when configuration is needed.

## Testing Guidelines

Add tests alongside every new behavior and bug fix. Keep test files under `tests/` or next to their source when the selected framework convention requires it. Tests must be deterministic, isolated from external services, and runnable with the documented test command. Include regression coverage for fixed defects.

## Commit & Pull Request Guidelines

The Git history currently contains only the initial `init` commit, so no established message convention exists. Use concise imperative subjects, optionally scoped: `feat(auth): add session validation` or `docs: clarify setup`. Keep commits focused.

Pull requests should explain the change, list validation performed, link related issues, and include screenshots for user-visible changes. Call out configuration, migration, or security implications explicitly.
