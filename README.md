# quantic_ai_monorepo

This is a monorepo for coursework, programs, and documents from the
[Quantic School of Business and Technology](https://quantic.edu) **MS in AI Engineering** program.

It collects lesson exercises, course notes and summaries, and course projects in one place, along
with the tooling built around the program: browser userscripts, a file sync server, a VS Code
extension, and two small web apps. Projects that need their own Git repository live in this tree
as nested repos, and the monorepo ignores them (see
[Nested project repositories](#nested-project-repositories)).

## Contents

- [Repository layout](#repository-layout)
- [Supported environments](#supported-environments)
- [Installation](#installation)
- [Development workflow](#development-workflow)
- [Course capture and summaries](#course-capture-and-summaries)
- [Course projects](#course-projects)
- [Nested project repositories](#nested-project-repositories)
- [AI coding assistants](#ai-coding-assistants)

## Repository layout

```text
quantic_ai_monorepo/
├── courses/                         # One folder per course: exercises, handouts, summary.md
│   ├── ai_assisted_software_development/
│   │   └── lesson_1/                # One folder per lesson with code
│   ├── cultural_intelligence/
│   ├── interactive_web_pages/       # Starter files for the course's exercises
│   ├── managing_ai_application_development/
│   ├── professionalism_and_ethics/
│   ├── python_1_fundamentals/       # summary.md: generated study guide
│   └── python_2_user_input_and_loops/
├── projects/                        # One folder per course project
│   ├── project_1_managing_ai_engineering/   # Documents only: write-up, requirements, wireframes
│   └── project_2_web_application_and_interface_design/
│       ├── frontend/                # React site on Netlify (own git repo, gitignored)
│       ├── backend/                 # Flask + PostgreSQL API on Heroku (own git repo)
│       └── submission/              # Snapshot of both for grading (own git repo)
├── browser_extensions/
│   ├── tampermonkey/                # Userscripts, installed by URL; not linted or formatted
│   │   └── course_summarize/        # TS userscript + Python summarizer (linted, built, tested)
│   ├── sync_server/                 # WebDAV sync server on Heroku (own git repo)
│   │   └── sync_files/              # Clone of the private storage repo (own git repo)
│   └── repo_watch/                  # VS Code extension: fetch-all on a timer (own git repo)
├── web_apps/
│   ├── anthropic_personal_chat/     # Claude chat UI: React + Express proxy on Heroku (own git repo)
│   └── groq-local-proxy/            # Local Express proxy that summarizes pages with Groq (own git repo)
├── .claude/                         # AI assistant config (Claude Code; Copilot reads most of it)
│   ├── agents/                      # Subagents: reviewer, researcher
│   ├── hooks/                       # Python hook scripts (git guard, secret guard, post-edit checks)
│   ├── rules/                       # Path-scoped rules: python, typescript, markdown, shell
│   ├── skills/                      # /check, /new-lesson, /new-project, local-llm
│   └── settings.json                # Hooks and permissions (Claude Code only)
├── .github/
│   ├── copilot-instructions.md      # GitHub Copilot entry point; defers to CLAUDE.md
│   └── instructions/                # Copilot instructions for Postman request scripts
├── .githooks/                       # pre-commit (Ruff + mypy), post-merge, nested-pre-commit (shared copies)
├── .vscode/                         # Editor settings, extensions, tasks, launch config, workspace file
├── scripts/                         # Repo maintenance scripts (see Scripts below)
├── CLAUDE.md                        # Shared AI assistant context (Claude Code + Copilot)
├── eslint.config.js                 # Shared ESLint rules for every JS/TS project
├── .prettierrc.json                 # Shared Prettier settings (.prettierignore excludes Python etc.)
├── tsconfig.base.json               # Shared TypeScript strictness; projects extend it
├── package.json                     # Root devDependencies: eslint, prettier, typescript
├── repos.json                       # Manifest of every git repo in the tree: path, branch, remotes, auto-pull
├── pyproject.toml                   # Project metadata, Ruff, mypy, pytest config
├── requirements.txt                 # Python dependencies for the root .venv
└── .python-version                  # Pinned Python version (3.15.2)
```

### Naming conventions

- Course folders use `snake_case` versions of the course title, such as
  `ai_assisted_software_development`.
- Lesson folders are named `lesson_<n>`. A course folder also holds that course's handouts
  (key-terms images, PDFs, starter files) and its generated `summary.md`.
- Project folders are named `project_<n>_<snake_case_title>`.
- Python modules and files use `snake_case`.

The course list is still growing. New courses get a folder under `courses/` as the program
introduces them.

## Supported environments

| Environment          | Shell | Notes                                                         |
| -------------------- | ----- | ------------------------------------------------------------- |
| WSL2 (Ubuntu 26.04)  | bash  | Primary Windows setup. Keep the repo on the Linux filesystem. |
| Ubuntu 26.04 desktop | bash  |                                                               |
| macOS                | zsh   |                                                               |

Native Windows (PowerShell / `cmd`) is **not** a supported target. On a Windows machine, use WSL2.

Every toolchain is project-local:

- **Python**: a `.venv/` virtual environment, on Python 3.15.2 everywhere. The root `.venv`
  serves code under `courses/` and the hook scripts. Projects with their own Python code
  ([course_summarize](browser_extensions/tampermonkey/course_summarize/) and the project 2 back
  end) have their own `.venv` and their own `.python-version`, so pyenv picks the right
  interpreter in each folder.
- **Node.js**: Node 26.13.1 (the current LTS) everywhere, and a `node_modules/` folder in each
  project for its own dependencies. Each project's `.nvmrc` says `26`, which nvm resolves to the
  newest installed 26.x, and its `package.json` pins `"engines": { "node": "26.13.1" }` exactly,
  which is what Heroku installs. ESLint, Prettier and TypeScript install once at the repo root
  (`npm install` here) and their configuration is shared: [eslint.config.js](eslint.config.js),
  [.prettierrc.json](.prettierrc.json), [.prettierignore](.prettierignore) and
  [tsconfig.base.json](tsconfig.base.json). A project's `tsconfig.json` extends the base and
  adds only compiler settings.

Nothing should be installed globally beyond the interpreters themselves (Python through pyenv,
Node through a version manager that reads `.nvmrc`, such as nvm).

Line endings are normalized to LF by [.gitattributes](.gitattributes), so files behave the same on
every OS.

## Installation

Requires **Python 3.15.2**, pinned in [.python-version](.python-version), and **Node 26.13.1**
(`nvm install 26`).

### Ubuntu 26.04 (desktop or WSL2)

1. **WSL2 only:** clone the repo inside the Linux filesystem (for example `~/Documents/`), not under
   `/mnt/c/`. Files on the Windows drive are much slower, and their permissions and line endings
   can behave differently. Open the repo in VS Code with the
   [WSL extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-wsl)
   (`code .` from the WSL shell).

2. Install the build dependencies and [pyenv](https://github.com/pyenv/pyenv):

   ```bash
   sudo apt update
   sudo apt install -y build-essential curl git libssl-dev zlib1g-dev libbz2-dev \
     libreadline-dev libsqlite3-dev libncursesw5-dev xz-utils tk-dev libxml2-dev \
     libxmlsec1-dev libffi-dev liblzma-dev libzstd-dev
   curl -fsSL https://pyenv.run | bash
   ```

3. Add pyenv to `~/.bashrc`, then restart your shell:

   ```bash
   export PYENV_ROOT="$HOME/.pyenv"
   [[ -d $PYENV_ROOT/bin ]] && export PATH="$PYENV_ROOT/bin:$PATH"
   eval "$(pyenv init - bash)"
   ```

4. From the repo root:

   ```bash
   pyenv install 3.15.2
   python -m venv .venv
   source .venv/bin/activate
   python --version   # should print Python 3.15.2
   python -m pip install -r requirements.txt
   npm install        # ESLint, Prettier, TypeScript for every JS/TS project
   ```

### macOS

1. Install [Homebrew](https://brew.sh), then pyenv:

   ```bash
   brew install pyenv
   ```

2. Add pyenv to `~/.zshrc`, then restart your shell:

   ```bash
   export PYENV_ROOT="$HOME/.pyenv"
   [[ -d $PYENV_ROOT/bin ]] && export PATH="$PYENV_ROOT/bin:$PATH"
   eval "$(pyenv init - zsh)"
   ```

3. From the repo root:

   ```bash
   pyenv install 3.15.2
   python -m venv .venv
   source .venv/bin/activate
   python --version   # should print Python 3.15.2
   python -m pip install -r requirements.txt
   npm install        # ESLint, Prettier, TypeScript for every JS/TS project
   ```

### Nested repos and their dependencies

[scripts/pull-all](scripts/pull-all) clones every repo in [repos.json](repos.json) that is not
on disk yet and fast-forwards the rest. The `origin` remotes are SSH URLs and the nested repos
are private, so cloning needs an SSH key with access to them.

```bash
scripts/pull-all --dry-run   # show what would be cloned or fetched
scripts/pull-all
```

A fresh clone has no dependencies installed. [scripts/install-all](scripts/install-all) installs
them in every project, and is also the way to catch up after pulling version bumps made on
another machine. It checks that the active Node and Python match the pins (`--install-toolchains`
installs a missing one with nvm or pyenv) and that every project agrees with them, then runs
`npm ci` in each Node project and `pip install --upgrade -r` in each Python project's `.venv`,
rebuilding a venv whose Python is not the pin. `--dry-run` shows the plan; `--pull` runs
`pull-all` first. To install one project by hand instead:

- Node projects: `npm ci` in the project folder.
- Python projects: `python -m venv .venv` in the project folder (its `.python-version` selects
  3.15.2), then install its requirements file with `.venv/bin/python -m pip install -r`.

Until a project is installed, the [whole-tree checks](#scripts) skip it or report it as failing.

### VS Code

1. Open [.vscode/quantic_workspace.code-workspace](.vscode/quantic_workspace.code-workspace). The
   workspace file puts [scripts/](scripts/) on the terminal `PATH` and configures the
   [repo_watch](browser_extensions/repo_watch/) extension. Opening the plain folder works too,
   without those two.
2. Install the recommended extensions when prompted. They are listed in
   [.vscode/extensions.json](.vscode/extensions.json).
3. Run **Python: Select Interpreter** and choose `.venv` if VS Code doesn't pick it automatically.
4. Allow automatic tasks when asked. [.vscode/tasks.json](.vscode/tasks.json) runs `pull-all`
   each time the folder opens.

### Git hooks

Enable the hooks once per clone, in this repo and in each nested repo that ships its own copy of
`.githooks/`:

```bash
git config core.hooksPath .githooks
git -C browser_extensions/sync_server config core.hooksPath .githooks
git -C browser_extensions/repo_watch config core.hooksPath .githooks
git -C web_apps/anthropic_personal_chat config core.hooksPath .githooks
git -C web_apps/groq-local-proxy config core.hooksPath .githooks
git -C projects/project_2_web_application_and_interface_design/frontend config core.hooksPath .githooks
git -C projects/project_2_web_application_and_interface_design/backend config core.hooksPath .githooks
```

The setting is local to a clone, so a repo cloned by `pull-all` needs it too. The `sync_files`
and `submission` repos have no hooks.

### Shared config in nested repos

A nested repo must build on its own (Heroku clones only that repo), so it cannot reach
`../../tsconfig.base.json`. Instead each nested repo carries generated copies of the shared files
listed in [scripts/lib/shared-files.sh](scripts/lib/shared-files.sh): `tsconfig.base.json`,
`.prettierrc.json`, `.gitattributes`, `.githooks/post-merge`, and the nested `pre-commit` hook
itself. The hook refreshes and stages the copies on every commit made inside the monorepo, and
does nothing in a standalone clone. It also rewrites any `tsconfig*.json` whose `extends` reaches
`tsconfig.base.json` outside the repo so it points at the repo's own copy. After changing a root
original, run
[scripts/sync-shared-files](scripts/sync-shared-files) (or `--check` to list stale copies) and
commit each nested repo. Never edit a copy.

## Development workflow

### Python tooling

Root Python tooling is configured in [pyproject.toml](pyproject.toml) and runs from the root
`.venv`.

| Tool                                 | Purpose                       | Command                                   |
| ------------------------------------ | ----------------------------- | ----------------------------------------- |
| [Ruff](https://docs.astral.sh/ruff/) | Lint, format, import order    | `ruff check <path>`, `ruff format <path>` |
| [mypy](https://mypy-lang.org/)       | Static type checking (strict) | `mypy <path>`                             |
| [pytest](https://docs.pytest.org/)   | Tests                         | `pytest <path>`                           |

Give each tool a path, such as `courses/` or `.claude/hooks/`. Run against the whole tree from
the root, mypy and pytest also pick up the nested repos and `course_summarize`, whose imports
exist only in their own virtual environments, and both report errors there. Check those projects
from their own folders with their own `.venv`.

Code standards enforced by the config:

- **Python 3.15** syntax (Ruff `UP` rules).
- **100-character** line length.
- **Type annotations required** on all functions (Ruff `ANN` and mypy `strict`). Test files
  (`test_*.py`) are exempt from the annotation lint.
- Tests are named `test_*.py`, and pytest runs from the repo root (`pythonpath = ["."]`).

### JavaScript and TypeScript tooling

Node projects expose the same npm script names and use the shared root configuration. The
project 2 front end has no tests yet, and `groq-local-proxy` runs its tests through `tsx`.

| Script                 | Runs                                                      |
| ---------------------- | --------------------------------------------------------- |
| `npm run lint-check`   | ESLint with the root [eslint.config.js](eslint.config.js) |
| `npm run type-check`   | `tsc --noEmit`                                            |
| `npm run format-check` | Prettier (`npm run format` writes the changes)            |
| `npm test`             | `node --test` on the `*.test.ts` files in `tests/`        |

Projects compile with TypeScript 7. The root installs TypeScript 6 because typescript-eslint
needs its JavaScript API. [.claude/rules/typescript.md](.claude/rules/typescript.md) has the
details.

### Scripts

[scripts/](scripts/) holds the maintenance scripts. The workspace file puts the folder on the
terminal `PATH`.

| Script                                         | What it does                                                                          |
| ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| [pull-all](scripts/pull-all)                   | Clones missing repos from `repos.json` and fast-forwards `main` in each               |
| [fetch-all](scripts/fetch-all)                 | Fetches every repo and prints its sync state as JSON; fast-forwards `auto-pull` repos |
| [sync-shared-files](scripts/sync-shared-files) | Copies the shared config files into the nested repos; `--check` lists stale copies    |
| [install-all](scripts/install-all)             | Checks the Node and Python pins, then installs every project's dependencies           |
| [type-check-all](scripts/type-check-all)       | Runs `tsc` or mypy in every project                                                   |
| [lint-check-all](scripts/lint-check-all)       | Runs ESLint or `ruff check` in every project                                          |
| [format-check-all](scripts/format-check-all)   | Runs Prettier or `ruff format --check` in every project                               |
| [format-fix-all](scripts/format-fix-all)       | Runs Prettier `--write` or `ruff format` in every project except `submission/`        |
| [summarize-courses](scripts/summarize-courses) | Writes a study guide for each captured course that has none                           |

The three `*-check-all` scripts find projects instead of listing them: a `package.json` that
defines the matching script, or a `pyproject.toml` next to a `.venv/`. They run the projects in
parallel and print output only for failures. A Python project with no `.venv` is skipped. A Node
project whose dependencies are not installed fails its type and lint checks; its format check
still runs, because Prettier resolves from the root.

`format-fix-all` finds projects the same way and skips the generated `submission/` snapshots.

The root counts as a project, and its Python checks run over the whole tree. Its mypy run
therefore reports import errors from the nested Python projects. Files kept as they came
(generated course summaries, the Postman instruction files) are excluded from both formatters in
`.prettierignore` and `pyproject.toml`.

`fetch-all` is what the [repo_watch](browser_extensions/repo_watch/) extension runs on a timer.
A repo with `"auto-pull": true` in [repos.json](repos.json) is fast-forwarded after the fetch
when that is safe. `fetch-all --no-fetch` reports from local state without touching the network.

### Pre-commit hook

[.githooks/pre-commit](.githooks/pre-commit) runs `ruff check` and `mypy` on **staged** `.py` and
`.pyi` files, and blocks the commit if either fails. It needs the root `.venv` to exist.

### Post-merge hook

[.githooks/post-merge](.githooks/post-merge) runs after every pull (any merge, fast-forward
included). It runs `npm ci` when `package.json` or `package-lock.json` changed, `pip install -r
requirements.txt` into `.venv` when `requirements.txt` or `pyproject.toml` changed, and, in a repo
whose `package.json` has an `install-local` script (the repo_watch extension), `npm run
install-local` on every pull so the installed extension matches the pulled code. The nested repos
carry an identical copy of the file.

### Editor behavior

[.vscode/settings.json](.vscode/settings.json) sets these on save:

- Python and notebooks: Ruff formats, fixes, and organizes imports. mypy reports type errors.
- JavaScript, TypeScript, HTML, CSS, JSON, YAML, and Markdown: Prettier formats. ESLint fixes
  JS/TS, and markdownlint fixes Markdown.
- TOML: Even Better TOML formats. Shell scripts: shell-format formats and ShellCheck lints.

[.vscode/tasks.json](.vscode/tasks.json) also defines a build task for repo_watch and a dev task
for the chat app, and [.vscode/launch.json](.vscode/launch.json) launches the repo_watch
extension in a development host.

### Dependencies

Root Python dependencies live in [requirements.txt](requirements.txt), grouped by purpose. They
include numerical computing, data analysis and ML, plotting, HTTP and validation, notebooks, dev
tools, and type stubs. To add a package, add it to the right group with a minimum version, then
reinstall:

```bash
python -m pip install -r requirements.txt
```

If a library has no type hints, add a `types-*` stub package, or add a
`[[tool.mypy.overrides]]` entry in `pyproject.toml`.

A project with its own environment keeps its own `requirements.txt` or `package.json`.

### Secrets

Put API keys and other secrets in a `.env` file, which Git ignores. Each project that needs
secrets has its own `.env` and a tracked `.env.example` that documents the variable names. Python
code loads them with `python-dotenv`. Never commit secrets.

This repository is public. Captured Quantic course content and saved API responses stay in the
private `sync_files` repo and are never committed here.

## Course capture and summaries

[browser_extensions/tampermonkey/course_summarize/](browser_extensions/tampermonkey/course_summarize/)
turns finished Quantic courses into study guides. It is a tracked project in this repo, not a
nested repo, with its own [README](browser_extensions/tampermonkey/course_summarize/README.md).

1. A Tampermonkey userscript captures each lesson as it is opened and uploads it to the
   [sync server](browser_extensions/sync_server/), which commits it to the private `sync_files`
   repo.
2. [scripts/summarize-courses](scripts/summarize-courses) runs the Python summarizer with that
   project's own `.venv`. For each fully captured course it writes
   `courses/<course_name>/summary.md` here, using the Claude API. Graded content is never sent to
   a model.

The other userscripts in [browser_extensions/tampermonkey/](browser_extensions/tampermonkey/) are
small accessibility and progress helpers for the Quantic site, installed from their raw GitHub
URLs.

## Course projects

| Project                                                                                                    | What it is                                                                                    |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [project_1_managing_ai_engineering](projects/project_1_managing_ai_engineering/)                           | Requirements, user stories, wireframes, and write-up for a florist's website. Documents only. |
| [project_2_web_application_and_interface_design](projects/project_2_web_application_and_interface_design/) | Café Fausse restaurant site: React front end, Flask + PostgreSQL back end, three nested repos |

A project folder tracks its documents (rubric, requirements, write-up, submission files) in this
repo. Project 2's deployed URLs are in
[LINK.md](projects/project_2_web_application_and_interface_design/LINK.md).

## Nested project repositories

Some projects need their own Git repository, for example to deploy them, submit them, or share
them separately. These repos live **inside** this monorepo's directory tree but are **not
tracked** by it.

To add one:

1. Create or clone the project in a suitable place: `projects/project_<n>_<title>/` for a course
   project, `web_apps/` for a web app, `browser_extensions/` for an extension.

   ```bash
   cd projects/<project_folder>
   git clone <project-repo-url> <repo_name>
   ```

2. Add its path to [.gitignore](.gitignore) under the nested repositories section, so the
   monorepo doesn't try to track it:

   ```gitignore
   projects/<project_folder>/<repo_name>/
   ```

3. Add an entry to [repos.json](repos.json) with its path, branch, remotes, and `auto-pull`
   setting, so `pull-all`, `fetch-all`, and repo_watch know about it.

4. Give the project its own environment (`.venv/`, `node_modules/`, and so on) and its own README.
   A nested project can follow this repo's tooling conventions, but it shouldn't depend on the
   monorepo's root `.venv`.

5. Run [scripts/sync-shared-files](scripts/sync-shared-files) to give it the shared config copies
   and hooks, then enable the hooks in it (see [Git hooks](#git-hooks)).

Run `git` commands from inside the nested project's directory to work with its own history.

Nested repos in this tree (all listed in [repos.json](repos.json)):

| Path                                                                                          | What it is                                                                         |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [browser_extensions/sync_server/](browser_extensions/sync_server/)                            | WebDAV sync server on Heroku, backed by a GitHub repo                              |
| [browser_extensions/sync_server/sync_files/](browser_extensions/sync_server/sync_files/)      | Clone of the private storage repo the sync server writes to; data only             |
| [browser_extensions/repo_watch/](browser_extensions/repo_watch/)                              | VS Code extension that runs `fetch-all` on a timer                                 |
| [web_apps/anthropic_personal_chat/](web_apps/anthropic_personal_chat/)                        | Single-user Claude chat UI: React client, Express proxy, Heroku                    |
| [web_apps/groq-local-proxy/](web_apps/groq-local-proxy/)                                      | Local Express proxy that stores scraped course pages and summarizes them with Groq |
| [projects/…/frontend/](projects/project_2_web_application_and_interface_design/frontend/)     | Café Fausse front end: React 19 + Vite, deployed to Netlify                        |
| [projects/…/backend/](projects/project_2_web_application_and_interface_design/backend/)       | Café Fausse API: Flask + PostgreSQL, deployed to Heroku                            |
| [projects/…/submission/](projects/project_2_web_application_and_interface_design/submission/) | Graded submission: a snapshot of the front end and back end repos                  |

The `submission` repo is rebuilt from the other two by its own `scripts/sync-from-source-repos`.
Change code in `frontend/` or `backend/`, never in the snapshot.

## AI coding assistants

This repo is set up for both **Claude Code** and **GitHub Copilot**, and both use the same
context. [CLAUDE.md](CLAUDE.md) is the single source of truth.

| File / folder                                                      | Read by                        | Purpose                                                  |
| ------------------------------------------------------------------ | ------------------------------ | -------------------------------------------------------- |
| [CLAUDE.md](CLAUDE.md)                                             | Claude Code, Copilot (VS Code) | Shared project context, conventions, and workflow rules  |
| [.github/copilot-instructions.md](.github/copilot-instructions.md) | Copilot                        | Points Copilot to `CLAUDE.md`                            |
| [.github/instructions/](.github/instructions/)                     | Copilot                        | Instructions for generating Postman request scripts      |
| [.claude/rules/](.claude/rules/)                                   | Claude Code, Copilot (VS Code) | Path-scoped rules that load when matching files are open |
| [.claude/skills/](.claude/skills/)                                 | Claude Code, Copilot (VS Code) | Skills (`<name>/SKILL.md`)                               |
| [.claude/agents/](.claude/agents/)                                 | Claude Code, Copilot (VS Code) | Custom subagents (`<name>.md`)                           |
| [.claude/settings.json](.claude/settings.json)                     | Claude Code                    | Hooks and permission allow/deny lists                    |
| [.claude/hooks/](.claude/hooks/)                                   | Claude Code                    | Hook scripts run by `settings.json`                      |

VS Code Copilot reads `CLAUDE.md`, `.claude/rules/`, `.claude/agents/`, and `.claude/skills/`
natively, so the project's own instructions have no duplicate copies under `.github/`. Add
instructions, agents, and skills to `.claude/` only.

### Ground rules the assistants follow

- **Git and GitHub are read-only for the assistant.** It never runs `git add`, `commit`, `push`,
  `checkout`, `gh pr create`, or any other state-changing command. In Claude Code a `PreToolUse`
  hook ([git_guard.py](.claude/hooks/git_guard.py)) blocks them; Copilot follows the same rule by
  instruction.
- **No secrets in tracked files.** [secret_guard.py](.claude/hooks/secret_guard.py) blocks writes
  to `.env`-style files and content that matches common token formats, and
  [settings.json](.claude/settings.json) denies reading any `.env` file.
- **Every Python edit is checked.** [post_edit_check.py](.claude/hooks/post_edit_check.py) runs
  `ruff format`, `ruff check`, and `mypy` on the file through the nearest `.venv` and feeds failures
  back to the assistant. JS/TS, JSON, CSS, HTML, and YAML files are formatted with Prettier when
  the nearest `node_modules/` contains it, which in practice means the root's: a project with its
  own `node_modules/` is not formatted by the hook. Shell scripts go through `shellcheck` if
  installed.
- **Sessions start with context.** [session_start.py](.claude/hooks/session_start.py) injects the
  branch, working-tree status, venv state, and nested repos at the start of each conversation.

The hook scripts are plain Python with no dependencies and are linted by the repo's own gates.
They run under the root `.venv` when it exists and fall back to `python3`, so
[.claude/hooks/ruff.toml](.claude/hooks/ruff.toml) pins them to Python 3.9 syntax.

### Skills and agents

| Name            | Kind  | Use                                                                    |
| --------------- | ----- | ---------------------------------------------------------------------- |
| `/check [path]` | skill | Run ruff, mypy, and pytest; report a pass/fail table                   |
| `/new-lesson`   | skill | Scaffold `courses/<course>/lesson_<n>/<module>.py` and run the gates   |
| `/new-project`  | skill | Scaffold a nested project repo from templates; prints the git commands |
| `local-llm`     | skill | Ollama integration conventions; loads automatically when relevant      |
| `reviewer`      | agent | Read-only review of a change in a fresh context                        |
| `researcher`    | agent | Documentation lookup with versions and sources                         |

`/new-project` scaffolds a Python project under `courses/<course>/<project>/`. That location
predates the [projects/](projects/) folder, where course projects now live.

A nested project can have its own `CLAUDE.md` for project-specific decisions. Claude Code loads
it in addition to the root file when working in that directory. The chat app, the project 2
front end and back end, and `course_summarize` each have one. Personal, uncommitted overrides go
in `CLAUDE.local.md` or `.claude/settings.local.json`, both gitignored.
