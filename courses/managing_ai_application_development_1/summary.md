# Managing AI Application Development I

This course explains how software gets from an idea to working software in users' hands, and how to manage that work. It is organized around Quantic's seven-phase **Software Development Life Cycle (SDLC)**: Planning, Defining, Designing, Building, Testing, Deploying, and Maintaining. It then covers risk, and in particular **technical debt**. The course summary handout also covers Agile (Scrum and Kanban), DevOps and the CI/CT/CD practices, tooling, and outsourcing models. The course pitches Agile development and deployment as having "unique advantages" for AI applications.

How this guide is organized:

- **Foundations: Software Development Terminology** covers roles and building blocks from the course summary handout. The lessons assume this vocabulary.
- **Lessons 1.1–1.4** follow the captured lessons. The slide text for Lessons 1.1–1.3 was mostly not captured; only diagrams and learning objectives survive. Those sections are therefore built mainly from Quantic's course summary handout, which is Quantic material. Lesson 1.4 (Managing Risk) was captured in full, including all practice questions and feedback.
- **Agile, DevOps, Tooling, and Outsourcing** covers material from the course summary handout that doesn't map to a captured lesson.
- The guide ends with a Glossary, a section on where Quantic differs from other sources, and Further reading.

---

## Foundations: Software Development Terminology

These definitions come from Quantic's course summary handout. The rest of the course relies on them.

### The business analyst

**Business Analyst:** "Identifies and addresses inefficiencies to maximize the value delivered by software development processes."

Quantic lists four parts of the role:

1. Analyzing data to find opportunities to improve how the organization works
2. Designing data-driven solutions for seizing those opportunities
3. Communicating those solutions to generate buy-in among decision makers
4. Facilitating, or even leading, the implementation of solutions that win approval

### Projects and systems

**Project:** "Carefully planned, organized work that is focused on delivering some IT-based capability to users."

A project has two parts:

1. **The process** by which the project is managed
2. **The system**, the actual capability to be delivered

A **system** includes:

- **Hardware:** "Physical components like computers and network appliances."
- **Software:** "Instructions and data that hardware uses to do its processing."

Software falls into two categories:

1. **System software:** "Serves as a direct interface to the system's hardware."
2. **Application software (app):** "Software that users interact with to accomplish a task."
   - An app comprises one or more **programs**. Each program is "a set of computer instructions for accomplishing a major task in the app."
   - A program can be **custom-built or off-the-shelf**.

**Source code:** "A set of instructions written in a more human-readable form than raw machine code."

**Scripts:** "Human-readable instructions that aren't meant to be directly translated into executable programs." Quantic notes that scripts "are generally used to automate menial tasks involved with using more complex programs."

> **Beyond the course:** Some examples to fix the categories in place. Operating systems (Linux, Windows), device drivers, and firmware are system software. A web browser, a CRM, or a chatbot front end is application software. A recommendation app might contain several programs: a web front end, an API service, a model-serving process, and a nightly batch job. A Bash script that rotates logs or kicks off a training run is a script in Quantic's sense, since it glues larger programs together. In practice the line between "script" and "program" is fuzzy. Python is usually run by an interpreter rather than compiled to a standalone executable, yet large Python applications are clearly programs. Quantic's distinction is about purpose (automation glue) more than about the technology.

### Who does what: Quantic's role ladder

Quantic defines five technical roles, from broadest to narrowest scope:

| Role | Quantic's definition |
| --- | --- |
| **System Engineer** | "A professional whose role extends to one or more whole projects that entail hardware, software, and project management." |
| **Software Engineer** | "Involved in all aspects of a system's software development, including the integration of application software with system software and hardware." |
| **Software Developer** | "Determines how to map software requirements onto the constituent parts of application software, or programs, to determine the tasks each part must perform." |
| **Programmer** | "Determines steps the computer must take to execute programs' tasks." |
| **Coder** | "Implements the programmer's steps by writing the source code and scripts that become the application software." |

A way to remember it: each role takes the output of the one above and breaks it down further. Whole projects go to the system engineer. All the software goes to the software engineer. Requirements are mapped onto programs by the developer. Programs become steps with the programmer. Steps become source code with the coder.

> **Beyond the course:** In industry these titles are used loosely, and one person usually does several of these jobs. A "software engineer" at most companies designs, programs, and codes. "Systems engineer" can also mean an infrastructure or operations role rather than Quantic's whole-project role. For the exam, learn Quantic's ladder. At work, expect the titles to overlap.

---

## Lesson 1.1: SDLC: Planning and Defining

Lesson goals:

- Describe the different steps of the Software Development Life Cycle.
- Identify the decisions made in the initial planning of an application.
- Develop a system's requirements.

### The Software Development Life Cycle

**Software Development Life Cycle (SDLC):** "The activities that go into getting working software into the hands of users."

Quantic's SDLC has **seven phases**, drawn as a circle around the label "SDLC":

```text
        Planning
      /          \
Maintaining     Defining
     |              |
Deploying       Designing
      \            /
   Testing -- Building
```

The order is **Planning → Defining → Designing → Building → Testing → Deploying → Maintaining**, and then back to Planning. The diagram is a loop because maintenance produces new requirements, which feed the next round of planning.

Quantic adds an important caveat: "The phases of the SDLC aren't necessarily sequential—activities from multiple phases can take place at the same time." This sets up the Waterfall vs. Agile contrast covered later.

### Planning phase

**Planning phase:** "The team establishes a vision and scope for the project and assesses the feasibility and business case."

- **Vision:** "A project's vision captures its high-level goals."
- **Scope:** "A project's scope establishes the scale and estimated timeframe."
- **Business case:** Quantic lists its key elements:
  1. Problem statement
  2. Proposed solution
  3. Customer/market analysis
  4. Estimated costs
  5. Return on investment

The decisions made in initial planning are: what the project is trying to achieve (vision), how big it is and how long it will take (scope), whether it can be done at all (feasibility), and whether it is worth doing (business case).

> **Beyond the course:** Here is a worked mini business case for an AI application, using Quantic's five elements.
>
> - **Problem statement:** Support agents spend about 30% of their time searching internal documentation to answer tickets.
> - **Proposed solution:** A retrieval-augmented assistant that drafts answers with links to the source documents.
> - **Customer/market analysis:** 120 internal agents, roughly 4,000 tickets a week. Comparable commercial tools exist, but none integrate with the in-house knowledge base.
> - **Estimated costs:** Build effort (for example, 3 engineers for 4 months), plus inference and hosting costs per month, plus ongoing maintenance.
> - **Return on investment:** If the assistant saves 10 minutes on half of all tickets, that is about 330 agent-hours a week. Compare that value against build and running costs to get a payback period.
>
> Feasibility is a separate question from ROI. For AI projects it usually means asking whether a model can actually reach acceptable quality on this data. That is what Lesson 1.4 calls *technology readiness risk*.

### Defining phase

**Defining phase:** "The team develops the project's requirements."

**Requirements:** "The capabilities a system must have and the conditions it must meet."

**User stories:** "High-level descriptions of things users need the system to do."

Quantic's example user story:

```text
As a teacher, I want to create a post-visit quiz so I can judge student retention.
```

The structure is: a **role** (teacher), a **capability** (create a post-visit quiz), and a **reason** (judge student retention).

**Epics** are listed as a key term for this lesson, and the tutor asks "what an 'epic' is in the context of system requirements". The captured material does not include Quantic's definition, so the standard meaning is given below.

> **Beyond the course:** In Agile practice, an **epic** is a large body of work that is too big to deliver in one iteration. It is broken down into several user stories. Example epic: "Teachers can assess students after a museum visit." Its stories might include: create a quiz; assign the quiz to a class; view each student's score; export results. Most teams use the hierarchy *initiative → epic → story → task*, though the names vary between tools and organizations.
>
> Some other conventions worth knowing:
>
> - **Template:** "As a *role*, I want *capability* so that *benefit*." The "so that" clause matters because it tells the team which alternative solutions would also be acceptable.
> - **Acceptance criteria** make a story testable. For example: "Given a class with 25 students, when the teacher assigns a quiz, then each student sees it on their dashboard."
> - **INVEST:** a good story is Independent, Negotiable, Valuable, Estimable, Small, and Testable.
> - **Functional vs. non-functional requirements.** Functional requirements say what the system does ("display speed in km/h"). Non-functional requirements say how well it does it ("stream video at 60 frames per second"; "respond in under 500 ms"). Lesson 1.4's practice stories include both kinds. For AI systems, the important non-functional requirements often include accuracy targets, latency, cost per request, and fairness constraints. Writing these down early reduces requirements risk.

### What the practice questions checked

No graded practice questions were captured for this lesson. The tutor review prompts checked:

- What an **epic** is in the context of system requirements.
- What it means to **establish vision and scope** during initial planning (asked at the start of Lesson 1.2). Vision means the high-level goals; scope means the scale and estimated timeframe.

---

## Lesson 1.2: SDLC: Designing, Building, and Testing

Lesson goals:

- Identify the components that need to be developed when designing a system.
- Explain the benefits of pair programming.
- Identify the benefits of each type of software testing.
- Explain the importance of automated testing.

### Designing phase

**Designing phase:** "The team determines the major components of the system and how those components will work together."

Quantic's design guidance:

- "A good system design prioritizes components that are most critical or will be hardest to develop or integrate." The tutor asks why. The reason is that the components that are critical or hard to build or integrate carry the most risk. Tackling them first exposes problems while there is still time and budget to change course. This connects directly to Lesson 1.4, where "address riskiest parts early" is a technology-readiness mitigation.
- "Decisions must be made in the designing phase about whether to develop components in-house or to use existing code." This is the build-vs-reuse decision, and it parallels the custom-built vs. off-the-shelf choice for programs.

**Open-source software (OSS):** "Code that is created and maintained by a community of volunteers and is available free of charge."

> **Beyond the course:** Some notes on the design phase as it plays out in practice.
>
> - **Component identification for an AI app.** A typical LLM-backed application might have: a UI; an API/back end; an authentication module; a data-ingestion pipeline; a vector store; a model-serving layer (hosted API or self-hosted); an evaluation harness; and monitoring. By Quantic's rule, prioritize the critical and hard-to-integrate pieces first. Here that usually means the retrieval and model layer, because that is where feasibility is uncertain.
> - **What OSS really means.** Open source is defined by its **license**, not by who maintains it. Many major projects (PyTorch, Kubernetes, React) are maintained mostly by paid engineers at companies. "Free" in the open-source sense means freedom to use, study, modify, and redistribute. Price is secondary. Licenses vary: permissive licenses (MIT, Apache 2.0, BSD) put few conditions on reuse, while copyleft licenses (GPL, AGPL) require derived works to be shared under the same terms. Choosing OSS in the design phase therefore means checking license compatibility, maintenance health, and security posture, not just that it costs nothing. Open-weight AI models often come with custom licenses that carry their own use restrictions.

### Building phase

**Building phase:** "The phase in which the code is written."

**Pair programming:** "One programmer writes code and the other reviews it as it's being written."

**Code review** is a key term for this lesson. In Quantic's framing, pair programming is code review that happens *as the code is being written*, not afterward.

> **Beyond the course:** The benefits of pair programming are one of this lesson's objectives, but the captured slides don't preserve Quantic's list. The commonly cited benefits are:
>
> - Defects are caught immediately, when they are cheapest to fix.
> - Knowledge spreads across the team, which reduces dependence on any one person (the "bus factor").
> - New team members get up to speed faster.
> - Design improves, because every decision is discussed out loud.
> - Pairs stay focused.
>
> The usual setup gives the two people roles: the **driver** types, and the **navigator** reviews and thinks ahead. They swap often. The main cost is that two people work on one task, so pairing pays off most on complex or high-risk code.
>
> **Asynchronous code review** is the other common form: a developer opens a pull request and teammates review it before it merges. It catches some of the same problems, with less real-time collaboration but more flexibility in scheduling.

### Testing phase

**Testing phase:** "The team checks to see if the code works as intended."

Quantic's three types of testing, from narrowest to broadest:

| Type | Quantic's definition | What it's good for |
| --- | --- | --- |
| **Unit testing** | "Testing individual units of code in isolation." | Pinpoints exactly which function broke; fast and cheap to run. |
| **Integration testing** | "Testing how related components integrate and work together." | Catches mismatched interfaces, data formats, and assumptions between parts. |
| **System testing** | "Testing how the overall system works." | Confirms the whole system meets its requirements end to end. |

Quantic's key practice: **"Testing should be automated as much as possible."**

> **Beyond the course:** Why automation matters. Automated tests can be rerun on every change at almost no cost. That is what makes frequent merging and deployment safe; it is the "continuous testing" in CI/CT/CD, covered below. Manual testing doesn't scale to that frequency.
>
> A minimal automated unit test in Python using `pytest`:
>
> ```python
> # pricing.py
> def apply_discount(price: float, pct: float) -> float:
>     if not 0 <= pct <= 100:
>         raise ValueError("pct must be between 0 and 100")
>     return round(price * (1 - pct / 100), 2)
> ```
>
> ```python
> # test_pricing.py
> import pytest
> from pricing import apply_discount
>
> def test_apply_discount_basic():
>     assert apply_discount(100.0, 25) == 75.0
>
> def test_apply_discount_rejects_bad_pct():
>     with pytest.raises(ValueError):
>         apply_discount(100.0, 150)
> ```
>
> Run them with `pytest`. An integration test would instead exercise, say, the pricing module together with a real (or containerized) database. A system test would drive the deployed app through its API or UI.
>
> The **test pyramid** heuristic says to write many fast unit tests, fewer integration tests, and a small number of slow end-to-end (system) tests.
>
> **For AI systems**, conventional tests aren't enough, because model outputs are probabilistic. Teams add **evaluation suites**: fixed datasets with expected outputs or graded rubrics, run automatically to detect quality regressions when prompts, models, or data change.

### What the practice questions checked

No graded practice questions were captured for this lesson. The tutor review prompts checked:

- Why it's important to **identify critical components early** in system design. They carry the most risk, and finding problems early leaves room to adjust.
- (Carried over from Lesson 1.1) What "establish vision and scope" means.

---

## Lesson 1.3: SDLC: Deploying and Maintaining

Lesson goals:

- Compare the different environments that software is deployed to, and identify the purpose of each.
- Identify the tasks involved in effective software maintenance.

### Deploying phase

**Deploying phase:** "The team publishes the software (or rolls out changes to the software) and the system goes live."

**Environment:** "A set of computers on which the system is run and tested."

Quantic's three environments:

| Environment | Quantic's definition | Who uses it |
| --- | --- | --- |
| **Development environment** | "Offers a space separate from users and system testers for writing code." | Developers |
| **Staging environment** | "Allows for testing of the overall system with mock datasets." | Testers / QA |
| **Production environment** | "Provides a live, stable version for users to access." | End users |

Code flows **development → staging → production**. The tutor's review question, "What is the main purpose of a staging environment?", has this answer: to test the *overall system*, using *mock datasets*, before it reaches users. Staging is where system testing happens, in a setting that resembles production but isn't live.

> **Beyond the course:** Some deployment practices to know about:
>
> - **Environment parity.** The more staging resembles production (same OS, same versions, same configuration, realistic data volumes), the more a staging pass actually predicts a production pass. Many teams use anonymized or synthetic copies of production data rather than purely mock data.
> - **Configuration per environment.** The same build is promoted through environments, and environment-specific settings (database URLs, API keys) are injected through environment variables or a secrets manager. Rebuilding the code separately for each environment is avoided.
> - **Safer rollouts.** *Blue/green* deployments switch traffic between two identical production stacks. *Canary* releases send a small share of users to the new version first. *Feature flags* let code ship "dark" and be switched on later.
> - **AI-specific.** Models are deployment artifacts too, and they get promoted through environments. *Shadow deployment* runs a new model on live traffic without showing its outputs to users, so it can be compared with the current model.

### Maintenance phase

**Maintenance phase:** "The team addresses issues with the live version of the app and identifies new requirements."

The maintenance phase therefore has two tasks:

1. **Fix issues** in the live system.
2. **Identify new requirements.** These feed back into Planning and Defining, which closes the SDLC loop.

Quantic's handout lists the **sources of issue reports**:

- Help desk entries
- Social media
- Monitoring in the app

Issues are managed in an **issue tracking tool**, described in the Tooling section below.

> **Beyond the course:** Maintenance work is often grouped into four kinds. *Corrective* maintenance fixes bugs. *Adaptive* maintenance keeps up with changing platforms, dependencies, and regulations. *Perfective* maintenance improves performance or usability. *Preventive* maintenance pays down technical debt (Lesson 1.4). Over a system's lifetime, maintenance usually costs more than the original build.
>
> AI systems add another maintenance task: **monitoring for drift**. Real-world inputs change over time, so a model that tested well can quietly degrade. Teams monitor input distributions and output quality, and retrain or re-prompt when metrics fall.

### What the practice questions checked

No graded practice questions were captured for this lesson. The tutor review prompts checked:

- The **main purpose of a staging environment**: testing the overall system with mock datasets before release to production. This was asked twice.
- (At the start of Lesson 1.4) **One key task in effective software maintenance**: addressing issues with the live app, or identifying new requirements.

---

## Lesson 1.4: Managing Risk

Lesson goals:

- Identify the different sources of risk to software projects, as well as strategies for mitigating that risk.
- Explain the risks of technical debt.

The lesson follows **Kendra**, a software development manager who loves extreme sports. For her, "properly mitigated risk is part of the thrill", and she brings the same attitude to managing software projects.

### Why risk matters

"Risk is a fact of life in software development." Quantic cites estimates that **between 33% and 65% of IT projects fail to meet cost, schedule, or performance goals**. The source is the Project Management Institute's annual study; Quantic points to the "Regional and Industry Variances" section of PMI's 2021 report. Mitigating risk "can help keep your software projects from becoming another statistic."

Quantic also links an academic survey of risk factors in each SDLC phase. It notes that many risks are technical, but the lesson focuses on those tied to **project management decisions**.

### The three sources of risk

| Source of risk | Quantic's definition |
| --- | --- |
| **Requirements** | Uncertainty about **what the system should do** |
| **Schedule** | Uncertainty about whether the system can be **delivered on time** |
| **Technology readiness** | Uncertainty about whether the system **can be built as planned** |

Key points from the feedback:

- **Requirements risk** "has to do with whether or not the team has accurately captured requirements from users and stakeholders." It is "the biggest source of risk in many software projects," because "it's often hard to glean what users really want from an app until after they've been observed interacting with it."
- Requirements risk cuts both ways. It "isn't just about requirements you don't know about. It also includes items you think are requirements that actually aren't." Even when most requirements are well specified up front, which Quantic calls "rare indeed", users often come up with new ones once they start using the system.
- **Schedule risk:** "The tech industry has a reputation for extreme deadline pressure," and software development "often involves lots of pressure to get to market quickly."
- **Technology readiness risk:** "The more 'cutting edge' a project is, the more risk there is that it will fail to deliver in terms of cost, schedule, or performance." Quantic links xkcd #1425, a comic about how hard it is to tell easy problems from nearly impossible ones.

#### Classifying risk: Kendra's team stories

| Story | Risk type | Why |
| --- | --- | --- |
| VirtualThrills: capturing bungee-jumping visuals, but "it would be a struggle to get the video stream to play at the necessary frame rate." | **Technology readiness** | The concern was not how long it would take, but whether they could do it *at all*. They already knew the required frame rate; the question was *whether* they could achieve it. |
| Half-Pipe Heroes: Marketing promised the next version in 30 days; "at best, we had a 50-50 chance." | **Schedule** | The worry is delivering on time. |
| Drag Race Companion: "No one told us that users wanted… km/h, too." | **Requirements** | A requirement wasn't known. |
| Human Steeplechase: $50K spent outsourcing a user-chat system, but users "didn't want to chat with each other while playing." | **Requirements** | Something was treated as a requirement that wasn't one. |

**Common mistake:** labeling the frame-rate story as a requirements risk because it mentions a requirement. If the requirement is *known* and the doubt is about *achieving* it, the risk is technology readiness.

### Mitigating technology readiness risk

"When it comes to technology readiness risk, allocating more resources to a project can help." Quantic's verdict on four strategies:

- **Hiring more developers.** Helps: "Sometimes, more eyes and minds can achieve a breakthrough."
- **Postponing development until technologies mature.** Helps: "Time is a resource, too." (Kendra's full-sensation base-jumping app may have to wait until scientists can deliver sensations directly to the mind.)
- **Partnering with specialist firms with relevant expertise.** Helps, and is "a great reason to pursue an outsourcing strategy." See Outsourcing below.
- **Working the dev team overtime until problems are solved.** Does not help: "This might deliver short-term results, but it isn't sustainable."

Quantic's later summary adds a third tactic: **address the riskiest parts early**. This matches the design-phase rule of prioritizing the most critical or hardest components.

> **Beyond the course:** Be careful with "hiring more developers". **Brooks's law**, from Fred Brooks's *The Mythical Man-Month* (1975), says "adding manpower to a late software project makes it later." New people need onboarding, and communication overhead grows with team size. Quantic's advice is specifically about *technology readiness* risk, where new expertise can unblock a hard problem. It is not about rescuing a slipping schedule. Adding a specialist with the missing skill is very different from adding generic headcount.

### Mitigating schedule risk: shortcuts

Teams can mitigate schedule risk "by taking design or coding shortcuts to help meet a deadline, even if such shortcuts make the code **harder to modify and maintain in the future**."

Quantic calls these shortcuts **"cruft"** (a computer-science term): "code that still works but isn't as well written or refined as it could be."

**Common mistake:** thinking shortcuts make code "defective and prone to crashing." Quantic's feedback: "It's not really a shortcut if the code doesn't work." A shortcut produces working code that is harder to maintain, not broken code.

### Technical debt

**Technical debt:** "Teams take shortcuts to save time now, which will require more time to work around and fix in the future."

Ward Cunningham coined the term "to describe the long-term impact of shortcuts on software projects." Quantic notes that he is a co-author of the Agile Manifesto. According to Cunningham, teams that accept "less than perfect" code to save time now "are actually borrowing against their time in the future." In risk terms, they are **reducing their schedule risk now in exchange for a potential increase later**.

Quantic links two readings: an in-depth discussion from the Agile Alliance (`agilealliance.org/introduction-to-the-technical-debt-concept/`) and a more approachable piece by Martin Fowler (`martinfowler.com/bliki/TechnicalDebt.html`).

#### Principal and interest

"As with financial debts, paying off technical debt involves payments on *both* the principal *and* the interest."

- **Principal** is paid by finally fixing the shortcuts.
- **Interest** is paid by **spending time working around shortcuts until they're fixed**.

Quantic's example: "Say a three-day change takes five days because there are troublesome shortcuts in the code. The extra two days spent can be thought of as interest."

Two common mistakes about interest:

- "Losing market share when users discover shortcuts." This is wrong: "Users won't typically discover shortcuts because they don't typically look at the code. Remember, we're talking about code that's hard to maintain, not code that doesn't work."
- "Saving time because code with shortcuts is easier to maintain." This is backwards; shortcuts make code harder to maintain.

#### When to take on debt

"Teams take on technical debt when the benefits of doing so now outweigh the costs due later." Quantic's analogy: "many people choose to borrow money to buy a house because the benefits of building equity outweigh the cost of mortgage interest."

**Worked example: Kendra's graphics-library decision.** Her hiking simulator depends on a third-party graphics library. A new version is coming, but a competitor's simulator will ship before then.

1. **Cost of waiting** for the new version: *potential loss of market share*. "Programmers becoming impatient" is not an added cost, because they have to wait for the new version either way.
2. **Interest** if she builds on the current version: *"the added time and complexity of using the current version once the new version's out."* The **principal** is "the time it takes to update to the new version."
3. **Size of the debt:** the vendor makes upgrading easy, so "it won't cost much to pay the debt."
4. **Decision:** use the current version. "Huge benefits and low anticipated costs" make it "a pretty easy call." Quantic cautions that the decision is "typically less clear, especially when the invisible costs of technical debt are ambiguous or unpredictable."

#### When to pay off debt

Once debt has been taken on, the timing of paying it off "depends on the cost of correction and the 'interest' that must be paid in the meantime." Debt can also get "baked in" to the codebase and become very hard to unravel. Quantic compares this to "a loan where both the principal and the interest are more than you originally thought they'd be," and links a developer's write-up on how early tech decisions have outsized influence.

Kendra's three cases:

| Situation | Decision | Quantic's reasoning |
| --- | --- | --- |
| Password module works, future changes unlikely; cleanup would take 5 days. | **Leave it be.** | "Like having a no-interest loan with no due date. It costs nothing to delay payback, and paying it back provides no benefits." With no future changes, the 5 days would be wasted. |
| RiverFinder uses a whitewater-only database; the team is "100% sure" users will want gentle canoe trips. Finding a general database takes "a little time." | **Pay it off!** | Certain future requirements plus a small cost make it an easy call. If the team were less sure, or the fix took longer, it might leave it be. |
| New developers struggle because existing code is poorly documented. Spend the next sprint on documentation? | **Pay it off!** | "Technical debt with frequent and significant interest payments." It's frustrating to spend time on work that adds no user-facing capability, "but sometimes the long-term benefits outweigh the short-term costs." |

**The rule to memorize:** it's best to pay off technical debt **"when the cost of working around shortcuts exceeds the cost of correcting them."** Two tempting wrong answers appear in the practice: the reverse condition, and "It's always good to pay off technical debt."

> **Beyond the course:** Turning Quantic's rule into a calculation. Compare the cleanup cost (principal) with the *expected total interest* over the period you care about. Interest is the extra effort per change multiplied by the expected number of changes.
>
> ```python
> def should_pay_off(principal_days, interest_per_change_days, expected_changes):
>     expected_interest = interest_per_change_days * expected_changes
>     return expected_interest > principal_days, expected_interest
>
> # Password module: 5-day cleanup, but no changes expected
> print(should_pay_off(5, 2, 0))    # (False, 0)  -> leave it be
>
> # Poor documentation: every new hire loses ~3 days; 4 hires planned
> print(should_pay_off(10, 3, 4))   # (True, 12)  -> pay it off
> ```
>
> Real decisions are messier. Interest is hard to measure, debt can compound (workarounds get built on top of workarounds), and the expected number of changes is itself uncertain. That uncertainty is exactly the ambiguity Quantic warns about.
>
> Two useful extensions:
>
> - Martin Fowler's **Technical Debt Quadrant** classifies debt as *deliberate vs. inadvertent* and *prudent vs. reckless*. Kendra's library decision is deliberate and prudent. Spaghetti code written out of ignorance is inadvertent and reckless.
> - **ML systems carry their own kinds of debt.** Sculley et al.'s NeurIPS 2015 paper "Hidden Technical Debt in Machine Learning Systems" describes several, including tangled feature dependencies, glue code around ML packages, pipeline jungles, and undeclared consumers of model outputs.

### Risks are linked

"Risks are often linked." One way to mitigate technology readiness risk is **waiting for tech to mature**, but that can introduce **schedule risk**. Quantic's image: "Managing risk can be like squeezing a balloon. You can make it smaller in one area, but it bulges out in others." Waiting for technology to mature does nothing for requirements risk.

The same pattern shows up with technical debt: it lowers schedule risk now but can raise it later.

### Mitigation summary

| Source of risk | Quantic's mitigation |
| --- | --- |
| **Requirements** | Get user feedback via **frequent, incremental deployments**, so "feedback starts rolling in early and often!" |
| **Technology readiness** | **Wait for tech maturity, add resources, or address riskiest parts early** |
| **Schedule** | **Accept and manage technical debt** |

Frequent, incremental deployment is exactly what Agile provides (see the next section). This is a large part of why the course presents Agile as especially well suited to AI applications, where requirements are often discovered only by watching users interact with the system.

### What the practice questions checked

- Matching each risk source to its definition: requirements = what the system should do; schedule = delivered on time; technology readiness = built as planned.
- Classifying four team stories. The traps were a known-but-hard requirement (technology readiness, not requirements) and a feature users didn't want (requirements risk includes false requirements).
- Which strategies help with technology readiness risk: more developers, postponing, and specialist partners do; overtime does not.
- That shortcuts make code harder to modify and maintain, not defective.
- That technical debt trades a reduction in **schedule risk** now for a possible increase later.
- Interest = time spent working around shortcuts until they're fixed; principal = the time to fix them.
- Applying cost and benefit reasoning to the graphics-library decision: the cost of waiting, interest vs. principal, debt size, and the final call.
- The three pay-off-or-leave-it scenarios (password module, RiverFinder, documentation).
- Linked risks: waiting for tech maturity introduces schedule risk.
- Matching each risk source to its mitigation.
- The pay-off rule: pay off when the cost of working around shortcuts exceeds the cost of correcting them.

---

## Agile, DevOps, Tooling, and Outsourcing

This material comes from Quantic's course summary handout. It doesn't map to a captured lesson, but it is part of the course.

### Waterfall vs. Agile

**Waterfall approach:** "Executing one phase of the SDLC completely before starting another."

**Agile:** "A methodology that prioritizes cross-functional teams, flexibility, and the rapid delivery of working software."

"In an Agile approach, teams begin work on the next phase of the SDLC once enough work has been done in the previous phase to enable them to begin."

Quantic's two diagrams contrast the approaches:

```text
WATERFALL                                  AGILE
Plan                                       Plan ~~~~~~~~~~~~~~~~~~~~~~~~~~~~
  Define                                     Define ~~~~~~~~~~~~~~~~~~~~~~~~
    Design                                     Design ~~~~~~~~~~~~~~~~~~~~~~
      Build                                      Build ~~~~~~~~~~~~~~~~~~~~~
        Test                                       Test ~~~~~~~~~~~~~~~~~~~~
          Deploy                                     Deploy ~~~~~~~~~~~~~~~~
            Maintain                                   Maintain ~~~~~~~~~~~~
               *  Full version release                  *  *  *  *  *  *  Incremental releases
-------------------------------> time       -------------------------------> time
```

In Waterfall, each phase ends before the next begins, and users get one full release at the end. In Agile, all phases start in staggered order and then **run in parallel**, producing a stream of **incremental releases**.

> **Beyond the course:** Why the difference matters. Waterfall works when requirements are stable and well understood, as in some regulated or hardware-bound projects. Its weakness is that users see nothing until the end, so requirements risk is discovered late, when change is most expensive. Agile's incremental releases turn every release into a requirements experiment. That is Lesson 1.4's mitigation for requirements risk, and the reason the course favors Agile for AI applications, where both user needs and model capabilities are uncertain.

### Scrum

"One major Agile approach, called **Scrum**, organizes workflows into short, 1-4 week intervals called **sprints**."

- **Backlog:** "A list of pending requirements."
- **Daily scrum:** "A short, daily meeting to discuss progress and obstacles."
- **Product owner:** "Leads the team, manages the backlog, and prioritizes the work in each sprint."
- **Product manager:** "Analyzes the market, sets the strategy, and brings the product to market once it's complete."

The distinction to remember: the **product owner** works *inside* the development process (backlog and sprint priorities). The **product manager** faces the *market* (strategy and launch).

> **Beyond the course:** The official Scrum Guide defines three accountabilities. The *Product Owner* maximizes product value and is accountable for the Product Backlog. The *Scrum Master* is accountable for the team's effectiveness and for Scrum being understood. The *Developers* build the increment. Scrum teams are described as self-managing, so the guide doesn't cast the Product Owner as the team's leader. The guide caps the Daily Scrum at 15 minutes and sprints at one month or less. Each sprint also includes Sprint Planning, a Sprint Review, and a Retrospective.

### Kanban

"The other major Agile approach is **Kanban**. In this methodology, individual requirements move through a **Kanban board**: a map that represents various phases of work."

**Work-in-progress (WIP) limit:** "Defines how many requirements can be in a phase on the Kanban board simultaneously."

> **Beyond the course:** An example board with WIP limits:
>
> ```text
> | Backlog        | Design (WIP 2) | Build (WIP 3)  | Test (WIP 2)   | Done          |
> |----------------|----------------|----------------|----------------|---------------|
> | Export results | Quiz builder   | Login          | Student view   | Class roster  |
> | Dark mode      | Grading rubric | Assign quiz    |                |               |
> | Email reminders|                |                |                |               |
> ```
>
> "Design" is at its limit of 2, so no new item can enter it until one moves on. WIP limits expose bottlenecks: if Test is always full, the team should help with testing rather than start more building. Unlike Scrum, Kanban has no fixed iterations. Work flows continuously, and teams track metrics such as *cycle time* (how long an item takes from start to done) and *throughput*.

### DevOps

**DevOps:** "The culture, processes, and tools that aim to integrate the goals and workflows of development and operations teams."

**DevOps culture:** "Builds trust and collaboration between developers, testers, and operations specialists."

Quantic's priority order: **"DevOps focuses on people over process, and process over tools."**

The three continuous practices:

- **Continuous integration (CI):** "Frequently merging smaller changes with the master code rather than periodically merging larger changes."
- **Continuous testing (CT):** "Running tests every time changes are made to the code and as small increments of code move from the development to the staging environment."
- **Continuous deployment (CD):** "Deploying the code to production each time it is changed in staging."

Together they automate the development → staging → production flow from Lesson 1.3, and they depend on the automated testing stressed in Lesson 1.2.

> **Beyond the course:** "CD" is ambiguous in industry. **Continuous delivery** keeps every change in a deployable state but releases to production on a human decision. **Continuous deployment**, Quantic's meaning, releases every passing change automatically. Many teams practice delivery rather than deployment.
>
> Also, "master" branches are now usually called `main`.
>
> A minimal CI workflow, as a GitHub Actions example, that runs the tests on every push and pull request:
>
> ```yaml
> name: ci
> on:
>   push:
>     branches: [main]
>   pull_request:
> jobs:
>   test:
>     runs-on: ubuntu-latest
>     steps:
>       - uses: actions/checkout@v4
>       - uses: actions/setup-python@v5
>         with:
>           python-version: "3.12"
>       - run: pip install -r requirements.txt
>       - run: pytest
> ```
>
> **MLOps** extends DevOps to machine learning. On top of code, it versions data and models, adds automated evaluation gates before promotion, and monitors deployed models for drift.

### Tooling

**Tooling**, also called the **toolchain**: "the set of tools a team uses to support and automate the activities of the SDLC."

| Tool category | Quantic's description |
| --- | --- |
| **Source control tools** | "Track individual changes made to the code and allow teams to reconstruct any version of the code they choose." |
| **Issue tracking tool** | "A database that lists every issue reported and lets the team manage them until they're resolved." |
| **Collaboration tools** | "Help the team communicate and work together on problems." |
| **CI/CT/CD tools** | "Automate the flow of code from development to staging to production." |

Sources of issue reports: help desk entries, social media, and monitoring in the app.

> **Beyond the course:** Typical examples: **Git** (hosted on GitHub or GitLab) for source control; **Jira**, GitHub Issues, or Linear for issue tracking; **Slack**, Teams, or Confluence for collaboration; **GitHub Actions**, GitLab CI, or Jenkins for CI/CT/CD.
>
> Here is what "reconstruct any version" looks like in Git:
>
> ```bash
> git log --oneline            # list the change history
> git show 3f2a9c1             # inspect one change
> git switch --detach 3f2a9c1  # check out the code exactly as it was then
> git revert 3f2a9c1           # undo that change with a new commit
> ```

### Outsourcing development

**Outsourcing** "involves hiring an outside firm—called an **outsourcing firm**—to perform some activities in the SDLC, either for specific tasks or as an ongoing responsibility."

Three engagement models:

| Model | Who defines the work | Who manages the people | What the firm provides |
| --- | --- | --- | --- |
| **Task-based** | Client identifies a deliverable | Outsourcing firm manages the effort | The finished deliverable |
| **Staff augmentation** | Client | Client, once the people are on board | Recruiting and hiring, then HR support |
| **Dedicated team** | Client | Client, day to day | People *plus* access to the firm's expertise |

Location options:

- **Onshoring:** "Selecting an outsourcing firm in the same country."
- **Offshoring:** "Selecting an outsourcing firm in a different country."
- **Nearshoring:** "Selecting an outsourcing firm in a different country that's relatively close."

This connects to Lesson 1.4: partnering with specialist firms is a mitigation for technology readiness risk. The Human Steeplechase story also shows that outsourcing does nothing for requirements risk: $50K was spent building a feature users didn't want.

> **Beyond the course:** The trade-offs in practice. Task-based contracts move delivery risk to the vendor, but they need very precise requirements, which is awkward when requirements are uncertain. Staff augmentation and dedicated teams keep control with the client and fit Agile better. Offshoring usually lowers cost but adds time-zone, language, and legal and IP complexity. Nearshoring trades some of the cost savings for working hours that overlap.

---

## Glossary

- **Agile:** "A methodology that prioritizes cross-functional teams, flexibility, and the rapid delivery of working software." Teams start the next SDLC phase once enough of the previous phase is done.
- **Application software (app):** "Software that users interact with to accomplish a task." Made up of one or more programs.
- **Backlog:** "A list of pending requirements."
- **Building phase:** "The phase in which the code is written."
- **Business analyst:** "Identifies and addresses inefficiencies to maximize the value delivered by software development processes."
- **Business case:** Assessed in planning. Key elements are a problem statement, proposed solution, customer/market analysis, estimated costs, and return on investment.
- **CI/CT/CD tools:** Tools that "automate the flow of code from development to staging to production."
- **Code review:** Reviewing code for problems. In pair programming it happens as the code is being written.
- **Coder:** "Implements the programmer's steps by writing the source code and scripts that become the application software."
- **Collaboration tools:** Tools that "help the team communicate and work together on problems."
- **Continuous deployment (CD):** "Deploying the code to production each time it is changed in staging."
- **Continuous integration (CI):** "Frequently merging smaller changes with the master code rather than periodically merging larger changes."
- **Continuous testing (CT):** "Running tests every time changes are made to the code and as small increments of code move from the development to the staging environment."
- **Cruft:** Design or coding shortcuts; "code that still works but isn't as well written or refined as it could be."
- **Daily scrum:** "A short, daily meeting to discuss progress and obstacles."
- **Dedicated team model:** The outsourcing firm provides people and access to its expertise; the team works under the client's day-to-day management.
- **Defining phase:** "The team develops the project's requirements."
- **Deploying phase:** "The team publishes the software (or rolls out changes to the software) and the system goes live."
- **Designing phase:** "The team determines the major components of the system and how those components will work together."
- **Development environment:** "Offers a space separate from users and system testers for writing code."
- **DevOps:** "The culture, processes, and tools that aim to integrate the goals and workflows of development and operations teams." Focuses on people over process, and process over tools.
- **DevOps culture:** "Builds trust and collaboration between developers, testers, and operations specialists."
- **Environment:** "A set of computers on which the system is run and tested."
- **Epic:** Key term in Lesson 1.1; Quantic's definition was not captured. Standard meaning: a large body of work (requirement) broken down into multiple user stories.
- **Hardware:** "Physical components like computers and network appliances."
- **Integration testing:** "Testing how related components integrate and work together."
- **Interest (technical debt):** Time spent working around shortcuts until they're fixed.
- **Issue tracking tool:** "A database that lists every issue reported and lets the team manage them until they're resolved."
- **Kanban:** The other major Agile approach (besides Scrum), in which individual requirements move through a Kanban board.
- **Kanban board:** "A map that represents various phases of work."
- **Maintenance phase:** "The team addresses issues with the live version of the app and identifies new requirements."
- **Nearshoring:** "Selecting an outsourcing firm in a different country that's relatively close."
- **Offshoring:** "Selecting an outsourcing firm in a different country."
- **Onshoring:** "Selecting an outsourcing firm in the same country."
- **Open-source software (OSS):** "Code that is created and maintained by a community of volunteers and is available free of charge."
- **Outsourcing:** Hiring an outside firm (an outsourcing firm) to perform some SDLC activities, either for specific tasks or as an ongoing responsibility.
- **Pair programming:** "One programmer writes code and the other reviews it as it's being written."
- **Planning phase:** "The team establishes a vision and scope for the project and assesses the feasibility and business case."
- **Principal (technical debt):** The cost of finally fixing the shortcuts.
- **Product manager:** "Analyzes the market, sets the strategy, and brings the product to market once it's complete."
- **Product owner:** "Leads the team, manages the backlog, and prioritizes the work in each sprint."
- **Production environment:** "Provides a live, stable version for users to access."
- **Program:** "A set of computer instructions for accomplishing a major task in the app." Can be custom-built or off-the-shelf.
- **Programmer:** "Determines steps the computer must take to execute programs' tasks."
- **Project:** "Carefully planned, organized work that is focused on delivering some IT-based capability to users." Has two parts: the process and the system.
- **Requirements:** "The capabilities a system must have and the conditions it must meet."
- **Requirements risk:** Uncertainty about what the system should do. Often the biggest source of risk. Mitigated through frequent, incremental deployments.
- **Schedule risk:** Uncertainty about whether the system can be delivered on time. Mitigated by accepting and managing technical debt.
- **Scope:** "Establishes the scale and estimated timeframe" of a project.
- **Scripts:** "Human-readable instructions that aren't meant to be directly translated into executable programs." Generally used to automate menial tasks.
- **Scrum:** A major Agile approach that organizes work into 1–4 week sprints.
- **Software:** "Instructions and data that hardware uses to do its processing."
- **Software developer:** "Determines how to map software requirements onto the constituent parts of application software, or programs, to determine the tasks each part must perform."
- **Software Development Life Cycle (SDLC):** "The activities that go into getting working software into the hands of users." Seven phases: planning, defining, designing, building, testing, deploying, maintaining.
- **Software engineer:** "Involved in all aspects of a system's software development, including the integration of application software with system software and hardware."
- **Source code:** "A set of instructions written in a more human-readable form than raw machine code."
- **Source control tools:** "Track individual changes made to the code and allow teams to reconstruct any version of the code they choose."
- **Sprint:** A short, 1–4 week interval of work in Scrum.
- **Staff augmentation model:** The outsourcing firm recruits and hires individuals for the client; the client manages them, and the firm provides HR support.
- **Staging environment:** "Allows for testing of the overall system with mock datasets."
- **System:** The actual capability to be delivered; includes hardware and software.
- **System engineer:** "A professional whose role extends to one or more whole projects that entail hardware, software, and project management."
- **System software:** "Serves as a direct interface to the system's hardware."
- **System testing:** "Testing how the overall system works."
- **Task-based model:** The client identifies a deliverable, and the outsourcing firm manages the effort.
- **Technical debt:** "Teams take shortcuts to save time now, which will require more time to work around and fix in the future." Term coined by Ward Cunningham. Best paid off when the cost of working around shortcuts exceeds the cost of correcting them.
- **Technology readiness risk:** Uncertainty about whether the system can be built as planned. Mitigated by waiting for tech maturity, adding resources, or addressing the riskiest parts early.
- **Testing phase:** "The team checks to see if the code works as intended." Should be automated as much as possible.
- **Tooling (toolchain):** "The set of tools a team uses to support and automate the activities of the SDLC."
- **Unit testing:** "Testing individual units of code in isolation."
- **User stories:** "High-level descriptions of things users need the system to do."
- **Vision:** "Captures [a project's] high-level goals."
- **Waterfall approach:** "Executing one phase of the SDLC completely before starting another."
- **Work-in-progress (WIP) limit:** "Defines how many requirements can be in a phase on the Kanban board simultaneously."

---

## Where Quantic differs from other sources

- **The role ladder is Quantic's own taxonomy.** System engineer → software engineer → software developer → programmer → coder is a useful teaching model of narrowing scope. In industry, "software engineer," "developer," and "programmer" are mostly used interchangeably, and "coder" is rarely a formal title.
- **Scripts vs. programs.** Quantic says scripts "aren't meant to be directly translated into executable programs." Elsewhere, the line is drawn loosely by purpose or by execution model (interpreted vs. compiled), and many interpreted-language codebases are full applications.
- **Seven SDLC phases.** Other sources use five to ten phases with different names, for example "requirements analysis" instead of "defining," or a merged "implementation" phase. Quantic's seven-phase cycle is the course's answer.
- **Open-source software.** Quantic defines OSS as volunteer-maintained and free of charge. The Open Source Initiative defines it by license terms: the freedom to use, modify, and redistribute. Much major OSS is maintained by paid corporate engineers.
- **Agile as a "methodology."** The Agile Manifesto describes values and principles, not a methodology. Scrum and Kanban are frameworks or methods that put those values into practice. Kanban comes from lean manufacturing, and its own guide frames it as a strategy for optimizing flow; not everyone classifies it as an Agile approach.
- **Product owner "leads the team."** The Scrum Guide describes self-managing teams. It makes the Product Owner accountable for the backlog and value, and it includes a Scrum Master accountability, which Quantic doesn't mention. The guide also caps the Daily Scrum at 15 minutes.
- **CD means continuous deployment only.** Quantic doesn't mention continuous *delivery*, the more widely practiced variant, in which production releases need a manual go-ahead. Quantic also says "master code"; most teams now use `main`.
- **Staging uses "mock datasets."** Many teams prefer production-like (anonymized or synthetic) data in staging, so staging results better predict production.
- **"Hiring more developers" for technology readiness risk.** Quantic presents this as helpful. It is defensible when the hires bring missing expertise, but Brooks's law warns that adding people to a *late* project usually slows it down.
- **Framing of technical debt.** Quantic presents technical debt as deliberate shortcuts taken to save time. Cunningham later said his original metaphor was mainly about shipping code that reflects the team's current, incomplete understanding, and refactoring as understanding grows; he did not mean it as permission to write poor code. Fowler's quadrant also recognizes *inadvertent* debt, which Quantic's definition leaves out.
- **The pay-off rule is a simplification.** "Pay off when the cost of working around exceeds the cost of correcting" works best as a forward-looking comparison of *expected cumulative* interest over a planning horizon against the principal. Real interest is hard to measure and can compound.

---

## Further reading

### Agile, Scrum, and Kanban

- [History: The Agile Manifesto](https://agilemanifesto.org/history.html): the origin story of the 2001 Snowbird meeting, from the official Manifesto site, which also has the four values and twelve principles.
- [The Scrum Guide](https://scrumguides.org/scrum-guide.html?lang=en): the official, short definition of Scrum's accountabilities, events, and artifacts by its creators. Use it to check the Scrum differences noted above.
- [The Kanban Guide](https://kanbanguides.org/the-kanban-guide/2020.7/): the concise official guide to Kanban practices, including WIP limits and flow metrics.

### Requirements: user stories and epics

- [User Stories With Examples and a Template (Atlassian)](https://www.atlassian.com/agile/project-management/user-stories): a practical guide to writing stories in the "As a…, I want…, so that…" format.
- [Epics, Stories, and Initiatives (Atlassian)](https://www.atlassian.com/agile/project-management/epics-stories-themes): explains how epics break down into stories. Useful for the epic key term.
- [Epics, Features and User Stories (Mountain Goat Software)](https://www.mountaingoatsoftware.com/agile/stories-epics-and-themes): Mike Cohn, a leading authority on user stories, on how these levels relate.

### Building and testing

- [On Pair Programming and other collaboration articles (martinfowler.com)](https://martinfowler.com/tags/collaboration.html): links to Birgitta Böckeler and Nina Siessegger's in-depth article on pairing styles, benefits, and challenges.
- [Testing Microservices / The Practical Test Pyramid (Ham Vocke)](https://hamvocke.com/blog/testing-microservices/): the original of Vocke's widely read test-pyramid guide; it points to the revised version on martinfowler.com. Covers unit, integration, and end-to-end testing in practice.

### CI/CD and DevOps

- [Continuous Integration (Martin Fowler)](https://martinfowler.com/articles/continuousIntegration.html): the standard reference on CI practices and why frequent small merges work.
- [Deployment Pipeline (Martin Fowler)](https://martinfowler.com/bliki/DeploymentPipeline.html): a short explanation of how code moves automatically through build, test, and deploy stages.
- [DORA: Continuous delivery capability](https://dora.dev/capabilities/continuous-delivery/): research-backed guidance from Google's DORA program on implementing continuous delivery.
- [DORA capabilities catalog](https://dora.dev/capabilities/): the full set of technical, process, and cultural capabilities that research links to software delivery performance. It puts Quantic's "people over process over tools" into practice.
- [Google SRE books](https://sre.google/books/): Google's free online books on running production systems: monitoring, incident response, and release engineering. Deep background for the deploying and maintaining phases.

### Technical debt and risk

- [Introduction to the Technical Debt Concept (Agile Alliance)](https://agilealliance.org/introduction-to-the-technical-debt-concept/): the in-depth discussion Quantic itself links, covering debt types, causes, and management.
- [Agile Alliance Technical Debt initiative](https://agilealliance.org/sources/initiatives/technical-debt/): further Agile Alliance resources on technical debt, including their debt analysis model.
- [Design Stamina Hypothesis (Martin Fowler)](https://martinfowler.com/bliki/DesignStaminaHypothesis.html): explains why skipping good design pays off only briefly before slowing a team down. This is the economics behind technical debt's "interest."
- [The disproportionate influence of early tech decisions (brandur.org)](https://brandur.org/fragments/early-tech-decisions): the developer write-up Quantic links on debt that gets "baked in" and becomes very costly to unwind.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 4 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
