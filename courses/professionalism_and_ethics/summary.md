# Professionalism and Ethics

This course covers the ethical and professional practices behind responsible software engineering. It has four stated goals:

- Summarize the key principles of the software engineering code of ethics.
- Assess ethical dilemmas in software engineering using the IDEA principles.
- Identify instances of public and environmental harm.
- Examine the ethical challenges posed by different AI applications.

The course has six lessons, and most of them follow a consultant named **Jasmin** through a series of workplace cases:

| Lesson | Topic | Scenario |
| --- | --- | --- |
| 1.1 | Ethics in Software Development | Three ethical frameworks and the software engineering code of ethics |
| 1.2 | IDEA Principles | Inclusion, diversity, equity, accessibility |
| 1.3 | Professional Responsibilities | Jasmin mediates between manager Finn and engineers Anya and Krystal |
| 1.4 | Illegal Behavior and Public Harm | Jasmin advises Liam, an engineer at the healthcare company Oasis |
| 1.5 | Developing Products Ethically | Conflicts of interest, transparency, privacy, GDPR |
| 1.6 | Ethics of Artificial Intelligence | Jasmin reviews AI "moonshot" projects at Luna |

A note on sources. For Lessons 1.1, 1.2 and 1.5, only the slide headings and lesson objectives were captured, not the slide text. For those lessons this guide relies on Quantic's course summary PDF and on places where later lessons refer back to them. Lessons 1.3, 1.4 and 1.6 were captured in full and are covered slide by slide.

The frameworks from Lesson 1.1 come back in every later lesson. Most practice questions ask you to label a situation as outcome-based, person-based or rule-based.

---

## Lesson 1.1: Ethics in Software Development

**Lesson goals:** distinguish between three major ethical frameworks, and summarize the software engineering code of ethics.

### Ethical frameworks

**Ethical frameworks:** "Perspectives that help people select the most ethical course of action."

Quantic teaches three frameworks:

- **Utilitarianism:** "A framework in which an action is ethical if the end result is better than the result of any other action."
- **Utility:** "Benefit and usefulness." This is what utilitarianism tries to maximize.
- **Virtue theory:** "A framework in which morally good people with righteous qualities will naturally make ethical decisions."
- **Deontology:** "Also called *rules and duty*, this framework says actions are good or bad according to a clear set of rules or obligations."

Quantic's one-line summary, worth memorizing:

- Utilitarianism is **outcome-based**.
- Virtue theory is **person-based**.
- Deontology is **rule-based**.

The lesson illustrates deontology with a painting of an 18th-century man in a powdered wig saying "I *kan't* believe how much I'm learning about ethics!" The pun is on Immanuel Kant.

### How Quantic applies the frameworks in later lessons

The frameworks are used throughout the course, so these applications are a large part of what the lesson teaches:

| Situation (lesson) | Framework | Quantic's reasoning |
| --- | --- | --- |
| Anya hoards knowledge (1.3) | Utilitarianism | "Outcomes for the company are worse when individuals don't collaborate." |
| Krystal takes credit for Anya's ideas (1.3) | Deontology | "Would you want someone taking credit for *your* ideas?" |
| A hacker moves a corrupt politician's money to charities (1.4) | Both | Going "by the rule of law like a deontologist might," it is unethical. Utilitarians "may consider it ethical since it would help many people in need." |
| "Consider the potential impact of any action" (1.4) | Utilitarianism | "Think about how people could be harmed or helped before doing anything!" |
| Zoe says Parker "serves the greater good" (1.6) | Utilitarianism | She focuses "on the final outcome and providing the greatest benefit to the most people." |
| Self-driving car Stella swerves and injures one passenger instead of three jaywalkers (1.6) | Utilitarianism | "Saving three lives over one is a strict interpretation of utilitarianism, which requires you to quantify possible outcomes." It is not deontology, because Stella ignores the pedestrians' rule-breaking. |
| Stella stays at a red light and is rear-ended (1.6) | Deontology | "Following the law above all else, even though it may make more sense to break the law and spare the passengers." |
| "Since the engineers who train Stella are good people, when Stella breaks a traffic rule, it must be an ethical decision" (1.6) | Virtue theory | Good people produce ethical decisions. |

A later lesson also recalls a character named **Arjun**, who monitored his employees. That was legal, but in the end he decided it wasn't ethical. The case shows that legal and ethical are separate questions.

Tutor review question: *What distinguishes deontology from utilitarianism?* Answer: deontology judges the **action** against rules or duties, whatever the result. Utilitarianism judges an action only by its **outcome**, compared with the outcomes of every alternative.

> **Beyond the course:** The three frameworks come from three philosophical traditions.
>
> - **Utilitarianism** (Jeremy Bentham, John Stuart Mill) belongs to the wider family of *consequentialism*, which judges actions only by their consequences. Classical utilitarianism maximizes total well-being across everyone affected, and everyone's interests count equally.
> - **Deontology** is most associated with Kant. His *categorical imperative* asks whether you could will the principle behind your action to become a universal law, and it forbids treating people merely as a means to an end. Quantic's credit-stealing question ("Would you want someone taking credit for your ideas?") is close to this universalizability test.
> - **Virtue ethics** goes back to Aristotle. Its central question is "what would a person of good character (honest, courageous, fair, prudent) do here?" rather than "what rule applies?" or "what outcome is best?"
>
> **Worked example.** Your team can ship on Friday with a known bug that silently corrupts data for about 0.1% of users, or delay a week.
>
> - *Utilitarian:* compare total harm from corruption with the cost of a week's delay to every user and to the business. If corruption is rare but severe and can't be undone, the expected harm may outweigh the delay.
> - *Deontological:* a duty not to knowingly harm users, and a duty of honesty, forbid shipping the bug silently. Shipping with clear disclosure might be allowed.
> - *Virtue:* an honest, conscientious engineer speaks up and does not hide the bug to hit a date.
>
> All three point away from silently shipping, but for different reasons. On an exam, identify the framework by its **reasoning**, not by its conclusion.

### The software engineering code of ethics

**Software engineering code of ethics:** "Sets of principles that guide the ethical conduct of anyone working with technology."

Across the course, Quantic attributes these points to the code:

- **Be honest and trustworthy.** Providing false test results violates the code (1.4).
- **Avoid harm**, "one of the key tenets" (1.4).
  - The IEEE version safeguards "the safety, health, and welfare of the public."
  - The ACM version avoids "unjustified physical or mental injury, unjustified destruction or disclosure of information, and unjustified damage to property, reputation, and the environment."
- **Provide honest, constructive feedback.** Professionals *must* do this on others' work (1.3).
- **Be fair and non-discriminatory** in how you use data (1.6).
- **Be accountable.** "The entire computing profession benefits when the ethical decision-making process is accountable" (1.6).

> **Beyond the course:** "Software engineering code of ethics" covers several real documents.
>
> - **The ACM Code of Ethics and Professional Conduct (2018)** has four sections:
>   1. General ethical principles: contribute to society and human well-being, avoid harm, be honest and trustworthy, be fair and take action not to discriminate, respect work that creates new ideas, respect privacy, honor confidentiality.
>   2. Professional responsibilities, for example maintaining professional competence and accepting and providing appropriate professional review.
>   3. Professional leadership principles, for example making sure the public good is the central concern.
>   4. Compliance with the code.
> - **The IEEE Code of Ethics** (IEEE Policies 7.8) starts by committing members "to hold paramount the safety, health, and welfare of the public."
> - **The Software Engineering Code of Ethics and Professional Practice** (version 5.2) was written by a joint IEEE Computer Society/ACM task force. It has eight principles, each stated as "Software engineers shall…":
>   1. PUBLIC: act consistently with the public interest.
>   2. CLIENT AND EMPLOYER: act in the best interests of client and employer, consistent with the public interest.
>   3. PRODUCT: meet the highest professional standards possible.
>   4. JUDGMENT: maintain integrity and independence.
>   5. MANAGEMENT: managers promote an ethical approach to managing development and maintenance.
>   6. PROFESSION: advance the integrity and reputation of the profession.
>   7. COLLEAGUES: be fair to and supportive of colleagues.
>   8. SELF: take part in lifelong learning about the profession.
>
>   Lesson 1.3 lines up closely with principles 5, 7 and 8.

### What the practice questions checked

The practice text for this lesson wasn't captured. Based on its objectives and on later lessons, it tested:

- Matching utilitarianism, virtue theory and deontology to outcome-, person- and rule-based reasoning.
- Defining utility.
- Summarizing what the software engineering code of ethics asks of practitioners.

---

## Lesson 1.2: IDEA Principles

**Lesson goals:** summarize the IDEA principles (inclusion, diversity, equity, and accessibility), and evaluate ethical dilemmas using them.

### Definitions

- **IDEA principles:** "Inclusion, diversity, equity, and accessibility."
- **Inclusion:** "An ongoing effort to get everyone involved in all parts of the organization so they feel recognized and appreciated."
- **Diversity:** "Representation from different groups of people."
- **Equity:** "Treating people as individuals and focusing on their unique needs to help them succeed."
- **Accessibility:** "When information, activities, and places are made usable for as many people as possible."

Quantic's key contrast: **"Inclusion is an outcome and equity is a process."** Equity is how you treat people, individually and according to need. Inclusion is the result: everyone involved, recognized and appreciated.

The lesson's IDEA graphic shows four panels with background icons: I with a handshake, D with a group of figures, E with a balance scale, and A with a checklist on a screen.

Tutor review question: *What is the difference between equity and equality in the workplace?* Answer: equality gives everyone the **same** treatment or resources. Equity, in Quantic's definition, treats people **as individuals** and gives them what *they* need to succeed.

In Lesson 1.3 the tutor also asks what **accessibility** means under IDEA. Answer: making information, activities and places usable for as many people as possible.

> **Beyond the course:**
>
> **Equity vs. equality, worked example.** A team gives every engineer the same laptop and monitor. That is equality. One engineer uses a screen reader, another has repetitive strain injury, and a third is in a time zone eight hours away. Equity means a laptop with screen-reader-friendly tooling, an ergonomic keyboard, and meeting times that rotate or are recorded with written notes. Inclusion is the outcome you're aiming for: all three take full part in design decisions and feel their contributions count.
>
> **Accessibility for engineers.** Accessibility is the IDEA principle you can most directly build into code. The main technical standard is the W3C **Web Content Accessibility Guidelines (WCAG)**, currently version 2.2. It is organized around four principles, summarized as POUR: content must be **P**erceivable, **O**perable, **U**nderstandable and **R**obust. Concrete practices:
>
> - Text alternatives for images.
> - Full keyboard operability.
> - Sufficient color contrast.
> - Captions for media.
> - Semantic markup that assistive technology can interpret.
>
> Many jurisdictions write WCAG conformance into law, for example public-sector rules in the EU and ADA case law in the US.
>
> **Naming variants.** The same ideas appear as DEI, DEIA, DEIB (adding Belonging) and IDEA. For this course, use Quantic's order and definitions.

### What the practice questions checked

The practice text wasn't captured. Based on the objectives, the lesson tested:

- Recognizing each IDEA principle from a description.
- Applying the principles to workplace dilemmas.
- Distinguishing equity (a process) from inclusion (an outcome), and equity from equality.

---

## Lesson 1.3: Professional Responsibilities

**Lesson goals:** survey the professional responsibilities of software engineers, and distinguish between different types of organizational justice.

### Scenario

Finn manages Anya and Krystal, who are "constantly bickering." Jasmin comes in to mediate. As each complaint comes up, Quantic draws out a responsibility.

### Responsibility 1: Collaborate and share knowledge

Krystal says Anya is a "lone wolf" who keeps knowledge to herself and doesn't listen to her teammates' concerns. Quantic's aside: "great ideas are rarely the work of a single genius". Even the scientist who discovered penicillin needed help.

- **Utilitarian reasoning:** this behavior is unethical because "outcomes for the company are worse when individuals don't collaborate." If Anya resigns, no one will know how to do what she does.
- **Common mistake:** saying it's unethical because "it's against the law to not share knowledge." It's "not necessarily illegal". The problem is that the company misses out on shared knowledge.
- **Manager action:** if Anya won't explain her job to a new team member, Finn should "remind Anya that she needs to share her knowledge." "Passing on institutional knowledge is important in any job." Asking Krystal to do the training instead doesn't deal with the hoarding.

### Responsibility 2: Don't take credit for others' ideas

Anya says Krystal presents Anya's ideas as her own. Jasmin calls this "definitely not ethical" and asks the deontological question: would you want someone taking credit for *your* ideas? What Anya should do, in order:

1. **Ask Krystal why she's doing that.** Krystal "might not even be aware she's doing it."
2. **Ask Krystal to share credit,** so both "feel equally recognized, even if Krystal is the one to present the idea."
3. If that fails, **take proactive steps to prevent the problem:** "agree up front how credit will be given for their projects so there are no surprises later."

Mistakes to avoid:

- Confronting Krystal angrily risks Anya's own reputation.
- Accusing her of malicious intent is embarrassing if Krystal's motives turn out to be innocent.
- Going over Finn's head comes before trying prevention, which is the wrong order.

Manager version: if Krystal credits everyone but Anya in a presentation, Finn should "ask Krystal why she didn't mention Anya" and give her a chance to explain before judging. Simply keeping Krystal off team projects "won't solve anything."

### Responsibility 3: Give honest, constructive feedback

"According to the software engineering code of ethics, professionals *must* provide honest, constructive feedback on others' work." Feedback is constructive when it is **actionable**, **explains why**, and treats the recipient as a person.

| Feedback | Verdict | Why |
| --- | --- | --- |
| Telling Krystal she's bad at Python and should let someone else do that part of her job | Not constructive | Insulting, and gives "no tangible ideas for improving." Anya should help her improve. |
| Explaining why she's changing code in a review and how the changes improve the product | Constructive | "Direct and actionable feedback." |
| Saying the team resents Krystal for late work | Not constructive | Hostile; framing it as "her against the rest of the team" makes things worse. |
| Checking in when Krystal's work seems half-hearted, to see how to help | Constructive | "Krystal is a person and not a machine"; check in before accusing. |
| Telling Krystal she's too quiet in scrum and "everyone thinks she's stuck up" | Not constructive | Finn should ask Anya to be more constructive: check in first and remind Krystal that the team needs her input. |

### Responsibility 4: Be honest about your skills

"As an employee, you have to be honest about your skill set." Quantic cites a study finding that 78% of job seekers lie or misrepresent themselves during hiring, especially about skills. Misrepresentation can lead to consequences such as termination.

| Skill level | The right response |
| --- | --- |
| Knows a little Python, not proficient | "I'll take a course to improve what I already know." |
| Great with Java | "Let me show you how that works." (share expertise) |
| Knows nothing about C++ | "I don't have any experience with that." (admit limits; don't "risk causing serious harm") |

Case: Krystal "wings it" with unfamiliar software and deletes important data, which Anya recovers. Finn should tell Krystal to be honest about her limitations from now on: "It's okay to admit when you need help." Praising Anya in front of Krystal for not being careless is the wrong way to handle it.

### Organizational justice

Anya then says Finn is unfair and his expectations are confusing.

- **Organizational justice:** "Fairness in the workplace." It has three types:
  - **Distributive justice:** "Are rewards being distributed fairly based on employees' work?"
  - **Procedural justice:** "Is the process for deciding who gets rewarded a fair one?"
  - **Interactional justice:** "Are employees treated fairly by their coworkers and manager?"

Classifications from the practice questions:

| Statement or situation | Type |
| --- | --- |
| "I'm paid fairly for the work that I do, and when I work overtime, I'm compensated." | Distributive (fairness of rewards, such as salary) |
| "My manager doesn't play favorites and treats everyone the same." | Interactional (fairness of the manager-employee relationship) |
| "My manager makes decisions in an unbiased and equitable way." | Procedural (a workplace "organized by fair processes and procedures rather than whims") |
| Finn pays Anya more than Krystal for the same quality of work | Distributive (violated) |
| Everyone forgets to unit test, but Finn only reprimands Anya | Interactional (violated): treat everyone the same, either by talking to each person or by letting it go for all |
| Finn uses the `random` function to decide who gets a bonus | Procedural (violated): decide "based on merit" |

How to tell them apart:

- **Distributive** asks about *what* people get.
- **Procedural** asks about *how the decision is made*.
- **Interactional** asks about *how people are treated* in day-to-day dealings.

The tutor asks you to explain distributive vs. procedural justice in exactly these terms.

**Ideas Quantic marks as fair:**

- Don't punish people for raising ethical concerns. That would be retaliation; ethical companies "guarantee protections for whistleblowers."
- Offer equitable compensation, based on the quality and volume of work.
- Give due process when rules are violated.

**Ideas Quantic marks as unfair:**

- Promoting only your friends. Managers must "draw the line between being a boss and being a friend."
- Asking employees without children to work longer hours. They have families, friends and other obligations too.

### Transparency and clear expectations

"Being transparent is also important. A manager who's up front and honest with their employees will win their trust more."

| Finn's statement | Clear? | Why |
| --- | --- | --- |
| "We have approval to hire a contractor at no more than $40/hour… done within six months." | Clear | Realistic estimates for time, cost and resources |
| "Help phone screen candidates… I'm looking for someone who's done good work." | Not clear | "Good work" is undefined, and two people may define it differently |
| "Our team can't accept gifts valued at more than $100, no exceptions." | Clear | Well-defined gift policy |
| "Let's collect resumes for a non-existent opening…" | Not clear | Misleads candidates, and arguably unethical |

### Summary: responsibilities by role

**As a team member…**

- Collaborate with and listen to teammates.
- Don't take credit for others' ideas.
- Provide constructive feedback.
- When it comes to your skills, be honest.

**As a manager…**

- Have a fair process for distributing rewards, not a random one.
- Treat employees fairly.
- Be upfront and honest. "Share information on a need-to-know basis" is the wrong answer; being kept out of the loop breeds resentment.

Two wrong options from this summary exercise: "Confront idea-stealers publicly" (get at the root of the issue first) and "fake it until you make it" (speak up when you're out of your depth).

> **Beyond the course:**
>
> **Organizational justice research.** The field usually uses a four-factor model from Jason Colquitt's 2001 *Journal of Applied Psychology* study, which splits Quantic's *interactional* justice in two:
>
> - **Interpersonal justice:** being treated with dignity and respect.
> - **Informational justice:** receiving honest, timely explanations for decisions.
>
> Quantic's transparency section ("be upfront and honest," clear expectations) is informational justice under this model.
>
> **Procedural fairness in practice.** Gerald Leventhal's classic criteria for a fair procedure:
>
> - Consistency across people and over time.
> - Freedom from bias.
> - Accuracy of the information used.
> - Ability to correct mistakes.
> - Representation of affected parties.
> - Ethicality.
>
> Engineering managers can apply these directly: written promotion rubrics, calibration sessions across teams, and an appeal path. Finn's `random` bonus is "unbiased" in a narrow sense but fails on accuracy, because it ignores merit.
>
> **Constructive code review.** Common team conventions put the course's advice into practice:
>
> - Comment on the code, not the person.
> - Explain the *why*.
> - Label each comment's severity, for example "nit:", "suggestion:", "blocking:".
> - Ask questions rather than issue verdicts.
> - Mention what was done well.

### What the practice questions checked

- Why knowledge hoarding is unethical in utilitarian terms (worse outcomes, not illegality).
- The escalation order for credit-taking: ask why, ask to share credit, then prevent the problem up front.
- Telling constructive feedback (actionable, explained, person-centered) from non-constructive feedback (insulting, isolating, hostile).
- Matching how you describe a skill to your real level: learn, teach, or admit inexperience.
- Classifying fairness statements and violations as distributive, procedural or interactional.
- Recognizing fair practices: no retaliation, equitable pay, due process.
- Judging whether manager communications are clear and transparent.
- The team-member and manager responsibility lists.

---

## Lesson 1.4: Illegal Behavior and Public Harm

**Lesson goals:** discern illegal behavior in a business context, evaluate scenarios to determine the legal dilemmas they present, and identify public and environmental harm.

### Scenario

Liam is a software engineer at **Oasis**, a healthcare company that sends at-home testing kits to consumers and diagnoses the samples they return. To save money, management wants to drop some tests and change the software to return **random results** instead.

### Unethical first

The software engineering code of ethics says to be honest and trustworthy. Specifically, it is a violation to **provide false test results**. That deliberately misleads customers and "could have catastrophic implications for customers' health."

Common mistake: thinking that eliminating tests is the problem. It "is not a problem in and of itself." Oasis just has to tell customers and must "definitely *not* pretend like they aren't" dropping them.

### Fraud

"Not only is this practice unethical, it could also be illegal."

**Fraud:** "Lying or deceiving in order to take something valuable from another person." Oasis would be lying about test results in exchange for customers' money.

| Is it fraud? | Example | Quantic's reasoning |
| --- | --- | --- |
| Yes | Tricking someone to steal their identity | Deceitful, and causes serious financial problems for victims |
| Yes | A fake website to steal cryptocurrency (look-alike domains such as "wwwblockchain.com" or "conibase.com") | A real-life case |
| Yes | Tech support scams | Prey on vulnerable people and demand payment for "services" |
| No | Taking advantage of a computer bug | Keeping an ATM's overpayment is illegal, but without deception it isn't *fraud* |
| No | Collecting emails to send marketing materials | Fine, as long as you don't lie to collect them |
| No | Offering lower prices to certain customers | Student and senior discounts are common practice |

**Financial fraud.** Oasis's accounting team wants to inflate profits to attract investors. That is financial fraud. Other examples:

- **Keeping incomplete accounting records.** German fintech Wirecard was compared to Enron when its auditor couldn't account for €1.9 billion in its 2019 financials.
- **Misreporting expenses to the government.** You can't lie about expenses any more than about profits.
- *Not* financial fraud: misleading regulators about carbon emissions. Quantic files that under environmental harm.
- *Not* financial fraud: keeping cash on hand for incidental expenses, as long as they're properly tracked.

### Intellectual property

Oasis wants engineers to "borrow" someone else's source code.

- **Intellectual property (IP):** "A creation of the mind," such as **art, music, and literature**. Source code is a type of IP. Money is not.
- **Copyright:** "A legal protection which gives the creator the exclusive right to make copies of their work and allow others to use it." Code is protected by copyright.
  - In the US, copyright protection is **automatic**; creators don't have to register.
  - Copyright isn't the only form of IP protection. There are also **patents** (mainly for inventions) and **trademarks** (for slogans or symbols).
- **IP theft:** "Using someone else's work without permission and attribution." If the borrowed code isn't **open-source**, that's a legal problem.
- **Open source**, as Quantic describes it: "anyone can view, modify, and distribute the code as they see fit—no attribution required." The lesson adds that a printer jam helped spark the invention of open-source software. Treat the "no attribution" part with care; see "Where Quantic differs."

Ways to avoid IP issues:

| Idea | Verdict | Reasoning |
| --- | --- | --- |
| Create original images and graphics for the app | Good | No one else can claim infringement |
| Get licenses from copyright holders for music in ads | Good | "Without license and consent, you should never consider using protected content." |
| Use royalty-free stock photos | Good | Generally usable without issue, but "it's a best practice to give credit to the creator" |
| Ask new engineers to share code from previous employers | Bad | Using a former employer's proprietary information (formulas, programs, data) for the new employer is a problem |

> **Beyond the course:** The ex-employer code case usually involves more than copyright. Proprietary formulas, programs and data are typically protected as **trade secrets**, and employment agreements usually include confidentiality and IP-assignment clauses. As a rule of thumb, bring your *skills* to a new job, never your old employer's artifacts.
>
> Before using third-party code at work, check its **license**. Open-source licenses fall into two groups:
>
> - *Permissive* (MIT, BSD, Apache-2.0): allow almost any use, but require keeping the copyright and license notice.
> - *Copyleft* (GPL family): derivative works must be distributed under the same license.
>
> Tools such as software composition analysis (SCA) scanners and SPDX license identifiers help track this in real codebases.

### Other legal areas a business must know

| Business change | Laws to learn about | Note |
| --- | --- | --- |
| Expanding into new countries | Sales tax and import laws | Cross-border commerce means different rules per country |
| Hiring contractors | Labor laws for different categories of employees | Gig platforms (drivers, dog walkers, personal shoppers) face scrutiny if they misclassify workers |
| Collecting customer data worldwide | Data privacy laws | For example the GDPR, which "codifies and unifies data privacy laws across all EU member countries" |

To avoid breaking the law, start by learning the common laws that affect the tech industry. For more complex questions, **consult an attorney**. (Lesson 1.5's tutor checks this: "What should a business do when it faces a complex legal question?")

### Illegal vs. unethical

The two "don't always go hand in hand."

- **Illegal but arguably ethical:** in the poll about hacking a corrupt politician's account and sending the money to charities, a deontologist going "by the rule of law" says unethical, while utilitarians "may consider it ethical."
- **Legal but unethical:** Arjun's monitoring of his employees. More generally, legal behavior can still be unethical "because it causes public harm."

### Public harm

One of the key tenets of the software engineering code of ethics is **avoiding harm**:

- **IEEE:** safeguarding "the safety, health, and welfare of the public."
- **ACM:** avoiding "unjustified physical or mental injury, unjustified destruction or disclosure of information, and unjustified damage to property, reputation, and the environment."
- **Generative AI** "offers significant advancements but presents challenges with respect to public harm." Quantic refers you to ACM's *Principles on the Development, Deployment, and Use of Generative AI Technologies*.

Headlines Quantic uses as examples of tech-caused public harm:

- Facebook says it did not do enough to halt the spread of hate speech and violence in Myanmar.
- Google to drop a Pentagon AI contract after employee objections to the "business of war."
- Many tech experts say digital disruption will hurt democracy.
- Navigation apps are making traffic unmanageable.

How a company avoids harm. These are the right answers:

- **Undo or mitigate harm if possible.** Take responsibility and work on a solution.
- **Consider the potential impact of any action.** This is the utilitarian approach.
- **Follow generally accepted best practices.**
- **Report any early signs of risk.**

Wrong answers: "If they're not sure what's best, just guess" and "Don't tell anyone if they find a problem."

### Environmental harm

Liam suspects Oasis claims to recycle its lab plastics but doesn't.

"Polluting, emitting greenhouse gases, and wasting resources are all types of environmental harm."

| Case | Classification |
| --- | --- |
| An electronics maker lies about where it dumps hazardous waste and actually dumps it in a protected area | Environmental harm |
| A car company falsifies emissions test results (Volkswagen used software to skirt US and European emissions requirements, 2006–2015) | Environmental harm |
| Voting software that confuses voters and changes votes | Something else: "definitely fraud" |
| Phone software that slows devices after a few years so people buy new ones (**planned obsolescence**) | Environmental harm: wastes resources, and old phones can become pollutants |

### If you witness illegal or harmful behavior

Jasmin's options for Liam:

- Say "no."
- Band together with coworkers.
- Put everything in writing.
- Consult an attorney.
- Report the behavior to an outside agency.
- Resign.

Liam resigns, but only "after trying several less drastic approaches." The list runs roughly from least to most drastic.

> **Beyond the course:** Reporting wrongdoing to an outside agency is *whistleblowing*. Many jurisdictions protect it by law, for example the US Sarbanes-Oxley and Dodd-Frank Acts for securities fraud and the EU Whistleblower Directive (2019/1937). Protections usually depend on reporting through the proper channels, so documentation ("put everything in writing") and legal advice ("consult an attorney") matter before you report. Keep records factual and dated, and never take confidential data you aren't authorized to keep; that can create liability of its own.

### Categorizing questions

Classify a problem by its **most direct** impact:

| Question | Category | Why not the others |
| --- | --- | --- |
| Cutting electricity used in mining our cryptocurrency | Environmental harm | It "might affect the public down the line," but the immediate impact is energy use; there's no deceit, so it isn't fraud |
| Properly crediting a hired conference photographer | IP theft (avoiding it) | Harm to one photographer isn't harm to the public at large |
| Making clear people *probably* won't lose 30 pounds in 30 days with a weight-loss app | Fraud (avoiding it) | "Taking customers' money after making false promises" is illegal; public harm isn't necessarily illegal |
| Stopping political misinformation on a social platform | Public harm | "Could do damage to society at large" |

### What the practice questions checked

- That falsifying results violates the code's honesty principle, while openly dropping tests does not.
- Spotting fraud: deception to obtain value. Bugs, honest marketing and discounts are not fraud.
- Recognizing financial fraud (inflated profits, incomplete records, misreported expenses).
- That source code is IP covered by copyright, and the IP-safe vs. IP-risky practices.
- Matching business changes to legal areas: tax and import, labor classification, data privacy.
- That illegal and unethical are separate questions, and how deontology and utilitarianism split on them.
- The four harm-avoidance practices.
- Classifying cases as environmental harm, fraud, IP theft or public harm.
- The options for responding to illegal or harmful behavior.

---

## Lesson 1.5: Developing Products Ethically

**Lesson goals:** analyze how a company can behave ethically during product development, evaluate whether situations pose a conflict of interest, and test your knowledge of data privacy, the GDPR, and explicit consent.

### Definitions

- **Conflicts of interest:** "When someone has multiple interests or loyalties, and promoting one would harm another."
- **Transparent communication:** "Being honest and upfront with stakeholders and partners to avoid issues later." Lesson 1.6 calls back to this ("We learned in a previous lesson how important transparent communication is") and applies it to documenting how AI training data is chosen.
- **Privacy policy:** "A document that explains the ways a company can use customer data." The tutor in Lesson 1.6 asks: *What must a company explain in its privacy policy?* Answer: the ways it can use customer data.
- **Data privacy:** "When people have control over their own information."
- **General Data Protection Regulation (GDPR):** "A regulation in EU law that requires you to get explicit consent before collecting, processing, or storing any consumer's data." Lesson 1.4 adds that the GDPR "codifies and unifies data privacy laws across all EU member countries."

The tutor's closing question is *What counts as explicit consent under the GDPR?* The course answer is the user's clear, deliberate agreement, obtained **before** any collection, processing or storage. The box below gives the legal detail.

Other lessons reinforce the same product-ethics practices:

- Tell users "what's being collected and how it'll be used."
- Don't sell data access to anyone who asks.
- Be accountable for problems that arise.
- Have clear gift limits; Finn's $100 rule in Lesson 1.3 is a standard conflict-of-interest control.

> **Beyond the course:**
>
> **Conflicts of interest in engineering work:**
>
> - Choosing a vendor in which you or a relative has a stake.
> - Freelancing for a competitor.
> - Accepting gifts or trips from a supplier whose contract you review.
> - Reviewing your own team's work for an independent audit.
>
> The usual remedy is **disclose and recuse**: tell your manager and step out of the decision. The SE Code's JUDGMENT principle asks engineers to disclose conflicts that can't reasonably be avoided.
>
> **What GDPR consent actually requires.**
>
> - Article 4(11) defines consent as a "freely given, specific, informed and unambiguous" indication of wishes, given by a statement or a "clear affirmative action." Pre-ticked boxes and silence don't count.
> - Article 7 adds four conditions. The controller must be able to *demonstrate* consent was given. A consent request bundled with other matters must be "clearly distinguishable," in clear and plain language. Withdrawal must be possible at any time and "as easy to withdraw as to give consent". Consent is unlikely to be freely given if a service depends on agreeing to unnecessary processing.
> - "Explicit consent" is a stricter, separate standard in GDPR (Article 9). It's required, for example, for special-category data such as health data, which an at-home testing company like Oasis would process.
>
> **Engineering pattern: record consent so you can prove it.**
>
> ```json
> {
>   "subject_id": "u_48213",
>   "purpose": "marketing_email",
>   "lawful_basis": "consent",
>   "granted": true,
>   "method": "unticked_checkbox_clicked",
>   "notice_version": "privacy-policy-2024-03",
>   "timestamp": "2024-05-02T14:31:07Z",
>   "withdrawn_at": null
> }
> ```
>
> Store one record per purpose, not one blanket "agree to everything" flag. Version the notice the user saw, and let a withdrawal stop processing for that purpose at once.
>
> **Privacy by design.** GDPR Article 25 requires data protection by design and by default:
>
> - Collect only what you need (data minimization).
> - Set retention limits.
> - Make privacy-protective settings the default.

### What the practice questions checked

The practice text wasn't captured. Based on the objectives and tutor prompts, the lesson tested:

- Judging whether situations pose a conflict of interest.
- Recognizing transparent communication with stakeholders.
- What a privacy policy must explain.
- What data privacy means.
- What counts as explicit consent under the GDPR.

---

## Lesson 1.6: Ethics of Artificial Intelligence

**Lesson goals:** define AI and summarize its use cases, analyze ethical dilemmas posed by applications of AI, and identify ways AI technology, implementation and practice can be more ethical.

### Scenario

Jasmin assesses projects at **Luna**, the experimental wing of a multinational tech company that works on **moonshot** projects: ideas that are "highly ambitious and only in the exploratory stages" but could change the world. Zoe, Luna's head of R&D, presents three projects: Parker, Visage and Stella.

### What AI is

**Artificial intelligence (AI):** "A machine's ability to think or act like a human." In the lesson it also means the ability to "complete tasks that normally involve human intelligence." "AI allows machines to learn from experience and adjust their behavior, just like we do."

Fill-in answers:

- AI **learns as it goes**. "Only learns something once" describes data storage, not intelligence.
- AI is **constantly adapting**, not unchanging. Applications include generating natural language, recognizing faces and gauging emotions, and predicting economic trends.
- AI can take over complex tasks only **humans** could previously do, not robots.

Quantic's historical aside: people imagined machine intelligence as far back as the 1300s. The field "was officially born at a college workshop in 1956".

> **Beyond the course:** The 1956 workshop was the Dartmouth Summer Research Project on Artificial Intelligence, where John McCarthy's proposal coined the term. The Machine Learning and AI courses later in your program define AI more precisely, distinguishing for example rule-based systems, machine learning, and generative models.

### Project 1: Parker (surveillance and predictive policing)

Parker uses AI to monitor parking lots and garages for suspicious behavior.

**Surveillance:** "Tracking people or places."

Ethical downsides of surveillance (correct answers):

- **It doesn't respect privacy.** Being closely watched is "widely considered an invasion of privacy."
- **It can be used for malicious purposes.** Surveillance is malicious if it leads to abuse or discrimination, even when it starts with good intentions.
- **It can erode trust.** "If everyone's being watched, everyone's a suspect."

The wrong option is "It's always against the law". Laws vary, and many countries allow some surveillance.

Zoe's defense, "Think of all the crime it could prevent!", is **utilitarian** thinking. Quantic asks whether a virtue theorist would reach the same conclusion.

**Predictive policing:** "Using computers to predict crime based on data." Historically it "doesn't have a great track record when it comes to bias and racism."

**The feedback loop.** Parker flags a lot as high-crime. Police **send more patrols and make more arrests** there. The new arrest data goes back into Parker, which now rates the lot as *even more* crime-prone. Each cycle amplifies the trend. The core issue: "police actions will be influencing the data **more** than the lot's rate of crime." Quantic notes that other fields have self-reinforcing AI too, citing Microsoft research on bias in university admissions.

> **Beyond the course:** A minimal simulation makes the mechanism concrete. Two lots have **identical** true crime rates. Lot A starts with one more recorded incident. The model sends most patrols to whichever lot has more recorded crime, and crime is only recorded where police are present to see it.
>
> ```python
> import random
>
> random.seed(0)
> true_rate = {"A": 0.3, "B": 0.3}   # identical underlying crime
> recorded = {"A": 6, "B": 5}        # tiny historical difference
>
> for day in range(10):
>     hot = max(recorded, key=recorded.get)              # model flags the "hot spot"
>     patrols = {lot: (8 if lot == hot else 2) for lot in recorded}
>     for lot, n in patrols.items():
>         # incidents are recorded only where officers are present to observe them
>         recorded[lot] += sum(random.random() < true_rate[lot] for _ in range(n))
>     share = recorded["A"] / sum(recorded.values())
>     print(f"day {day}: A's share of recorded crime = {share:.2f}")
> ```
>
> A's share of recorded crime climbs toward 80%, the share of patrols it receives, even though both lots have the same real crime rate. The data measures *where police looked*, not *where crime happened*. Ensign et al. formalized this as "runaway feedback loops" in predictive policing (2018). Remedies include correcting for unequal observation (sampling) and using outcome data that doesn't depend on where you deployed resources.

### Algorithmic bias

**Algorithmic bias:** "When a computer replicates biases in a data set or its instructions, leading to unfair outcomes."

Quantic's example: two people were booked for similar petty theft. A risk-assessment AI wrongly predicted the Black defendant was more likely than the white defendant to reoffend, based primarily on the color of her skin. This is ProPublica's *Machine Bias* investigation.

Zoe's ideas for reducing bias in Parker:

| Idea | Verdict | Reasoning |
| --- | --- | --- |
| Use complete and representative training data | Good | Incomplete data skews what Parker looks for |
| Document and share how data is selected and kept accurate | Good | Transparency makes it easier to find and remove sources of bias |
| Do real-world testing and monitor Parker once it's live | Good | So adjustments can be made quickly, before many bad predictions |
| Program Parker to ignore data that doesn't fit what it has already learned | Bad | This "would only enforce decisions that have already been made" and contradicts how AI learns from experience |

> **Beyond the course:** "Fair" has several formal definitions, and they can conflict. ProPublica found that Black defendants who did *not* reoffend were wrongly labeled high-risk far more often than white defendants. That is unequal false-positive rates. The tool's maker answered that scores were equally *calibrated* across groups: a given score meant about the same reoffense probability for each. Later work (Kleinberg et al.; Chouldechova; Berk et al.) showed that when base rates differ between groups, a classifier generally cannot satisfy calibration and equal error rates at the same time. So in practice, reducing bias also means choosing which fairness criterion fits the decision, and documenting that choice.
>
> Useful practices beyond Quantic's list:
>
> - **Model cards** and **datasheets for datasets** for documentation.
> - Disaggregated evaluation: report metrics per subgroup, not just overall.
> - Human review for high-stakes decisions.
> - Risk-management frameworks such as the NIST AI RMF, or regulation such as the EU AI Act, which classifies many policing and biometric uses as high-risk or prohibits them.

**Term matching from the review slide:**

- Artificial intelligence: "a computer carrying out tasks that normally require human intelligence."
- Surveillance: "tracking people's movements or monitoring an area."
- Predictive policing: "using existing data to anticipate crime."
- Algorithmic bias: "when a computer's decision creates unfair outcomes."

### Project 2: Visage (facial recognition)

Visage would collect photos from social media and the web and look for possible relatives by facial features, "to connect long-lost family members."

**Facial recognition:** "Verifying someone's identity using an image or video." It's becoming common, but the data involved, "while valuable," could be problematic.

Potentially malicious uses (correct answers):

- **Fake videos (deepfakes):** "photos and videos in which one person is digitally replaced with another." Politicians and celebrities are frequent targets.
- **Police tracking and control of innocent civilians**, not just criminals.
- **Secretly collecting and selling access to photos.** Clearview AI sells access to a database of billions of photos scraped from social media without users' consent.

Not malicious: **doctors using it for medical diagnoses.** Recognizing facial features linked to certain disorders "is a good thing."

**What Luna should do with collected photos to act ethically:**

- Use them in a fair and non-discriminatory way, in line with the code of ethics.
- Tell users what is being collected and how it will be used. "In other words, be transparent!"
- Be accountable for any problems. "The entire computing profession benefits when the ethical decision-making process is accountable."

Wrong answers:

- "Make sure any fake photos or videos are high quality." Altered media deceives viewers, so stay out of that business entirely.
- "Sell access to their photos to anyone." Be discerning about customers.

### Project 3: Stella (self-driving car)

Stella "uses powerful AI to make lightning-fast decisions." Jasmin asks how Stella will know the right decision. The framework classifications (swerve = utilitarianism, red light = deontology, good engineers = virtue theory) are in the Lesson 1.1 table.

Quantic points you to **Moral Machine**, an interactive platform of driverless-car dilemmas where you choose outcomes and compare your answers with others. Its main lesson: there is "little consensus globally about what constitutes ethical decisions" for self-driving cars, and reaching consensus is "a huge challenge" for the companies building them.

> **Beyond the course:** The Moral Machine experiment was published in *Nature* in 2018 (Awad et al.). It gathered millions of decisions from people around the world and found some broadly shared preferences, such as sparing humans over animals and more lives over fewer. It also found significant cultural variation, for example in how strongly respondents preferred sparing the young. The authors note that respondents skewed toward young, college-educated men. Real autonomous-vehicle safety engineering rarely faces trolley-problem choices directly; it is dominated by standards such as ISO 26262 (functional safety) and ISO 21448 (SOTIF).

### Final review: Zoe's intern definitions

- "AI is what enables computers to carry out tasks normally requiring human intelligence." **Right.**
- "Predictive policing is attempting to predict crime based on weather patterns." **Not right.** It predicts crime based on data.
- "Algorithmic bias happens when a computer develops an unfair model based on biased input data." **Right.**
- "Facial recognition is using an image or video of someone to verify their identity." **Right.**
- "Surveillance is only when you monitor people, not places." **Not right.** Surveillance covers places too, as with Parker monitoring a parking area.

### What the practice questions checked

- That AI learns from experience and adapts, taking on tasks that once needed human intelligence.
- The ethical downsides of surveillance, and that it isn't always illegal.
- Recognizing utilitarian reasoning in "the greater good" arguments.
- The predictive-policing feedback loop: more patrols lead to more arrests, which skews the data.
- Good and bad ways to reduce algorithmic bias.
- Matching AI terms to their definitions.
- Malicious vs. beneficial uses of facial recognition.
- Ethical handling of collected data: fair use, transparency, accountability.
- Classifying autonomous-vehicle decisions by framework.
- That there is no global consensus on autonomous-vehicle dilemmas.

---

## Glossary

- **Accessibility:** When information, activities, and places are made usable for as many people as possible.
- **Algorithmic bias:** When a computer replicates biases in a data set or its instructions, leading to unfair outcomes.
- **Artificial intelligence (AI):** A machine's ability to think or act like a human; a computer carrying out tasks that normally require human intelligence.
- **Conflicts of interest:** When someone has multiple interests or loyalties, and promoting one would harm another.
- **Copyright:** A legal protection which gives the creator the exclusive right to make copies of their work and allow others to use it.
- **Data privacy:** When people have control over their own information.
- **Deepfake:** A photo or video in which one person is digitally replaced with another.
- **Deontology:** Also called *rules and duty*; actions are good or bad according to a clear set of rules or obligations. Rule-based.
- **Distributive justice:** Are rewards being distributed fairly based on employees' work?
- **Diversity:** Representation from different groups of people.
- **Environmental harm:** Polluting, emitting greenhouse gases, and wasting resources.
- **Equity:** Treating people as individuals and focusing on their unique needs to help them succeed. A process.
- **Ethical frameworks:** Perspectives that help people select the most ethical course of action.
- **Facial recognition:** Verifying someone's identity using an image or video.
- **Fraud:** Lying or deceiving in order to take something valuable from another person.
- **General Data Protection Regulation (GDPR):** A regulation in EU law that requires you to get explicit consent before collecting, processing, or storing any consumer's data.
- **IDEA principles:** Inclusion, diversity, equity, and accessibility.
- **Inclusion:** An ongoing effort to get everyone involved in all parts of the organization so they feel recognized and appreciated. An outcome.
- **Intellectual property (IP):** A creation of the mind, such as art, music, literature, or source code.
- **Interactional justice:** Are employees treated fairly by their coworkers and manager?
- **IP theft:** Using someone else's work without permission and attribution.
- **Moonshot:** A highly ambitious idea or project, still exploratory, that could change the world.
- **Open source:** In Quantic's description, code that anyone can view, modify, and distribute as they see fit.
- **Organizational justice:** Fairness in the workplace.
- **Planned obsolescence:** Designing products to stop working well at a certain point so consumers buy more.
- **Predictive policing:** Using computers to predict crime based on data.
- **Privacy policy:** A document that explains the ways a company can use customer data.
- **Procedural justice:** Is the process for deciding who gets rewarded a fair one?
- **Software engineering code of ethics:** Sets of principles that guide the ethical conduct of anyone working with technology.
- **Surveillance:** Tracking people or places.
- **Transparent communication:** Being honest and upfront with stakeholders and partners to avoid issues later.
- **Utilitarianism:** An action is ethical if the end result is better than the result of any other action. Outcome-based.
- **Utility:** Benefit and usefulness.
- **Virtue theory:** Morally good people with righteous qualities will naturally make ethical decisions. Person-based.

---

## Where Quantic differs from other sources

- **Deontology as law-following.** Quantic's examples often treat deontology as obeying the law: the hacker poll ("by the rule of law like a deontologist might") and Stella never running a red light. In philosophy, deontology concerns *moral* duties, which can conflict with law. A Kantian would not say an act is right *because* it is legal. For the exam, "follows the rules or law regardless of outcome" means deontology.
- **Virtue theory and the Stella example.** Quantic labels "the engineers are good people, so Stella's rule-breaking must be ethical" as virtue theory. Virtue ethicists judge actions by what a virtuous agent would do in that situation, using practical wisdom. They would not accept "good people built it, so it's right." The item tests the label "person-based," not a philosophically careful position.
- **Only three frameworks.** Ethics courses often add others: care ethics, contractualism, rights-based and justice-based approaches. Quantic's three are the standard core.
- **"The" code of ethics.** Quantic uses "software engineering code of ethics" generically and mixes ACM and IEEE quotes. Formally, the ACM Code, the IEEE Code, and the joint IEEE-CS/ACM Software Engineering Code (version 5.2, with eight principles) are separate documents.
- **Three types of organizational justice.** Much research uses four, splitting interactional justice into interpersonal and informational. Quantic also files "Finn reprimands only Anya" under interactional justice. Some frameworks would call inconsistent rule enforcement a procedural (consistency) problem. Use Quantic's mapping on the exam: favoritism or unequal treatment by the manager is interactional.
- **GDPR and consent.** Quantic says the GDPR requires "explicit consent before collecting, processing, or storing any consumer's data." In the regulation itself, consent is one of six lawful bases for processing (Article 6); the others include contract, legal obligation and legitimate interests. "Explicit" consent is a stricter standard required mainly for special-category data (Article 9). The GDPR also protects "data subjects," not only consumers.
- **Open source and attribution.** Quantic says open-source code can be reused with "no attribution required." Most open-source licenses do require something: permissive licenses (MIT, BSD, Apache) require keeping copyright and license notices, and copyleft licenses (GPL) require sharing derivatives under the same terms. Open source means licensed under terms that meet the Open Source Definition, not free of all conditions.
- **IP theft and attribution.** Quantic defines IP theft as using work "without permission and attribution." Legally, permission (a license) is what matters. Crediting the author doesn't cure copyright infringement, and copying with permission but without credit is often a contract or plagiarism issue rather than "theft." "IP theft" is also a popular term; the legal terms are infringement and trade-secret misappropriation.
- **Fraud.** Quantic's one-line definition is the right intuition. Legal definitions add elements, typically a knowing misrepresentation, intent, the victim's reliance on it, and resulting loss, and they vary by jurisdiction.
- **Facial recognition.** Quantic defines it as *verifying* identity. The field separates *verification* (1:1, "is this the claimed person?") from *identification* (1:N, "who is this?"). Visage's relative-matching and police tracking are identification and matching tasks.
- **"AI learns as it goes."** Quantic presents AI as constantly adapting. Many deployed models are frozen after training and change only when retrained. Feedback loops like Parker's arise because retraining uses data the model's own outputs influenced.
- **Category conventions.** In Lesson 1.4, Quantic files emissions-test cheating under environmental harm, not fraud, and voting-software manipulation under fraud, not public harm. Both could fit either category in real life. The course rule is to classify by the most direct impact.

---

## Further reading

### Codes of ethics

- [ACM Code of Ethics and Professional Conduct](https://www.acm.org/about-acm/code-of-ethics): the full ACM code with guidance on each principle, the source of Quantic's "avoid harm" wording.
- [IEEE Code of Ethics (IEEE Policies 7.8)](https://www.ieee.org/about/corporate/governance/p7-8): the short IEEE code, including "hold paramount the safety, health, and welfare of the public."
- [Software Engineering Code of Ethics and Professional Practice, v5.2 (PDF)](https://people.eecs.ku.edu/~saiedian/811/Papers/se-code-ethics.pdf): full text of the joint IEEE-CS/ACM code with its eight principles and sub-clauses.
- [IEEE Computer Society announcement of the SE Code](https://www.computer.org/press-room/2016-news/code-of-ethics): background on how the joint code was adopted and what it's meant for.
- [ACM US Technology Policy Committee: Principles for Generative AI](https://www.acm.org/binaries/content/assets/public-policy/ustpc-approved-generative-ai-principles): the generative AI guidance Quantic recommends in Lesson 1.4.

### Ethical theory

- [Stanford Encyclopedia of Philosophy: Consequentialism](https://plato.stanford.edu/entries/consequentialism/): a rigorous account of utilitarianism and its variants and objections.
- [Stanford Encyclopedia of Philosophy: Deontological Ethics](https://plato.stanford.edu/archives/fall2025/entries/ethics-deontological/): duty-based ethics, including how it differs from law-following.
- [Stanford Encyclopedia of Philosophy: Virtue Ethics](https://plato.stanford.edu/archives/fall2023/entries/ethics-virtue/): character-based ethics, practical wisdom, and the Aristotelian roots.

### Workplace fairness

- [Colquitt (2001), "On the Dimensionality of Organizational Justice" (PDF)](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Justice/Colquitt_Dimensionality_of_Organizational_Justice.pdf): the standard four-factor model behind Quantic's three types of justice.

### Intellectual property and open source

- [U.S. Copyright Office: Information Circular](https://www.copyright.gov/circs/circ1a.html): official background on the Copyright Office and US copyright registration.
- [USPTO: Copyright basics](https://www.uspto.gov/ip-policy/copyright-policy/copyright-basics): a short official primer on how copyright relates to patents and trademarks.
- [Open Source Initiative: What is Open Source?](https://opensource.org/education/what-is-open-source): the official explanation that open source means licensed under the Open Source Definition's ten criteria.

### Privacy and the GDPR

- [GDPR Article 7: Conditions for consent](https://gdpr-info.eu/art-7-gdpr/): the legal text on proving consent, clear requests, and easy withdrawal.
- [GDPR Article 6: Lawfulness of processing](https://gdpr-text.com/read/article-6/): the six lawful bases, which show consent is only one of them.
- [IAPP: The GDPR's six legal bases for data processing](https://iapp.org/resources/article/refresher-the-gdprs-six-legal-bases-for-data-processing): a practitioner-oriented explanation of when to use each basis.
- [UK ICO: What is valid consent?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/consent/what-is-valid-consent/): a regulator's practical guidance on affirmative action, bundling, and withdrawal.

### Accessibility

- [W3C WCAG 2 Overview](https://www.w3.org/WAI/standards-guidelines/wcag/): the entry point to the main web accessibility standard and its supporting material.
- [WCAG 2.2 specification](https://www.w3.org/TR/WCAG22/): the normative success criteria, for engineers building accessible interfaces.

### AI ethics and fairness

- [ProPublica: Machine Bias](https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing): the investigation behind Quantic's algorithmic-bias example.
- [Berk et al., "Fairness in Criminal Justice Risk Assessments: The State of the Art"](https://arxiv.org/pdf/1703.09207): surveys the competing fairness definitions and the tradeoffs between them.
- [Awad et al., "The Moral Machine experiment," Nature (2018)](https://www.nature.com/articles/s41586-018-0637-6): the published results of the Moral Machine platform Quantic recommends, including cross-cultural differences.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 6 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
