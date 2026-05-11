# AGENTS.md

## Project Architecture

This repository is an **AI agent toolkit** (not a runnable Spring/React app by itself).

- Primary stack in this repo: **Markdown + Python + JSON**
- Architecture style: **Modular, layered agent system**
  - `rules` (global behavior constraints)
  - `agents` (role personas)
  - `skills` (domain capabilities)
  - `workflows` (slash-command execution flows)
  - `scripts` (validation orchestration)

Important context:
- `docs/requirements/AI_CODEBASE_GUIDE.md` describes a **target product architecture** (Java Spring Boot + React + MySQL style layered MVC), but those source folders are not currently present in this repository snapshot.
- Treat that document as a reference spec unless actual app code exists under `source/`.

## Directory Structure

Create new files according to purpose:

- `AGENTS.md`, `CLAUDE.md`, `API_CONVENTION.md`: Core conventions and rules.
- `.agent/agents`: Agent personas and role definitions.
- `.agent/skills/<skill-name>`: Skill docs and optional helper scripts/references.
- `.agent/workflows`: Slash-command playbooks (`/create`, `/deploy`, etc.).
- `.agent/rules`: Global rules and mandatory operating protocol.
- `.agent/scripts`: Master validation runners across skills.
- `docs/requirements`: Product/engineering requirement guides.
- `docs/phases`, `docs/database`, `docs/diagrams`: Delivery docs, DB docs, architecture visuals (create if missing when needed).

Placement rule:
- Process or behavior changes for AI operation -> `.agent/*`
- Product requirement or architecture explanation -> `docs/*`
- Do not create app runtime files (`src`, `pom.xml`, `package.json`) unless the user explicitly asks to scaffold the application.

## Code Convention

### Naming

- Agent/skill/workflow file names: `kebab-case`.
- Python code:
  - Functions/variables: `snake_case`
  - Classes: `PascalCase`
  - Constants: `UPPER_SNAKE_CASE`
- Keep script names action-oriented: `*_runner.py`, `*_checker.py`, `*_audit.py`.

### Annotation and Framework Usage

Current repo is Python-based and does not use Spring/Lombok annotations directly.

If implementing the target app from docs (`source/backend` + `source/frontend`), follow these conventions:
- Prefer `@RequiredArgsConstructor` + constructor injection with `final` fields.
- Keep controllers thin (`@RestController`), business logic in services (`@Service`).
- Use validation annotations (`@Valid`, `@NotBlank`, `@NotNull`, etc.) on DTO boundaries.
- Use `@Builder` for complex DTO/entity object creation.

### Design Patterns In Use

- Layered architecture (Rules -> Agents -> Skills -> Workflows/Scripts)
- Orchestration pipeline pattern (master scripts invoking skill-level checks)
- Registry/catalog pattern (discovering skills and workflows by folder conventions)

Target-app patterns documented in requirements:
- MVC layered flow (Controller -> Service -> Repository)
- Repository pattern, DTO pattern, Builder pattern, Dependency Injection

## Vibe Coding Rules

- Prefer **minimal, scoped edits** over broad refactors.
- Follow **existing folder ownership**; do not mix concerns across layers.
- Read the relevant `SKILL.md` before changing files in that skill.
- When adding checks, plug into existing orchestration rather than creating parallel scripts.
- Keep docs concise, operational, and directly actionable.
- Preserve backward compatibility of workflow and script entry points unless requested.
- For React in target app: use **Functional Components** and hooks-first composition.
- For Spring target app: prefer `@RequiredArgsConstructor`, DTO validation, and service-layer orchestration.
- **API Response**: All endpoints must follow the standard envelope defined in [API_CONVENTION.md](API_CONVENTION.md).

## Build & Test Commands

Run from repository root (`videcoding`):

- Quick validation:
  - `python .agent/scripts/checklist.py .`
- Validation with URL-dependent checks:
  - `python .agent/scripts/checklist.py . --url http://localhost:3000`
- Full verification suite:
  - `python .agent/scripts/verify_all.py . --url http://localhost:3000`

Notes:
- Some checks are skipped automatically if optional scripts are absent.
- This repository currently has no top-level `package.json` or `pom.xml`; do not assume npm/maven lifecycle here unless app code is added.
