# Introduction to Git and GitHub

This course covers the Git version control system and GitHub, the hosting service that goes with it. Quantic describes it as a course that dives "into the data model behind the Git version control system" and teaches you to "effectively use its companion hosting service, GitHub." It has three stated outcomes:

- Explore Git's data model: blobs, trees, and hashed commits.
- Tell merging, stashing, and rebasing apart in Git workflows.
- Update code in a local repository and push the changes to a remote repo on GitHub.

The course has four lessons that move from a single local folder out to team collaboration:

| Lesson | Focus |
| --- | --- |
| 1.1 Git Basics | Why version control exists; the data model (blobs, trees, commits, hashes); staging and committing; `git log`, `git status`, checkout |
| 1.2 Branching and Merging | Branches, merges, merge conflicts, rebasing, stashing |
| 1.3 Remote Git and GitHub | Remote repositories, `git remote add`, push / fetch / pull / clone, creating a repo on GitHub |
| 1.4 Forks, PRs, and Workflows | Forking vs cloning, pull requests, protected branches, issues; CLI vs IDE vs GUI tools |

A note on the source material: many slides in the captured lessons kept only their learning objective and lost their body text. Where a lesson objective or tutor prompt shows a topic was taught (for example `git log`, `git status`, `git revert`) but the slide text is missing, this guide says so and gives the explanation in a "Beyond the course" block.

---

## Lesson 1.1: Git Basics

**Lesson goals (Quantic):**

- Compare different versions of a folder over time via Git's version control.
- Explain the basics of Git's data model, including blobs, trees, and hashed commits.
- Assess a repository's history and status by using `git log` and `git status`.

### Why version control: the "bad VC" vs "better VC" picture

The lesson opens with an example of bad version control: one project folder full of ad hoc copies.

```text
final_version/        old_version/        older_version/
really_final.html     completed.html      first_draft.html
Untitled.html         best_one.html       first_draft(1).html
```

Nothing in this layout tells you which file is current, what changed between copies, or in what order they were made.

The "better VC" picture contrasts it with **one** folder, `my_project/`, holding one `index.html`, recorded as a numbered sequence of versions. Each version carries a short description of what changed:

```text
v1  my_project/index.html   "added css"
v2  my_project/index.html   "added js"
v3  my_project/index.html   "edited title"
```

The idea to take away: **you keep one working folder, and the tool keeps the history.** Each version is a labeled snapshot, so you never duplicate files by hand.

### Core definitions

- **Version Control System (VCS):** "A software tool that streamlines the process of managing file changes. It provides a structured approach to file management."
- **Git:** "A popular version control system renowned for its small data footprint, reliable handling, and deep feature set."
- **Repository (Repo):** "A collection of all versions of a folder over time."
- **Commit:** "A snapshot of the state of a given folder."

### Git's data model: blobs, trees, commits

Quantic: "In the Git data model, files are referred to as **blobs**, while folders are referred to as **trees**."

The "Git Terminology" diagram shows this layered structure:

```text
blob   (file)      []      []      []      []
tree   (folder)    [/]     [/]     [/]     [/]
                version 1 <- version 2 <- version 3 <- version 4
                \_____________________________________________/
                                 repository
```

- Each **version** (commit) holds a **tree**, which is a snapshot of the folder.
- Each tree contains **blobs**, which are the file contents. Trees can also contain other trees, which are subfolders.
- Each version points **back** to the previous one. The arrows run from newer to older.
- The whole chain of versions is the **repository**.

#### What a commit contains

Quantic's commit diagram expands one commit (#2 in a chain of four) and shows four fields:

```text
commit #2
  parents:  <the commit(s) this one came from>
  author:   <who made it>
  message:  <description of the change>
  snapshot: <contents of root tree>
```

So a commit is more than "the files." It is a snapshot of the **root tree** plus metadata (author and message) plus a link to its **parent(s)**. The parent links are what turn separate snapshots into a history.

> **Beyond the course:** MIT's "Missing Semester" lecture describes the same model in pseudocode, and Quantic's diagrams closely follow it:
>
> ```text
> type blob = array<byte>
> type tree = map<string, tree | blob>
> type commit = struct {
>     parents: array<commit>
>     author: string
>     message: string
>     snapshot: tree
> }
> type object = blob | tree | commit
> objects = map<string, object>     // key = hash of the object
> ```
>
> Three consequences are worth knowing:
>
> 1. **Git stores snapshots, not diffs.** Each commit points to a full tree. Space stays small (Quantic's "small data footprint") because unchanged files are the *same blob* and are shared between commits. On disk, Git also compresses objects and packs them using deltas.
> 2. **History is a directed acyclic graph (DAG).** A normal commit has one parent, the first commit has none, and a merge commit has two or more.
> 3. **Objects are immutable.** Changing anything produces a new object with a new hash. That is why "rewriting history" (rebase, amend) always creates *new* commits.

### Staging

Quantic: "Before changes to a repository can be committed, they must be **staged**, or added to the list of tracked files that will be included in the next commit."

The staging diagram shows three areas stacked as folders:

```text
working directory
      |  add      -> "only add changes you want to commit"
      v
staging
      |  commit   -> "only commit the changes in staging"
      v
repository
```

The practice this diagram teaches is that staging lets you pick what goes into each commit. Edits that are not staged stay in your working directory and are left out of the commit.

#### Important commands for staging and committing (Quantic's table)

| Command | What it does (Quantic) |
| --- | --- |
| `git init` | initializes an empty repository. |
| `git add .` | adds all changes to staging. |
| `git commit -m "message"` | adds a simple inline commit message without having to open an external text editor. |

```bash
mkdir my_project && cd my_project
git init                      # create an empty repository
echo "<h1>Hello</h1>" > index.html
git add .                     # stage all changes
git commit -m "added index"   # commit with an inline message
```

> **Beyond the course:** some details behind these commands.
>
> - `git init` creates a hidden `.git/` directory. That directory *is* the repository (object database, refs, config). The files next to it are the working directory.
> - `git add .` stages new, modified, and deleted files **under the current directory**. If you run it from a subfolder, it only covers that subtree. `git add -A` stages everything in the whole working tree. `git add -p` lets you stage individual hunks, which is the main tool for making focused commits.
> - Without `-m`, Git opens the editor set in `core.editor` (often Vim), which tends to confuse beginners. That is why Quantic highlights `-m`.
> - A common convention for messages is a short imperative summary line (about 50 characters or less), such as "Add about page", optionally followed by a blank line and a body. Quantic's examples use lowercase past tense ("added css"). Either is fine, as long as a team is consistent.
> - Before your first commit, Git needs an identity:
>
> ```bash
> git config --global user.name "Your Name"
> git config --global user.email "you@example.com"
> ```

### Hashes

Quantic: "Commit data is stored in the form of **hashes**: strings of encoded, predictable length text that point to external data."

Quantic adds: "Within Git, hashes are 40 characters long, but they are usually presented to the user with only their first six characters."

The course diagrams label commits with six-character IDs such as `ca82a6`, `9e2sas`, `01xbgh`, and `t49gn4`.

> **Beyond the course:** how hashes actually work.
>
> - A Git hash is a **SHA-1** digest of an object's content and header, written as 40 **hexadecimal** characters (0-9, a-f). Quantic's example IDs like `9e2sas` or `t49gn4` contain non-hex letters, so they are illustrations, not real hashes.
> - The hash is computed **from** the content (content addressing). Identical content always produces the same hash, and any change produces a different one. Because a commit's hash covers its tree and its parent hashes, a commit hash vouches for the entire history behind it.
> - Short hashes: by default Git abbreviates to **7** characters, and lengthens them automatically in large repos to stay unique. You can type any unambiguous prefix (usually 4 or more characters) in commands.
> - Newer Git versions can create SHA-256 repositories with 64-character hashes, but SHA-1 is still the default and what GitHub uses.

### Navigating history: checkout

Quantic: "To visit a commit or branch in a repo, use the **checkout** command."

The checkout diagram shows a history of four commits, each with a message and hash. The newest is on the right, and the arrows point back to parents:

```text
"changed font"   <-  "changed bg color"  <-  "added about page"  <-  "updated header"
commit ca82a6        commit 9e2sas           commit 01xbgh           commit t49gn4
```

To view the project as it was at any point, check out that commit's hash:

```bash
git checkout 9e2sas     # the folder now looks as it did at "changed bg color"
git checkout main       # go back to the tip of the main branch
```

> **Beyond the course:** checking out a commit (rather than a branch) puts you in **"detached HEAD"** state. `HEAD` is Git's pointer to "what you have checked out." Normally it points to a branch name. In detached state it points straight at a commit, so any new commits you make there belong to no branch and can be lost once you switch away. To keep them, create a branch: `git switch -c rescue-work`.
>
> Since Git 2.23, `git checkout` has been split into two clearer commands. `git switch <branch>` changes branches, and `git restore <file>` discards working-directory changes. `git checkout` still works and is what Quantic teaches.

### Inspecting a repository: `git log` and `git status`

One of the lesson's three objectives is to "assess a repository's history and status by using `git log` and `git status`," and most of the lesson's slides fall under it. A later tutor prompt asks what `git status` "shows in a repository." The slide text was not captured, so the reference below is supplementary.

> **Beyond the course:** what the two commands show.
>
> - **`git status`** reports the state of the three areas from the staging diagram: which branch you are on, which changes are **staged** ("Changes to be committed"), which are **modified but not staged**, and which files are **untracked** (Git has never been told about them). It also says whether your branch is ahead of or behind its remote counterpart. Run it often; it also suggests the next command to use.
> - **`git log`** lists commits from `HEAD` backward through the parents. Each entry shows the full hash, author, date, and message. Useful variations:
>
> ```bash
> git status
> git status -s                          # short, two-column format
> git log                                # full history of the current branch
> git log --oneline                      # one line per commit, short hash
> git log --oneline --graph --all        # ASCII graph of every branch
> git log -p index.html                  # history of one file, with diffs
> git diff                               # unstaged changes (working dir vs staging)
> git diff --staged                      # staged changes (staging vs last commit)
> ```

### Undoing a commit: `git revert`

The tutor review prompt for this lesson asks: "Can you explain what happens when you use the `git revert` command?" That means revert was covered, probably in the "compare different versions of a folder over time" slides, whose text was not captured.

> **Beyond the course:** `git revert <commit>` creates a **new commit** that applies the inverse of the given commit's changes. The original commit stays in history. Because nothing is removed or rewritten, revert is the safe way to undo work that has already been shared or pushed.
>
> Compare it with `git reset`, which moves the branch pointer backward and effectively discards commits from that branch's history. Reset is fine for local, unpushed work but disruptive on shared branches.
>
> ```bash
> git log --oneline
> # 4f1c2ab changed font
> # 9e2a5d1 changed bg color   <- want to undo this
> git revert 9e2a5d1           # opens an editor with "Revert 'changed bg color'"
> git log --oneline
> # c71d0e3 Revert "changed bg color"
> # 4f1c2ab changed font
> # 9e2a5d1 changed bg color
> ```

### Tools: CLI vs GUI (sidebar)

Quantic: "Despite its inner simplicity, Git's command-line interface (CLI) is notoriously challenging and confusing. Using integrated development environment (IDE) plugins and graphical user interface (GUI) applications makes Git easier to work with." Lesson 1.4 develops this point.

### What the practice questions checked

No practice-question text was captured for this lesson. Based on its objectives and tutor prompt, be ready to:

- Explain why one repository with a history beats a pile of `final_version`/`really_final` copies.
- Define blob, tree, commit, repository, and hash, and explain how they relate (commit → root tree → trees/blobs; commit → parent).
- Name the fields of a commit: parents, author, message, snapshot.
- Trace the working directory → staging (`add`) → repository (`commit`) flow, and say what ends up in a commit.
- Say what `git init`, `git add .`, and `git commit -m` do.
- Read the output of `git status` and `git log`.
- Explain what `git revert` does.

---

## Lesson 1.2: Branching and Merging

**Lesson goals (Quantic):**

- Create branches of commits in a repository to better coordinate with others.
- Maneuver branches back into a main repository in a seamless and efficient way.
- Differentiate between merging, stashing, and rebasing.

### Branching

Quantic: "**Branching** allows commits to be stored in separate containers and developed in isolation. Branches have their own names and commits that belong to them."

The first branching diagram shows history splitting into two lines from a shared commit:

```text
ca82a6 <- 9e2sas <- 01xbgh <- t49gn4
              ^
              +---- 342sf1 <- f98dse
```

Both `01xbgh` and `342sf1` have `9e2sas` as their parent, so two lines of work grow from one point.

The second diagram adds branch names and messages:

```text
branch: main
"first commit"   "added css and js"   "installed library"
  ca82a6     <-     9e2sas      <-      01xbgh
                      ^
                      +------ 342sf1   "trying new colorscheme"
                              branch: color
```

The point here is that you can try an experiment (a new colorscheme) on its own branch without touching `main`. If the experiment fails, `main` never saw it.

#### Creating and switching branches

Quantic: "A simple way to simultaneously create a new branch and check it out is `git checkout -b new-branch`."

```bash
git checkout -b color      # create branch "color" and switch to it
# ...edit, add, commit...
git checkout main          # switch back to main
```

A later lesson's tutor prompt asks "How do you create a new branch in Git from the command line?" The course's answer is `git checkout -b <name>`.

> **Beyond the course:** a branch is just a **movable pointer to a commit**: a tiny file under `.git/refs/heads/` that holds a hash. Making a commit moves the pointer of the branch you are on forward. This is why branching in Git is nearly free, and why "commits that belong to" a branch really means the commits reachable by following parents back from the branch's tip. Commits before the split point belong to both branches.
>
> Related commands:
>
> ```bash
> git branch                 # list local branches; * marks the current one
> git branch new-idea        # create without switching
> git switch new-idea        # modern equivalent of git checkout new-idea
> git switch -c new-idea     # modern equivalent of git checkout -b new-idea
> git branch -d new-idea     # delete a branch that has been merged
> ```

### Merging

Quantic: "**Merging** attempts to combine two branches into a single merge commit."

The merge diagram:

```text
ca82a6 <- 9e2sas <- 01xbgh <------- merge commit
              ^                     (01xbgh 342sf1)
              +---- 342sf1 <-----------+
```

In the labeled version, `main` ("added hello world", `01xbgh`) and `colorscheme` ("added colors", `342sf1`) split from `9e2sas`. The merge commit has **two parents**, `01xbgh` and `342sf1`, which is why Quantic labels it with both hashes. It joins the two lines of development back together.

```bash
git checkout main          # go to the branch that should receive the work
git merge colorscheme      # bring colorscheme's commits into main
```

> **Beyond the course:** two kinds of merge.
>
> - **Fast-forward merge.** If `main` has *not* moved since the branch was created, there is nothing to combine. Git just moves the `main` pointer forward to the branch tip, and no merge commit is created. `git merge --no-ff` forces a merge commit anyway, which some teams use so that each feature appears as one unit in history.
> - **True (three-way) merge.** If both branches have new commits, as in Quantic's diagram, Git compares each tip to the **merge base** (their common ancestor, here `9e2sas`) and combines the two sets of changes into a new commit with two parents.
>
> Also note: a real merge commit has its *own* new hash. Quantic labels it with its parents' hashes to show where it came from.

### Merge conflicts

Quantic: "If there are discrepancies between the two branches that Git cannot resolve, it throws a **merge conflict**."

A tutor review prompt asks you to "explain what happens when a merge conflict occurs in Git."

> **Beyond the course:** a conflict happens when both branches changed **the same part of the same file** differently since the merge base, or when one branch edited a file the other deleted. Git cannot know which version is right. It stops the merge partway, writes both versions into the file between conflict markers, and leaves the repo in a "merging" state:
>
> ```text
> <<<<<<< HEAD
> <h1 style="color: navy">Hello world</h1>
> =======
> <h1 style="color: teal">Hello world</h1>
> >>>>>>> colorscheme
> ```
>
> To resolve it:
>
> ```bash
> git status                 # lists "both modified" files
> # edit each file: keep one side, the other, or a blend; delete the markers
> git add index.html         # mark the conflict as resolved
> git commit                 # finish the merge (message is pre-filled)
> # or give up and return to the pre-merge state:
> git merge --abort
> ```
>
> Changes to *different* parts of a file, or to different files, merge automatically. Small, frequent merges make conflicts rarer and smaller.

### Rebasing

Quantic: "A **rebase** moves the contents of one branch into another branch without creating a new merge commit. It's an alternative to merging in situations where you want to avoid cluttering the commit history."

The rebase diagram shows the starting situation: `HEAD -> main` at the tip of a three-commit line, and a two-commit `feature` branch that split off earlier.

```text
o <- o <- o <- o        HEAD -> main
     ^
     +--- o <- o        feature
```

```bash
git checkout feature
git rebase main            # replay feature's commits on top of main's tip
```

> **Beyond the course:** what a rebase actually does. It **does not move** commits. It *replays* them: for each commit on `feature` that is not on `main`, Git re-applies that change on top of `main`'s tip and creates a **new commit with a new hash**. The originals are left unreferenced. Result:
>
> ```text
> o <- o <- o <- o <- o' <- o'      feature
>                ^
>                main
> ```
>
> History is now a straight line. `git checkout main && git merge feature` then becomes a fast-forward, so no merge commit is needed. That is the "uncluttered history" Quantic describes.
>
> - **Golden rule:** do not rebase commits that others already have (pushed to a shared branch). Their copies still have the old hashes, and reconciling the two diverged histories is painful. Rebase your own local or private branches only.
> - Rebases can conflict too, once per replayed commit. Fix the file, then `git add <file>` and `git rebase --continue`, or run `git rebase --abort` to give up.
> - `git rebase -i` (interactive) lets you reorder, squash, reword, or drop commits before sharing. It is a common way to tidy a branch before a pull request.
>
> **Merge vs rebase in one sentence:** a merge keeps history exactly as it happened and adds a commit that joins the branches; a rebase rewrites the branch so it looks as if it was written on top of the latest code.

### Stashing

Quantic: "Changes can be **stashed** using the stash command, which saves changes to local memory."

The typical use: you are partway through some edits, not ready to commit, and you need a clean working directory, for example to switch branches or pull.

```bash
git stash                  # set aside uncommitted changes; working dir is now clean
git checkout main          # do something else
git checkout feature
git stash pop              # reapply the stashed changes and drop them from the stash
```

> **Beyond the course:** "local memory" means *local to your repository*, not RAM. A stash is stored as special commits under `refs/stash` inside `.git`. It survives closing your terminal or rebooting, but it is never pushed to a remote. More commands:
>
> ```bash
> git stash push -m "wip: navbar"   # stash with a label
> git stash list                    # stash@{0}, stash@{1}, ...
> git stash apply stash@{1}         # reapply but keep it in the list
> git stash drop stash@{1}          # delete one entry
> git stash -u                      # also stash untracked files
> ```
>
> By default only tracked files are stashed. New files that were never added stay in the working directory unless you use `-u`.

### Merge vs rebase vs stash at a glance

| | What it does | New merge commit? | Rewrites history? | Typical use |
| --- | --- | --- | --- | --- |
| **Merge** | Combines two branches into a single merge commit | Yes (unless fast-forward) | No | Bringing finished work into `main` |
| **Rebase** | Moves one branch's work onto another with no merge commit | No | Yes (new hashes) | Keeping a private branch current; linear history |
| **Stash** | Sets aside uncommitted changes locally | No (not a branch operation) | No | Clearing the working directory temporarily |

### What the practice questions checked

No practice-question text was captured for this lesson. Based on its objectives and tutor prompts, be ready to:

- Create and switch to a branch in one step (`git checkout -b`).
- Read a commit graph: find where branches split and identify a merge commit's two parents.
- Explain what causes a merge conflict and how it gets resolved.
- Tell merging, rebasing, and stashing apart, including when you would rebase instead of merge (to avoid cluttering history).
- Recall what `git status` shows.

---

## Lesson 1.3: Remote Git and GitHub

**Lesson goals (Quantic):**

- Integrate existing knowledge of local repositories with the use of remote ones in the cloud.
- Modify code in a local repository and push it to a remote on GitHub.
- Combine changes to a remote and local branch using the `pull` command, delivering a current version of the remote repo to a local one.

### Remote repositories and GitHub

- **Remote repositories:** "Git repos that are stored somewhere other than the user's working directory, usually on an internet server. They allow multiple people to coordinate their version control."
- **GitHub:** "the most popular hosting service for remote Git repositories."

The lesson extends the local three-area model with a fourth area. The working directory, staging, and local repository are grouped as **local** (your laptop). The **remote repository** sits apart, in the cloud.

### Connecting a local repo to a remote

The syntax Quantic shows:

```bash
git remote add <alias> <url>
```

- `<alias>` is the short name you will use for the remote. By convention the main one is called `origin`.
- `<url>` is the address of the repository on GitHub.

A tutor prompt in Lesson 1.4 asks, "How do you connect your local Git repository to a remote one on GitHub?" The answer is `git remote add`.

### Creating a repository on GitHub

The lesson walks through creating a repo on GitHub using the green **New** button next to "Top Repositories" on the dashboard. After pushing, the repo page shows a branch selector (e.g., `main ▾`) and a branch count link ("2 branches"). This is where you see and switch the branches that exist on the remote.

End-to-end flow for putting an existing local project on GitHub:

```bash
# after creating an empty repo named my_project on GitHub
git remote add origin https://github.com/<you>/my_project.git
git push -u origin main        # -u: remember origin/main as this branch's upstream
# later pushes can just be:
git push
```

> **Beyond the course:** some practical points.
>
> - `git remote -v` lists your remotes and their URLs. Use `git remote rename` and `git remote remove` to manage them.
> - GitHub stopped accepting account passwords for Git over HTTPS. Use a personal access token, the GitHub CLI (`gh auth login`), a credential manager, or SSH keys (`git@github.com:<you>/my_project.git`).
> - Default branch name: GitHub creates `main`. Depending on version and config, `git init` may create `master`. Run `git config --global init.defaultBranch main` once to match GitHub, or rename with `git branch -M main`.
> - If you create the GitHub repo *with* a README, it already has a commit, and your first push will be rejected until you pull or merge that commit. Create the repo empty when you are pushing an existing project.

### The four most important remote commands

Quantic lists four:

| Command | Quantic's definition |
| --- | --- |
| `git pull` | "brings the remote's latest commits directly into the local working directory." |
| `git push` | "moves new commits from the local repository into the remote." |
| `git clone <url>` | "downloads a copy of a remote repository to your local machine." |
| `git fetch` | "copies the new commits on the remote into the local repository (but not into the working directory)." |

### The "Git Flow" diagram

The course summary's diagram puts all the movements together:

```text
                 +--------------------+
     +---------> | working directory  | <------------------+
     |           +--------------------+                    |
     |                 | add                               |
     |                 v                                   |
     |           +--------------------+                    |
  local          |      staging       |                    | pull
     |           +--------------------+                    |
     |                 | commit                            |
     |                 v                                   |
     |           +--------------------+  <---- fetch ----+ |
     +---------> | local repository   |                  | |
                 +--------------------+  ---- push ----> | |
                                                  +-------------------+
  remote (cloud)                                  | remote repository |
                                                  +-------------------+
```

- `add`: working directory → staging
- `commit`: staging → local repository
- `push`: local repository → remote repository
- `fetch`: remote repository → local repository (your files are unchanged)
- `pull`: remote repository → all the way into the working directory

### Fetch vs pull

The lesson's tutor prompt asks for exactly this: "explain the difference between `git fetch` and `git pull`."

- **Fetch** downloads new commits into your local repository only. Your working files stay as they are, so you can inspect the changes first.
- **Pull** brings the remote's latest commits all the way into your working directory.

The lesson's third objective frames pull as the command that **combines** changes to a remote branch and a local branch, "delivering a current version of the remote repo to a local one."

> **Beyond the course:** what pull and fetch do under the hood.
>
> - `git pull` is literally `git fetch` followed by `git merge` of the remote-tracking branch into your current branch. With `git pull --rebase`, or `pull.rebase=true` in config, the second step is a rebase instead. So everything from Lesson 1.2 applies: a pull can create a merge commit or hit a merge conflict.
> - Fetched commits land in **remote-tracking branches** such as `origin/main`. These are read-only bookmarks of where the remote's branches were at your last fetch. A careful workflow looks like this:
>
> ```bash
> git fetch origin
> git log --oneline main..origin/main    # what's new on the remote?
> git diff main origin/main              # what changed?
> git merge origin/main                  # now integrate (this is what pull does)
> ```
>
> - **Clone** does several things at once: it creates the directory, copies the full history (every commit, not just the latest files), adds a remote named `origin`, and checks out the default branch with upstream tracking set up.
> - **Push rejection:** if the remote has commits you don't have, `git push` is refused (a "non-fast-forward" error). Pull or fetch and integrate first, then push. Do not reach for `git push --force` on shared branches. If you must overwrite, `--force-with-lease` is the safer form.

### Typical daily loop with a remote

```bash
git clone https://github.com/<owner>/project.git
cd project
git checkout -b fix-header
# ...edit...
git add .
git commit -m "fixed header alignment"
git push -u origin fix-header      # publish the branch to GitHub
git checkout main
git pull                            # bring main up to date with the remote
```

### What the practice questions checked

No practice-question text was captured for this lesson. Based on its objectives and tutor prompts, be ready to:

- Define a remote repository and say why teams use one.
- Write the `git remote add <alias> <url>` syntax.
- Match push, pull, fetch, and clone to their arrows on the Git Flow diagram.
- Explain the difference between `git fetch` and `git pull` (fetch stops at the local repository; pull goes all the way into the working directory).
- Recall how to create a branch from the command line (`git checkout -b`).

---

## Lesson 1.4: Forks, PRs, and Workflows

**Lesson goals (Quantic):**

- Duplicate a remote repository to your own account in GitHub using forking.
- Propose changes to a repository with a pull request, and review/approve them.
- Compare different approaches to managing git commands, via the command line, IDE extensions, and applications.

### Forking

Quantic: "**Forking** creates a personal copy of a remote repository on your GitHub account."

#### Forking vs cloning

Quantic's diagram contrasts the two:

```text
remote repository  --- git clone --->  working directory
owner/repo.git                         on your machine

remote repository  --- forking  --->   remote repository
owner/repo.git                         you/repo.git
```

- **Clone:** remote → **your machine**. You get a local copy to work in.
- **Fork:** remote → **another remote, under your account** (`you/repo.git`). It happens on GitHub, server to server, and nothing lands on your computer.

A tutor prompt asks for exactly this: "explain the difference between cloning and forking a repository on GitHub."

> **Beyond the course:** forking is a **GitHub** (hosting-service) feature, not a Git command. Git itself has no "fork." In practice you usually fork *and then* clone your fork. The usual open-source setup:
>
> ```bash
> # 1. Click "Fork" on github.com/owner/repo -> creates github.com/you/repo
> git clone https://github.com/you/repo.git
> cd repo
> git remote add upstream https://github.com/owner/repo.git   # track the original
> git checkout -b my-fix
> # ...edit, add, commit...
> git push -u origin my-fix        # push to YOUR fork
> # 2. On GitHub, open a pull request from you:my-fix -> owner:main
> # Keeping your fork current later:
> git fetch upstream
> git checkout main && git merge upstream/main && git push origin main
> ```
>
> By convention, `origin` is your fork and `upstream` is the original repository.

### Pull requests

Quantic: "A **pull request (PR)** asks the owner of the original repo for permission to incorporate your changes into their repo."

The lesson's objective covers both sides: *proposing* changes with a PR, and *reviewing and approving* them.

### Protected branches

Quantic: "PRs can also be used within a repository via **protected branches**, which require a PR to be approved before they can be merged into."

So PRs are not only for forks. Inside one team repository, protecting `main` means nobody pushes straight to it. All changes arrive as reviewed PRs from feature branches.

Quantic's sidebar: "Protected branches and PRs are a great way for teams to effectively collaborate on important projects."

> **Beyond the course:** the PR lifecycle on GitHub.
>
> 1. Push a branch (to the same repo or to your fork).
> 2. Open a PR. Choose the **base** branch (where changes should go, e.g., `main`) and the **compare/head** branch (your work). Write a description of what changed and why, and link any related issue.
> 3. Reviewers read the **Files changed** diff, leave line comments, and submit a review: **Comment**, **Approve**, or **Request changes**. Automated checks (CI tests) often run as well.
> 4. Push more commits to the same branch to address feedback. The PR updates automatically.
> 5. Merge. GitHub offers three strategies, which map onto Lesson 1.2: **create a merge commit**, **squash and merge** (all PR commits combined into one), or **rebase and merge** (linear history).
>
> Branch protection rules can require a number of approving reviews, passing status checks, an up-to-date branch, signed commits, or a linear history. They can also block force-pushes and branch deletion.
>
> Writing `Closes #42` in a PR description automatically closes issue 42 when the PR merges.
>
> This "branch → PR → review → merge to protected `main`" loop is often called **GitHub flow**.

### Issues

Quantic: "**Issues:** Threaded messages on a repo's GitHub page that describe a problem, feature request, or idea."

> **Beyond the course:** issues support labels, assignees, milestones, and cross-references (`#123`), and they can be grouped on GitHub Projects boards. A common team pattern: discuss in an issue, implement on a branch, open a PR that references the issue, then merge, which closes the issue.

### Ways to run Git: CLI, IDE extensions, applications

The last part of the lesson compares three ways to use Git:

1. **The command line (CLI).** Everything in this course, and the full feature set, but "notoriously challenging and confusing."
2. **IDE extensions.** The lesson uses **Visual Studio Code**; one slide pairs the Git logo with the VS Code logo and a handshake. The slides show the VS Code activity bar icons (Extensions, Search, Source Control, Run and Debug) and the **Source Control** panel. Its features include a commit message box ("Message (⌘Enter to commit on "main")") and the **"..." (More Actions)** menu at the right end of the SOURCE CONTROL header row, which the lesson circles as the place to find further Git commands. The panel also shows per-file icons: a plus sign, a green "U," an undo arrow, and a document with an arrow.
3. **Standalone GUI applications.** Dedicated Git clients that put a visual interface over the same operations.

Quantic's position (course summary): IDE plugins and GUI apps "make Git easier to work with."

> **Beyond the course:** what the VS Code icons mean.
>
> - **+** stages a file (`git add`).
> - **U** marks an **untracked** file. Other letters you'll see are **M** (modified), **D** (deleted), **A** (added/staged), and **C** (conflict).
> - The **undo arrow** discards working-directory changes (`git restore <file>`). It cannot be undone, so use it carefully.
> - The **document-with-arrow** icon opens the file.
> - The checkmark commits; the **...** menu exposes pull, push, fetch, branch, stash, and more.
>
> VS Code also shows side-by-side diffs and has a merge editor for conflicts. Popular standalone clients include GitHub Desktop, GitKraken, Sourcetree, and Fork.
>
> A practical view: GUIs are excellent for *viewing* (diffs, history graphs, staging individual lines). The CLI is still worth knowing because GUIs hide what is happening, documentation and error messages are written in CLI terms, and servers and CI pipelines have no GUI.

### What the practice questions checked

No practice-question text was captured for this lesson. Based on its objectives and tutor prompts, be ready to:

- Define forking and contrast it with cloning (a copy on GitHub under your account vs a copy on your machine).
- Explain what a pull request asks for, and how protected branches use PRs inside one repository.
- Define an issue.
- Recall how to connect a local repo to a GitHub remote (`git remote add <alias> <url>`).
- Compare the CLI, IDE extensions (VS Code Source Control), and GUI applications for running Git.

---

## Glossary

- **Blob**: In the Git data model, a file. (Strictly, a blob is the file's *contents*; the filename lives in the tree that contains it.)
- **Branching**: "allows commits to be stored in separate containers and developed in isolation. Branches have their own names and commits that belong to them." Created and checked out together with `git checkout -b <name>`.
- **Checkout**: The command used "to visit a commit or branch in a repo."
- **Clone** (`git clone <url>`): "downloads a copy of a remote repository to your local machine."
- **Commit**: "A snapshot of the state of a given folder." It records parents, author, message, and a snapshot of the root tree.
- **Fetch** (`git fetch`): "copies the new commits on the remote into the local repository (but not into the working directory)."
- **Forking**: "creates a personal copy of a remote repository on your GitHub account."
- **Git**: "A popular version control system renowned for its small data footprint, reliable handling, and deep feature set."
- **GitHub**: "the most popular hosting service for remote Git repositories."
- **Hashes**: "strings of encoded, predictable length text that point to external data." In Git they are 40 characters long, usually shown to the user by their first few characters.
- **Issues**: "Threaded messages on a repo's GitHub page that describe a problem, feature request, or idea."
- **Merge commit**: The single commit created by a merge. It has two parents, one from each branch being combined.
- **Merge conflict**: Thrown when "there are discrepancies between the two branches that Git cannot resolve" during a merge.
- **Merging**: "attempts to combine two branches into a single merge commit."
- **Protected branch**: A branch that requires "a PR to be approved before [it] can be merged into."
- **Pull** (`git pull`): "brings the remote's latest commits directly into the local working directory."
- **Pull request (PR)**: "asks the owner of the original repo for permission to incorporate your changes into their repo." Also used within one repo via protected branches.
- **Push** (`git push`): "moves new commits from the local repository into the remote."
- **Rebase**: "moves the contents of one branch into another branch without creating a new merge commit." It is an alternative to merging "where you want to avoid cluttering the commit history."
- **Remote repositories**: "Git repos that are stored somewhere other than the user's working directory, usually on an internet server. They allow multiple people to coordinate their version control."
- **Repository (Repo)**: "A collection of all versions of a folder over time."
- **Staged**: Changes "added to the list of tracked files that will be included in the next commit." Changes must be staged before they can be committed.
- **Stash**: Saving changes aside with the stash command, "which saves changes to local memory."
- **Tree**: In the Git data model, a folder.
- **Version Control System (VCS)**: "A software tool that streamlines the process of managing file changes. It provides a structured approach to file management."

---

## Where Quantic differs from other sources

- **Hash length shown to users.** Quantic says hashes are "usually presented to the user with only their first six characters." Git's default abbreviation is **seven** hex characters, and it grows automatically in large repositories. Quantic's example IDs (`9e2sas`, `t49gn4`, `01xbgh`) contain non-hexadecimal letters, so they could not be real Git hashes.
- **What a hash is.** Quantic defines hashes as text that "point[s] to external data." More precisely, a Git hash is a SHA-1 digest **computed from** the object's content and used as its key in the object database. The hash *identifies* content, and the same content always gets the same hash. That property is what makes Git tamper-evident and lets it deduplicate identical files.
- **Rebase "moves" commits.** Quantic says rebase moves one branch's contents into another. Other sources stress that rebase **replays** the commits as **new commits with new hashes** and rewrites the branch's history. That is why the standard advice is never to rebase commits others already have. Quantic doesn't mention this rule.
- **Stash saves to "local memory."** The stash is stored on disk inside the repository (`refs/stash`), not in RAM. "Local" is the accurate part: stashes are never pushed.
- **`git pull` as a direct download.** Quantic describes pull as bringing remote commits "directly into the local working directory." Git's documentation defines pull as **fetch followed by merge** (or rebase) into the current branch, which is why a pull can create merge commits or conflicts.
- **Merge commit labels.** Quantic's diagrams label a merge commit with its two parents' hashes ("01xbgh 342sf1"). A real merge commit has its own single hash and *records* the two parent hashes. Quantic also presents merging as always producing a merge commit; Git skips it (a fast-forward) when the target branch has not moved.
- **"Staged" vs "tracked."** Quantic defines staging as adding changes to "the list of tracked files that will be included in the next commit." In Git's own terms, *tracked* means any file Git knows about (in the last commit or the index). *Staged* means changes recorded in the index for the next commit. A file can be tracked but have no staged changes.
- **"Git Flow" diagram name.** Quantic's summary calls its add/commit/push/fetch/pull diagram "Git Flow." Elsewhere, "Git Flow" (git-flow) usually means Vincent Driessen's branching model, with `develop`, `feature/*`, `release/*`, and `hotfix/*` branches. Don't confuse the two when reading other material.
- **`git checkout` for everything.** Quantic teaches `git checkout` and `git checkout -b`. Current Git documentation and many tutorials prefer `git switch` / `git switch -c` for branches and `git restore` for discarding file changes. Both sets work.

---

## Further reading

### Git fundamentals and the data model

- [Pro Git book (git-scm.com)](https://git-scm.com/book/en/v2): The free, official book by Scott Chacon and Ben Straub, and the standard full reference for everything in this course and beyond.
- [Git Internals: Plumbing and Porcelain](https://git-scm.com/book/en/v2/Git-Internals-Plumbing-and-Porcelain): The start of Pro Git's internals chapter, which builds blobs, trees, and commits by hand. The best way to make Quantic's data model concrete.
- [Git Internals: Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References): Shows that branches and `HEAD` are just files holding hashes, which explains why branching is cheap.
- [MIT Missing Semester: Version Control (Git) lecture notes](https://github.com/missing-semester/missing-semester/blob/master/_2020/version-control.md): A data-model-first lecture whose blob/tree/commit pseudocode matches Quantic's diagrams. It also covers commands beyond this course.
- [The Missing Semester of Your CS Education](https://missing.csail.mit.edu/): The full MIT course (shell, editors, debugging, Git), with lecture videos.
- [Git: Learn (git-scm.com)](https://git-scm.com/learn): The official Git site's hub for docs, reference manual, and videos.

### Branching, merging, rebasing, stashing

- [Pro Git: Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging): A worked example of feature branches, fast-forward vs three-way merges, and resolving conflicts.
- [Atlassian: Merging vs. Rebasing](https://www.atlassian.com/git/tutorials/merging-vs-rebasing): A clear comparison with diagrams, including the "golden rule of rebasing."
- [GitHub Docs: About Git rebase](https://docs.github.com/en/get-started/using-git/about-git-rebase): A short guide to interactive rebase commands (pick, squash, reword) and their risks.
- [git-rebase manual page](https://www.kernel.org/pub/software/scm/git/docs/git-rebase.html): The full reference for rebase options, `--continue`/`--abort`, and interactive mode.
- [git-stash documentation](https://git-scm.com/docs/git-stash): The authoritative reference for `push`, `pop`, `apply`, `list`, and how stashes are stored.
- [git-revert documentation](https://git-scm.com/docs/git-revert): The reference for the safe-undo command from Lesson 1.1's tutor prompt.

### Remotes and GitHub

- [Pro Git: Working with Remotes](https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes): Covers `git remote add`, fetch vs pull, and pushing, with examples.
- [Pro Git: Remote Branches](https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches): Explains remote-tracking branches (`origin/main`) and upstream tracking, which make fetch vs pull make sense.
- [GitHub Docs: Managing remote repositories](https://docs.github.com/en/get-started/git-basics/managing-remote-repositories): Adding, renaming, and removing remotes, plus HTTPS vs SSH URLs.
- [GitHub Docs: About remote repositories](https://docs.github.com/en/get-started/git-basics/about-remote-repositories): GitHub's own overview of remotes and authentication options.
- [GitHub Docs: Pushing commits to a remote repository](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository): Covers push rejections, pushing branches and tags, and working with upstream forks.

### Forks, pull requests, protected branches, issues

- [GitHub Docs: Fork a repository](https://docs.github.com/articles/fork-a-repo): Step-by-step forking, including setting up an `upstream` remote and syncing your fork.
- [GitHub Docs: About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests): The official overview of PRs, draft PRs, and reviews.
- [GitHub Docs: Pull requests documentation](https://docs.github.com/en/pull-requests): The index for everything PR-related: reviewing, merge strategies, resolving conflicts on GitHub.
- [GitHub Docs: About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches): Every protection rule available (required reviews, status checks, linear history, and more).
- [GitHub Docs: About issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues): How issues work, and how they link to PRs and Projects.

### Tools

- [VS Code: Quickstart, use source control](https://code.visualstudio.com/docs/sourcecontrol/quickstart): The official guide to the Source Control panel shown in Lesson 1.4: staging, committing, branches, and syncing.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 4 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
