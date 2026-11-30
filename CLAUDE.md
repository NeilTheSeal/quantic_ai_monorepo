# Quantic AI Engineering monorepo

Coursework for the Quantic MS in AI Engineering: lesson exercises, course notes and summaries,
course projects, and the tooling built around the program (userscripts, a sync server, a VS Code
extension, web apps). Python 3.15 for Python work; TypeScript + npm on Node 26 for web and Node
work. [README.md](README.md) covers setup; this file covers how to work here. Tasks range from a
20-line lesson script to a deployed web app with a database and an LLM behind it, so match the
effort to the task.

## Who you're working with

- Neil is a software engineer with 10+ years of experience and a student in the program.
- Build what's asked. Don't ask clarifying questions for ordinary ambiguity: pick the sensible
  default, say what you picked in one line, and proceed. Do push back when the request looks
  mistaken, the premise is wrong, or a decision would be expensive to reverse.
- Keep explanations short. Explain a non-obvious decision; don't teach fundamentals.
- Look things up instead of guessing. Dependencies are pinned to recent versions, so your
  training data may be stale for them. Check the installed version, then the docs. Use the
  `researcher` subagent when it takes more than a page or two.

## Environment

- Runs on WSL2 Ubuntu 26.04, Ubuntu 26.04 desktop, and macOS. Never assume one of them. Shell
  scripts must work in bash on both Linux and macOS.
- Every toolchain is project-local: `.venv/` for Python, `node_modules/` for Node. Never install
  globally, never `sudo`, never `pip install` outside a venv.
- Run Python tools through the venv explicitly instead of relying on activation:
  `.venv/bin/python -m ruff check <path>`. Every venv is Python 3.15.2, pinned by a
  `.python-version` in the root, `course_summarize`, and the project 2 back end. Projects with
  their own `.venv` (`course_summarize`, the project 2 back end) need it for their imports; use
  that venv there.
- Node is 26.13.1 everywhere: `.nvmrc` says `26` and `engines` pins `26.13.1` exactly (Heroku
  installs that version). Keep the two, and `@types/node` at `^26`, in step when Node moves.
  ESLint, Prettier, and the TypeScript that ESLint uses install once at the root (`npm install`);
  a project's `node_modules/` holds only its own dependencies.
- Not every machine has every project installed. When a gate fails with unresolved imports or
  missing modules, check for that project's `.venv` or `node_modules/` before debugging code, and
  say which install is missing.
- Secrets live in each project's `.env` (gitignored) and load with `python-dotenv` in Python; its
  `.env.example` documents the variable names. The root has none. You cannot read `.env` files
  (denied in [.claude/settings.json](.claude/settings.json)); work from `.env.example`. Never
  write a secret into a tracked file; a hook blocks the common formats.
- This repo is public. Captured Quantic course content and API samples belong only in the
  private `sync_files` repo, never in tracked files here.

## Commands (repo root, root `.venv`)

- `.venv/bin/python path/to/script.py` — run a script
- `.venv/bin/python -m ruff format <path>` — format
- `.venv/bin/python -m ruff check <path>` — lint (`--fix` applies safe fixes)
- `.venv/bin/python -m mypy <path>` — type-check (strict)
- `.venv/bin/python -m pytest <path>` — tests (`-x --ff` stops at the first failure)
- `.venv/bin/python -m pip install -r requirements.txt` — (re)install dependencies
- `/check [path]` — run every gate and report a pass/fail table
- `scripts/type-check-all`, `scripts/lint-check-all`, `scripts/format-check-all` — run that check
  in every project in the tree, in parallel, printing failures only. The root entry runs over
  the whole tree, so expect its mypy run to fail for the reason below
- `scripts/format-fix-all` — apply Prettier and `ruff format` in every project (skips the
  `submission/` snapshot)
- In a Node project, from its directory: `npm run lint-check && npm run type-check && npm test`

Always give ruff, mypy, and pytest a path. From the root, `mypy .` and `pytest` walk into the
nested repos and `course_summarize`, whose imports need their own venvs, and fail there.

Editing a `.py` file triggers a hook that formats it and reports ruff and mypy errors back to
you. Fix them before moving on. Don't silence with `# noqa` or `# type: ignore` unless there is
no real fix, and then say why in the comment.

## Layout

- `courses/<course_name>/` — one folder per course (`course_name` is the snake_case course
  title). Holds `lesson_<n>/` exercise folders (plain `.py` scripts or notebooks), course
  handouts (key-terms images, PDFs, starter files), and `summary.md`, the study guide generated
  by `course_summarize`.
- `projects/project_<n>_<name>/` — one folder per course project. Documents (rubric,
  requirements, write-up, submission files) are tracked here; a project with code keeps it in
  nested git repos inside the folder (project 2: `frontend/`, `backend/`, `submission/`).
- `web_apps/<app_name>/` — web applications that are not coursework (nested git repos, Node).
- `browser_extensions/` — `tampermonkey/` (userscripts, tracked here), `sync_server/` and
  `repo_watch/` (nested repos).
  - Top-level `tampermonkey/*.js` files are installed by URL and kept byte-for-byte: ESLint and
    Prettier ignore them.
  - `tampermonkey/course_summarize/` is a tracked TypeScript + Python project, not a nested repo,
    with its own CLAUDE.md, `.venv`, and `node_modules/`.
- `scripts/` — repo maintenance: `pull-all`, `fetch-all`, `install-all` (toolchain check and
  dependency install in every project), `sync-shared-files`, the three `*-check-all` scripts, `format-fix-all`,
  `summarize-courses`.
- `.claude/` — rules, skills, agents, hooks, settings. `.github/copilot-instructions.md` points
  Copilot here; both tools read this file.
- Put new lesson work under its course folder. Run `/new-lesson` to scaffold one.

## Git and GitHub are read-only for you (IMPORTANT)

Neil does every git write himself. Never run `git add`, `commit`, `push`, `checkout`, `switch`,
`stash`, `reset`, `rebase`, `merge`, `init`, or anything else that changes repo state, and never
`gh pr create`, `gh pr merge`, or any `gh` command that writes to GitHub. A hook blocks these;
don't look for a way around it. Read-only commands (`git status`, `git diff`, `git log`,
`git blame`, `gh pr view`) are fine and encouraged. The rule covers every nested repo too.

Some repo scripts write git state, so leave them to Neil: `scripts/pull-all` (clones and
fast-forwards), `scripts/fetch-all` (fetches, and fast-forwards repos marked `auto-pull`), and
`scripts/install-all --pull` (runs `pull-all` first; plain `install-all` leaves git alone).
`scripts/fetch-all --no-fetch --pretty` is the read-only report of every repo's sync state, and
`scripts/sync-shared-files --check` is the read-only form of that script.

When a task is done, list the files you changed and, if it helps, suggest a commit message in
the repo's existing style: imperative mood, under 72 characters, no trailing period. Changes in a
nested repo are a separate commit in that repo; list them per repo.

## Workflow

- Small, clear task (one file, describable in a sentence): do it directly.
- Multi-file or unfamiliar code: read first, state a short plan, then implement.
- Verify before you report done: run the script or tests, run `/check`, and show the output.
  Fix root causes; don't suppress errors.
- Hand non-trivial changes to the `reviewer` subagent before handing them back.
- Delegate wide reads (many files, documentation research) to subagents to keep this context
  clean.
- When compacting, preserve the list of modified files, the commands that verify them, and any
  open decisions.

## Testing

- Course projects: pytest for the core logic, in `tests/` mirroring the source tree. Node
  projects: `node --test` with `*.test.ts` files in `tests/`.
- Lesson exercises: tests are optional. Early-module exercises are trivial by design. Don't write
  tests for a short script unless asked or the logic is easy to get wrong (parsing, math, edge
  cases). Always run the script once.
- Test files are `test_*.py` and are exempt from the annotation lint. Plain pytest functions and
  fixtures, no unittest classes.

## Dependencies

- Ask before adding one. On approval: add it to the matching group in `requirements.txt` with a
  `>=` minimum, add a `types-*` stub or a mypy override if it ships no types, and reinstall. In a
  Node project, `npm install <pkg>` from the project directory.
- Prefer the standard library and what's already installed. Check `requirements.txt` or the
  project's `package.json` first.
- Stack choices are made per project and recorded in that project's CLAUDE.md. Used so far, as
  precedent and not as a default: React 19 + Vite, Express 5, Flask 3 with PostgreSQL
  (SQLAlchemy 2, Alembic), Heroku for servers, Netlify for a static front end, the Anthropic and
  Groq SDKs for hosted models. Ask when a new project starts.
- Local LLMs go through Ollama (see the `local-llm` skill); nothing in the tree uses one yet.
  Hosted Claude work follows Claude Code's bundled `claude-api` skill.
- Not decided yet, ask when it comes up: CI provider, Docker. Neither exists in the tree.

## Nested project repositories

Some projects need their own repo. Each lives inside this tree with its own `.git` and usually
its own toolchain and README, is listed in the root `.gitignore`, and has an entry in
[repos.json](repos.json) (path, branch, remotes, `auto-pull`), which `scripts/pull-all` and
`scripts/fetch-all` read. Course projects go under `projects/project_<n>_<name>/`, web apps under
`web_apps/`, extensions under `browser_extensions/`.

- A nested CLAUDE.md adds to this one. `anthropic_personal_chat` and the project 2 `frontend/`
  and `backend/` have one; `sync_server`, `repo_watch`, `groq-local-proxy`, and `submission/` do
  not, so read the README and `package.json` there (`groq-local-proxy` has no README either).
- Shared config files (`tsconfig.base.json`, `.prettierrc.json`, `.gitattributes`, `.githooks/`)
  are generated copies: the list is in `scripts/lib/shared-files.sh`, the nested pre-commit hook
  refreshes and stages them, and `scripts/sync-shared-files` does it for every repo. Edit the
  root originals only.
- `projects/project_2_web_application_and_interface_design/submission/` is a snapshot of the
  `frontend/` and `backend/` repos, rebuilt by its `scripts/sync-from-source-repos`. Change code
  in the source repos, never in the snapshot.
- `browser_extensions/sync_server/sync_files/` is the private data repo the sync server writes
  to (captured lessons, chat conversations, Tampermonkey storage). Treat it as read-only data.
- `/new-project` scaffolds a Python course project and prints the git commands for Neil to run.
  It still targets `courses/<course>/<project>/`, which predates `projects/`; say so and confirm
  the location before using it.

## Skills and agents

- `/check [path]` — run ruff, mypy, pytest and report
- `/new-lesson <course> <n> <module> [prompt]` — scaffold a lesson folder and script
- `/new-project <course> <name>` — scaffold a nested project repo (see the caveat above)
- `local-llm` — Ollama integration conventions (loads when relevant)
- `reviewer` agent — read-only review of a diff in a fresh context
- `researcher` agent — documentation lookup with sources

Path-scoped rules in `.claude/rules/` load when you touch matching files: Python, TypeScript,
Markdown, shell.

## Do not

- Run git or gh write commands, or the scripts that run them (see above).
- Install anything globally, use `sudo`, or pip install outside a venv.
- Add dependencies, frameworks, or Docker without asking.
- Write to `.env` or put secrets or captured course content in tracked files.
- Edit generated copies: shared config files in nested repos, the `submission/` snapshot.
- Use `print` debugging left in place, bare `except:`, `import *`, or mutable default arguments.
- Create files the task didn't need: no extra READMEs, configs, or helper modules for a lesson
  script.
