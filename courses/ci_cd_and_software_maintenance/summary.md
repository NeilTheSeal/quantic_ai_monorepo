# CI/CD and Software Maintenance

## Overview

This Quantic course covers two connected parts of professional software engineering:

1. **Getting code safely from developers to users.** This covers continuous integration (CI), gated commits on GitHub, continuous delivery and deployment (CD), and low-risk release patterns such as canary releases, blue-green deployment, and feature toggles. You also build a real CI/CD pipeline with GitHub Actions that publishes a React app to GitHub Pages.
2. **Keeping software alive after release.** This covers software maintenance and evolution: the types of maintenance, risk tables, technical debt, impact analysis, reengineering, the SPE taxonomy of programs, Tripathy and Naik's models of evolution (reuse, staged, change mini-cycle), legacy systems, and refactoring and code smells.

The course's stated outcomes are to merge many developers' work into one continuously integrated codebase, to evaluate low-risk deployment strategies (canary testing, blue-green deployment, release patterns), and to "develop a long-term software evolution plan using reuse, staged, and mini-cycle models."

The course has seven lessons. Lessons 1.1–1.3 follow DunkDance, a fantasy sports site whose developers Mike and Scottie play pick-up basketball. Lessons 1.4–1.7 cover maintenance and evolution. Lesson 1.6 uses Genomology, a biotech startup with an online store.

A note on sources: several lessons (1.2, 1.4, 1.5, 1.7) were captured mostly as images, with little slide text. For those, this guide relies on Quantic's course summary PDF and on the slide images. Where the definitions use Quantic's wording, they come from those two sources.

---

## Lesson 1.1: Continuous Integration

**Lesson goals:**

- Integrate the daily work of many developers on a large codebase into one continuously integrated repository.
- Defend the value of CI workflows to teams that aren't used to the extra tasks.
- Explain how CI works with automated testing to produce fewer bugs than conventional development.

### Version control refresher

DunkDance, like "the vast majority of dev teams," uses **version control**, which Quantic defines as "a method of managing changes to code," to coordinate its work.

- **Git** is a version control system that "separates different features in development into their own *branches*, which can then be merged with the central codebase when they're complete."
- When Git is initialized in a project, the project's root folder is called a **repository**.
- **GitHub**, **GitLab**, and **Bitbucket** host repositories in the cloud, so large teams can easily carry out version control workflows.

The course uses these Git skills:

- Adding and committing code to the main repo
- Pushing and pulling code to and from GitHub
- Merging branches (covered only at a high level)

```bash
git add .                      # stage changes
git commit -m "message"        # record a snapshot
git push                       # send commits to the remote (GitHub)
git pull                       # fetch and merge others' commits
git merge feature-branch       # merge a branch into the current branch
```

### The problem: integrating late

Scottie describes the current process: "Mike and I both work on our features in isolation, and when they're done we merge them with the main repo." The diagram shows two long-lived feature branches (Mike's and Scottie's) leaving `app.js` and rejoining it only at the end.

The error this almost guarantees is a **merge conflict**. Quantic explains: "Since Mike both pulls down and merges to the main repo before Scottie does, the code Scottie pulls down to develop isn't the same code he merges into. Discrepancies are likely to result."

### The fix: integrate daily

Suppose Mike and Scottie pushed new code every day and pulled the latest codebase every morning before starting work. Even if merge conflicts still happened, they would be **smaller and more manageable**. (One distractor said conflicts would be "less important"; Quantic's feedback: "Every conflict in code is important.")

**Continuous integration (CI):** "the practice of having all team members commit their code to a main repo daily (or even multiple times daily)." Quantic calls it "a vital technique for teamwork among developers."

**Benefits of CI, beyond fewer and less severe merge conflicts:**

| Claimed benefit | Correct? | Quantic's reasoning |
|---|---|---|
| All teams work on the codebase's latest version | Yes | Everyone contributing to the same, latest state of the app "would reduce friction among team members." |
| Finding bugs is easier | Yes | "Each committed change would be smaller, so the area to debug would be smaller each time there was a problem." |
| Features reach users sooner | Yes | Team members get constant feedback on how new features interact with the codebase, so they are "more likely to deliver features on time." |
| Technical debt is easier to repay | No | Technical debt "typically stems from quick fixes, poor design, or neglected refactoring—not from the timing or frequency of code commits." |
| Team members become smarter | No | "This would be great, but CI can't do it." |
| The application runs faster | No | "This is on the developers, with or without CI." |

### The costs of CI

Because new code is committed daily, a merge conflict is expected to be fixed **as soon as possible**, not "within the next few months." Quantic calls this "the price of maintaining an always up-to-date main branch. You can't move on with your work until your current work successfully integrates."

Quantic lists the downsides of CI:

- **The main one:** you must stop and fix integration problems right away.
- The maintenance costs of CI tooling.
- The risk of being overwhelmed by error and warning messages.

Quantic's verdict: "For large teams, the upsides almost always outweigh the downsides."

### Gated commits and automated quality control

Committing and pushing alone isn't enough: "Without quality control, such a strategy can easily lead to a messy, bug-filled repository."

**Gated commit:** CI "usually depends on a **gated commit** system in which each commit must prove itself worthy before being integrated with the main repo." The course summary's definition: gated commit systems "prohibit newly pushed commits from being integrated with a repository until they're validated by some form of quality control–usually an automated testing suite."

The bare minimum before pushing a commit to main is that it **passes unit and functional tests**, not a full code review from a domain expert. Quantic: "CI is almost always paired with some form of automated testing. After setting it up, it requires no additional human effort to run the tests on each commit."

**Other common automated steps.** Teams add steps to fit the team and the codebase:

- **Linting:** "checking for stylistic errors, buggy patterns, and suspicious architectures in code." For JavaScript, Quantic suggests ESLint.
- **Code coverage assessment:** measuring how much of the code the tests exercise.

The CI workflow diagram shows `app.js` passing through **test, lint, coverage** before it joins the main line. The summary's caption: "In a CI workflow, committed code is tested with a variety of quality assurance mechanisms before being integrated into the codebase."

### Code review (a manual step)

**Code review:** "a peer or expert review of code prior to merging into the main codebase." It is a manual step that can be added to the CI pipeline after test, lint, and coverage.

| Statement | Benefit or drawback |
|---|---|
| Having several developers look at code shares knowledge and increases collaboration | Benefit. This can happen in real time through pair programming, or after the code is developed and tested. |
| Manual processes add delays to the pipeline and pull developers away from other tasks | Drawback. "The more steps in the pipeline, the longer it will take to complete." |
| Large commits take a long time to review, which delays merging and shipping | Drawback. "Yet another reason to make small, frequent commits as part of a CI strategy." |
| Fresh eyes catch potential bugs or vulnerabilities, improving quality and security | Benefit. "Automated testing isn't perfect." Companies such as Google find manual reviews worth the investment. |

**Common mistakes flagged in the review:**

- Code review is **not** an automated step. "Code review is a manual process."
- "Longer CI processes" is not a benefit of code review. Quantic's joke: "'Slow like a pro' is a phrase used for docking boats, not delivering software."
- "Less dependence on automation" is not a benefit either: "The more steps you can safely automate, the more efficient you'll be."

> **Beyond the course:** *Why daily integration shrinks conflicts.* A merge conflict happens when two branches change the same region of a file in incompatible ways. The chance of overlap grows with how far the branches have drifted apart, which depends on the number of commits and the time since they split. Integrating daily caps that drift at about a day's work per person. Any conflict that does occur involves code you wrote recently and still remember. The tutor's review question ("why daily code integration reduces merge conflicts") is looking for this idea: less divergence means fewer and smaller overlaps, and they are fixed while the context is fresh.
>
> CI taken to its logical end is **trunk-based development**: developers work on very short-lived branches (hours, not weeks), or commit straight to `main` behind tests. A typical daily rhythm:
>
> ```bash
> git switch main && git pull                 # start of day: get the latest main
> git switch -c feature/score-widget          # short-lived branch
> # ...work, commit small steps...
> git fetch origin && git rebase origin/main  # stay current during the day
> git push -u origin feature/score-widget     # open a PR; CI runs the gate
> ```
>
> Unit tests check small pieces (a function or class) in isolation. Functional tests check behavior from the user's point of view. Coverage numbers show what the tests *executed*, not what they *verified*, so treat a coverage threshold as a floor, not proof of quality.

### What the practice questions checked

- The version control error that isolated, late-merged feature branches almost guarantee (merge conflict).
- That daily push and pull makes conflicts smaller and more manageable, not less important.
- Which benefits CI really provides (latest shared version, easier bug finding, faster feature delivery) and which it doesn't (technical debt, skill, app speed).
- That conflicts must be fixed as soon as possible under CI.
- That the minimum gate before merging to main is passing unit and functional tests.
- Which CI steps are automated (testing, linting, coverage) and which are manual (code review).
- The benefits and drawbacks of code review.
- Why infrequent merges are bad: conflicts are likely and features ship more slowly. ("Smaller commits take longer to test" is false.)

---

## Lesson 1.2: Gated Commit in GitHub

**Lesson goals** (same as Lesson 1.1): apply CI to a real repository, defend it, and connect it to automated testing.

This lesson is hands-on. You set up a **gated commit** on GitHub so that bad code can't be merged into `main`. In the opening image, a player says "Don't bring that weak game to my house!", and Scottie is just as protective of his main branch.

**Key term: workflow.** In GitHub Actions, a workflow is the automated process defined in a `.yml` file that lists the steps to perform on each pushed change. Quantic describes GitHub Actions as "a convenient CI platform that's located directly in GitHub," where "you define actions to perform on each pushed change with a `.yml` file that details the steps." The course summary describes GitHub Actions as "a fully featured continuous integration platform attached to GitHub" that "comes with a marketplace where other developers' actions can easily be integrated into your workflow."

### The pipeline being enforced

The DunkDance pipeline diagram shows `app.js` passing through **test** (automated) and then **code review** (manual) before it is merged and shipped.

### Steps shown in the lesson (from the screenshots)

1. **Create a ruleset that targets `main`.** In the repository's ruleset settings, click **Add target → Include by pattern**, enter `main` as the branch naming pattern, and click **Add Inclusion pattern**. The dialog notes that patterns follow fnmatch syntax, for example `main`, `releases/**/*`, or `users/**/*`. You can also target the default branch or all branches.
2. **Require a status check.** In **Add Checks**, search for `test` and select the **test** check that comes from **GitHub Actions**. The required check is the workflow job named `test`.
3. **Open a pull request.** Go to **Pull requests → New pull request**. When choosing the **base repository**, select **your own fork** (`your-uname/Intro-to-CICD`), not the course's `quanticedu/Intro-to-CICD`. Set **base** to `main` and **compare** to your working branch (the example branch is named `20240829jjr`), then click **Create pull request**.
4. **See the gate in action.** With a failing required check (`CI / test (push)`, marked **Required**), the merge button is disabled. This is true even when GitHub reports "No conflicts with base branch." **A failing required check blocks merging even if there are no merge conflicts.** A passing non-required check (such as `CI / build`) doesn't unblock it.
5. **Require code review.** With a review rule added, the PR shows "Review required: At least 1 approving review is required by reviewers with write access" and "Merging is blocked," even when "All checks have passed."
6. **Request and complete a review.** In the PR's **Reviewers** panel you can request up to 15 reviewers. The reviewer opens **Finish your review** and picks one of three options:
   - **Comment:** "Submit general feedback without explicit approval."
   - **Approve:** "Submit feedback and approve merging these changes."
   - **Request changes:** "Submit feedback that must be addressed before merging."

   Once there is one approving review and all checks pass, the PR can be merged.

The tutor's review question for this lesson asks *why* we use branch protection rules. The answer is the gated commit idea from Lesson 1.1: rules make the quality gate mandatory. No one, however rushed or confident, can merge untested or unreviewed code into the shared main branch.

> **Beyond the course:** A minimal workflow that produces a required check named `test` might look like this. The status check name comes from the job name.
>
> ```yaml
> # .github/workflows/ci.yml
> name: CI
> on: [push, pull_request]
> jobs:
>   build:
>     runs-on: ubuntu-latest
>     steps:
>       - uses: actions/checkout@v4
>       - uses: actions/setup-node@v4
>         with:
>           node-version: 20
>       - run: npm ci
>       - run: npm run build
>   test:
>     runs-on: ubuntu-latest
>     steps:
>       - uses: actions/checkout@v4
>       - uses: actions/setup-node@v4
>         with:
>           node-version: 20
>       - run: npm ci
>       - run: npm test
> ```
>
> GitHub has two ways to protect branches: the older **branch protection rules** and the newer **rulesets** (shown in the lesson). Rulesets can be layered, can target many branches by pattern, and can be set to "evaluate" mode to test a rule before enforcing it. Common rules include requiring a pull request before merging, requiring approvals, requiring status checks, requiring branches to be up to date before merging, and blocking force pushes.
>
> Watch for one pitfall. If you rename a job, the required check named after the old job will never report, and every PR will hang on "Expected — Waiting for status to be reported."

### What the practice questions checked

No practice questions were captured for this lesson. Its review prompts were:

- What is the main purpose of automated testing in CI workflows? (To validate every commit automatically before it reaches main.)
- Why do we use branch protection rules? (To enforce the gate: required checks and reviews before merging.)

---

## Lesson 1.3: Continuous Delivery and Deployment

**Lesson goals:**

- Test and build software continuously as you integrate it.
- Compare low-risk approaches to continuous deployment: canary testing, blue-green deployment, and application-based release patterns.
- Evaluate an existing CI/CD workflow in GitHub Actions and understand how each phase is implemented.

### Review: CI facts this lesson relies on

- CI means merging your work with main daily, and "you pull down your teammate's changes every day, too."
- It is **false** that code is pushed to main with no testing, linting, or coverage checks: "pushed code is tested in a variety of ways before merging with main."
- GitHub Actions is a CI platform inside GitHub, configured with a `.yml` file.

### The problem: infrequent deployment

Mike and Scottie integrate continuously but haven't deployed in months. The diagram shows many merged changes between DunkDance v1.0 and v2.0. Problems caused by long gaps between deployments:

- **Less satisfied users.** An easy feature request made months ago still hasn't reached them.
- **Large, disruptive updates.** "If all an app's changes happen at once, users may find them jarring."
- **The deployed app performs poorly on the network.** The code may not throw an error, but performance problems "may suddenly become visible" once the version is live.
- **Not a merge conflict.** Quantic: "A merge conflict is when there are discrepancies between the current version of a branch and the one you're pushing. We're talking about building and deploying a single, integrated branch."

### The fix: build (and maybe deploy) on every commit

"The processes of building and deploying benefit from the same strategy we use for integration." By **building and potentially deploying the app on each commit**, "we can dramatically reduce the potential for errors," so a new version may be released with each pushed commit (v1.0, v2.0, v3.0, v4.0 in the diagram).

**Continuous deployment:** "Along with integrating code into a main repo with every push, in continuous deployment you automatically deploy the code live to production." Summary definition: "Automatically deploys committed code to a live server with each pushed update."

**Continuous delivery:** "you deliver the code to its point of deployment in the workflow, but it's held there for manual approval before being served to users." Summary definition: "Automatically delivers committed code to a deployable state, but then requires an additional manual sign-off by a supervisor."

The trade-off:

- **Continuous deployment is riskier.** "With zero human intervention, bad code can be pushed live." This risk calls for extra protective infrastructure.
- **Continuous delivery is slower.** "The approval process may bottleneck at a product manager or senior engineer, for example."

**CI/CD:** "basically continuous integration (CI) bundled with the techniques of continuous delivery or deployment (CD) into one cohesive body of practices." Both continuous delivery and continuous deployment count as the "CD." Continuous testing (CT) is also part of the usual pipeline, but "'CI/CD' rolls off the tongue a bit easier than 'CI/CT/CD.'" Quantic calls CI/CD "the cornerstone of modern software development," which also uses organizational strategies such as **DevOps**, the combination of development and operations.

### Risks of deploying on every push

Problems Scottie might point out with continuous deployment:

- The build may have bugs that weren't caught in development.
- A developer might make a mistake and push it live.
- A disgruntled employee could sabotage the company: "No one developer should have all that power."

Not caused by continuous deployment: a competitor hacking in and changing code, or the boss taking credit for improved code. (The latter "may actually be *less* likely with continuous deployment.")

### Reducing risk, method 1: more pipeline steps

As with CI, you can add steps to CD. After a **build** step, you can run **QA** tests and then send the code to a **staging** server for more testing. QA tests run on the built code and, "instead of testing for errors," make sure the software "aligns with the business operations goals."

The continuous delivery pipeline in the diagram runs:

```text
test -> lint -> coverage -> build -> QA -> stage -> approve -> release (v1.0 -> v2.0)
```

In continuous delivery, the final step is **approve**, not "refactor" or "roll back." The review adds that CD "can include many extra steps in the build process, including quality assurance, staging, security testing, speed testing, and more." So it is **false** that CD workflows "just build (with no extraneous steps)."

### Reducing risk, method 2: release patterns

Release patterns "reduce risk without reducing CD's benefits." Applications in CD workflows are released with either **environment-based** or **application-based** release patterns.

**Environment-based release patterns** "enable you to maintain multiple production environments... and adjust which one is served to users in coordination with your CD workflow." This lets you release a deployed app to **a select portion of users**, rather than to all users or none.

**Canary release:** "an environmental release pattern in which a deployed version of the app is released to perhaps just 5%–10% of users." "If anything goes wrong, the release can be pulled and the servers' load balance restored without much pain." The summary says it "can be pulled back and fixed with minimal damage." The name comes from coal mining: a canary went into the mine ahead of the miners, and if it died from gases such as carbon monoxide, the miners knew to leave.

**Blue-green deployment:** "an environment-based release pattern in which two live production servers are present, but only one is active at a time. New features are added and changes made on the inactive server, then tested, and then that server becomes the active server once all tests are passed." In addition to safety, updates happen **with zero downtime**: "All traffic is simply rerouted from the currently active server to the inactive one that's soon to replace it—a nearly instantaneous change." The diagram shows the blue server connected to the internet (live), the green server disconnected (being updated), and a switch to flip traffic between them.

The distractor "on a regular schedule (e.g., every Friday)" came with this feedback: "Deploying on Friday means the devs have to work the weekend if something goes wrong! Have a heart."

The review summarizes the two patterns: canary deploys a new version "to 5-10% of users," while blue-green "maintains two identical servers of the app, pushing new versions to one of the two in an alternating pattern."

**Application-based release pattern:** "the application is modified to either expose or hide newly deployed features via feature toggles."

**Feature toggles:** "simple tools for showing or hiding new features so they can be targeted for testing in CD."

- If something goes wrong, you can **turn a feature off** (not the whole application) "without much commotion," and toggle it back on once it works.
- Turning a feature on for just 5%–10% of users until it proves stable is "very similar to **canary deployment**."

> **Beyond the course:** A feature toggle in its simplest form, with a percentage rollout that resembles a canary:
>
> ```javascript
> // flags.js
> const flags = {
>   newScoreboard: { enabled: true, rolloutPercent: 10 },
> };
>
> // Deterministic bucketing: the same user always gets the same answer.
> function hashToPercent(userId) {
>   let h = 0;
>   for (const ch of String(userId)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
>   return h % 100;
> }
>
> export function isEnabled(flagName, userId) {
>   const flag = flags[flagName];
>   if (!flag || !flag.enabled) return false;
>   return hashToPercent(userId) < flag.rolloutPercent;
> }
>
> // In the UI
> if (isEnabled("newScoreboard", user.id)) renderNewScoreboard();
> else renderOldScoreboard();
> ```
>
> In production, flags usually live in a config service, so you can flip them without redeploying. Toggles are themselves technical debt: remove each one once its feature is fully launched.
>
> **Comparing the patterns.** A canary routes a slice of *traffic* to new *infrastructure*. A feature toggle routes a slice of *users* to new *code paths* within the same deployment. Blue-green is all-or-nothing, but instantly reversible: to roll back, switch traffic back to the old environment.
>
> The hard part of blue-green is shared state. Both environments usually talk to the same database, so schema changes must be backward compatible (the "expand, then contract" approach). Canaries are only as good as the metrics you watch, such as error rates, latency, and business KPIs. Mature setups promote the canary automatically (for example 1% → 5% → 25% → 100%) or roll it back automatically based on those metrics.

### Hands-on: CI/CD to GitHub Pages

You build a React app and deploy it with a GitHub Actions workflow. You need Node.js and npm installed, but you don't need to know React.

1. **Create the app.** Run `npx create-react-app <app-name>` and ignore the deprecation warnings. `npx` runs code from npm packages "even if the module isn't installed locally." Create React App (CRA) generates test files, CSS, vitals monitoring, and more. Run `npm run start` to preview the app on localhost, and press Ctrl+C to stop it. On Windows, if `<home>\AppData\Roaming\npm` doesn't exist, create it with `mkdir`.
2. **Create a GitHub repo and push.** Log in to github.com and click "Create new repo." Running `git init` locally doesn't create a remote repo; it "initializes a repo on your local machine." Then initialize, add the remote, and push, using the commands GitHub shows under "...or push an existing repository from the command line." Don't upload a zip.
3. **Grant permissions.** Go to **Settings → Actions → General → Workflow permissions**, choose **Read and write permissions**, and save.
4. **Add the workflow.** Create `.github/workflows/build-and-deploy.yml` and paste in Quantic's YAML.
   - The **`build`** job does familiar things, **installing dependencies and running tests**, and one new thing: **building the app in the `./build` folder** and uploading those files.
   - The **`deploy`** job downloads the uploaded files and deploys them with the Marketplace action **`peaceiris/actions-gh-pages@v3`**. You can find this in the `uses:` value of the "Deploy to gh-pages" step. `gh-pages` refers to GitHub Pages, GitHub's free web hosting.
5. **Configure relative paths.** In `package.json`, add a top-level key `"homepage": "."`, at the same nesting level as `"name"` and `"version"`:

   ```json
   {
     "name": "my-app",
     "version": "0.1.0",
     "homepage": ".",
     "private": true
   }
   ```

6. **Push and watch.** Run `git add .`, `git commit -m "added gh actions"`, and `git push`. Watch the run in the **Actions** tab.
7. **Turn on Pages.** Go to **Settings → Code and automation → Pages**, choose the `gh-pages` branch, and save. The site appears at `https://<username>.github.io/<your-repo>`, showing React's spinning atom logo.
8. **See CD in action.** Make a small change and push it. The live site updates automatically.

The review also notes that deployment platforms such as **Netlify** "are built with CD in mind," which makes it easy to publish a site from a GitHub codebase.

> **Beyond the course:** Quantic's exact YAML isn't reproduced here. A workflow with the same shape (build → upload artifact → deploy job → `peaceiris/actions-gh-pages`) looks like this:
>
> ```yaml
> name: Build and Deploy
> on:
>   push:
>     branches: [main]
> jobs:
>   build:
>     runs-on: ubuntu-latest
>     steps:
>       - uses: actions/checkout@v4
>       - uses: actions/setup-node@v4
>         with:
>           node-version: 20
>       - run: npm ci                  # install dependencies
>       - run: npm test -- --watchAll=false
>       - run: npm run build           # outputs ./build
>       - uses: actions/upload-artifact@v4
>         with:
>           name: site
>           path: ./build
>   deploy:
>     needs: build                     # runs only if build (incl. tests) succeeds
>     runs-on: ubuntu-latest
>     steps:
>       - uses: actions/download-artifact@v4
>         with:
>           name: site
>           path: ./build
>       - name: Deploy to gh-pages
>         uses: peaceiris/actions-gh-pages@v3
>         with:
>           github_token: ${{ secrets.GITHUB_TOKEN }}
>           publish_dir: ./build
> ```
>
> Some notes on this workflow:
>
> - `needs: build` is what makes this a *gated* deployment: a failed test means no deploy. That is continuous deployment.
> - To turn it into continuous delivery, attach the deploy job to a GitHub **environment** with required reviewers. The job then pauses for a human approval.
> - The "Read and write permissions" step exists because the action pushes the built files to a `gh-pages` branch using `GITHUB_TOKEN`.
> - `"homepage": "."` makes CRA emit relative asset paths, so the app works under the `/<repo>/` subpath.
> - Create React App is now deprecated (hence the warnings). Current projects usually use Vite or a framework, but the pipeline shape is the same.

### What the practice questions checked

- CI recap: daily merging, mandatory testing before merging, and GitHub Actions configured with `.yml`.
- The problems caused by long gaps between deployments (unhappy users, jarring updates, hidden performance problems), and that merge conflicts aren't one of them.
- That building and potentially deploying on each commit reduces errors.
- Continuous deployment is riskier; continuous delivery is slower.
- The risks of continuous deployment (undetected bugs, mistakes pushed live, sabotage).
- That the last step of continuous delivery is **approve**.
- That environment-based patterns allow release to a select portion of users.
- That blue-green gives zero-downtime updates.
- That feature toggles let you turn a feature off, and that partial rollout via toggles is like a canary.
- Hands-on details: `peaceiris/actions-gh-pages@v3`; the build job installs, tests, and builds into `./build`; how a repo is created; the read and write permissions setting.
- Review true/false: definitions of continuous deployment and delivery, that CD has extra steps, the two families of release patterns, canary and blue-green, and Netlify.

---

## Lesson 1.4: Software Maintenance

**Lesson goals:**

- Modify software features intelligently in response to change requests and events.
- Compose a maintenance plan that includes corrective, perfective, and preventive maintenance as needed.
- Analyze the impact of maintenance changes using impact analysis.

### Why maintenance matters: the 66% figure

The lesson's cost bar divides a software product's lifetime cost into requirement elicitation, design/implementation, testing, and deployment, followed by a much larger segment for **maintenance and evolution: 66%**. In the summary's words, maintenance and evolution are "performed after software is released to users" and "account for 66% of total costs." Lesson 1.6 asks for this number again (66%, not 33%, 50%, or 100%).

### Maintenance versus evolution

**Software maintenance:** "Measures that ensure released software continues to function as intended over time."

**Software evolution:** "Extending functionality, adding features, and modifying the UX of software releases that haven't been delivered to users."

The tutor's review question asks for the difference. In Quantic's framing, **maintenance keeps the released software working**, while **evolution changes what the software does and how it looks** (new functionality, features, UX).

### The evolution–maintenance cycle and technical debt

The lesson's cycle diagram shows evolution and maintenance chasing each other in a loop that can go wrong:

1. **Rushed new feature, high tech debt** (evolution)
2. **New feature is hard to maintain** (maintenance)
3. **New feature prioritized over current release** (evolution)
4. **New shortcuts further complicate maintenance** (maintenance)

Each pass through the loop adds shortcuts, which makes the next round of maintenance harder.

**Technical debt:** "The time and energy required to fix code that works, but was written with shortcuts that make it less clean, to hit a deadline."

### Bugs, defects, and the risk table

- **Bugs:** "Faults in software discovered by users."
- **Defects:** "Faults in software discovered by developers."
- **Risk table:** "Used to classify bugs and defects to quickly prioritize the most important problems." The table "communicates the probability and impact of a possible malfunction, which allows developers to assign a level of urgency to each bug or defect."

The risk table used in the course has **probability** across the top and **consequences** down the side:

| consequences \ probability | very high | high | medium | low | very low |
|---|---|---|---|---|---|
| **very high** | very high | very high | very high | high | high |
| **high** | very high | high | high | medium | medium |
| **medium** | high | high | medium | medium | low |
| **low** | high | medium | medium | low | very low |
| **very low** | medium | low | low | very low | very low |

To use it, find the row for the issue's consequences and the column for its probability; the cell gives its urgency.

> **Beyond the course:** Worked examples with the table above:
>
> - *A typo in the site footer that every visitor sees.* Consequences very low, probability very high: **medium**. It is annoying and cheap to fix, but it's not an emergency.
> - *Checkout crashes, but only on one rare browser version.* Consequences very high, probability low: **high**. Fix it soon, because the damage when it happens is severe.
> - *A rounding error in an admin-only report that runs monthly.* Consequences medium, probability low: **medium**.
> - *Login fails intermittently for many users.* Consequences high, probability high: **high**, close to very high. It goes to the top of the queue.
>
> Notice the table leans toward consequences. A very-high-consequence issue is never rated below "high," even when it is very unlikely. That fits software, where rare failures (data loss, security breaches) can be catastrophic.

### Three subcategories of software maintenance

| Type | What it does (Quantic) |
|---|---|
| **Corrective maintenance** | "Fixes bugs and defects in the software" |
| **Perfective maintenance** | "Improves the software's architecture" |
| **Adaptive maintenance** | "Ensures software remains compatible with its environment" |

The lesson goal also mentions **preventive** maintenance as part of a maintenance plan. The summary table lists only the three types above, so for Quantic's exams learn corrective, perfective, and adaptive as the three subcategories.

> **Beyond the course:** Classifying real changes:
>
> - *The leaderboard shows the wrong rank after ties.* **Corrective.** It fixes a fault.
> - *Splitting a 3,000-line `server.js` into modules with clear interfaces.* **Perfective** in Quantic's sense, because it improves the architecture.
> - *Upgrading from a Node.js version that has reached end of life, or updating for a payment provider's new API version.* **Adaptive.** The software is fine, but its environment changed.
> - *Adding monitoring and input validation before anything has broken.* **Preventive** in the ISO sense.
>
> A useful maintenance plan budgets for all of these. A common rule of thumb is to reserve a fixed share of each sprint for non-corrective work. Otherwise, corrective work crowds everything else out and the debt cycle above speeds up.

### COTS software

**Commercial, off-the-shelf (COTS) software:** "Software developed by other companies and purchased by a team to speed up development." Quantic notes: "While the source code of COTS doesn't need to be maintained, it does need to be configured and integrated with your environment."

> **Beyond the course:** COTS moves maintenance work rather than removing it. You now depend on the vendor's release schedule, licensing, end-of-life dates, and security patches. Adaptive maintenance often means reacting to a vendor's breaking changes. Open-source dependencies (npm packages, for example) behave similarly. Tools such as Dependabot turn dependency upgrades into routine, small, CI-tested pull requests, which applies CI thinking to adaptive maintenance.

### Impact analysis

**Impact analysis:** "The practice of identifying portions of software that could be affected when a proposed change is implemented." Its two techniques, traceability analysis and ripple effect analysis, are covered in Lesson 1.5.

### What the practice questions checked

No practice questions were captured for this lesson. Its review prompts were:

- What does continuous integration mean in the context of CI/CD?
- What is the difference between software maintenance and software evolution?

---

## Lesson 1.5: Software Evolution

**Lesson goals:**

- Combine forward and reverse engineering to evolve software with a "reengineering" mindset.
- Discuss new updates and their costs and benefits using impact analysis.

### Impact analysis techniques

Impact analysis (see Lesson 1.4) is how you weigh the costs and benefits of an update before making it. Quantic teaches two techniques.

**Traceability analysis:** "A common impact analysis technique that maps out linked components of an application that will need to be modified when a change is implemented." The lesson's diagram shows a project's artifacts side by side, `rqrmnts/`, `docs/`, `back-end/`, `front-end/`, and `tests/`, each holding several files. Traceability means following the links *across* these folders: from a requirement to the docs, code, and tests that implement and check it.

**Ripple effect analysis:** "An impact analysis technique that provides a formal way to quantify the effect of variable…" (the definition is cut off in the course summary). The lesson's image is a water drop with spreading ripples: a change at one point spreads outward through the parts of the program that depend on it.

> **Beyond the course:** *Traceability, worked example.* Suppose the change request is "DunkDance must support two-factor login." Using trace links:
>
> - `rqrmnts/auth.md` (requirement R-12) → `docs/login.md` → `back-end/auth/session.js`, `back-end/auth/totp.js` (new) → `front-end/LoginForm.jsx` → `tests/auth.test.js`, `tests/login.e2e.js`.
>
> The list of linked artifacts is your impact set. Its size and the risk of each item inform the estimate.
>
> *Ripple effect analysis* comes from Yau, Collofello, and others in the late 1970s. It follows how a change to a variable or definition spreads through data flow and control flow to other modules, and turns that into a **stability** measure: how much of the rest of the program a change to one module is likely to disturb. Modern equivalents include "find all references" in an IDE, call graphs, and dependency analysis tools. CI then backs up the analysis by running the full test suite on the change.

### Software reengineering

**Software reengineering** is "a three step approach to feature development":

1. **Reverse engineer** the existing code to understand how it works.
2. **Restructure** the existing code so it can accommodate the new feature.
3. **Forward engineer** by implementing the new feature.

> **Beyond the course:** These terms follow Chikofsky and Cross's 1990 taxonomy:
>
> - *Reverse engineering* recovers higher-level descriptions (design, requirements) from code without changing it.
> - *Restructuring* changes the code's form at the same level of abstraction without changing behavior. Refactoring (Lesson 1.7) is restructuring.
> - *Forward engineering* is the normal path from design to code.
>
> In practice, this is the advice to "make the change easy, then make the easy change." For example, before adding Venmo to a checkout that hard-codes credit cards, you would (1) read and trace the payment code, (2) extract a `PaymentMethod` interface with the existing card logic behind it, keeping all tests green, and only then (3) add a `VenmoPayment` implementation.

### The SPE taxonomy

**SPE taxonomy:** "A heuristic that categorizes different types of software programs."

- **Specification-based (S-type) programs:** "Apply totally specified solutions to totally specified problems, such as sorting items into well-defined categories or deriving the correct outputs from mathematical functions."
- **Problem-based (P-type) programs:** "Provide merely approximate solutions to totally specifiable problems that, due to practical constraints like compute time, may not be specified in full."
- **Embedded (E-type) programs:** "These programs are contingent on real-world conditions that can't be totally specified. The very nature of the problems they are intended to solve is unstable, which means their solutions must be continually reimagined."

> **Beyond the course:** The taxonomy comes from Meir "Manny" Lehman (around 1980).
>
> - **S-type examples:** a sorting routine, a square-root function, a compiler for a frozen language standard. They are correct or incorrect against the spec, and they need change only if the spec changes.
> - **P-type examples:** a chess engine, or route optimization over a huge graph. The problem is precise, but the exact answer is computationally out of reach, so the solution approximates.
> - **E-type examples:** almost all business software, including DunkDance and Genomology's store. These systems are embedded in a changing world (users, laws, markets), and installing the software changes that world too.
>
> Lehman's **laws of software evolution** apply to E-type systems. The two most famous:
>
> - *Continuing change:* an E-type system must keep adapting or it becomes progressively less satisfactory.
> - *Increasing complexity:* as it evolves, its complexity grows unless work is done to reduce it.
>
> These laws are the theory behind the 66% cost figure and the debt cycle in Lesson 1.4. Most AI and ML systems are strongly E-type, because data drift means the "specification" changes even when nobody touches the code.

### What the practice questions checked

No practice questions were captured for this lesson. Its review prompts were:

- What does impact analysis help determine before a software change is made?
- What is ripple effect analysis used for?

---

## Lesson 1.6: Approaches to Maintenance and Evolution

**Lesson goals:**

- Plan a long-term approach to software evolution that uses reuse, staged, and mini-cycle models as needed.
- Forecast the adaptive changes a system needs by inspecting its architecture.
- Assess the evolutionary needs of a legacy system through its source code.

### Context: a "Software Maintenance Life Cycle"

The **SDLC** (Software Development Life Cycle) "comprises standardized methodologies for software development," using waterfall or Agile approaches. Because maintenance and evolution account for **66%** of total cost, Quantic presents a sort of "SMLC," grounded in the taxonomy of evolutionary approaches in Tripathy and Naik's *Software Evolution and Maintenance*.

Each approach is **a helpful model, not a definitive schematic or roadmap**. Many approaches to evolution and maintenance fall into three categories:

```text
Approaches to Software Evolution
├── reuse
│   ├── quick fix
│   ├── kaizen
│   └── fully reusable
├── staged
└── change mini-cycle
```

"An application can be approached according to any of these models, or if needed, according to each of these models at different times." The model in which you expect to use existing code again is **reuse**.

### Reuse models

**Reuse models** "optimize for the reuse of existing code over time." In the review, they are "guided by the imperative to adapt existing code."

| Variety | Priority (Quantic) |
|---|---|
| **Quick fix** | "Prioritizes getting problems patched quickly." |
| **Kaizen** | "Prioritizes continuous improvement." |
| **Fully reusable** | "Prioritizes the efficiency of code reuse." |

**Quick fix model.** The diagram compares an old system (Requirements → Design → Code → Test) with the new system. An arrow goes straight from old **Code** to new **Code**, and only afterwards does the change flow back to requirements, design, and test.

- The quick fix model "prioritizes changes to **code** above all else."
- It often results in **technical debt**: "A model according to which code is changed first, and software's requirements and design only considered afterwards, is guaranteed to incur debt. Sometimes this is necessary, though."
- In the review it is "a recipe for technical debt." Quantic adds: "Sometimes you need to 'move fast and break things,' but it's better to avoid doing so when you can."

**Kaizen model**, also called the **iterative enhancement model.** It "focuses on continuously and substantially improving software with each revision."

- The diagram shows the old system's Test step feeding back into the new system's **Requirements** step.
- Evolution therefore begins "in a document specifying the new software version's requirements." It does not begin in a design folder or in test scripts. Testing "marks the end of the prior cycle," and the next step starts at the top of the next cycle.
- "The kaizen approach aims to thoroughly and methodically improve software with each redesign." In the review it "aims at continuous (and significant) improvement with each revision." Quantic adds: "Starting with a revision to the requirements document, kaizen methods offer a waterfall approach to evolution."

**Fully reusable model.** "Software should be entirely designed with modularity and reusability in mind." Quantic ties it to version control: "Because version control enables virtually unlimited snapshots of an application over time, the potential to reuse code from prior iterations is virtually unlimited too." The diagram shows each phase of the old system (requirements, design, code, test) feeding a central **version control** repository, which connects in both directions to the matching phase of the new system. In the review it "leverages version control to make total reuse possible."

**Genomology scenarios:**

| Scenario | Model |
|---|---|
| After launching v1.0, the team analyzes the product, rewrites the requirements doc, then designs a new version | Kaizen |
| Thanks to version control, the team makes small improvements daily and rolls back if anything breaks | Fully reusable |
| The store goes down during a weekend traffic surge; the on-call engineer makes a messy repair and plans to clean it up Monday | Quick fix |

### Staged model

**Staged model:** software is "treated as a commercial product with a finite lifespan." As a commercial product, staged-model software is almost certainly **closed** source: "you wouldn't show off your code to the public if you intended to sell it." In the review, the staged model is the one in which "software evolution has a definite start and end point." It "attempts to designate when software evolution is appropriate, as well as when and how to phase out software gracefully."

```text
Initial development
   └─(first working version)→ Software evolution   ⟲ evolutionary changes
         └─(loss of evolvability)→ Servicing        ⟲ servicing patches
               └─(end of service)→ Phaseout
                     └─(switchoff)→ Closedown
```

- Evolution begins **only after the first working version**.
- Evolution ends when evolvability decreases and the software enters **servicing**.
- During **phaseout**, even **maintenance** stops, and the focus is on "gracefully directing customers to a replacement."

**Genomology mapping:**

| Action | Stage |
|---|---|
| A genetics store is ideated, mocked up, and released in beta | Initial development |
| The brand identity is redesigned with new fonts and colors | Evolution |
| A redirect to the checkout page that returns a 404 is fixed | Servicing |
| Customers are told the storefront will soon be defunct | Phaseout |
| The storefront is removed from the website | Closedown |

### Change mini-cycle model

**Change mini-cycle model:** the third of Tripathy and Naik's general approaches. It is "staged as well," but it "makes room for recursion to prior stages... and for iteration within each stage." The summary defines it as "a closed source progression through phases of the software's life cycle that makes room for recursion to prior stages and iteration within each stage." In the review: "engineers iterate through numerous workflows to implement various change requests."

```text
Change request
   ↓                      ↑ (change request rejected)
Program comprehension and impact analysis
   ↓
Implement change
   ↓                      ↑ (additional changes required)
Verify and validate
   ↓
Documentation change
                          ↑ back to Change request (select a new change request)
```

The three backward arrows:

- From **impact analysis** back to **change request**: the change request was rejected.
- From **verify and validate** back to **implement change**: additional changes are required.
- From **documentation change** back to **change request**: select a new change request.

### Legacy systems

**Legacy systems:** "large programs nearing the end of their lifespans." They are analogous to programs in the **phaseout** stage of the staged model, not servicing. Because they've been around so long, many other systems likely depend on them. The summary's definition: "Old, large software systems that many other systems depend on."

Likely traits:

- More than a million lines of code. This isn't guaranteed but is common: "the code can grow significantly."
- An initial release more than ten years old.
- Written in an obsolete programming language.

Not traits: being traded on the stock market, or having engineers "regarded as paragons of the field."

Unique challenges:

- Inconsistent documentation.
- High technical debt and degraded structure.
- A support team that relies on a few experts with deep knowledge of the system.
- Difficulty finding quality engineers who can manage it efficiently.

"Maintenance is required to fix bugs and defects" is true but **not unique** to legacy systems.

**Two approaches for a legacy system's final days:**

- **Wrapping:** "adding a new layer to provide a more modern interface without changing the original source code." The summary's version: it "encases legacy code in a newer layer of code, which can make interfacing with the system easier."
- **Migrating:** "moving to a new operating environment because it's neither suitable to wrap nor feasible to continue working with the codebase as it stands." The summary's version: it "rebuilds a legacy system, from scratch, in a modern environment."

**Wrapping** is usually less expensive and faster. **Migrating** "can prepare a system for a longer life with lower maintenance costs": "Like giving a car a new engine, there's a lot less to worry about down the road." The summary adds: "While the upfront costs of migration are significant, it can considerably extend the lifespan of a legacy system."

| Scenario | Strategy |
|---|---|
| You write middleware in a modern language between a decade-old API and its clients | Wrapping |
| You analyze a legacy codebase to reproduce its functionality in a modern environment | Migrating |
| The choice is complex, expensive, and slow, but extends the system's life much further | Migrating |

> **Beyond the course:** Wrapping, worked example. A 1990s COBOL inventory system exposes only fixed-width files over FTP. A thin service reads and writes those files and presents a JSON REST API:
>
> ```javascript
> // inventory-wrapper.js: new layer; legacy code untouched
> app.get("/api/items/:sku", async (req, res) => {
>   const record = await legacyBridge.lookup(req.params.sku); // writes request file, polls for reply
>   res.json({
>     sku: record.slice(0, 10).trim(),
>     name: record.slice(10, 40).trim(),
>     qty: parseInt(record.slice(40, 46), 10),
>   });
> });
> ```
>
> Wrapping and migration combine naturally in the **strangler fig** pattern:
>
> 1. Put a wrapper or façade in front of the legacy system.
> 2. Reimplement one capability at a time behind that façade, sending its traffic to the new code.
> 3. Retire the old system when nothing calls it anymore.
>
> This avoids the high risk of a "big bang" rewrite. The model chosen also depends on the SPE type from Lesson 1.5: E-type systems will keep needing change, which favors investment in migration.

### What the practice questions checked

- The 66% maintenance and evolution cost share.
- That the models are helpful models, not definitive roadmaps.
- That reuse is the model category built around reusing existing code.
- That quick fix prioritizes code and produces technical debt.
- That kaizen begins with a new requirements document.
- Classifying Genomology scenarios as quick fix, kaizen, or fully reusable.
- That staged-model software is closed source.
- The staged sequence: evolution after the first version, then servicing, with maintenance stopping at phaseout.
- Mapping Genomology actions to staged-model stages.
- The three backward arrows of the change mini-cycle.
- That legacy systems are analogous to phaseout.
- The traits and unique challenges of legacy systems.
- Wrapping (cheaper, faster) versus migrating (longer life, lower long-term cost), applied to scenarios.
- Matching each model to its one-line description.

---

## Lesson 1.7: Refactoring

**Lesson goals:**

- Improve existing code by extracting functions and variables, encapsulating, renaming, and changing generality.
- Maximize code readability by prioritizing refactoring early.
- Compare refactoring techniques for particular code problems.

### Core definitions

**Refactoring:** "A form of software maintenance that improves code's structure without modifying its functionality."

**Clean code:** "Code that can easily be read and comprehended by engineers who are unfamiliar with the codebase." "Clean code is easier to maintain and update." That is why the lesson stresses refactoring **early**: messiness compounds, as the debt cycle in Lesson 1.4 showed.

**Self-documenting code:** "Code that is so readable it makes lines of commented code redundant."

**Code smells:** "Indications that software needs to be refactored." The lesson's imagery of trash bags and overflowing bins suggests the metaphor: smells tell you something needs cleaning before you can see exactly what.

### Types of code smells

| Type | Quantic's description |
|---|---|
| **Bloaters** | "Indications that code has become unnecessarily large and verbose" |
| **Change blockers** | "Smells that prohibit quick adaptation" |
| **Dispensables** | "Smells that clutter code" |
| **Couplers** | "Parts of the codebase that are incorrectly connected to one another" |

### Refactoring techniques

Quantic lists four techniques for removing code smells:

- **Renaming:** "Naming a codebase's entities in descriptive, readable ways."
- **Extraction:** "Extracting entities to reduce bloat."
- **Changing generality:** "Moving entities to higher or lower levels of generality."
- **Encapsulation:** "Using encapsulation to enhance code's reusability."

### Extraction example (from the slides)

**Before.** One function, `signUpNewUser`, nests two helpers inside itself:

```javascript
async function signUpNewUser(user) {
    async function sendToDB(id) {
        await fetch(`https://api.dd.io/${id}`,
            // POST request to database)
    }

    await sendToDB()
    function sendWelcomeMail() {
        const { email } = user
        mailService.send(email, "Welcome!")
        // more email logic
    }

    sendWelcomeMail()
}
```

**After extracting both helpers** to the top level, `signUpNewUser` becomes a short, readable sequence of named steps:

```javascript
async function sendToDB(id) {
    await fetch(`https://api.dd.io/${id}`,
    // POST request to database)
}
function sendWelcomeMail() {
    const { email } = user
    mailService.send(email, "Welcome!")
    // more email logic
}
async function signUpNewUser(user) {
    await sendToDB(user.id)
    sendWelcomeMail(user)
}
```

The slides also show a partial version, in which `sendWelcomeMail(user)` is extracted (and now takes `user` as a parameter) but `sendToDB` is still nested inside `signUpNewUser`:

```javascript
async function signUpNewUser(user) {
    async function sendToDB(id) {
        await fetch(`https://api.dd.io/${user.id}`,
        // POST request to database)
    }
    await sendToDB(user.id)
}
function sendWelcomeMail(user) {
    const { email } = user
    mailService.send(email, "Welcome!")
}
sendWelcomeMail(user)
```

> **Beyond the course:** Look closely at the extracted versions and you'll see why extraction needs care.
>
> - In the fully extracted version, `sendWelcomeMail()` has no parameter but reads `user`, which is no longer in scope once it leaves `signUpNewUser`. Extraction must turn captured variables into parameters.
> - In the partial version, the call `sendWelcomeMail(user)` has moved *outside* `signUpNewUser`, which changes behavior. A refactoring must not do that.
> - The original's `await sendToDB()` passed no id, so it was already a bug.
>
> A clean, behavior-preserving result:
>
> ```javascript
> async function saveUser(user) {
>   await fetch(`https://api.dd.io/users/${user.id}`, {
>     method: "POST",
>     body: JSON.stringify(user),
>   });
> }
>
> function sendWelcomeEmail(user) {
>   mailService.send(user.email, "Welcome!");
> }
>
> async function signUpNewUser(user) {
>   await saveUser(user);
>   sendWelcomeEmail(user);
> }
> ```
>
> This is why refactoring depends on automated tests (and on CI): the tests are your proof that the structure changed but the behavior did not.

### Changing generality example (from the slides)

The class diagram shows a parent class `Route` (`enterRouteInDB()`, `fillTruckGas()`, `getEmployees()`) with two subclasses:

```text
class Route
  enterRouteInDB()
  fillTruckGas()
  getEmployees()
    ├── subclass TrashRoute
    │     getLandfillSchedule()
    │     chargeTrashBill()
    │     markCompleted()
    └── subclass RecyclingRoute
          chargeRecyclingBill()
          markCompleted()
          recyclePlastic()
```

The second slide highlights `markCompleted()` in both subclasses. Because both subclasses define it, it is a candidate for **moving to a higher level of generality**: defining it once in `Route`. Moving it to a lower level works the other way: a method used by only one subclass moves down out of the parent.

> **Beyond the course:** Code examples for the other techniques.
>
> *Changing generality, in code.* These are Fowler's "Pull Up Method" and its inverse, "Push Down Method":
>
> ```javascript
> class Route {
>   markCompleted() {           // pulled up: written once
>     this.completedAt = new Date();
>     this.status = "done";
>   }
> }
> class TrashRoute extends Route { chargeTrashBill() { /* ... */ } }
> class RecyclingRoute extends Route { recyclePlastic() { /* ... */ } }
> ```
>
> *Renaming, toward self-documenting code:*
>
> ```javascript
> // Before
> const d = 86400; // seconds in a day
> if (u.t - u.l > d * 30) flag(u);
>
> // After
> const SECONDS_PER_DAY = 86_400;
> const INACTIVITY_LIMIT_DAYS = 30;
> const secondsSinceLastLogin = user.now - user.lastLoginAt;
> if (secondsSinceLastLogin > SECONDS_PER_DAY * INACTIVITY_LIMIT_DAYS) {
>   flagAsInactive(user);
> }
> ```
>
> *Encapsulation.* Hide data behind behavior so callers can't break invariants, and so the class can be reused safely:
>
> ```javascript
> class Scoreboard {
>   #scores = new Map();                 // private field
>   addPoints(team, points) {
>     if (points < 0) throw new Error("points must be non-negative");
>     this.#scores.set(team, (this.#scores.get(team) ?? 0) + points);
>   }
>   scoreFor(team) { return this.#scores.get(team) ?? 0; }
> }
> ```
>
> *Common smells in each category* (names from the Fowler and Refactoring Guru catalogs):
>
> - **Bloaters:** long method, large class, long parameter list, primitive obsession, data clumps.
> - **Change blockers (change preventers):** divergent change, where one class changes for many unrelated reasons, and shotgun surgery, where one change touches many classes.
> - **Dispensables:** duplicate code, dead code, lazy class, speculative generality, and comments that explain unclear code instead of clarifying it.
> - **Couplers:** feature envy, inappropriate intimacy, message chains (`a.b().c().d()`), middle man.
>
> *Matching smells to fixes:*
>
> | Smell | Fix |
> |---|---|
> | Long method | Extract function |
> | Duplicate code in sibling classes | Pull up (more general) |
> | Unclear names | Rename |
> | Exposed mutable data | Encapsulate |
> | Feature envy | Move function |
>
> Two working rules: refactor in small steps with the tests green after each one, and keep refactoring commits separate from behavior-changing commits so reviewers can check each kind easily.

### What the practice questions checked

No practice questions were captured for this lesson. Its review prompts were:

- What is a "reuse model" in software evolution? (A model optimized for reusing existing code over time: quick fix, kaizen, or fully reusable.)
- Name one type of code smell and describe it. (Bloaters, change blockers, dispensables, or couplers, as defined above.)

---

## Glossary

- **Adaptive maintenance:** Maintenance that "ensures software remains compatible with its environment."
- **Application-based release pattern:** The application "is modified to either expose or hide newly deployed features" via feature toggles.
- **Blue-green deployment:** An environment-based release pattern "in which two live production servers are present, but only one is active at a time." Changes are made and tested on the inactive server, which then becomes active, with zero downtime.
- **Bloaters:** Code smells that indicate "code has become unnecessarily large and verbose."
- **Bugs:** "Faults in software discovered by users."
- **Canary release:** An environment-based release pattern in which a deployed version "is released to just 5-10% of users," so it can be pulled back with minimal damage if something breaks.
- **Change blockers:** Code smells "that prohibit quick adaptation."
- **Change mini-cycle model:** A staged progression through the software life cycle (change request → program comprehension and impact analysis → implement → verify and validate → documentation) that "makes room for recursion to prior stages and iteration within each stage."
- **Changing generality:** A refactoring technique that moves entities "to higher or lower levels of generality," for example moving a method shared by subclasses up into the parent class.
- **CI/CD:** "Continuous integration (CI) bundled with the techniques of continuous delivery or deployment (CD) into one cohesive body of practices." Continuous testing is included.
- **Clean code:** "Code that can easily be read and comprehended by engineers who are unfamiliar with the codebase."
- **Code review:** "A peer or expert review of code prior to merging into the main codebase." It is a manual CI step.
- **Code smells:** "Indications that software needs to be refactored." The four types are bloaters, change blockers, dispensables, and couplers.
- **Commercial, off-the-shelf (COTS) software:** "Software developed by other companies and purchased by a team to speed up development." Its source code needn't be maintained, but it must be configured and integrated.
- **Continuous delivery:** "Automatically delivers committed code to a deployable state, but then requires an additional manual sign-off by a supervisor."
- **Continuous deployment:** "Automatically deploys committed code to a live server with each pushed update."
- **Continuous integration (CI):** "The practice of having all team members commit their code to a main repo daily, or even multiple times each day."
- **Corrective maintenance:** Maintenance that "fixes bugs and defects in the software."
- **Couplers:** "Parts of the codebase that are incorrectly connected to one another."
- **Defects:** "Faults in software discovered by developers."
- **Dispensables:** Code smells "that clutter code."
- **Embedded (E-type) programs:** Programs "contingent on real-world conditions that can't be totally specified." Their solutions "must be continually reimagined."
- **Encapsulation:** A refactoring technique, "using encapsulation to enhance code's reusability."
- **Environment-based release patterns:** "Used to maintain several working production environments and adjust which one is served to users in coordination with a CD workflow."
- **Extraction:** A refactoring technique, "extracting entities to reduce bloat," such as pulling nested functions out into named top-level functions.
- **Feature toggles:** "Simple tools used in an application-based release pattern to show or hide new features, so they can be targeted for testing in CD."
- **Fully reusable model:** A reuse model that "prioritizes the efficiency of code reuse." Software is designed for modularity and reusability, and version control makes "total reuse possible."
- **Gated commit:** A system that prohibits "newly pushed commits from being integrated with a repository until they're validated by some form of quality control–usually an automated testing suite."
- **GitHub Actions:** "A fully featured continuous integration platform attached to GitHub," with a marketplace of reusable actions.
- **Impact analysis:** "The practice of identifying portions of software that could be affected when a proposed change is implemented."
- **Kaizen model** (iterative enhancement model): A reuse model that "prioritizes continuous improvement." It starts each revision from a new requirements document.
- **Legacy systems:** "Old, large software systems that many other systems depend on." They are analogous to the phaseout stage.
- **Linting:** "Checking for stylistic errors, buggy patterns, and suspicious architectures in code" (for example, with ESLint).
- **Migration (migrating):** A process that "rebuilds a legacy system, from scratch, in a modern environment." It is expensive up front but extends the system's lifespan.
- **Perfective maintenance:** Maintenance that "improves the software's architecture."
- **Problem-based (P-type) programs:** Programs that "provide merely approximate solutions to totally specifiable problems that, due to practical constraints like compute time, may not be specified in full."
- **Quick fix model:** A reuse model that "prioritizes getting problems patched quickly." Code changes come first, and it is "a recipe for technical debt."
- **Refactoring:** "A form of software maintenance that improves code's structure without modifying its functionality."
- **Reuse model:** "A model of software evolution that is optimized for the reuse of existing code over time." Its three varieties are quick fix, kaizen, and fully reusable.
- **Ripple effect analysis:** "An impact analysis technique that provides a formal way to quantify the effect of variable…" changes (the definition is truncated in the course summary).
- **Risk table:** "Used to classify bugs and defects to quickly prioritize the most important problems." It crosses probability with consequences.
- **Self-documenting code:** "Code that is so readable it makes lines of commented code redundant."
- **Software evolution:** "Extending functionality, adding features, and modifying the UX of software releases that haven't been delivered to users."
- **Software maintenance:** "Measures that ensure released software continues to function as intended over time."
- **Software reengineering:** "A three step approach to feature development": reverse engineer, restructure, forward engineer.
- **SPE taxonomy:** "A heuristic that categorizes different types of software programs" into S-, P-, and E-types.
- **Specification-based (S-type) programs:** Programs that "apply totally specified solutions to totally specified problems."
- **Staged model:** "A model of software evolution in which software is treated as a commercial product with a finite lifespan." Its stages are initial development, evolution, servicing, phaseout, and closedown.
- **Technical debt:** "The time and energy required to fix code that works, but was written with shortcuts that make it less clean, to hit a deadline."
- **Traceability analysis:** "A common impact analysis technique that maps out linked components of an application that will need to be modified when a change is implemented."
- **Version control:** "A method of managing changes to code" (for example, Git).
- **Workflow:** In GitHub Actions, an automated process defined in a `.yml` file (in `.github/workflows/`) that lists the steps to run on each pushed change.
- **Wrapping:** "Adding a new layer to provide a more modern interface without changing the original source code." It is cheaper and faster than migration.

---

## Where Quantic differs from other sources

- **Continuous delivery.** Quantic defines it as automatic delivery to a deployable state followed by "manual sign-off by a supervisor." In Humble and Farley's original sense, continuous delivery means the software is *always* releasable and releasing is a push-button business decision. A required approval gate is one common way to do it, but the defining feature is releasability, not who signs off.
- **Bugs versus defects.** Quantic separates them by who finds the fault (users find bugs; developers find defects). This isn't a standard distinction. IEEE and ISTQB terminology separates *error* (a human mistake), *fault/defect* (in the code), and *failure* (observed misbehavior), and most practitioners use "bug" and "defect" interchangeably.
- **Types of maintenance.** Quantic's summary lists three (corrective, perfective, adaptive), while the Lesson 1.4 goal mentions preventive. ISO/IEC/IEEE 14764 lists four: corrective, preventive, adaptive, and perfective. Quantic's definition of perfective ("improves the software's architecture") is also narrower than the usual one, where perfective covers improving performance, maintainability, or adding user-requested enhancements. Proactive structural improvement is often classed as *preventive*.
- **Software evolution.** Quantic frames evolution as changing "software releases that haven't been delivered to users." In Lehman's and Rajlich and Bennett's work, evolution is the ongoing change of software across its whole life, including after release. In the staged model, evolution starts *after* the first working version.
- **Kaizen model.** Tripathy and Naik's reuse-oriented models (following Basili) are the quick-fix, iterative enhancement, and full-reuse models. "Kaizen" is Quantic's label for iterative enhancement, drawn from product-line research.
- **Fully reusable model and version control.** In Basili's full-reuse model, a repository of reusable components from old and new systems (requirements, designs, code, tests) is drawn on to build the new system. Equating that repository with version-control history is a Quantic simplification.
- **Change mini-cycle as "closed source."** The summary calls it "a closed source progression." The literature doesn't tie the change mini-cycle to closed-source software; it describes the process steps for handling any change request.
- **Legacy systems and phaseout.** Quantic maps legacy systems to the phaseout stage. Many legacy systems are actually in heavy *servicing*, actively patched because so much depends on them, which is why wrapping and migrating are worth doing.
- **Code smell categories.** Quantic uses four categories and the name "change blockers." The widely used Refactoring Guru taxonomy has five: bloaters, object-orientation abusers, change preventers, dispensables, and couplers.
- **Canary size.** The 5–10% figure is illustrative. Real canaries often start at 1% or less and ramp up in stages based on monitored metrics.
- **Self-documenting code.** Quantic says it makes comments "redundant." Most style guides agree that good names should replace comments that explain *what* code does, but still recommend comments for *why* (constraints, trade-offs, links to specs).
- **The 66% figure.** Published estimates of the maintenance share of lifetime cost vary widely, often from 40% to over 80%, depending on the study and the definitions used. Treat 66% as Quantic's exam answer, not a constant.

---

## Further reading

### Continuous integration and delivery

- [Continuous Integration, Martin Fowler](https://martinfowler.com/articles/continuousIntegration.html): the standard long-form explanation of CI practices, costs, and benefits, recently rewritten.
- [Software Delivery Guide, martinfowler.com](https://martinfowler.com/delivery.html): an index of Fowler's articles on CI, continuous delivery, deployment pipelines, and release patterns.
- [Dark Launching, Martin Fowler's bliki](https://martinfowler.com/bliki/DarkLaunching.html): a short article on releasing code to production before exposing it to users, closely related to canaries and toggles.
- [Feature toggle, Wikipedia](https://en.wikipedia.org/wiki/Feature_toggle): an overview of feature flags, their uses, and their pitfalls.

### GitHub Actions, rulesets, and Pages

- [Workflow syntax for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax): the authoritative reference for every key in a workflow `.yml` file.
- [Creating an example workflow](https://docs.github.com/en/actions/tutorials/create-an-example-workflow): GitHub's official step-by-step first workflow.
- [Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets): every gate you can enforce on `main` (required checks, reviews, and more).
- [GitHub Pages documentation](https://docs.github.com/en/pages): the hosting service used in the Lesson 1.3 deployment.
- [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages): the deploy action used in the course; check its README for current versions and options.

### Git

- [Pro Git: Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging): a clear, official explanation of branches, merges, and resolving conflicts.
- [Pro Git: Branching Workflows](https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows): long-running versus topic branches, useful background for why CI favors short-lived branches.

### Code review

- [Google Engineering Practices](https://google.github.io/eng-practices/): Google's public guides for code reviewers and authors.
- [Software Engineering at Google, Chapter 9: Code Review](https://abseil.io/resources/swe-book/html/ch09.html): how and why code review works at scale, with the trade-offs discussed in Lesson 1.1.

### Software maintenance and evolution

- [ISO/IEC/IEEE 14764:2022](https://www.iso.org/standard/80710.html): the international standard for software maintenance processes and categories.
- [A Staged Model for the Software Life Cycle (Rajlich and Bennett)](https://www.researchgate.net/publication/2955338_A_Staged_Model_for_the_Software_Life_Cycle): the original paper behind Quantic's staged model.
- [Software Evolution and the Staged Model of the Software Lifecycle](https://www.sciencedirect.com/science/article/abs/pii/S0065245802800031): Bennett and Rajlich's longer treatment of the staged model.
- [Viewing maintenance as reuse-oriented software development (Basili)](https://www.semanticscholar.org/paper/Viewing-maintenance-as-reuse-oriented-software-Basili/70c5076fa20e132e067bf72f082b2a1c52783366): the source of the quick-fix, iterative-enhancement, and full-reuse models.
- [Manny Lehman, Wikipedia](https://en.wikipedia.org/wiki/Manny_Lehman_(computer_scientist)): background on the originator of the SPE taxonomy and the laws of software evolution.
- [The evolution of the laws of software evolution (literature review)](https://files01.core.ac.uk/download/pdf/148665751.pdf): a review of how Lehman's laws have held up empirically.
- Tripathy and Naik, *Software Evolution and Maintenance: A Practitioner's Approach* (Wiley): the textbook whose taxonomy Lesson 1.6 follows.
- [Risk matrix, Wikipedia](https://en.wikipedia.org/wiki/Risk_matrix): how probability and consequence matrices work, and their known limitations.

### Legacy systems

- [Strangler fig pattern, AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html): a practical guide to migrating a legacy system step by step behind a wrapper.

### Refactoring

- [Code Smells, Refactoring Guru](https://refactoring.guru/refactoring/smells): smell categories and individual smells, each linked to the refactorings that fix it.
- [Refactoring, Refactoring Guru](https://refactoring.guru/refactoring): an illustrated introduction to clean code, technical debt, and when to refactor.
- [Catalog of Refactorings](https://refactoring.com/catalog/): Martin Fowler's official catalog (Extract Function, Pull Up Method, Encapsulate Variable, Rename, and more), with examples.

---

*Generated 2026-12-02 by `summarize.py` with claude-opus-5-5 from 7 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
