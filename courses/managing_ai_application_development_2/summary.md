# Managing AI Application Development II

This course follows Leading Software Development I. It covers how modern software teams organize, ship, and staff their work. The running case is SprySoft, Inc., a company that used to work in waterfall style (developers joked it should be called "Stodgy Systems"). SprySoft is moving to Agile methods to build **Inspire**, an app that uses AI to "transform user input into artistic masterpieces." Product manager Toby champions the app, and operations lead Maria has to keep it running in production.

The course has four lessons:

| Lesson | Topic | Core question |
| --- | --- | --- |
| 1.1 | Agile Development | How do Agile, Scrum, and Kanban differ from waterfall, and why do they reduce risk? |
| 1.2 | Agile Deployment | How do DevOps culture and the CI/CT/CD processes extend Agile into testing and deployment? |
| 1.3 | Tooling | What tools make up a team's toolchain, and what does each do? |
| 1.4 | Outsourcing Development | What are the three outsourcing models, and how does a firm's location (onshore, offshore, nearshore) matter? |

The course description lists two goals: "Leverage key toolchain components to empower Agile teams and streamline development" and "Explore the risks and impacts of technical debt on long-term project success." The material captured for this guide does not cover technical debt directly, and the slide text for Lessons 1.3 and 1.4 was not captured. Those two sections are built from Quantic's course summary PDF, with additions clearly marked.

> **Beyond the course:** **Technical debt** is the future cost of rework you take on when you choose a quicker or easier solution now instead of a better one. It ties into everything here. Agile's frequent releases can pile up debt if teams cut corners to make each sprint deadline. CI and automated testing are among the main ways to keep debt visible and under control. Outsourced code often arrives with debt the client has to maintain later. Martin Fowler's "technical debt quadrant" sorts debt as deliberate or inadvertent, and as reckless or prudent. It's a useful way to decide which debt is acceptable.

---

## Lesson 1.1: Agile Development

**Lesson goals**

- Apply the Agile methodology to adapt to changing conditions.
- Describe the two main approaches to Agile: Scrum and Kanban.

### The waterfall approach

The **waterfall approach** means "executing one phase of the SDLC completely before starting another." Under waterfall, software is released only "once it was completely built according to the original plan."

Quantic's waterfall diagram shows the SDLC phases as a staircase. Each phase finishes before the next starts, and a single **full version release** comes at the end:

```text
Plan
 └► Define
     └► Design
         └► Build
             └► Test
                 └► Deploy
                     └► Maintain ──► Full version release
──────────────────────────────────────────────────► time
```

**When waterfall works.** It works well under two conditions:

1. Project requirements are **well defined and unchanging**.
2. The underlying technology is **well understood and stable**.

Quantic notes that "that's rarely the case for most projects." The course gives four reasons:

- **Stakeholders often change their minds along the way.** Quantic says this "isn't necessarily a bad thing!" Seeing part of an app often gives customers, executives, and other stakeholders new ideas about what they want it to do.
- **Developers learn new and better approaches.** This is especially common when the code breaks new technical ground. What the team planned during design may not be the best approach.
- **Technology changes.** New capabilities bring improvements, but the changes they require "can cause planning headaches."
- **User feedback may lead to changes in requirements.** Feedback on early versions usually needs to be addressed before a full release.

A common wrong answer: "Companies often use tech they don't understand." Quantic says this is "rarely the case, actually," and a risky decision when it does happen.

**Three ways a waterfall project fails (SprySoft postmortems)**

| Project | What happened | Main cause |
| --- | --- | --- |
| Grumpy Gnomes (game) | Midway through coding, developers found a better programming approach and spent six months redesigning | Changed approach to the code |
| Budget Buddy (spending tracker) | Users couldn't figure out the interface. By the time it was fixed, competitor NimbleTech had captured the market | Failure to understand user requirements |
| Decisionator | Designed for version 1.3 of Cumulus Corp's cloud data platform. When Cumulus moved to 2.0, months of code had to be rewritten | Changes to underlying technology |

### Agile

**Agile** is "a methodology that prioritizes cross-functional teams, flexibility, and the rapid delivery of working software." In Agile, the ability to **respond to change** is an integral part of the process. The opposite mindset is "stick to the plan."

**Overlapping phases.** "In an Agile approach, teams begin work on the next phase of the SDLC once enough work has been done in the previous phase to enable them to begin." For example, an Agile team starts testing as soon as there is enough code to test. It doesn't wait for the build phase to finish and then test the whole system. If the team learns something along the way, it can make changes with less rework.

A common mistake is to say Agile involves *no* rework. It means *less* rework. Revisions in later phases usually still require revisions to earlier work. The difference is that earlier phases aren't finished yet, so fewer revisions are needed.

Quantic's Agile diagram shows the same seven phases as overlapping, staggered bars. Each starts before the previous one ends, and many **incremental releases** come out of Deploy over time:

```text
Plan     ════════════════════════════════
 Define   ═══════════════════════════════
  Design   ══════════════════════════════
   Build    ═════════════════════════════
    Test     ════════════════════════════
     Deploy   ═══════════════════════════
      Maintain ══════════════════════════
               ▲    ▲    ▲    ▲    ▲    ▲   incremental releases
──────────────────────────────────────────► time
```

**Incremental release.** "Rather than waiting to release fully featured products, Agile teams release products incrementally while incorporating insights from customers as they go." Quantic names two benefits:

- **Customer input is gathered earlier.** "It's better to learn early that a feature prized by its developers is a dud with users."
- **There are more, smaller deadlines.** Waterfall encourages "big bang" releases that cram work into the end of the timeline. Incremental releases spread deadlines out and reduce stress on teams.

Quantic's "working to deadline" chart plots urgency against time. Waterfall urgency rises steeply toward its one release at the far right. Agile urgency rises gently and levels off, with five releases spread across the timeline.

Two answers Quantic marks wrong:

- "Greater demand because the initial release has all the bells and whistles." The first Agile release is *unlikely* to have every feature.
- "More stability in the requirements." The team actually *hopes* to refine, or even overhaul, the requirements based on early feedback.

**Agile as risk management.** Quantic links Agile practices to three areas of risk:

| Risk area | How Agile addresses it |
| --- | --- |
| **Technology readiness** | Short deployment intervals show early how newer technologies will work in the system, so more attention can go to the riskier parts of a project |
| **Requirements** | Getting customer input early helps the team understand what the software needs to do |
| **Schedule** | Incremental deployments get working software to market sooner and reduce the deadline pressure of a single "big bang" deployment |

**Recognizing Agile in practice (SprySoft's Inspire plan)**

| Statement | Verdict |
| --- | --- |
| "We've finalized enough of the design to begin building the web search module. We'll start on that while we continue to work on the design." | Agile. Lessons learned in web search can feed back into the design with less rework |
| "In order to effectively prioritize the requirements, we need to define each one completely. We'll do that before starting any other work." | Opposite of Agile. Focus on the most critical requirements for a first release, then use its feedback to shape the rest |
| "We'll wait to create a prototype until the user interface is completely functional and we've all tested it individually..." | Opposite of Agile |
| "As soon as the user interface is working, we'll create a prototype with some mock data. We'll then bring in a focus group to evaluate the prototype." | Agile. "Agile is all about creating opportunities to learn—the sooner the better." |

> **Beyond the course:** The *Manifesto for Agile Software Development* (2001) is the source text, and Quantic's lesson links to it through the Agile Alliance. It states four value pairs: **individuals and interactions** over processes and tools; **working software** over comprehensive documentation; **customer collaboration** over contract negotiation; **responding to change** over following a plan. Twelve principles follow. Quantic's definition (cross-functional teams, flexibility, rapid delivery of working software) condenses these. Strictly speaking, Agile is a set of values and principles. Scrum and Kanban are concrete frameworks that put them into practice.
>
> Why does Agile lower risk? Every phase transition is a chance to find out an assumption was wrong. Waterfall finds out late, after much work has been built on that assumption. Agile finds out early, while the work built on it is still small. Cost of change grows with the amount of work that depends on a mistaken decision, so learning early is cheaper.

### Scrum

Quantic presents "two main implementations of Agile." The first is **Scrum**, which "organizes workflows into short, 1-4 week intervals called **sprints**."

**The Scrum cycle as Quantic describes it**

1. **Start of sprint.** The team picks the requirements it will work on from the **backlog**, "a list of pending requirements."
2. **Every day.** The team holds the **daily scrum**, "a short, daily meeting to discuss progress and obstacles." It's also called the **daily stand-up** because it is so quick that nobody needs to sit down.
3. **End of sprint.** The team reviews what went well and what could improve for the next sprint.
4. **Next sprint.** The team plans the next sprint by choosing a new set of requirements from the backlog.

Some teams split the backlog in two. The **product backlog** is all pending requirements. The **sprint backlog** is the subset being worked on in a given sprint.

Wrong answers Quantic uses for "the list you select requirements from" are worth knowing:

- *Waterfall* is "the old school approach to the SDLC."
- The *business case* "captures the vision for the system, not its specific requirements."
- The *design* "addresses how the overall system fits together."

**Scrum roles.** "Scrum teams have clearly defined roles, including developers, testers, and a facilitator." The facilitator is called the **Scrum Master**.

- **Product owner:** "Leads the team, manages the backlog, and prioritizes the work in each sprint." Choosing requirements takes into account the company's strategy and the team's overall skills and capacity.
- What is *not* the product owner's job:
  - Writing the code. That belongs to the developers.
  - Making sure the code is error-free. That belongs to the testers.
  - Setting company-level strategy. The product owner focuses on their team, not higher-level business concerns.
- **Product manager:** "Analyzes the market, sets the strategy, and brings the product to market once it's complete."

**Product owner and product manager together.** Close communication between the two roles "ensures that higher-level business concerns inform the development team's priorities." The product manager sets strategy, and the product owner turns it into priorities for the team. Quantic marks it as a mistake to think "the entire development team has a say in setting priorities." In Quantic's Scrum, "the team itself is less involved."

### Kanban

"The other major Agile approach is **Kanban**. In this methodology, individual requirements move through a **Kanban board**: a map that represents various phases of work." When work on one phase of a requirement is complete, the requirement is **moved to the next phase**, not removed from the board.

- **Continuous flow.** "The flow between phases is continuous—there aren't intervals like there are in Scrum."
- **Work-in-progress (WIP) limit.** This "defines how many requirements can be in a phase on the Kanban board simultaneously."

**Worked example: reading WIP limits (Quantic's board)**

```text
Phase:        Define   Design   Build   Test   Deploy
Cards now:      3        3        2      2       1
WIP limit:      4        3        2      3       1
Status:        open     FULL     FULL   open    FULL
```

- **Define** (3 of 4): can take one more requirement.
- **Design** (3 of 3): full. A requirement that finishes Define has to wait before moving into Design.
- **Build** (2 of 2): full. One requirement must finish before another can come in.
- **Test** (2 of 3): has room.
- **Deploy** (1 of 1): full. The team chose to deploy only one requirement at a time.

**WIP limits let the team self-manage.** Say the blue requirement in Design is finished. It **can't** move to Build, because Build is at capacity. That tells developers to focus on finishing a requirement in the **building** phase before moving more work in. A common mistake is to point at Testing. Test still has room, so it isn't holding anything up right now. The bottleneck is wherever a full column blocks finished work behind it.

> **Beyond the course:** WIP limits work because of **Little's Law**, a result from queueing theory: *average cycle time = average WIP ÷ average throughput*. Suppose a team finishes 5 requirements a week and has 20 in progress. Each requirement takes about 4 weeks from start to finish. Cap WIP at 10 with the same throughput, and cycle time drops to about 2 weeks. Feedback arrives twice as fast and less work sits half-finished. WIP limits also create the **pull** behavior Quantic describes: idle people "swarm" the blocked column instead of starting new work. That turns a hidden bottleneck into a visible one.

### Scrum versus Kanban

The two aren't mutually exclusive. Teams can adopt whichever features of each work best for them. One mix is called **Scrumban**.

| Strength | Approach | Quantic's reasoning |
| --- | --- | --- |
| Clearly defined intervals with deliverables at the end of each make workflows more predictable | **Scrum** | "Sprints provide rhythm." They set a steady pace and clear points for review. Kanban doesn't provide this, but teams can add their own |
| Lets team members see where their effort will do the most to clear bottlenecks | **Kanban** | The board shows where work is piling up, so the team can shift effort at any time. In Scrum, reprioritization usually happens only at the start of each sprint |
| Product owners help choose requirements, so the team's effort stays aligned with business priorities | **Scrum** | The product owner and product manager work closely together. "In Kanban, the entire team participates in prioritization." |
| It doesn't assign roles or timeframes, so it adapts more flexibly to a team's existing structure | **Kanban** | "All that's required is a Kanban board, WIP limits, and a team." Scrum's defined roles bring clarity at some cost to flexibility |

> **Beyond the course:** A quick heuristic. Scrum fits product development where the team can commit to a batch of work for a few weeks and benefits from a regular rhythm of planning, review, and reflection. Kanban fits work that arrives unpredictably and needs quick handling, such as support, operations, maintenance, and ML model retraining requests. In those cases, locking scope for two weeks would hurt. Many AI teams use a hybrid: sprints for feature work and a Kanban lane for incidents and data issues.

### What the practice questions checked

- Waterfall releases software only once it is completely built to the original plan.
- Waterfall needs stable, well-defined requirements and well-understood, stable technology. Know the four reasons this is rare.
- Classifying failed projects by cause: changed coding approach, misunderstood user requirements, or changes to underlying technology.
- Agile's integral feature is the ability to respond to change. Overlapping phases mean *less* rework, not *no* rework.
- The benefits of incremental release: earlier customer input and smaller, spread-out deadlines. Not "all the bells and whistles" or "stable requirements."
- Matching Agile practices to risk areas: technology readiness, requirements, and schedule.
- Telling Agile from non-Agile team statements.
- Scrum vocabulary: sprint (1–4 weeks), backlog, daily scrum. Product owner versus developers versus testers versus product manager.
- Reading a Kanban board: which columns are full, and where the team should focus.
- Matching strengths to Scrum or Kanban.

---

## Lesson 1.2: Agile Deployment

**Lesson goals**

- Examine the ways an organization can build a healthy DevOps culture.
- Identify the benefits of DevOps processes and the tools used to implement them.
- Compare continuous integration, continuous testing, and continuous deployment.

### The dev–ops tension

Maria runs SprySoft's global data operations center, which keeps SprySoft's catalog of apps running for hundreds of thousands of customers.

Under the old waterfall approach, new software was released **infrequently**, through "big bang" releases. That gave Maria plenty of time to configure the **production** environment, "the environment where users interact with the app," and to prevent outages. Ops teams benefit when things run smoothly, so they typically value **predictability and stability**.

Agile development values fluidity and embraces change. If Maria has to deploy a new version of Inspire at the end of every two-week sprint, three things can go wrong:

- **The production environment might not be ready.** Inspire isn't the only app in her datacenter. "It's not enough to know that Inspire works—she has to make sure it won't break something else."
- **Maria might push back on the timeline.** She buys time for her team, but the company loses the benefits of Agile.
- **Dev and ops could clash,** creating tension and hurting morale. Devs say "You ops people are an impediment to progress." Ops says "All you devs care about is pushing out your latest code."

Wrong answer: frequent deployments would *reduce* ops' workload. They probably mean *more* work.

### DevOps and DevOps culture

**DevOps** is "the culture, processes, and tools that aim to integrate the goals and workflows of development and operations teams." Adopting DevOps focuses both groups on delighting customers, "who are best served when their apps are reliable and frequently updated." Ops wants reliability and dev wants frequent updates, and customers want both.

A **DevOps culture** "builds trust and collaboration between developers, testers, and operations specialists." On the lesson slide, Quantic says the culture "is founded on" that trust and collaboration.

**Ways to reinforce DevOps culture, with Quantic's real-world examples**

| Practice | Example |
| --- | --- |
| Facilitating feedback and learning | Etsy's DevOps transformation deliberately focuses on learning from failures instead of assigning blame |
| Forming cross-functional teams | JotForm built cross-functional teams to scale. Teams focus on an *outcome* (such as number of widgets in use), not a *function* (such as maintaining a user database) |
| Providing training | Target created a training environment called "the Dojo" to help teams adopt a DevOps mindset |
| Encouraging risk taking | Microsoft's One Engineering System initiative encourages teams to experiment, which motivated people to contribute to change efforts |

What *undermines* DevOps culture:

- **Enforcing boundaries between teams.** "Good fences may make good neighbors, but putting teams in silos doesn't encourage them to collaborate."
- **Punishing failure.** "Where there's punishment, the blame game is sure to follow. A DevOps culture seeks to make everyone accountable for overall success."

**DevOps or "the way we used to think"? (SprySoft breakroom)**

| Overheard | Verdict |
| --- | --- |
| "Petra over on the database team let us know that our last push put them in a time crunch. This sprint we're going to leave more time for database reconfiguration." | DevOps. Focused on the overall success of the sprint |
| "The devs justify hiring more people... by pushing more requirements through the pipeline and shortcutting testing..." | Old thinking. Adversarial. DevOps makes the team as a whole accountable |
| "Yeah, I heard about the main server crashing last night. Glad that's not my problem!" | Old thinking. On an integrated team, everyone shares responsibility |
| "The transition from staging to production is becoming a bottleneck. Let's get a team of devs, testers, and admins together to brainstorm ways to fix it." | DevOps |

**People over process, process over tools.** "DevOps focuses on people over process, and process over tools." SprySoft's main focus should therefore be **its culture and customers**. That means a culture where every team member focuses on customers' needs and the whole team is accountable for results. Pleasing executives is not the goal. Processes and tools "exist to empower employees to delight customers."

Quantic warns against the opposite extreme of saying tools "don't matter." A team *can* "do DevOps" without processes or tools, but they make getting results easier.

Quantic's diagram shows three stacked layers, with arrows showing that tools support process and process supports people:

```text
people   ← team members, focused on customers
  ▲
process  ← e.g., a Kanban board: TO DO | DOING | DONE
  ▲
tools    ← e.g., Git, Slack, Kubernetes, Jenkins, Jira, Trello
```

> **Beyond the course:** "People over process over tools" echoes the Agile Manifesto's "individuals and interactions over processes and tools." The Etsy example points to the **blameless postmortem**, which Google's SRE practice made widely known. After an incident, the write-up asks how the system allowed the failure, not who caused it. People only report problems honestly when they won't be punished for it. Without honest reports, organizations can't learn from failures. DORA (DevOps Research and Assessment) has years of survey data linking this kind of "generative" culture to better software delivery performance.

### The DevOps processes: CI, CT, CD

Background: developers typically copy the code they want to change from the shared **master code** and edit the copy. They then merge the edited section back into the master code, overwriting the original.

**Continuous integration (CI)** is "frequently merging smaller changes with the master code rather than periodically merging larger changes." Quantic calls CI "key to making DevOps work."

**Why CI helps.** Amani and Nino are working on Inspire features at the same time. If each writes lots of code before integrating, their changes are more likely to conflict. If they integrate small changes often, two simultaneous small changes are less likely to touch the same code. Any conflicts that do occur are easier to resolve because the changes are smaller.

**Continuous testing (CT).** In-house testing consists of **unit, integration, and system** tests, preferably **automated**. Running these tests "every time changes are made to the code and as small increments of code move from the development to the staging environment" is continuous testing.

Two common mistakes:

- Listing beta tests as in-house tests. Beta testing happens with actual users, so it isn't in-house. A/B tests, focus groups, and market tests aren't in-house tests either.
- Preferring manual tests. "Manual tests take time that could be better spent on development."

**Continuous deployment (CD).** CT builds confidence that the code in **staging** is ready for production. CD "acts on that confidence" by "deploying the code to production each time it is changed in staging." Ideally deployment is automatic, as soon as the code **passes its system tests**, not when it merely "seems ready to go."

**Continuous delivery (Quantic's footnote).** Whether code can deploy automatically depends on whether formal **user-acceptance testing** is required before release. If it is, "moving the code to acceptance testing in frequent increments is called *continuous delivery*."

The pipeline as Quantic frames it:

```text
development ──CI: small, frequent merges──► master code
     │
     └──CT: automated unit / integration / system tests on every change──► staging
                                                                             │
           CD: deploy to production each time staging changes ◄─────────────┘
           (or continuous delivery: push to user-acceptance testing first)
```

**What each process buys you**

| Process | Benefit |
| --- | --- |
| Continuous integration | Makes it easier to reconcile conflicting changes to the code |
| Continuous testing | Improves confidence that the code is ready to go live |
| Continuous deployment | Gets code published quickly so changes reach users faster. Faster delivery means faster feedback, and "the more they learn, the better they can make the product!" |

**Why Maria is happy.** Agile deployment keeps each change **small**, so the risk of problems moving code from development to staging, or from staging to production, is **reduced**. "In a CI/CT/CD pipeline, the goal is to keep the difference between the code in each environment as small as possible." As Quantic puts it: "If you change 10 lines of code, there's generally less risk of a problem than if you had changed 10,000."

**Misconceptions Maria corrects for the C-suite**

| Claim | Verdict |
| --- | --- |
| "We can adopt DevOps simply by buying the tools we need for CI, CT, and CD, right?" | Misconception. DevOps needs a culture of trust and processes focused on delivering reliable software quickly. "Culture and processes are fundamental." |
| "Smaller changes are easier to reconcile and have less risk of breaking the system than bigger changes, right?" | Correct |
| "Won't following a DevOps approach increase siloing between departments?" | Misconception. "DevOps aims to break down silos." |
| "Getting changes out to users more quickly will result in more feedback, which will help us make our products even better!" | Correct |

> **Beyond the course:** A minimal CI loop in Git shows what "small, frequent merges" looks like day to day:
>
> ```bash
> git switch main && git pull              # start from the latest shared code
> git switch -c fix-brush-size             # short-lived branch for one small change
> # ...edit a few files, run tests locally...
> git commit -am "Clamp brush size to 1-64px"
> git fetch origin && git rebase origin/main   # pick up teammates' changes early
> git push -u origin fix-brush-size        # open a pull request; CI runs tests
> # merge the same day; delete the branch
> ```
>
> Here is an illustrative pipeline definition (GitHub Actions syntax) that puts CI, CT, and CD together. Every push runs the tests. Only a push to `main` that passes them is deployed:
>
> ```yaml
> name: pipeline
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
>       - run: pytest            # unit + integration tests
>   deploy:
>     needs: test                # deploy only if tests pass
>     if: github.ref == 'refs/heads/main' && github.event_name == 'push'
>     runs-on: ubuntu-latest
>     steps:
>       - uses: actions/checkout@v4
>       - run: ./scripts/deploy.sh production
> ```
>
> Swap the `deploy` job for a manual approval gate and you have continuous *delivery* in the common industry sense. For AI applications, pipelines often add model-evaluation steps alongside code tests, such as accuracy thresholds and regression checks on a fixed evaluation set. That's because a code change can pass every unit test and still make model behavior worse.

### What the practice questions checked

- Waterfall means infrequent releases. Production is where users interact with the app. Ops values predictability and stability.
- The consequences of asking ops to deploy every sprint without DevOps: production not ready, pushback and delays, dev–ops conflict. Not "less ops work."
- Practices that reinforce DevOps culture (feedback and learning, cross-functional teams, training, risk taking) versus ones that undermine it (silos, punishing failure).
- Classifying statements as DevOps or "the way we used to think."
- "People over process, process over tools": the focus is culture and customers, and processes and tools exist to empower employees to delight customers.
- Recognizing CI (small, frequent merges) in a timeline diagram.
- In-house tests are unit, integration, and system tests, preferably automated.
- CT builds confidence in *staging*. CD deploys once code *passes its system tests*.
- Matching CI, CT, and CD to their benefits.
- Small changes reduce risk. DevOps isn't bought with tools, and it reduces silos.

---

## Lesson 1.3: Tooling

**Lesson goal**

- Explain the various tools that make up a toolchain and how they support an Agile team.

The slide text for this lesson was not captured. The definitions below come from Quantic's course summary. The lesson's review prompts asked learners to explain "the main purpose of source control tools in DevOps" and "the main purpose of CI/CT/CD tools."

### The toolchain

**Tooling**, or the **toolchain**, "is the set of tools a team uses to support and automate the activities of the SDLC." Quantic names four categories:

| Tool category | Quantic's definition | Purpose in one line |
| --- | --- | --- |
| **Source control tools** | "Track individual changes made to the code and allow teams to reconstruct any version of the code they choose." | History and recoverability of every change; the foundation for CI |
| **Issue tracking tool** | "A database that lists every issue reported and lets the team manage them until they're resolved." | One record of every reported problem from intake to resolution |
| **Collaboration tools** | "Help the team communicate and work together on problems." | Communication across dev, test, and ops |
| **CI/CT/CD tools** | "Automate the flow of code from development to staging to production." | Run the pipeline from Lesson 1.2 without manual hand-offs |

**Sources of issue reports.** Quantic lists three channels that feed the issue tracker:

- Help desk entries
- Social media
- Monitoring in the app

Remember Lesson 1.2's rule: tools support process, and process supports people. A toolchain doesn't create a DevOps culture by itself.

> **Beyond the course:** Quantic's DevOps diagram in Lesson 1.2 shows six tool logos. Here is how they map to the categories above, plus other widely used tools:
>
> | Category | Tools in Quantic's diagram | Other common examples |
> | --- | --- | --- |
> | Source control | Git | GitHub, GitLab, Bitbucket (hosting for Git repositories) |
> | Issue tracking / Agile boards | Jira, Trello | Linear, GitHub Issues, Azure Boards |
> | Collaboration | Slack | Microsoft Teams, Confluence, Notion |
> | CI/CT/CD | Jenkins | GitHub Actions, GitLab CI, CircleCI, Argo CD |
> | Deployment and runtime | Kubernetes | Docker, Terraform, cloud-managed services |
>
> Kubernetes doesn't fit neatly into Quantic's four categories. It is a container orchestration platform: it runs and scales the deployed application, which is often what a CD tool deploys *to*.
>
> The three issue sources fit an engineering view of observability. Help desk and social media are signals users report. In-app monitoring is a signal the system reports. That includes error tracking such as Sentry, metrics and alerting such as Prometheus and Grafana, and logs. Mature teams route automated alerts straight into the issue tracker, so the problem gets recorded before a user complains. For AI apps, monitoring should also watch model-specific signals such as output quality, drift in input data, latency, and cost per request.
>
> Source control is the base of the toolchain because every other tool keys off it. CI triggers on commits, issues link to commits and pull requests, and deployments are tagged to specific versions. "Reconstruct any version of the code" is what makes rollback, auditing, and debugging ("which change broke this?", via `git bisect`) possible.

### What the practice questions checked

The practice questions for this lesson were not captured. The lesson objective and review prompts focus on these points:

- What each toolchain category does, especially source control (tracking changes and reconstructing any version) and CI/CT/CD tools (automating the flow from development to staging to production).
- Where issue reports come from: help desk, social media, and in-app monitoring.

---

## Lesson 1.4: Outsourcing Development

**Lesson goals**

- Evaluate the three main outsourcing models.
- Apply common strategies for reducing the difficulties of outsourcing.

The slide text for this lesson was not captured. The definitions below come from Quantic's course summary. The lesson's closing review prompt asked: "Can you explain the main difference between staff augmentation and dedicated team models?"

### Outsourcing and the three models

**Outsourcing** "involves hiring an outside firm—called an **outsourcing firm**—to perform some activities in the SDLC, either for specific tasks or as an ongoing responsibility."

- **Task-based model:** "The client identifies a deliverable for the task or project and the outsourcing firm manages the effort."
- **Staff augmentation model:** "The outsourcing firm recruits and hires individuals on behalf of the client. Once they're on board, the client manages them and the outsourcing firm provides HR support."
- **Dedicated team model:** "The outsourcing firm provides both people and access to the firm's expertise, and their team works under the client's day-to-day management."

**Comparing the models**

| | Task-based | Staff augmentation | Dedicated team |
| --- | --- | --- | --- |
| What the client specifies | A deliverable | The individuals it needs | The team it needs |
| Who manages the work day to day | Outsourcing firm | Client | Client |
| What the firm provides | The finished effort | Recruiting, hiring, HR support | People plus access to the firm's expertise |

**Staff augmentation versus dedicated team.** In both, the client runs day-to-day work. The difference is what the firm supplies. Staff augmentation supplies *individuals*, whom the firm recruits and supports on HR. A dedicated team supplies a *team backed by the firm's broader expertise*.

### Where the firm is located

- **Onshoring:** "Selecting an outsourcing firm in the same country."
- **Offshoring:** "Selecting an outsourcing firm in a different country."
- **Nearshoring:** "Selecting an outsourcing firm in a different country that's relatively close."

By these definitions, nearshoring is a special case of offshoring: abroad, but nearby.

> **Beyond the course:** These are typical trade-offs. They are general industry patterns, not Quantic's claims.
>
> | Model | Best when | Main risk |
> | --- | --- | --- |
> | Task-based | Scope is well defined and stable (a waterfall-like project), or the work is self-contained | Scope changes become contract changes. Client has less visibility and knowledge stays with the vendor |
> | Staff augmentation | You have strong internal management and process and just need more capacity or a specific skill | You carry the management burden. Augmented staff may leave and take context with them |
> | Dedicated team | You want long-term capacity plus outside expertise (e.g., an ML specialty you lack) and will integrate the team into your Agile process | Higher cost and commitment. Integration effort is needed |
>
> Location trade-offs: onshore offers the easiest communication and legal environment but usually the highest cost. Offshore usually offers the lowest cost, at the price of time-zone, language, cultural, and legal or data-protection friction. Nearshore is a compromise, with overlapping working hours and often lower cost than onshore.
>
> The lesson's second goal, reducing the difficulties of outsourcing, wasn't captured. Commonly recommended strategies include:
>
> - Start with a small pilot project before a large commitment.
> - Write clear contracts: deliverables, acceptance criteria, intellectual property ownership, security and data-handling terms, and exit provisions.
> - Set a communication rhythm and guarantee some overlapping working hours.
> - Bring the vendor into your own process: the same backlog, issue tracker, source control, CI pipeline, and "definition of done."
> - Measure outcomes such as working software and defect rates, not hours billed.
> - Plan knowledge transfer so the client can maintain the system after the engagement. This guards against inheriting technical debt nobody understands.
> - For AI work, watch training-data access and privacy closely, especially across borders.

### What the practice questions checked

The practice questions for this lesson were not captured. The objectives and review prompt focus on these points:

- Telling the task-based, staff augmentation, and dedicated team models apart, especially who manages the work and what the firm provides.
- Onshoring versus offshoring versus nearshoring.
- Strategies for reducing outsourcing difficulties.

---

## Glossary

- **Agile:** A methodology that prioritizes cross-functional teams, flexibility, and the rapid delivery of working software. Teams start the next SDLC phase once enough work is done in the previous one, and they release incrementally.
- **Backlog:** A list of pending requirements. Some teams split it into a **product backlog** (all pending requirements) and a **sprint backlog** (those being worked on in the current sprint).
- **CI/CT/CD tools:** Tools that automate the flow of code from development to staging to production.
- **Collaboration tools:** Tools that help the team communicate and work together on problems.
- **Continuous delivery:** Per Quantic's footnote, moving code to formal user-acceptance testing in frequent increments. Used when acceptance testing prevents automatic deployment to production.
- **Continuous deployment (CD):** Deploying the code to production each time it is changed in staging. Ideally this happens automatically once the code passes its system tests.
- **Continuous integration (CI):** Frequently merging smaller changes with the master code rather than periodically merging larger changes.
- **Continuous testing (CT):** Running tests (unit, integration, and system, preferably automated) every time the code changes and as small increments of code move from development to staging.
- **Daily scrum:** A short, daily meeting to discuss progress and obstacles. Also called the daily stand-up.
- **Dedicated team model:** An outsourcing model where the firm provides both people and access to its expertise, and the team works under the client's day-to-day management.
- **DevOps:** The culture, processes, and tools that aim to integrate the goals and workflows of development and operations teams. It focuses on people over process, and process over tools.
- **DevOps culture:** A culture that builds trust and collaboration between developers, testers, and operations specialists. It is reinforced by feedback and learning, cross-functional teams, training, and encouraging risk taking.
- **Issue tracking tool:** A database that lists every reported issue and lets the team manage them until they're resolved. Reports come from help desk entries, social media, and in-app monitoring.
- **Kanban:** An Agile approach where individual requirements move continuously through a Kanban board, with no fixed intervals, and work is governed by WIP limits.
- **Kanban board:** A map that represents the phases of work (for example, Define, Design, Build, Test, Deploy). Requirements move to the next phase as each phase is completed.
- **Nearshoring:** Selecting an outsourcing firm in a different country that's relatively close.
- **Offshoring:** Selecting an outsourcing firm in a different country.
- **Onshoring:** Selecting an outsourcing firm in the same country.
- **Outsourcing:** Hiring an outside firm to perform some SDLC activities, either for specific tasks or as an ongoing responsibility.
- **Outsourcing firm:** The outside firm hired to perform outsourced SDLC activities.
- **Product manager:** Analyzes the market, sets the strategy, and brings the product to market once it's complete.
- **Product owner:** Leads the team, manages the backlog, and prioritizes the work in each sprint, guided by the product manager's strategy.
- **Production environment:** The environment where users interact with the app.
- **Scrum:** An Agile approach that organizes work into short, 1–4 week sprints, with defined roles (developers, testers, a facilitator called the Scrum Master, and a product owner).
- **Scrum Master:** The facilitator role on a Scrum team.
- **Scrumban:** A combination of Scrum and Kanban practices.
- **Source control tools:** Tools that track individual changes made to the code and let teams reconstruct any version of the code they choose.
- **Sprint:** A short, 1–4 week interval of work in Scrum.
- **Staff augmentation model:** An outsourcing model where the firm recruits and hires individuals for the client. The client manages them, and the firm provides HR support.
- **Task-based model:** An outsourcing model where the client identifies a deliverable for the task or project and the outsourcing firm manages the effort.
- **Tooling (toolchain):** The set of tools a team uses to support and automate SDLC activities.
- **Waterfall approach:** Executing one phase of the SDLC completely before starting another, with a single full-version release at the end.
- **Work-in-progress (WIP) limit:** The maximum number of requirements that can be in one phase of the Kanban board at the same time.

---

## Where Quantic differs from other sources

- **Agile as "a methodology."** Most sources, including the Agile Manifesto, describe Agile as a set of values and principles. Scrum, Kanban, XP, and others are the frameworks or methods that put it into practice.
- **"Two main implementations."** Quantic presents Scrum and Kanban as *the* two main approaches. Other common ones include Extreme Programming (XP), Lean software development, and scaled frameworks such as SAFe. The Kanban Method comes from Lean and the Toyota Production System, and its practitioners often describe it as a change-management method rather than an Agile framework.
- **Scrum roles.** Quantic lists "developers, testers, and a facilitator" and says the product owner "leads the team." The current Scrum Guide (2020) defines three accountabilities: Product Owner, Scrum Master, and Developers. It has no separate tester role, since everyone who builds the increment is a Developer. The Product Owner is accountable for maximizing product value and managing the Product Backlog, not for leading the team. The team is self-managing.
- **Sprint length and events.** Quantic says 1–4 weeks. The Scrum Guide says "one month or less." Quantic's description of the end of a sprint (review what went well, then plan the next sprint) combines three distinct Scrum events: the Sprint Review (inspecting the increment with stakeholders), the Sprint Retrospective (improving how the team works), and Sprint Planning. The Scrum Guide also limits the Daily Scrum to 15 minutes, and it is an event for the Developers.
- **Prioritization in Kanban.** Quantic says that in Kanban "the entire team participates in prioritization" and that Kanban assigns no roles. The official Kanban Method describes optional roles such as Service Request Manager, who handles prioritization and replenishment, and Service Delivery Manager. Many real Kanban teams also have a product owner deciding priorities.
- **The meaning of "CD."** Quantic uses CD for *continuous deployment* and defines *continuous delivery* as frequently moving code into user-acceptance testing. In most industry usage (Humble and Farley, Fowler, Atlassian), continuous delivery means every change is kept *releasable* and can go to production with a manual approval. Continuous deployment removes that manual step. "CD" in job postings and tooling usually means continuous delivery or covers both.
- **CI without tests.** Quantic defines CI as frequent merging only and treats testing as a separate practice (CT). In Fowler's widely cited definition, CI *includes* an automated build and self-testing code on every integration, at least daily. "Continuous testing" is a less standard term. Many sources fold it into CI/CD.
- **"Master code."** Quantic's term for the shared codebase. Current practice usually says the *main* branch or *trunk*. Git and most hosting platforms now default to `main`.
- **Waterfall.** Quantic presents waterfall as strictly sequential. Winston Royce's 1970 paper, often cited as its origin, actually criticized the purely sequential model and recommended iteration and feedback.
- **"Onshoring."** Quantic uses it to mean picking a same-country outsourcing firm, what many sources call "onshore outsourcing." Elsewhere, "onshoring" or "reshoring" often means bringing previously offshored work back home. "Offshoring" can also mean moving a company's *own* operations abroad (a captive center) without any outside firm.
- **Product owner versus product manager.** Quantic treats these as separate roles. In many companies, especially smaller ones, one person does both.

---

## Further reading

**Agile foundations**

- [History: The Agile Manifesto](https://agilemanifesto.org/history.html): The original 2001 source behind every Agile framework, with the story of how the manifesto was written.
- [Agile Alliance: Agile 101](https://agilealliance.org/agile101/): The Agile Alliance's beginner hub of articles and glossary terms; the course links to Agile Alliance material.
- [PMI: Moving to Agile in a Waterfall World](https://www.pmi.org/learning/library/moving-agile-waterfall-world-5986): The Kroger case study the course links to, on adopting Agile inside a waterfall organization.

**Scrum**

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html): The official, short definition of Scrum's accountabilities, events, and artifacts. Use it to calibrate Quantic's simplified version.

**Kanban and flow**

- [The Official Guide to the Kanban Method (Kanban University)](https://kanban.university/kanban-guide/): The authoritative description of Kanban principles and practices, including its optional roles.
- [Atlassian: Working with WIP limits for kanban](https://www.atlassian.com/agile/kanban/wip-limits): Practical advice on setting and adjusting WIP limits.
- [Atlassian: What is a kanban board?](https://www.atlassian.com/agile/kanban/boards): Board anatomy and column design with examples.

**CI/CT/CD**

- [Martin Fowler: Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html): The standard reference on CI practices, including why self-testing builds and daily integration matter.
- [Atlassian: Continuous integration vs. delivery vs. deployment](https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment): A clear comparison of the terms in their common industry meanings. Useful next to Quantic's definitions.
- [Martin Fowler: Continuous Delivery (book page)](https://martinfowler.com/books/continuousDelivery.html): Introduces Humble and Farley's book, the foundational text on deployment pipelines.
- [Martin Fowler: Software Delivery Guide](https://martinfowler.com/delivery.html): A curated index of articles on delivery practices, from CI to deployment strategies.

**DevOps culture and measurement**

- [DORA: DevOps capabilities](https://dora.dev/devops-capabilities/): Research-backed catalog of the technical, process, and cultural capabilities that drive delivery performance.
- [DORA: Continuous delivery capability](https://dora.dev/capabilities/continuous-delivery/): How DORA defines and measures continuous delivery, and how to improve it.
- [Google SRE Book: Postmortem Culture](https://sre.google/sre-book/postmortem-culture/): How to run blameless postmortems, the practical form of Quantic's "learning from failures instead of fixing blame."
- [Network World: How Etsy makes DevOps work](https://www.networkworld.com/article/935852/how-etsy-makes-devops-work.html): The Etsy case the course cites, on culture and the tooling that supports it.

**Tooling**

- [Git: Learn (Pro Git book)](https://git-scm.com/learn): Free official access to *Pro Git*, the best single resource on the most common source control tool.

**Technical debt**

- [PMI Disciplined Agile: Technical Debt](https://www.pmi.org/disciplined-agile/agile/technicaldebt): Defines technical debt, summarizes Fowler's technical debt quadrant, and covers strategies for managing it.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 4 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
