# User-Centered Design

This course teaches how to work out what users and other stakeholders need from software and turn those needs into a design that has been tested. It follows one running case. Your firm, **Appex**, is hired by a national parks service to build a hiking app. Over the course you:

1. Learn the human-computer interaction (HCI) ideas behind usable interfaces (Lesson 1.1).
2. Gather and prioritize stakeholder needs, and capture them in supporting documents: mission statements, brand identity boards, user types, and user personas (Lesson 1.2).
3. Turn those needs into Agile work items: epics, user stories, and subtasks (Lesson 1.3).
4. Learn what good UX design requires (usability, accessibility, ethics) and map a user journey (Lesson 1.4).
5. Wireframe and prototype that journey in Figma (Lesson 1.5).
6. Build a design system so that the parks service's other apps match the hiking app (Lesson 1.6).
7. Plan usability studies to check that the design works for real users (Lesson 1.7).

Quantic's summary PDF groups the material into a sequence of sections: HCI, UX design, stakeholder needs and supporting documents, Agile user stories, wireframing and prototyping, design systems, and usability studies. The lesson order is slightly different: UX design (1.4) comes after user stories (1.3).

---

## Lesson 1.1: Human Computer Interaction

**Lesson goals:** survey the core ideas of HCI and why usability matters so much for web apps, and see how certain human qualities affect app design.

### HCI and the user-app dialogue

- **Human-Computer Interaction (HCI):** "A research domain in part focused on developing design principles that ensure apps are intuitive and engaging for users."
- HCI treats users' interactions with apps as **dialogues**, "two-way exchanges—in which users' experiences take priority." The user gives input, the app gives **output** for the user to read and respond to, and the exchange continues. One lesson visual labels a phone's response to its user as "output."
- **Usability** is central to web apps. Quantic defines it as "How effectively, efficiently, and satisfactorily products can complete the tasks they're intended for."

### Gestalt theory

- **Gestalt theory:** "People usually perceive wholes before parts, and patterns before the particulars they comprise. This has implications for how intuitive and engaging users will find a given app."
- The lesson shows this with dot-grid figures: rows of dots with a gap, dots in two colors, dots with a rectangle around some of them, dots in a wave, a ring of arrows forming a cycle, and overlapping circles that read as a crescent. In each figure, viewers see a group or shape first and the individual dots second.

> **Beyond the course:** The dot grids match the standard Gestalt principles that interface designers use:
>
> - **Proximity:** items close together read as a group. This is why spacing alone can group form fields.
> - **Similarity:** items with the same color, shape, or size read as related. This is why all primary buttons share one style.
> - **Common region (enclosure):** items inside a shared border read as a group. Cards and panels rely on this.
> - **Continuity:** the eye follows lines and curves, so aligned elements read as a sequence.
> - **Closure:** the mind fills in missing parts, so an incomplete outline still reads as a whole shape. Many logos and icons depend on this.
> - **Figure-ground:** we separate a foreground object from its background. Modals and overlays depend on this.
>
> In engineering terms, Gestalt principles explain why consistent spacing tokens and consistent component styling matter. Users take in layout structure before they read any content.

### Human characteristics that make design hard

Quantic names four main human characteristics that "make it difficult to design apps that every user will find maximally usable":

- **Inconsistency**
- **Diversity**
- **Cognitive limits**
- **A predisposition to seek patterns**

The lesson's review prompt asks you to explain **cognitive load** in app design. This is the mental effort an interface demands from a user, and the "cognitive limits" item above is the reason it matters.

> **Beyond the course:** Brief notes on each characteristic:
>
> - **Inconsistency:** one person behaves differently depending on context, such as being tired, distracted, or on a phone in bright sun. Design for the worst realistic conditions, not the best.
> - **Diversity:** users differ in skill, language, culture, ability, and device. No single "average user" exists, which is why the course uses several personas.
> - **Cognitive limits:** working memory holds only a few chunks at a time. Classic research suggests about 7±2 items, and more recent estimates are closer to 4. Each extra choice, unfamiliar label, or item the user must remember across screens adds to **cognitive load**. Ways to reduce it include showing options rather than making users recall them, chunking information, using progressive disclosure, and choosing sensible defaults.
> - **Pattern-seeking:** users bring expectations from every other app they have used. Jakob Nielsen's "Jakob's Law" puts it this way: users spend most of their time on *other* sites, so they expect yours to work the same way. Breaking a convention costs the user effort, even when your version is cleverer.

### Familiar iconography and design vocabulary

- "Well-designed apps leverage users' prior experiences by using familiar iconography." The lesson opens with Egyptian hieroglyphs and closes with the same hieroglyphs overlaid with modern UI icons: settings gear, home, printer, pencil, cart, pause, Wi-Fi, search, add user, and warning. The point is that icons work as a shared pictorial language.
- A lesson chart shows the trade-off in an app's **design vocabulary** over time:
  - The red curve, "revisions to design vocabulary," starts high and drops steeply. Early on, the vocabulary can be revised freely.
  - The blue curve, "risk of alienating fluent users," starts low and rises steeply. As users become fluent in the vocabulary, changing it puts them at risk of being alienated.
  - The curves cross. Past that point, revising the vocabulary costs more than it gains.

> **Beyond the course:** Engineers know this trade-off from API versioning. A public API's names and behaviors are cheap to change before release and expensive afterward, because clients depend on them. UI conventions such as icon meanings, gesture mappings, and menu locations act like a public API for users' muscle memory. Settle them early and change them deliberately, with migration aids such as tooltips and "what's new" tours, once users depend on them.

> **Beyond the course:** Two classic HCI ideas that help with everything later in the course:
>
> - **Don Norman's gulfs.** The *gulf of execution* is the gap between what users want to do and the actions the interface offers. The *gulf of evaluation* is the gap between what the system did and what users can perceive about it. Good design narrows both, which fits HCI's "dialogue" framing closely.
> - **ISO 9241-11** defines usability as the extent to which specified users can achieve specified goals with *effectiveness, efficiency, and satisfaction* in a specified context of use. Quantic's definition uses the same three adverbs.

### What the practice questions checked

No practice questions were captured for this lesson. The lesson's review prompt checks:

- That you can explain what **cognitive load** means in app design and why cognitive limits make design harder.

---

## Lesson 1.2: Stakeholder Needs and Supporting Documents

**Lesson goals:** create supporting documents that guide and inspire design, recognize all stakeholders' needs and judge which ones are high priority, and produce accurate user personas through needs elicitation.

**Scenario:** the parks service hires Appex to build a hiking app. Before designing anything, you create *supporting documents*. The lesson compares them to "lodestars," the bright stars navigators steered by before compasses and GPS existed.

### Supporting documents evolve

- The documents that guide the design "must incorporate input from the client, users, and other stakeholders with a vested interest." A repeated cycle diagram links **Client → Users → Other Stakeholders** in a continuous loop.
- Stakeholder needs don't all surface at once, and some conflict or change. Supporting documents therefore **gradually evolve** over time. Quantic's feedback: "Like compasses, supporting documents point design in the right direction without prescribing a specific path. That means they're iterative, leaving room for needs to become clearer over the course of a project."
- Common mistake: assuming the documents should **radically change**. They should change radically "Only if a problem indicates they absolutely must!" Supporting documents "facilitate agreement on design priorities," so stakeholders should "incrementally negotiate them toward consensus."
- Quantic notes that modern LLMs can help elicit, analyze, and document stakeholder requirements. The lesson links to the University of Toronto Schwartz Reisman Institute for AI-assisted requirements engineering.

### Step 1: The client's goals and the mission statement

Every client wants the app to encourage specific users to behave in specific ways, so you start by working with the client to define their goals.

- **Mission statement:** "A formal summary of a development project's goals that focuses on desired user experiences and behaviors, and avoids specifying features of the final product." (summary PDF)
- Good mission statements:
  1. **Focus on desired user experiences and behaviors.** Correct example: "encourage hikers to explore more trails." Wrong example: "increase profits from trail admissions," which is about how the client benefits, not what users experience or do.
  2. **Avoid specifying features of the final product.** Correct example: "facilitate social media engagement." Wrong example: "integrate TrailGPS® software." Quantic's feedback says this is "far too specific," because it limits a goal like "enable hikers to track their progress" to a single solution.

The lesson compares two draft mission statements:

```text
A. "Our mission is to encourage more people to hike more of the parks
    service's trails, help conserve them, and share their positive
    hiking experiences."

B. "Our mission is to use appealing imagery, visitor reviews, and in-app
    coupons to boost proceeds from admissions to our hiking trails."
```

**A is correct.** It contains "at least three goals here for what the app will encourage users to do." B specifies features (in-app coupons) and focuses on the client's experience (higher admissions proceeds).

### Step 2: The client's brand and the brand identity board

- A client's **brand** is "the values and attributes they aim to be publicly identified with." The right way to fulfil the mission also has to fit the brand.
- Research the brand by analyzing the client's **aesthetic, messaging, and media presence**, not their internal memos or financial documents. Then **formally define the brand in collaboration with the client**. Collaboration matters here because "the client may struggle to articulate their values or identify their most valuable attributes."
- **Brand guidelines** are standards a client may already have for how their content is presented visually, such as color palettes and fonts.
- An **internal client** is an in-house person or group you design for, and you probably understand their brand better from the start. An **external client** is outside your organization. Quantic says the steps in this course are the same whether the client is internal, external, or yourself.
- **Brand identity board:** "A stakeholder assessment tool for charting client values and attributes across multiple dimensions." The example uses five dimensions. Five isn't required, but more can be hard to manage and fewer may not give enough information.

The parks service's board, combining Quantic's examples with the correct practice answers:

| Dimension | Guiding question | Entries |
| --- | --- | --- |
| **Offering** | What are their products and services? | expert guidance for exploration; *safe and easy access to natural wonders* |
| **Approach** | How do they provide products and services? | via detailed signage and print literature; via conservation; *via visitor's guides and information centers* |
| **Skill** | What are they good at? | first-hand expertise in regional flora and fauna; encouraging stewardship; *finding routes through the wilderness* |
| **Mission** | What outcomes do they value? | tradition; education; exploration; *conservation* |
| **Qualities** | What is their community like? | outdoorsy; spirited; competent; reliable; *enthusiastic* |

Common mistakes from the practice feedback:

- **Offering:** "clean restrooms and well stocked rest stops" is wrong. These make the offering more attractive, but they aren't what the client is trying to sell.
- **Approach:** "by attracting more hikers to their parks" is wrong. "This is a goal, not an approach."
- **Skill:** "developing web apps for park visitors" is wrong. "That's why they've hired Appex."
- **Mission:** "experienced educators" is wrong. Education is already listed as a valued outcome, and educators are people, not outcomes.
- **Qualities:** "disorganized" is wrong. The board charts values and attributes the client *wants* to be associated with.

### Step 3: Other stakeholders and their priority

The full list of stakeholders can be long, so **focus on high-priority stakeholders first**: tell them about the project and get their input. Quantic names four high-priority groups:

| High-priority group | Parks-app example | Why they matter (Quantic's feedback) |
| --- | --- | --- |
| Groups that will **contribute directly** to the app | Appex's dev team; tech specialists at the parks service | The app must integrate with the client's technical capabilities, and the builders know best what is feasible. |
| Groups **in contact with prospective users** | Visitor support at the parks service; user analysts at Appex | The app's users don't exist yet, and these people already talk to park visitors and to users of similar apps. |
| Groups **responsible for messaging** about the app | Marketing and brand strategists at the parks service | They shape how the app, and the client through it, is perceived, and they know how to fit the app to the existing brand. |
| Groups with **other initiatives impacted** by the app | Operations leads who manage trail conservation programs | Probably the best source on which trails to promote and which are overused. |

Common mistake: thinking only people who build the product are high-priority. People who integrate it with ongoing initiatives, market it, or communicate with its prospective users are high-priority too.

#### Prioritizing stakeholder needs

Prioritizing needs involves "a lot of collaboration, consultation, and negotiation." Practices Quantic marks as **on track**:

- **Question proposed needs.** For example, a stakeholder says "enable hikers to track their progress." Ask why it matters, what it will accomplish, and whether better ways exist to reach the same outcome. "Some great ideas may not be essential to the success of the app."
- **Document the timetable concretely.** Once stakeholders agree to a timetable in principle, write down which stakeholders need what, and by when.
- **Vet and refine needs with all high-priority stakeholders together.** Spend hours or days on prerequisites, timetables, and workload to rule out bottlenecks. Also establish **clearly defined success criteria**: "measurable indicators that stakeholders can use to ensure needs are being met."

Marked **off course**:

- Recording needs that amount to the same thing as separate items "to be as granular as possible." First **consolidate** the needs to remove redundancy, which makes sorting and prioritizing more efficient.

> **Beyond the course:** Two lightweight tools for prioritizing, common in product work:
>
> - **Power/interest grid** (Mendelow): plot stakeholders by influence and by interest. Manage high-power, high-interest people closely, keep high-power, low-interest people satisfied, keep low-power, high-interest people informed, and monitor the rest. Quantic's four "high-priority" groups mostly fall in the high-interest half.
> - **MoSCoW** (Must, Should, Could, Won't-this-time): a quick way to label consolidated needs during the vetting meeting. It pairs naturally with the persona fields "We must provide…" and "We must never…" described below.

### Step 4: Users, through needs elicitation

Users are the hiking app's "most influential stakeholders." Quantic says: "The mission depends on the *client's* goals, but your ability to accomplish those goals depends on how well you elicit *users'* needs."

- **Needs elicitation:** "The process of systematically uncovering prospective users and hypothesizing what they'd need from the final product for it to be successful."
- Information from users must be *elicited*, or drawn out, rather than simply collected, because users:
  - may struggle to state their needs clearly and accurately;
  - may not know what they would need from such an app;
  - may lack the motivation or incentive to share information.
- Wrong reason: "They may be very tech savvy, so have few needs worth mentioning." A user needing less from the app doesn't make their needs harder to collect.
- Needs elicitation is **not** only for new products. It also applies when you redesign or update an app that already has active users.
- **Major needs elicitation methods:** "interviews, direct observation, surveys, focus groups, expert feedback, and longitudinal studies." Which methods you choose depends on what you need to know and on the project's constraints.

> **Beyond the course:** Brief notes on each method:
>
> | Method | Good for | Watch out for |
> | --- | --- | --- |
> | Interviews | Depth, motivations, the "why" | Small samples; leading questions |
> | Direct observation (contextual inquiry) | What people actually *do*, which often differs from what they say | Observer effect; time cost |
> | Surveys | Breadth and quantifying patterns | Shallow answers; bias from question wording |
> | Focus groups | Reactions to concepts; group vocabulary | Groupthink; dominant voices |
> | Expert feedback | Domain knowledge (e.g., park rangers); heuristic review | Experts aren't typical users |
> | Longitudinal studies (diary studies) | Behavior over weeks or months; how habits form | Participants drop out; slow |
>
> A good rule is to pair an attitudinal method (what people say, as in surveys and interviews) with a behavioral one (what people do, as in observation and analytics).

### Step 5: User types

Elicitation tends to produce too much detail about individual users to understand or design for. You therefore sort all the significant traits you observed into **user types**: "Categories that represent substantial chunks of the final product's prospective user base."

One technique is to plot traits on a **coordinate plane**. Each axis is a **continuum** observed during elicitation, meaning "a spectrum where the difference from one increment to the next may be hard to perceive, but the ends represent distinct characteristics."

Hiking-app example: the vertical axis is motivation, running from **Competition** ("Hikes to challenge themselves or others") to **Fun** ("Hikes casually for recreation"). The horizontal axis is skill, running from **Novice** ("Low hiking skill") to **Expert** ("High hiking skill"). Each quadrant is labeled with a user type:

```text
                    Competition
                         |
     "Thrill Seeker"     |      "Pro"
   (novice, competitive) | (expert, competitive)
Novice ------------------+------------------ Expert
     "Dabbler"           |  "Weekend Warrior"
   (novice, fun)         |  (expert, fun)
                         |
                        Fun
```

- Skilled hikers who hike only for fun are **"Weekend Warriors."**
- To fill a quadrant, you **plot all the traits unique to prospective users of that type**, and continue until every significant trait is sorted.
- Common mistake: plotting the *names of prospective users*. "This exercise is for sorting prospective users' traits, not prospective users themselves."

### Step 6: User personas

User types can still be too abstract to design for. **User personas** let stakeholders "sketch out users' needs by empathizing with realistic, cohesive personalities."

- **User personas:** "Hypothetical profiles of prospective users, each based on the traits that have been sorted into a user type."
- Quantic compares them to fictional social-media profiles. They are imaginary, "but firmly grounded in traits uncovered by empirical user research (needs elicitation) and sorted into the user type it represents." They propose backgrounds, personalities, goals, and frustrations.
- **Every persona in a project should use the same format** so personas can be compared. All the personas in this lesson share one format on purpose.

**Persona format** used in the course:

| Field | Content |
| --- | --- |
| Name and Type | e.g., Carl Watts, Type: "Dabbler" |
| Photo | A realistic image that matches the persona's context |
| Personal quote | One sentence in the persona's own voice |
| Demographics | Age, Occupation, Status, Location |
| Key Goals | What they want from hiking or the app |
| Key Behaviors | Habits and frustrations |
| We must provide... | Requirements the app must meet for this persona |
| We must never... | Things the app must avoid for this persona |
| Motivations | Three motivations shown as bars of relative strength |
| Technology | Bars for tech **Ability** and tech **Appeal** |
| Environment | A photo of their everyday setting (e.g., office, home office) |

The three example personas from the course:

```text
Trish Davis — Type: "Pro"
"I hike to escape work and social life and challenge my body.
 An app might distract from that."
Age 26 | DevOps | Single | Silicon Valley, CA
Key Goals:      documenting feats; finding new trails; solo exploration;
                minimal app interaction
Key Behaviors:  bores with apps quickly; wants reliably challenging hikes
Must provide:   benchmark tracking; easy feature identification;
                easy trail comparison
Must never:     rely on too much text; overwhelm with choices
Motivations:    Escape (full) > Challenge (mostly) > Info (~1/3)
Technology:     Ability (mostly full), Appeal (~1/4)
Environment:    busy office
```

```text
Carl Watts — Type: "Dabbler"
"I take my kids to wilderness parks for vacation. It gets them outdoors
 and gives us time together, but it can be hard for me to keep up."
Age 57 | Teacher | Married (w/children) | Plano, TX
Key Goals:      easy, family hikes; avoiding danger; expert referrals;
                photo opportunities
Key Behaviors:  frustration with complex navigation;
                attracted to impressive vistas
Must provide:   directions to landmarks; trail safety ratings;
                trail guide contact/support
Must never:     require an account to access basic information
Motivations:    Family time (nearly full) > Planning (most) > Learning (~1/2)
Technology:     Ability (~1/4), Appeal (~1/2)
Environment:    home office
```

```text
Susie Chan — Type: "Thrill Seeker"   (completed in the practice exercise)
"I rarely hike, so it doesn't take much to challenge me. That's why I go—
 to push myself and see awesome scenery."
Age 18 | Student | Single | Miami, FL
Photo:          young woman outdoors with backpack and camera
                (NOT a businesswoman in a blazer)
Key Goals:      challenging hikes; brushes with danger; photo ops;
                unfamiliar experiences
Key Behaviors:  frustration with routine; attraction to impressive vistas;
                social media sharing
Must provide:   landmark indicators; trail difficulty ratings
                (the card also shows: safety checklists)
Must never:     require too much planning to get started
Motivations:    Excitement > Sight-seeing > Boredom
Technology:     Ability (~1/4), Appeal (~1/2)
```

How the Susie exercise was reasoned, according to the feedback:

- **Photo:** "Do 18-year-old thrill seekers (or anyone else) hike in their professional attire?"
- **Quote:** "I hike to experience peace and quiet in nature, not to take risks" is wrong because it doesn't sound like a thrill seeker.
- **Goals:** the correct set "align with Susie's personal quote." The distractor (safe hikes, expert guidance, avoiding danger) fits Carl, not Susie.
- **Behaviors:** "uses web apps for complex tasks" is wrong because nothing in her profile supports it.
- **Must provide:** "exit routes; trail safety guidelines" is wrong. The parks service should probably offer these, but they aren't especially important *to Susie*.
- **Must never:** "require an account to access basic info" is wrong for Susie. It suits another persona (Carl), and nothing suggests Susie would object to making an account.
- **Motivations:** Excitement, Sight-seeing, and Boredom (the urge to escape it) fit a low-skill, challenge-driven user. Socializing, Exercise, and Learning don't.

The general lesson: **every field of a persona should be consistent with the others and with the user type's position on the axes.**

> **Beyond the course:** Personas are criticized when they are made up, based on demographics alone, or never used. The course guards against the first two by deriving personas from elicited traits and user-type quadrants. To guard against the third, link every user story to a named persona (Lesson 1.3) and test with participants who match the personas (Lesson 1.7). A related tool is the **jobs-to-be-done** framing: "When [situation], I want to [motivation], so I can [outcome]." It focuses on the situation rather than the person, and it can complement personas.

### What the practice questions checked

- Supporting documents **gradually evolve** through negotiation. They change radically only when a problem forces it.
- A good mission statement focuses on **user experiences and behaviors** and avoids **specific features** (A versus B).
- The brand is researched through **aesthetic, messaging, and media presence**, then defined **in collaboration** with the client.
- Filling each brand identity board dimension correctly, and spotting distractors that are goals, enhancements, people, or unwanted traits.
- Matching the **four high-priority stakeholder groups** to real people.
- Prioritization practice: question proposed needs, document timetables, **consolidate redundant needs**, vet with high-priority stakeholders, and set success criteria.
- Why user needs must be **elicited** rather than simply collected.
- Labeling quadrants ("Weekend Warriors") and plotting **traits, not people**.
- Completing a persona whose fields fit together, and using **one format for all personas**.
- Needs elicitation also applies to **redesigns of existing apps**.

---

## Lesson 1.3: Agile User Stories

**Lesson goals:** distinguish between epics, user stories, and subtasks, and create user stories while understanding their role in Agile development.

### From personas to Agile

The lesson begins with Carl's persona, the input for writing user stories, and with images of users who are delighted and users who are frustrated. A lesson diagram shows a sequential, cascading process: **Plan → Define → Design → Build → Test → Deploy → Maintain** along a time axis, with **incremental releases** marked after Deploy and Maintain.

- **Cross-functional teams:** in Agile, "people with different expertise work incrementally toward a common goal." (This is a key term in Lesson 1.4 as well.)
- "The Agile Scrum design methodology divides the execution of design and development work into differently sized units for allocation to **sprints**."
- A backlog diagram shows six epics waiting in a **Backlog** column beside empty **Sprint 1, Sprint 2, Sprint 3** boxes. Work moves from the backlog into sprints.

> **Beyond the course:** The cascade diagram is the classic **waterfall** model. Each phase finishes before the next begins, so users see working software only near the end and late discoveries are expensive. **Agile** methods instead deliver in short iterations. In **Scrum**, these are *sprints*, usually 1–4 weeks long, and each one produces a usable increment that can be reviewed with stakeholders. The supporting documents from Lesson 1.2 evolve over time for the same reason: Agile expects understanding to grow.

### The units of Agile Scrum

| Unit | Quantic's definition |
| --- | --- |
| **Epics** | "The largest units, which are brief and generic descriptions of large sets of tasks to be completed. They're frequently confined to the backlog until it's time to allocate portions of them to sprints." |
| **User stories** | "Informal descriptions of a user's goal regarding an app feature, written from that user's perspective." |
| **Subtasks** | "The smallest units, which are the individual steps that must be taken to complete a user story." |

The hierarchy diagram:

```text
                        epic
        ┌────────────────┼────────────────┐
   user story 1     user story 2     user story 3
    subtask 1        subtask 1        subtask 1
    subtask 2        subtask 2        subtask 2
                                      subtask 3
```

### Writing user stories

A user story is "typically expressed via a concise statement like this":

```text
As [BLANK], I need [BLANK], so that [BLANK].
```

Quantic's examples, written for the hiking app's user types:

```text
User Story 1: As a pro, I need difficulty indicators, so that I can pick
              routes that challenge me.

User Story 2: As a thrill seeker, I need to log routes I've hiked before,
              so that I can always have a new experience.
```

The first blank names the **user type or persona**, the second the **need**, and the third the **benefit or goal**. Personas provide all three. Carl's Key Goals, Key Behaviors, "We must provide…" list, and Motivations are the raw material for his stories.

### INVEST and acceptance criteria

- "Great user stories adhere to the **INVEST** criteria. That is, they're **independent, negotiable, valuable, estimable, small, and testable**."
- **Acceptance criteria:** "The minimum testable conditions that must be met for a user story to be considered complete."

> **Beyond the course:** What each INVEST letter means in practice (the acronym comes from Bill Wake, 2003):
>
> - **Independent:** the story can be built and released without waiting on another story, so the team can reorder the backlog freely.
> - **Negotiable:** the story is a placeholder for a conversation, not a contract, and the details are worked out together.
> - **Valuable:** it delivers value to a user or customer. "Set up the database" is a task, not a story.
> - **Estimable:** the team understands it well enough to size it.
> - **Small:** it fits comfortably within one sprint.
> - **Testable:** you can write acceptance criteria that clearly pass or fail.
>
> Ron Jeffries' "**3 Cs**" describe the same idea: a story is a **Card** (the one-line statement), a **Conversation** (the discussion that fills in details), and a **Confirmation** (the acceptance criteria).

> **Beyond the course:** A worked example from Carl's persona, from epic to subtasks.
>
> ```text
> Epic: Trail safety information
>
> User story: As a dabbler, I need trail safety ratings, so that I can
>             choose hikes that are safe for my kids.
>
> Subtasks:
>   1. Define the safety-rating scale with park operations staff
>   2. Add rating field to the trail data model and API
>   3. Design the rating badge (style guide + UI kit)
>   4. Show the badge on trail list and trail detail screens
>   5. Allow filtering trails by safety rating
> ```
>
> Acceptance criteria are often written as Given/When/Then scenarios. These can be run as automated tests in tools such as Cucumber:
>
> ```gherkin
> Feature: Trail safety ratings
>
>   Scenario: Safety rating is visible without an account
>     Given I am not signed in
>     When I open the trail list for a park
>     Then every trail shows a safety rating
>
>   Scenario: Filter to family-safe trails
>     Given I am viewing a park's trails
>     When I filter by safety rating "Easy / family-friendly"
>     Then only trails with that rating are listed
> ```
>
> The first scenario carries Carl's "We must never require an account to access basic information" straight into a testable condition.

### What the practice questions checked

No practice questions were captured for this lesson. The review prompts check that you can:

- Explain **why user personas are created** during design: they ground user stories in realistic users.
- State what **INVEST** stands for: independent, negotiable, valuable, estimable, small, testable.
- Tell epics, user stories, and subtasks apart by size and purpose, and write stories in the "As…, I need…, so that…" format.

---

## Lesson 1.4: User Experience Design

**Lesson goals:** compare the main criteria of great UX design, and develop a user journey to guide the design process.

### UX and its three priorities

**User experience (UX)** "refers to everything that users think and feel about interacting with a product." To make sure those thoughts and feelings are positive, UX design prioritizes three things:

- **Usability:** "How effectively, efficiently, and satisfactorily products can complete the tasks they're intended for."
- **Accessibility:** "Usability for people with cognitive or physical impairments."
- **Ethics:** "Ensuring that 1) diverse users are represented, respected, and served by the product regardless of their personal characteristics and 2) that all users are clearly informed of their choices, empowered to make them, and are guided only through choices they want to make."

Related terms:

- **Pain point:** "Anywhere users might perceive an app as unusable, inaccessible, or unethical." Pain points therefore map directly to the three priorities.
- **Curb-cut effect:** "occurs when enhancing a product's accessibility makes it more usable for everyone." The lesson illustrates it with a photo of curbing and paving.
- **Cross-functional team:** people with different expertise working incrementally toward a common goal. UX work relies on designers, developers, researchers, and stakeholders working together.

> **Beyond the course:** The curb-cut effect is named after the ramps cut into sidewalk curbs. Disability activists in Berkeley, California pushed for them in the early 1970s. Ramps meant for wheelchair users turned out to help people with strollers, luggage, bikes, and delivery carts. Software examples: captions (built for deaf users, used by everyone in noisy or quiet places), keyboard shortcuts, high-contrast modes (useful in bright sunlight, which matters for a hiking app), and clear plain-language labels.

> **Beyond the course:** For engineers, accessibility usually means meeting **WCAG** (the Web Content Accessibility Guidelines) from the W3C, organized under four principles (POUR):
>
> - **Perceivable:** text alternatives for images, captions, and enough color contrast. Normal text needs at least 4.5:1 at level AA.
> - **Operable:** everything works with a keyboard, users have enough time, and touch targets are large enough.
> - **Understandable:** predictable behavior, clear labels, and helpful error messages.
> - **Robust:** semantic HTML and correct ARIA, so assistive technologies can interpret the page.
>
> Most products aim for WCAG 2.x level **AA**, which is also the level many accessibility laws reference.

> **Beyond the course:** The second half of Quantic's ethics definition ("guided only through choices they want to make") is aimed at **deceptive patterns**, also called dark patterns. Examples include pre-checked consent boxes, "confirmshaming" opt-outs ("No thanks, I don't like saving money"), subscriptions that are easy to start and hard to cancel, and hidden costs. These are increasingly regulated, for example under the EU's GDPR and Digital Services Act and by US FTC enforcement. An ethical design makes the choice the user would want the easy one.

### User journeys and decision points

- **User journeys:** "Paths that users may take through an app to achieve a goal."
- "Anywhere users must interact with the app to complete a step is called a **decision point** or **touch point**, and that's where users are most likely to need help with the interface."
- A lesson diagram shows five steps as arrows in a row, with a **Decision Point** between each step and the next. The fifth, final step is an octagon (a stop sign) with no decision point after it.

The hiking app's first user journey, built in this lesson and wireframed in Lesson 1.5:

```text
1. Open the app to the home screen.
        ↓
2. Select the "Find a trail" feature.
        ↓
3. Select a park from a list of parks.
        ↓
4. Rank or filter that park's trails by difficulty.
        ↓
5. Browse matching trails.
```

This journey serves the user story "As a pro, I need difficulty indicators…" from Lesson 1.3.

The lesson shows real interfaces at decision points:

- **Basecamp's "Create a new project"** form. It gives example names ("Home page redesign" or "Marketing ideas") and reassures users: "You can add or remove clients or companies from a project at any time, so don't worry if you aren't sure right now."
- **Amazon's cart icon** with an item-count badge.
- **Google search results** with sitelinks under the main result.
- **GoFundMe's "Reset Your Password"** page, with one prominent action and a "Here by mistake? Go back" escape link.
- **Quantic's social media profile**, and **Netflix** on a laptop.

> **Beyond the course:** What these examples do well at their decision points, described in Nielsen's usability-heuristic terms:
>
> - **Basecamp:** example names reduce the effort of a blank field (*recognition rather than recall*). The reassurance makes the decision feel low-risk (*user control and freedom*).
> - **Amazon:** the badge shows the cart's state at a glance (*visibility of system status*).
> - **Google sitelinks:** they offer shortcuts to the most likely next steps (*flexibility and efficiency of use*).
> - **GoFundMe:** one primary action, plus "Go back" as an *emergency exit* for users who arrived by mistake.
>
> When reviewing your own journey, ask at each decision point: Does the user know what to do here? Can they see what happened? Can they undo it?

### What the practice questions checked

No practice questions were captured for this lesson. The review prompts check that you can:

- Define an **epic** (review of Lesson 1.3).
- Explain what makes UX design **ethical**: diverse users represented, respected, and served; users clearly informed and empowered; users guided only through choices they want to make.
- Compare usability, accessibility, and ethics, and define pain points, the curb-cut effect, user journeys, and decision or touch points.

---

## Lesson 1.5: Wireframing and Prototyping with Figma

**Lesson goals:** explore the differences between wireframes and prototypes, and use Figma to wireframe and prototype your first user journey.

### Designing across devices

- **Graceful degradation:** "Designing the most fully featured, resource-intensive version first, and then strategically removing features to reduce performance requirements for less capable devices." The lesson diagram goes from desktop to tablet to phone.
- **Progressive enhancement:** "Designing from the smallest-to-largest or least-to-most powerful devices. Smaller devices have more constraints, so this approach encourages focus on an app's core features from the start." The diagram goes from phone to tablet to desktop.

> **Beyond the course:** In CSS, progressive enhancement in the device sense is usually written **mobile-first**: base styles target the smallest screen, and `min-width` media queries add layout for larger screens. (Lesson 1.6 calls these screen widths *break points*.)
>
> ```css
> /* Base: phone — single stacked column */
> .trail-list { display: grid; grid-template-columns: 1fr; gap: 16px; }
>
> /* Tablet and up: two trails side by side */
> @media (min-width: 600px) {
>   .trail-list { grid-template-columns: repeat(2, 1fr); }
> }
>
> /* Desktop and up: four across */
> @media (min-width: 1024px) {
>   .trail-list { grid-template-columns: repeat(4, 1fr); }
> }
> ```
>
> The broader web-development meaning of progressive enhancement also covers capabilities, not just screen size. Start with content and core features that work in any browser, for example a plain HTML form that submits to the server. Then add CSS and JavaScript enhancements where the browser supports them.

### Wireframes and prototypes

- **Wireframes:** "The first deliverables a design team produces, or scale representations of the structure and layout of an app's interface."
- **Grayscale:** "A range of grays from white to black." Wireframes are usually grayscale. Lesson 1.6 also refers to wireframes as grayscale and prototypes as color.
- **Prototypes:** "Scale representations that demonstrate the functionality of an app's interface."
- **Fidelity:** "How close a prototype is to the final product."
- "Prototypes are usually **low-fidelity (lo-fi)** early on and then become **high-fidelity (hi-fi)** over multiple sprints."

The key difference: **wireframes show structure and layout; prototypes show functionality**, meaning what happens when you tap something.

The lesson's wireframe conventions:

- A **gray box with an X** across it is an image placeholder.
- **Horizontal lines** are text placeholders.
- A **rectangle with a magnifying glass** is a search bar.

> **Beyond the course:** Why grayscale and low fidelity come first: color, imagery, and polished copy draw stakeholder feedback toward aesthetics ("I don't like that green") when the open questions are about structure and flow. Low-fidelity work is also cheap to throw away, and that fits Agile iteration. Paper sketches are an even lower-fidelity step that many teams use before Figma.

### The Figma workflow

The lesson builds the hiking app's journey in Figma, a browser-based design tool. Only the steps that teach something lasting are listed here:

1. **Create a design file** (e.g., "User Journey 1" in an "Appex Hiking App" project). The Design tab holds visual properties, and the Prototype tab holds interactions.
2. **Build a placeholder from primitives.** Draw a rectangle, give it a 2 px black (`000000`) stroke set to *Inside*, add two diagonal lines, then select the three layers and choose **Group selection (⌘G)**. Complex assets are groups of simpler ones, which Lesson 1.6 develops into a full idea.
3. **Create frames** at a device size, here **iPhone SE (320 × 568)**. Make one frame per journey step and give them systematic names: **UJ1-S1 … UJ1-S5**, meaning User Journey 1, Steps 1–5.
4. **Reuse a community UI kit.** Open the "Mobile Wireframe UI Kit" from the Figma Community, which has Android, iOS, and Generic pages, and copy elements from it. Examples include a full-width primary button, a toggle, a gear, a hamburger menu, a search title bar, and a three-option segmented control. Kit assets follow a **naming convention**, for example `iOS / button / full-width / primary / SF` or `iOS / segment-control / 3-options / SF`.
5. **Lay out the five screens:**
   - **UJ1-S1 splash screen:** image placeholder and text lines.
   - **UJ1-S2 home page:** search, a "Carousel of image links to Parks Service news," body text, and a 2×2 grid of buttons. "Find a trail" (green, 135 × 135) is the primary action, next to Option buttons 2–4.
   - **UJ1-S3 choose a park:** a list of parks ("Park name/location 1"…).
   - **UJ1-S4 filter trail criteria:** toggles for "Show easy/medium/hard trails" and a **Submit** button.
   - **UJ1-S5 browse matching trails:** trail cards with a thumbnail, text, and icons. Back and home buttons let users leave the flow.
6. **Prototype.** In the Prototype tab, drag a connection from the "Find a trail" button on UJ1-S2 to UJ1-S3, and so on through the journey. Figma creates a **flow** ("Flow 1") with a starting point. For screens taller than the device, set **Scroll behavior → Overflow → Vertical**. Press **Play** to run the prototype as a user would.

> **Beyond the course:** Figma maps closely onto front-end code. A **frame** behaves like a container element. **Auto layout** works much like CSS flexbox. **Components** and **variants** are Figma's reusable symbols with states. **Dev Mode** shows CSS-like values and measurements for each element. Naming frames and layers systematically (as with `UJ1-S3`) makes handoff easier and lets you trace a screen back to its journey step and user story.

### What the practice questions checked

No practice questions were captured for this lesson. The review prompts check that you can:

- Explain what a **user journey** is (review of Lesson 1.4).
- Explain the difference between **graceful degradation** (largest or most powerful version first, then remove features) and **progressive enhancement** (smallest or least powerful first, then add features, which keeps the focus on core features).
- Tell wireframes (structure and layout, grayscale) apart from prototypes (functionality), and describe how fidelity changes over sprints.

---

## Lesson 1.6: Design Systems

**Lesson goals:** learn the benefits of design systems and what they contain, map how design assets are organized and related, and apply best practices for building a design system that is thorough, scalable, and intuitive.

**Scenario:** the parks service wants its other apps updated to match the new hiking app. You and Tilo, as the team's **UX engineers** ("usually front-end developers with significant training or experience in design"), build the design system that makes this possible.

### What a design system is and why it matters

- Quantic's framing of how apps get their interface: "None of the buttons, drop-downs, icons, or other design assets that make up an app's interface live in its codebase. Rather, its codebase pulls those assets from one or more repositories for users to interact with." The illustration shows a phone saying "I need to display the 'submit' button" next to an **asset repo**.
- **Design system:** "A library of reusable assets that can be assembled in different ways, according to predetermined standards, to build any number of apps with consistent UX."
- **Without** a design system, the parks service's apps were built by different teams at different times. Each app likely pulls assets from **its own repository**, and the suite's look and feel is likely **inconsistent from app to app**. The lesson shows six "button" styles that differ in color, shape, capitalization, and font weight. "Without a cohesive library of assets and standards for implementing them, different teams can interpret design guidelines *very* differently over time."
- **With** a design system, app 1, app 2, and app 3 all draw on one shared design-system repo. The assets are cohesive "Both visually and functionally… Each instance of a particular type of object (e.g., a drop-down menu) looks like it belongs and behaves like the others do."
- Benefits of consistent UX that matter **to users**:
  - **Easier navigation across apps.** Users learn faster when an app is consistent from task to task and follows patterns they have seen before.
  - **Better brand recognition.** For example, Google apps are easy to spot because the whole suite remixes the same basic colors and shapes.
- Benefits that matter to the **organization** rather than users: shorter production cycles and easier maintenance. You change an asset once in one repo and the change reaches every app that uses it.
- Design systems can become outdated or dysfunctional too. However, "updating or adjusting assets across a whole suite of apps is easier with a design system in place."
- Shared assets alone are not enough. The lesson shows three mockups of a Quantic lesson built from the same assets. The one that looks least like Quantic puts a small image beside narrow text. Quantic's convention is that "text boxes and images are always stacked with standard spacing," and that the green, all-caps "continue" button always sits at the bottom. **A design system also needs standards for how assets are assembled.**
- Quantic links Brad Frost's post on how AI is being used to enhance design-system work.

### The five nested asset categories

A design system breaks its assets into **five nested categories** and governs how basic assets are assembled into more elaborate ones. Quantic compares them to matryoshka dolls: "The smaller shells must be assembled correctly to fit inside the larger ones, and the doll's structure becomes more complex overall as more shells are added."

From smallest to largest:

| Category | Quantic's definition |
| --- | --- |
| **Elements** | "Items which can't be broken down any further without losing definition. They include buttons, search bars, and toggles." |
| **Components** | "Groups of elements that function as a unit." |
| **Modules** | "Groups of components that form a distinct section of an app's interface." |
| **Templates** | "Lay out modules to show how content will be structured for users." |
| **Pages** | "Live instances of templates with content in place." |

```text
pages ⊃ templates ⊃ modules ⊃ components ⊃ elements
```

The "atomic" analogy comes from **Brad Frost**, whose book *Atomic Design* was a central resource for the lesson. Elements, "like atomic elements," cannot be broken down further without losing their definition.

**Instapic example** (an Instagram-like app), built up layer by layer:

- **Elements:** icons (profile, like, comment, share, save, search, camera, home), text such as "username," "XXXX likes," and "#like," the "Instapic" logotype, and a 200 × 260 image placeholder.
- **Components:** a header bar (back arrow, logotype, refresh), a bottom navigation bar, a post header (avatar, username, "..." menu), an action row, and a caption block.
- **Modules:** the post as a whole.
- **Template:** the screen layout with empty fields. "A template may simply consist of the same module repeated over and over, like the posts you scroll through on Instagram."
- **Page:** the template filled with content. For example, jess1986's post: "had fun hiking today!", 54,270 likes, #hiking #trailboss #outdoors.

#### Classifying assets: Quantic's rulings

These rulings, from the practice feedback, define how Quantic draws the lines:

| Asset | Quantic's category | Reasoning |
| --- | --- | --- |
| Toggle | **Element** | Removing the green gives you its "off" state, but removing anything else makes it unrecognizable as a toggle. |
| Search bar (rectangle + magnifying glass) | **Element** | "The magnifying glass makes this rectangle recognizable as a search bar. They go together." Without it, it's just a rectangle. |
| Like counter ("10,758 Likes") | **Element** | Neither "10,758" nor "Likes" alone is recognizable as a likes counter. |
| Taskbar (five icons on a black bar) | **Component** | Made of five icon elements and the rectangle they sit in. |
| "Option button 2" on UJ1-S2 | **Element** | A big button, but it can't be broken down further and still be a button. It isn't a whole section of the interface either. All four buttons together might be a module. |
| Carousel on UJ1-S2 | **Element** | The position dots are what make it a swipeable carousel rather than a single image. Remove them and it is just an image. (Quantic calls this one "tricky.") |
| Filter group with three toggles on UJ1-S4 | **Component** | Includes a border that marks its contents as a set. The repeated instances below would hold toggles for other categories. |
| Park-list menu on UJ1-S3 | **Module** | A whole section of the interface, reusable elsewhere to list different items. Only one section is highlighted, so it isn't a template. |
| Layout of UJ1-S5 | **Template** | "Templates show content's structure, while pages show structured content." No representative content is filled in, so it isn't a page. |
| A submit button | **Element** | "About as basic as it gets!" |
| Submit button + username and password fields | **Component** | Three elements working as a unit to authenticate users. |
| Section showing the user's profile info and login status | **Module** | Often fixed in one position and occupies its own section. |
| A model of a profile page's **content** | **Page** | Pages display representative content. |
| A model of the profile page's **structure** | **Template** | Templates have no representative content, only empty components or fields. |

### Administrative components of a design system

| Administrative component | Quantic's definition |
| --- | --- |
| **Style guide** | "Repository of fundamental visual standards for color, shape, size, and typography." Also called brand guides, design guides, or graphics standards manuals. |
| **UI kit** | "File for storing all elements." A design file for referencing all the system's elements in all their states. |
| **Pattern library** | "Repository of standards for assembling components and larger assets." |
| **Grids** | "Sets of parallel or intersecting lines that, overlayed on the app's UI, help designers and engineers lay out its components consistently." |
| **Break points** | "The pixel widths at which the interface should switch from one grid and its corresponding template to another." |

#### Style guide

- The style guide governs how **elements look**. Every asset is ultimately made of elements, so writing the style guide **first** "will provide standards for the system's more elaborate assets by default." Quantic's feedback adds: "Not all that are necessary, but a lot of them."
- Common mistake: thinking the style guide removes the need to standardize larger assets. Those standards belong in the **pattern library**.
- For the parks service, start by **deriving standards from what has already been designed for the hiking app**, then expand and refine them for elements the other apps need. Starting from scratch means unnecessary rework, and it is risky because the client already likes the hiking app's designs.
- The style guide's four visual standards, with the lesson's examples:
  - **Color:** documented as **swatches**. "A swatch is a set of approved variants of a color for use in different situations." There is one swatch per main color in the palette, each containing tints and shades. The example is Google's palette: `4285F4`, `DB4437`, `F4B400`, and `0F9D58`, each with two lighter tints.
  - **Size:** "All of a system's elements are typically sized in proportion (%) to a fixed reference point." Examples: Facebook's "Find Us" badge is sized against its logo (logo divisions of 25% / 50% / 25%, with a 25% gap), and Facebook's emoji picker uses a heart at 75% and other emoji at 50%. Standard proportions prevent mistakes such as a mis-scaled Submit button.
  - **Shape:** "approved composition principles, expressed in plain language with examples," governing how elements combine color and shape. These are most visible in icons. The example, adapted from Google's Visual Assets Guidelines: "Use a minimalist approach, simplifying wherever possible." A plain line globe is approved and a busy globe with a pin, shadow, and background is rejected.
  - **Typography:** besides pixel width and height, this covers **typeface** (e.g., Helvetica, Arial), **weight** (boldness), and **color** by role (body text versus headers, links, captions, and so on). The example spec:

```text
Headings                     Helvetica Bold (100%, default)  ALL CAPS     35092C
Subheadings and Navigation   Helvetica Regular (75%)         Title Case   35092C
Body Text, etc.              Helvetica Light (50%)           Sentence case
                             35092C (body), 4D7AFF (links), FAF6F0 (interactives)
```

- Elements are **not** fixed forever. "Elements can be styled and restyled however and whenever the system's stakeholders like." Stakeholders decide when a refresh is due.

#### UI kit

- Once the style guide is in place, illustrate **each element in each of its possible states** and store them in the **UI kit**. Even a simple toggle has at least two states, "on" and "off." There can be more if appearance differs by operating system, or between wireframes (grayscale) and prototypes (color). Quantic links an interactive checklist of important element states (designsystemchecklist.com).
- **Designers** mainly use the UI kit for **images of the element to use in wireframes**. **Developers** mainly use it for **the element's labels or tags to use in code**.
- Tags such as `iOS / toggle / on / SF` and `iOS / toggle / off / SF` suggest how the assets would be indexed in an asset repo: "in a subdirectory of /iOS with filenames like 'toggle-on-SF' and 'toggle-off-SF.'" The tags also fix the shared vocabulary. The element is called a "toggle," "both verbally and in code," and never a "switch" or anything else.
- Common mistake: believing the UI kit standardizes spacing and alignment of components in modules and templates. That is the pattern library's job. "A UI kit provides exemplars of a system's elements for designers and standardizes their tags or labels for devs."

#### Pattern library

- "In UX lingo, a **pattern** is a repeatable solution to a typical design problem." Example problem: "Displaying all of a page's content at once could be too much for users." Many components solve it, but "a design system will usually approve its own versions of just a few." Quantic points to ui-patterns.com (Navigation → Content patterns) and IBM's **Carbon** design system as a model of documentation.
- The pattern library holds standards for **components**, and also how components are **assembled into modules and templates**. Much of this uses **grids** to communicate spacing and alignment.
- The pattern library also designates the **break points**.

#### Grids

- Columns-only grids have long been standard. **Modular grids** (columns plus rows) and **hierarchical grids** are catching on.
- A grid's parts are **columns**, **gutters** (the spaces between columns), and **margins** (the space at the outer edges). The example is a typical **12-column desktop grid**.
- **Components in a column grid must sit on a whole number of columns.** A 12-column grid allows these layouts:
  - **2 × 6**: two components side by side, each **6** columns wide.
  - **3 × 4**: three components, each **4** columns wide.
  - **4 × 3**: four components, each **3** columns wide.
- Notation: in "3 × 4," the first number is how many components fit side by side and the second is **how many columns wide each one is**. A common mistake is answering "2, 3, or 4" instead of "6, 4, or 3."
- The grid "implies that 6-column components can scale down to 4 or even 3 columns to accommodate smaller screens. The fixed 20 px gutters will keep their spacing and alignment consistent at whichever size."
- The example grid's measurements: columns are **65 px**, gutters **20 px**, and the 12-column span is **1000 px**. A 75 px measurement is also labeled at the left edge of the diagram.

> **Beyond the course:** Worked example of the grid arithmetic. With *n* columns of width *c* and gutters *g* between them, the total width is *n·c + (n−1)·g*.
>
> ```text
> Full 12-column span:  12×65 + 11×20 = 780 + 220 = 1000 px   ✓
>
> A component spanning k columns has width  k·c + (k−1)·g:
>   6 columns: 6×65 + 5×20 = 490 px  → two of them + 1 gutter:  2×490 + 20 = 1000 px
>   4 columns: 4×65 + 3×20 = 320 px  → three + 2 gutters:       3×320 + 40 = 1000 px
>   3 columns: 3×65 + 2×20 = 235 px  → four + 3 gutters:        4×235 + 60 = 1000 px
> ```
>
> Every layout fills exactly 1000 px. That is why 12 is such a popular column count: it divides evenly by 1, 2, 3, 4, 6, and 12. In CSS Grid you would write `grid-template-columns: repeat(12, 65px); column-gap: 20px;` and place a component with `grid-column: span 4;`.

#### Templates per screen size and break points

- "Typically, multiple templates are created for each of an app's interfaces to ensure it displays properly on different screens." Common column counts: **4 columns for mobile**, **6 and 8 for tablets**, **12 for laptops and desktops**.
- **Break points** are the pixel widths at which the interface switches from one template, and its grid, to another. A lesson diagram shows a desktop template with a red label reading "12 columns at ~4500px."
- Moving a mobile (4-column) template to a 12-column desktop grid means it must be **scaled up and rearranged**, not **stretched out**. All of a system's grids use columns, gutters, and rows of the same fixed widths. "A 2-column component for mobile can't be 'stretched' for a desktop display, then, but must be rescaled as a 6-column component for a different grid."
- Three changes to expect as an interface moves from smaller to larger grids, using the extra room and reducing scrolling:
  - Modules become shorter and wider.
  - Components that were stacked are placed side by side.
  - Text elements become wider and take up fewer lines.

> **Beyond the course:** The "~4500px" in the diagram is far wider than typical desktop break points. Common web break points fall at roughly 600 px (phone to tablet), 900–1024 px (tablet to laptop), and 1200–1440 px (desktop). Treat that number as illustrative. Also, the 2-column to 6-column example keeps the *proportion* the same: 2/4 of the mobile width equals 6/12 of the desktop width, so the component stays half the width of the layout.

> **Beyond the course:** How this vocabulary maps to code and to other sources:
>
> | Quantic | Brad Frost's *Atomic Design* | In a front-end codebase |
> | --- | --- | --- |
> | Elements | Atoms | Base components: `Button`, `Toggle`, `Icon` |
> | Components | Molecules | Composite components: `SearchForm`, `LoginForm` |
> | Modules | Organisms | Sections: `SiteHeader`, `PostCard`, `ParkList` |
> | Templates | Templates | Layout components and routes with slots |
> | Pages | Pages | Rendered routes with real data |
> | Style guide | (foundations) | **Design tokens** |
> | UI kit | — | Figma library plus a component catalogue (e.g., Storybook) |
> | Pattern library | Pattern library | Documented component library plus usage guidelines |
>
> **Design tokens** are how teams encode a style guide so code and design tools share one source of truth. They are usually JSON that compiles into CSS variables, iOS and Android constants, and so on:
>
> ```json
> {
>   "color": {
>     "brand": { "primary": { "value": "#35092C" } },
>     "link":  { "value": "#4D7AFF" }
>   },
>   "font": {
>     "family": { "base": { "value": "Helvetica, Arial, sans-serif" } },
>     "size":   { "heading": { "value": "100%" }, "subheading": { "value": "75%" }, "body": { "value": "50%" } }
>   },
>   "space": { "gutter": { "value": "20px" } }
> }
> ```
>
> In practice, shared UI usually reaches each app as a **versioned package**, such as an npm component library, that is compiled into the app. Changing an asset "once, in one repo" then reaches every app when that app upgrades the dependency, not instantly.

### What the practice questions checked

- Without a design system, each app pulls from **its own repository** and the suite becomes **inconsistent from app to app**.
- User-facing benefits of consistency: **easier navigation across apps** and **better brand recognition**. Shorter production cycles and easier maintenance help the organization.
- Shared assets are not enough; you also need standard **assembly** (the Quantic lesson mockups).
- The nesting order: components are made of **elements**, and modules are made of **components**.
- Classifying assets as element, component, module, template, or page, including the tricky cases (search bar and carousel are elements).
- Write the **style guide first**, deriving it from the existing hiking-app design. The style guide does not replace the pattern library.
- Matching images to **color** (swatches), **size** (proportions), **shape** (composition principles), and **typography**.
- Elements **can** be restyled. Swatches hold variants of a color.
- The UI kit gives designers **images for wireframes** and developers **tags for code**. It does **not** govern spacing and alignment.
- Grid arithmetic (**6, 4, or 3** columns wide). Mobile templates must be **scaled up and rearranged**, not stretched.
- The pattern library defines **break points**. Changing an asset once in the shared repo updates every app.

---

## Lesson 1.7: Usability Studies

**Lesson goals:** plan a usability study based on manageable research goals, compare typical moderated and unmoderated methods, and summarize best practices for managing participants' privacy ethically.

### What usability studies are

- **Usability studies** "assess how efficient, effective, and satisfying an app is for real users once development is nearly done."
- The scenario from the end of Lesson 1.6: "it's one thing to have a design system and quite another to know it's effective."

### Planning sequence

The lesson builds a study plan step by step, shown as a row of chevrons:

```text
Goals → Questions → KPIs → Methods → Participants → Go!
```

1. **Goals:** what the study needs to learn. They should be manageable research goals.
2. **Questions:** the specific questions that turn each goal into something you can answer.
3. **KPIs:** the measurements that answer the questions.
4. **Methods:** how you will collect the data, moderated or unmoderated.
5. **Participants:** who takes part. The review prompt asks how to make sure participants **truly represent your app's target users**.
6. **Go!:** run the study.

### Tools for measurement

- **Key performance indicators (KPIs):** "Data points used to assess the success or failure of an app's features with users."
- **System usability scales (SUSs):** "Questionnaires for capturing qualitative user impressions of an app as quantitatively as possible. With a SUS, each participant evaluates just 5-10 statements about key qualitative aspects of their experience using an app's prototype." The lesson's example statements, each rated on a five-point scale from Strongly Disagree through Disagree, Neutral, and Agree to Strongly Agree:

```text
"I found this feature's design too complex."
"I found this feature easy to use."
"I felt very confident using this feature."
```

- **Empathy maps:** "Charts divided into sections for recording what participants say, think, do, and feel while completing tasks in the app." The template has four quadrants, **SAYS**, **THINKS**, **DOES**, and **FEELS**, around a center circle labeled "User's name."

### Methods: moderated and unmoderated

"Methodologically, all usability studies are one of two types":

- **Moderated:** "One or more people guide the participants directly, observe their behavior, and collect their feedback."
- **Unmoderated:** "Users execute instructions without live guidance or observation and then report their feedback after the fact."

The lesson's example script for testing the hiking app's trail-pinning feature:

```text
The hiking app's Find a Trail feature allows you to pin trails. What do you
think this feature is for?

You'll need to use the feature to find an attractive trail and pin it. How
will you go about doing that?

Now try it.

Was the process what you expected?

Was anything challenging about the process?

Do you think this feature is useful? Why or why not?
```

The script follows a pattern: ask about **expectations** before the task, have the participant **do** the task, then ask about **reflections** afterward. Comparing the expected process with what actually happened shows where the design doesn't match the user's mental model.

- **Telemetry:** "The automated collection of data about users' behavior in an app."

### Participants and privacy

- Participants must **represent the app's target users**. The personas and user types from Lesson 1.2 serve as recruiting criteria.
- One lesson objective covers **managing participants' privacy ethically**. This links to the UX ethics priority in Lesson 1.4: users should be clearly informed of their choices and empowered to make them.

> **Beyond the course:** A worked Goals → Questions → KPIs example for the pin-a-trail feature:
>
> ```text
> Goal:      Hikers can save trails they want to try later.
> Questions: Can users find the pin action? Do they understand what pinning does?
>            Do they come back to pinned trails?
> KPIs:      Task success rate for "find and pin a trail" (target ≥ 85%)
>            Median time on task (target < 60 s)
>            Errors / wrong taps before pinning
>            Post-task SUS score (target ≥ 68)
>            % of pinned trails reopened within 7 days (telemetry)
> Methods:   Moderated think-aloud sessions (why) + unmoderated remote tasks (how many)
> Participants: 5–8 per key persona (e.g., Pro, Dabbler), screened by hiking
>            frequency, skill, and motivation
> ```
>
> Google's **HEART** framework (Happiness, Engagement, Adoption, Retention, Task success) uses a similar Goals → Signals → Metrics chain and is a good next step.

> **Beyond the course:** The standard **System Usability Scale** (John Brooke, 1986) is a specific instrument with exactly **10** statements that alternate between positive and negative wording, each rated from 1 to 5. Its scoring is fixed:
>
> ```python
> def sus_score(responses):
>     """responses: 10 ratings, 1 (strongly disagree) to 5 (strongly agree),
>     in standard SUS item order (odd items positive, even items negative)."""
>     if len(responses) != 10:
>         raise ValueError("The standard SUS has exactly 10 items")
>     total = 0
>     for i, r in enumerate(responses, start=1):
>         total += (r - 1) if i % 2 == 1 else (5 - r)
>     return total * 2.5   # scale 0-40 up to 0-100
>
> print(sus_score([4, 2, 4, 1, 5, 2, 4, 2, 4, 2]))  # 80.0
> ```
>
> A SUS score is **not** a percentage. Across many studies, the average is about **68**, so 80 is well above average. Quantic's three "feature" statements are adaptations of SUS items 2, 3, and 9 ("I found the system unnecessarily complex," "I thought the system was easy to use," "I felt very confident using the system").

> **Beyond the course:** Practical notes on methods:
>
> - **Moderated** sessions often use **think-aloud**: participants say what they are thinking as they work. This fills the THINKS and FEELS quadrants of an empathy map. Moderators should not lead, so avoid asking "Was that easy?" Moderated sessions give rich insight into *why*, but they are slow and expensive per participant.
> - **Unmoderated** remote testing scales to many participants and gives more reliable *how many* numbers, such as success rates and times. You can't ask follow-up questions, so the task instructions have to be unambiguous.
> - Nielsen's well-known finding that about **5 users** reveal most usability problems applies to qualitative, iterative testing with one user group. It doesn't apply to measuring KPIs precisely, which needs larger samples.
>
> **Privacy essentials** for studies and telemetry: get informed consent that states what you record (screen, audio, video) and how it will be used. Let participants withdraw. Collect only what you need (data minimization). Pseudonymize or anonymize data before analysis. Restrict and time-limit access to recordings. Comply with laws such as GDPR or CCPA. For in-app telemetry, disclose collection in the privacy policy, offer opt-outs where required, and never log personal content such as typed text or precise location unless it is essential and consented to. Location matters especially for a hiking app.

### What the practice questions checked

No practice questions were captured for this lesson. The review prompts check that you can:

- State the main benefit of a centralized design system for updating assets: change an asset once and every app gets the update (review of Lesson 1.6).
- Explain how to make sure study participants **truly represent the app's target users**, using the personas and user types.
- Describe the planning sequence (Goals → Questions → KPIs → Methods → Participants), the tools (KPIs, SUS, empathy maps, telemetry), and the difference between moderated and unmoderated studies.

---

## Glossary

- **Acceptance criteria:** The minimum testable conditions that must be met for a user story to be considered complete.
- **Accessibility:** Usability for people with cognitive or physical impairments.
- **Brand:** The values and attributes a client aims to be publicly identified with.
- **Brand guidelines:** A client's existing, clearly defined standards for how their content should be presented visually (e.g., color palettes, fonts).
- **Brand identity board:** A stakeholder assessment tool for charting client values and attributes across multiple dimensions (e.g., Offering, Approach, Skill, Mission, Qualities).
- **Break points:** The pixel widths at which the interface should switch from one grid and its corresponding template to another. They are defined in the pattern library.
- **Components:** Groups of elements that function as a unit (e.g., username field + password field + submit button).
- **Continuum:** A spectrum where the difference from one increment to the next may be hard to perceive, but the ends represent distinct characteristics. Used as an axis when sorting user traits.
- **Cross-functional team:** A team in which people with different expertise work incrementally toward a common goal, typical of Agile.
- **Curb-cut effect:** Occurs when improving a product's accessibility makes it more usable for everyone.
- **Decision point (touch point):** Anywhere users must interact with the app to complete a step. This is where users are most likely to need help with the interface.
- **Design system:** A library of reusable assets that can be assembled in different ways, according to predetermined standards, to build any number of apps with consistent UX.
- **Elements:** Items that can't be broken down any further without losing definition (e.g., buttons, search bars, toggles). The smallest category in a design system.
- **Empathy map:** A chart divided into sections for recording what participants say, think, do, and feel while completing tasks in the app.
- **Epic:** The largest unit of Agile Scrum work. A brief, generic description of a large set of tasks, often kept in the backlog until portions are allocated to sprints.
- **Fidelity:** How close a prototype is to the final product. Prototypes are usually low-fidelity (lo-fi) early on and become high-fidelity (hi-fi) over multiple sprints.
- **Gestalt theory:** People usually perceive wholes before parts, and patterns before the particulars they comprise. This affects how intuitive and engaging users find an app.
- **Graceful degradation:** Designing the most fully featured, resource-intensive version first, then strategically removing features to reduce performance requirements for less capable devices.
- **Grayscale:** A range of grays from white to black. Typical of wireframes.
- **Grids:** Sets of parallel or intersecting lines that, overlaid on the app's UI, help designers and engineers lay out components consistently. Their parts are columns, gutters, and margins.
- **Human-Computer Interaction (HCI):** A research domain partly focused on developing design principles that make apps intuitive and engaging for users. It frames user-app interaction as a two-way dialogue in which users' experiences take priority.
- **INVEST:** The criteria for great user stories: independent, negotiable, valuable, estimable, small, testable.
- **Key performance indicators (KPIs):** Data points used to assess the success or failure of an app's features with users.
- **Mission statement:** A formal summary of a development project's goals that focuses on desired user experiences and behaviors and avoids specifying features of the final product.
- **Moderated (usability study):** One or more people guide participants directly, observe their behavior, and collect their feedback.
- **Modules:** Groups of components that form a distinct section of an app's interface.
- **Needs elicitation:** The process of systematically uncovering prospective users and hypothesizing what they'd need from the final product for it to be successful. Methods include interviews, direct observation, surveys, focus groups, expert feedback, and longitudinal studies.
- **Pages:** Live instances of templates with content in place.
- **Pain point:** Anywhere users might perceive an app as unusable, inaccessible, or unethical.
- **Pattern:** A repeatable solution to a typical design problem.
- **Pattern library:** A repository of standards for assembling components and larger assets, including grids and break points.
- **Progressive enhancement:** Designing from the smallest to the largest, or least to most powerful, devices. It keeps the focus on core features from the start.
- **Prototype:** A scale representation that demonstrates the functionality of an app's interface.
- **Style guide:** A repository of fundamental visual standards for color, shape, size, and typography. It governs how elements look.
- **Subtasks:** The smallest Agile Scrum units. The individual steps needed to complete a user story.
- **Swatch:** A set of approved variants (tints and shades) of one color for use in different situations.
- **System usability scale (SUS):** A questionnaire that captures qualitative user impressions as quantitatively as possible. In Quantic's description, each participant rates 5–10 statements about their experience with a prototype.
- **Telemetry:** The automated collection of data about users' behavior in an app.
- **Templates:** Layouts of modules that show how content will be structured for users, without representative content.
- **UI kit:** A file for storing all elements in all their states. It gives designers images for wireframes and gives developers standard tags or labels for code.
- **Unmoderated (usability study):** Users follow instructions without live guidance or observation and report their feedback afterward.
- **Usability:** How effectively, efficiently, and satisfactorily products can complete the tasks they're intended for.
- **Usability studies:** Assessments of how efficient, effective, and satisfying an app is for real users once development is nearly done.
- **User experience (UX):** Everything users think and feel about interacting with a product. UX design prioritizes usability, accessibility, and ethics.
- **User journey:** A path users may take through an app to achieve a goal.
- **User personas:** Hypothetical profiles of prospective users, each based on the traits sorted into a user type.
- **User story:** An informal description of a user's goal regarding an app feature, written from that user's perspective: "As [BLANK], I need [BLANK], so that [BLANK]."
- **User types:** Categories that represent substantial chunks of the final product's prospective user base.
- **UX engineer:** Usually a front-end developer with significant training or experience in design.
- **UX ethics:** Ensuring that (1) diverse users are represented, respected, and served regardless of personal characteristics, and (2) all users are clearly informed of their choices, empowered to make them, and guided only through choices they want to make.
- **Wireframe:** The first deliverable a design team produces. A scale representation of the structure and layout of an app's interface.

---

## Where Quantic differs from other sources

- **Design-system vocabulary.** Quantic's *elements, components, modules, templates, pages* adapts Brad Frost's *atoms, molecules, organisms, templates, pages*. Other systems, and most codebases, call everything a "component." For the exam, use Quantic's five terms.
- **Where the element/component line falls.** Quantic classifies a search bar (input + magnifying glass) and a carousel (image + position dots) as **elements**, because removing a part destroys their identity. In Frost's book, a search form made of a label, an input, and a button is the standard example of a *molecule*. Quantic's test is "can it be broken down without losing definition?", not "does it have more than one part?"
- **"Assets don't live in the codebase."** Quantic says the codebase pulls interface assets from separate repositories. In practice, design-system components are usually versioned packages compiled into each app, so changes propagate when apps upgrade, not instantly.
- **System Usability Scale.** Quantic treats SUS as a general type of questionnaire with "just 5-10 statements" about a prototype, and uses the plural "SUSs." In the research literature, the SUS is one specific, validated 10-item instrument (Brooke, 1986) with fixed alternating wording and a 0–100 scoring formula. Changing the number of items breaks comparison with published benchmarks.
- **When usability studies happen.** Quantic defines usability studies as happening "once development is nearly done." Most UX practice, and the course's own lo-fi to hi-fi prototyping, tests early and often, starting with paper and wireframe prototypes. Late-stage studies are only one kind.
- **Progressive enhancement and graceful degradation.** Quantic frames both in terms of device size and power, design-first. In web engineering, progressive enhancement more broadly means building a baseline (semantic HTML content and functionality) that works everywhere and layering CSS and JavaScript enhancements on top. The device-size idea is usually called **mobile-first** design.
- **Accessibility scope.** Quantic defines accessibility as usability for people with "cognitive or physical impairments." W3C and WCAG explicitly cover auditory, visual, speech, cognitive, neurological, and physical disabilities, and also situational and temporary limitations.
- **"Touch point."** Quantic uses *decision point* and *touch point* interchangeably for any in-app step where the user must interact. In service design and marketing, a *touchpoint* means any point of contact between a customer and a brand across channels: ads, support calls, emails, and the app itself.
- **"Agile Scrum design methodology" and its units.** The official Scrum Guide defines sprints and the product backlog but does **not** define epics, user stories, or subtasks. Those come from Extreme Programming and tools like Jira, and are widely used alongside Scrum. Quantic's story template uses "I **need**." The more common form is "As a <role>, I **want** <goal>, so that <benefit>."
- **Mission statements.** In business generally, a mission statement describes an organization's lasting purpose. Quantic uses the term for a **project-level** statement of goals for user experiences and behaviors, closer to a product vision or design brief.
- **Wireframes as "the first deliverables."** Within Quantic's own process, the supporting documents (mission statement, brand board, personas) come before wireframes. "First deliverables" refers to the first *visual design* artifacts.
- **Break-point figure.** The lesson's diagram labels a 12-column desktop template at "~4500px." Typical desktop break points fall around 1024–1440 px, so treat the figure as illustrative.

---

## Further reading

### HCI and usability fundamentals

- [10 Usability Heuristics for User Interface Design (Nielsen Norman Group)](https://www.nngroup.com/articles/ten-usability-heuristics/): the standard checklist for evaluating decision points and spotting pain points.
- [Customer Journey Mapping 101 (NN/g video)](https://www.nngroup.com/videos/journey-mapping-101/): extends the course's simple user journey into full journey maps with user actions, thoughts, and emotions.

### Accessibility and ethics

- [WCAG 2 Overview (W3C Web Accessibility Initiative)](https://www.w3.org/WAI/standards-guidelines/wcag/): the official entry point to the accessibility standard most products and laws reference.
- [The Curb-Cut Effect (Stanford Social Innovation Review)](https://ssir.org/articles/entry/the_curb_cut_effect): Angela Glover Blackwell's essay on the history and wider meaning of the curb-cut effect.

### Agile user stories

- [User Stories (XP123, Bill Wake)](https://xp123.com/user-stories/): articles by the originator of the INVEST acronym.
- [All You Need is INVEST? No! (XP123)](https://xp123.com/articles/all-you-need-is-invest-no/): Wake's own view on the limits of INVEST and what else good stories need.
- [Valuable Stories in the INVEST Model (XP123)](https://xp123.com/valuable-stories-in-the-invest-model/): a closer look at the "V," useful for telling real stories apart from technical tasks.

### Responsive design and wireframing

- [Progressive enhancement (MDN Web Docs glossary)](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement): the web-engineering definition, with links to related techniques.

### Design systems

- [Atomic Design Methodology, Chapter 2 (Brad Frost)](https://atomicdesign.bradfrost.com/chapter-2/): the source of the course's nested-asset model. This is the chapter Quantic linked.
- [What is Carbon? (IBM Carbon Design System)](https://carbondesignsystem.com/all-about-carbon/what-is-carbon/): the production design system Quantic points to as a model for documenting a pattern library.

### Usability studies and measurement

- [Measuring Usability with the System Usability Scale (MeasuringU)](https://measuringu.com/sus/): the 10 standard SUS items, scoring, and benchmarks from the leading SUS researcher.
- [5 Ways to Interpret a SUS Score (MeasuringU)](https://measuringu.com/interpret-sus-score/): how to read a score using percentiles, grades, and adjectives, and why 68 is the average.
- [SUS: A quick and dirty usability scale (John Brooke, hosted by AHRQ)](https://digital.ahrq.gov/sites/default/files/docs/survey/systemusabilityscale%2528sus%2529_comp%255B1%255D.pdf): the original paper that introduced the instrument.
- [Empathy Mapping: The First Step in Design Thinking (NN/g)](https://www.nngroup.com/articles/empathy-mapping/): how to build and use the says/thinks/does/feels map taught in Lesson 1.7.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 7 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
