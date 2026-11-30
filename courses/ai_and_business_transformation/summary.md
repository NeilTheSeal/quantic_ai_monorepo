# AI and Business Transformation

This course explains how organizations adopt AI. It is aimed at business decision-makers, not model builders. It starts with vocabulary (LLMs, RAG, fine-tuning, agents, AGI), then moves to economics (how AI is changing work, the five levels of AI capability, scaling laws), then strategy (four adoption paths and a core/context matrix for deciding where to invest), then process (CAIOs, roadmaps, KPIs, bottom-up and top-down use-case discovery). It closes with case studies across B2B, B2C, and nonprofits and a look at future trends such as open-source versus proprietary models.

There are six lessons (1.1 to 1.6). The slides use a running Star Wars-flavored storyline: a "SmartKitchen+" appliance maker with a Rebel insignia, a "BountyHunter" company, Rebel pilots, lightsabers, and the Millennium Falcon dodging asteroids.

**Source note.** Most slide text was not captured. This guide is built from three things:

- Quantic's two-page course summary, which holds the authoritative definitions and lists
- the slide images and lesson objectives that were captured
- a course handout: Consumer Reports' August 2024 comment letter to the U.S. Treasury on AI in financial services

The handout is covered in detail in Lesson 1.5, where its themes (Klarna, chatbot accuracy, consumer-facing risk) fit best. Where a lesson's content survives only as a learning objective or tutor prompt, the guide says so instead of guessing what the slide said.

---

## Lesson 1.1: AI Unlocked: From Chatbots to Superintelligence

**Lesson goal:** Explain foundational AI concepts and summarize their roles in business transformation.

### Framing: a model starts out knowing nothing

The lesson opens with a cartoon robot whose thought bubble reads "I don't know anything." The next image shows a network inside a circle. Its nodes are labeled **"words"** and its connecting lines are labeled **"relationships"**, with some lines thicker than others. The point: a language model works with a network of words and the learned strengths of the relationships between them. It "knows" only what it has learned from data.

> **Beyond the course:** In a real LLM the "words" are **tokens** (sub-word pieces), and each token is represented as a vector of numbers called an **embedding**. The "relationships" are billions of learned **weights** (parameters) in a transformer network. The transformer's attention mechanism lets each token weigh how relevant every other token in the context is. Training adjusts the weights so the model gets better at predicting the next token. Fluent text, and much apparent reasoning, comes out of that one objective applied at huge scale. The thicker and thinner lines in Quantic's image correspond roughly to larger and smaller weights.

### Core definitions (Quantic's wording)

- **Artificial intelligence** is "a branch of computer science that enables machines to perform tasks typically requiring human intelligence."
- **Large language models (LLMs)** are "the key type of AI model, designed to process and generate human language with remarkable fluency."
- **Deep learning** is "a technique involving large-scale neural networks that enable them to ingest, understand, and generate high-quality text at scale."
- **Multimodal models** "can process, integrate, and generate different types of data—text, images, audio, video, and more."
- **Software generation models** are "AI systems that translate natural language into code."
- **AI agents** are "intelligent systems designed to make autonomous decisions and carry out tasks without needing step-by-step human instructions."
- **Foundation models** are "large-scale models trained on vast, diverse datasets and built to serve as the base for many different use cases."
- **Pre-trained models** are "AI systems already trained for general use, then fine-tuned for specific tasks."
- **Retrieval-augmented generation (RAG)** is "a technique that enhances a pre-trained model's responses by retrieving relevant, up-to-date information from external sources, helping overcome the limitations of static training data."
- **Model fine-tuning** "further trains a pre-trained model using domain-specific data."
- **Artificial General Intelligence (AGI)** is "AI that can perform at the level of an average human across all intellectual tasks."
- **Artificial Super Intelligence (ASI)** is "AI that surpasses human intelligence, potentially in every domain or in crucial areas like science and strategic planning."

How these fit together in Quantic's framing:

- A **foundation model** is the general-purpose base.
- A **pre-trained model** is the state it is in before it is specialized.
- There are two ways to adapt it to a business: **RAG**, which supplies external information at answer time, and **fine-tuning**, which changes the model itself through further training.
- **Agents**, **multimodal models**, and **software generation models** are categories defined by capability.
- **AGI** and **ASI** are capability thresholds: an average human across all intellectual tasks, then beyond human.

> **Beyond the course:** Quantic defines deep learning in terms of text. More generally, deep learning means neural networks with many layers that learn representations directly from raw data, whether images, audio, or text. It powered image recognition and speech recognition years before LLMs. LLMs are one application of it.

### RAG: Quantic's diagram

The lesson's RAG schema (also in the course summary as "A Basic RAG Schema") looks like this:

```text
Prompt ───────────────────────────────► Model ──► Response
   │                                      ▲
   └──► [ Data Sources ] ─────────────────┘
          (Retrieval)              (Augmented Generation)
```

The prompt goes to the model. A **retrieval** step also searches external **data sources** and passes what it finds to the model. The model then produces a response from an input that has been augmented with that information. This is **augmented generation**.

**How RAG helps adapt a foundation model for a business** (the lesson's review question): a foundation model knows only its training data, which is general, frozen at a point in time, and has none of the company's private information. RAG lets the model pull in relevant, up-to-date information from the company's own sources at answer time, such as product manuals, policies, or a knowledge base. It does this without retraining the model.

### Fine-tuning: Quantic's diagram

```text
Old Model ──► Additional Training Data ──► New Model
```

In the image, the "new model" has the same network shape as the old one, but some nodes and connections have changed color. Fine-tuning changes the model's internal weights. RAG leaves the model unchanged and changes only what it is given to read.

> **Beyond the course: RAG vs. fine-tuning in practice**
>
> | Question           | RAG                                                       | Fine-tuning                                                   |
> | ------------------ | --------------------------------------------------------- | ------------------------------------------------------------- |
> | What changes?      | The input (context added to the prompt)                   | The model's weights                                           |
> | Best for           | Facts, documents, fast-changing knowledge, citing sources | Style, format, tone, specialized task behavior, domain jargon |
> | Updating knowledge | Re-index the documents (cheap, immediate)                 | Retrain (slower, costs more)                                  |
> | Traceability       | Can show which document supported an answer               | Knowledge is spread through the weights and hard to trace     |
> | Failure mode       | Bad retrieval leads to a bad answer                       | Can "forget" general skills; can still hallucinate            |
>
> A rule of thumb: use RAG to change **what the model knows**, and fine-tuning to change **how it behaves**. Many production systems use both. A minimal RAG loop in Python-flavored pseudocode:
>
> ```python
> def answer(question, index, llm, k=3):
>     # Retrieval: find the k most relevant chunks via vector similarity
>     docs = index.search(embed(question), top_k=k)
>     context = "\n\n".join(d.text for d in docs)
>     # Augmented generation: the model answers with the retrieved context
>     prompt = (
>         "Answer using only the context below. If the answer is not there, say so.\n\n"
>         f"Context:\n{context}\n\nQuestion: {question}"
>     )
>     return llm.generate(prompt)
> ```
>
> The real engineering work sits in chunking the documents, choosing an embedding model, retrieval quality (often hybrid keyword plus vector search, then re-ranking), and evaluation.

> **Beyond the course: agents.** An "agent" is usually an LLM running in a loop. It plans a step, calls a **tool** (search, code execution, an API, a database), looks at the result, and decides what to do next until the goal is met. Autonomy is a spectrum. At one end are fixed workflows where the LLM fills in steps; at the other, open-ended agents choose their own actions. Higher autonomy increases both usefulness and risk. That is why agents need guardrails, permission limits, and human checkpoints for consequential actions.

> **Beyond the course: AGI definitions vary.** Quantic's benchmark is "an average human across all intellectual tasks." Other definitions differ. OpenAI's charter speaks of highly autonomous systems that outperform humans at most economically valuable work. Google DeepMind's "Levels of AGI" paper (Further reading) rates systems on two axes: generality (narrow vs. general) and performance (from "Emerging" up to "Superhuman"). On that scale, Quantic's "average human" sits low on the performance axis. When someone claims "AGI is near", find out which definition they mean.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor review prompt was:

- How does RAG help adapt a foundation model for a business? (It retrieves relevant, up-to-date external or company information at answer time, overcoming static training data without retraining.)

---

## Lesson 1.2: The AI-Driven Economy

**Lesson goals:**

- Analyze the economic impact of AI, considering productivity, automation, and industry transformation (slides 1–9, 21).
- Differentiate between the levels of AI capability and their implications for business and society (slides 10–13, 16, 19–20).
- Predict potential future AI advancements based on scaling laws, current trends, and emerging technologies (slides 14–15, 17–18).

The lesson opens by reviewing a Lesson 1.1 question: _How do AI agents accomplish tasks?_ In Quantic's terms, agents make autonomous decisions and carry out tasks without needing step-by-step human instructions.

### Five ways AI is reshaping the workplace and economy

Quantic lists "five major ways that AI is reshaping the modern workplace and economy":

1. **Increased worker productivity**
2. **Fully automated low-level knowledge work**
3. **Robotic automation of manual labor** (illustrated by a drone delivering a microwave to a suburban house)
4. **Accelerated innovation and scientific discovery** (illustrated by a humanoid robot at a lab microscope)
5. **Transformed business structures and decision-making systems**

The list runs from AI helping people (1), through AI replacing tasks (2–3) and AI creating new knowledge (4), to AI changing how organizations themselves are structured (5).

### Five levels of AI capability

Quantic lists "five levels of AI capability to be aware of, in ascending order of sophistication":

1. **Chatbots and Conversational AI**
2. **Reasoners and Human-Level Problem Solving**
3. **Agents and Autonomous Action**
4. **Innovators and AI-Assisted Invention**
5. **Organizations and AI Replacing Traditional Work Structures**

You can line these up with the economic impacts. Chatbots mainly raise productivity. Agents automate knowledge work. Innovators speed up discovery. "Organizations" AI changes business structures.

The lesson's closing review question asks what risks can arise when AI manages an investment firm. That is a level-5 ("Organizations") scenario.

> **Beyond the course: where the five levels come from.** This ladder matches a classification OpenAI reportedly shared with employees in July 2024, first reported by Bloomberg. In it, chatbots have conversational language; reasoners solve problems at a human level; agents take actions on users' behalf; innovators aid invention; and organizations can do the work of an entire organization. At the time, OpenAI said it was at Level 1 and nearing Level 2. Quantic's summary presents the ladder without attribution. It is one company's internal roadmap, not an industry standard. Google DeepMind's "Levels of AGI" is an alternative.

> **Beyond the course: risks when AI runs an investment firm.** The review question has no captured answer key. Reasonable answers include:
>
> - **Accountability gaps:** who is responsible when an autonomous system loses client money?
> - **Opacity:** decisions that nobody can explain to regulators or clients.
> - **Hallucinated or wrong analysis** being acted on at speed.
> - **Correlated failure:** many firms using similar models can amplify market moves, as in flash crashes.
> - **Misaligned objectives:** a model that maximizes return may take hidden tail risk or bend rules.
> - **Security and manipulation:** adversarial inputs and data poisoning.
> - **Regulatory and fiduciary-duty violations.**
>
> The general lesson: the more autonomy an AI has, the more governance, monitoring, and human oversight it needs.

### Scaling laws and recursive self-improvement

- **Scaling laws** are "principles that predict exponential improvements as models grow in size and are trained on larger datasets."
- **Recursive self-improvement** is "the process by which AI systems enhance their own design, training, or development methods to create increasingly capable successors."

Together they explain the lesson's forecasting stance. Scaling laws suggest that bigger models trained on more data keep getting better in predictable ways. Recursive self-improvement is the mechanism by which progress could speed up past that, with AI helping build better AI. The course uses these ideas to predict future advancements, including the path toward AGI and ASI from Lesson 1.1.

> **Beyond the course: what scaling laws actually say.** In the research literature (Kaplan et al., 2020), scaling laws are **power laws**. A model's test loss falls smoothly and predictably as parameters (N), data (D), and compute (C) increase, across many orders of magnitude. For model size, roughly:
>
> ```text
> L(N) = (N_c / N) ^ α_N        with α_N ≈ 0.076
> ```
>
> Worked example: making a model 10x larger multiplies loss by 10^(−0.076) ≈ 0.84, about a 16% reduction. Another 10x (100x total) gives about 0.84 × 0.84 ≈ 0.71. So each **multiplicative** increase in resources buys a roughly constant improvement. Exponentially growing inputs produce steady, predictable gains, not exponentially growing ability. Hoffmann et al. (2022, "Chinchilla") then showed that many large models were undertrained for their size. For a fixed compute budget, parameters and training tokens should grow together. Their 70B-parameter Chinchilla, trained on about 4x more data, beat the much larger Gopher on the same compute. Downstream capabilities sometimes jump more sharply than the smooth loss curve would suggest, and that is part of why forecasts of capability (rather than loss) stay contested.

> **Beyond the course: recursive self-improvement.** The idea goes back to I. J. Good's 1965 "intelligence explosion" argument: a machine better than humans at designing machines could design a better successor, and so on. Today the realistic forms are partial. AI writes code for AI research, generates synthetic training data, tunes hyperparameters, and evaluates other models. Whether this compounds into runaway improvement is an open question. It is a central topic in AI safety discussions.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor review prompts were:

- How do AI agents accomplish tasks? (They make autonomous decisions and carry out tasks without step-by-step human instructions.)
- What risks can arise when AI manages an investment firm? (Level-5 "Organizations" risks: accountability, opacity, errors at scale, misaligned objectives.)

---

## Lesson 1.3: AI Adoption Strategies for Business

**Lesson goals:**

- Describe various AI adoption strategies and their applications in business.
- Compare and contrast different AI adoption strategies, evaluating their advantages and limitations.
- Assess the costs and benefits associated with each AI adoption strategy.
- Determine the feasibility and logical sequencing of AI adoption strategies based on organizational readiness and resource availability.

Opening review question: _How can AI accelerate scientific discovery?_ This links back to economic impact #4 and capability level 4 ("Innovators") from Lesson 1.2.

### Use case

A **use case** is "the specific situation where AI is used to solve a problem or enhance a process." Adoption decisions are made use case by use case. Organizations do not "adopt AI" in the abstract.

### Four broad paths to adopting AI

Quantic lists four paths:

1. **Empowering employees to use foundation models and chatbots**
2. **Purchasing vendor-built AI apps or agents**
3. **Developing custom AI-driven apps or agents in-house**
4. **Innovating your business model with AI**

The lesson's running example is a smart-appliance company (the "SmartKitchen+" fridge, shown as a futuristic refrigerator and a Star Wars-style ad). It is used to show where each path fits.

> **Beyond the course: how the four paths typically compare.** The lesson's detailed comparison slides were not captured. This table is a general synthesis:
>
> | Path                                            | Cost and effort                             | Speed to value   | Differentiation                   | Main risks                                        |
> | ----------------------------------------------- | ------------------------------------------- | ---------------- | --------------------------------- | ------------------------------------------------- |
> | 1. Employees use foundation models and chatbots | Low (licenses, training, usage policy)      | Fast             | Low (competitors can do the same) | Data leakage, inaccurate outputs, uneven adoption |
> | 2. Buy vendor AI apps or agents                 | Moderate (subscription, integration)        | Fast to moderate | Low to moderate                   | Vendor lock-in, fit, data governance              |
> | 3. Build custom apps or agents in-house         | High (talent, data, infrastructure, upkeep) | Slow             | High                              | Execution risk, ongoing maintenance               |
> | 4. Innovate the business model                  | Highest (strategic change)                  | Slowest          | Potentially transformative        | Strategic bet; may cannibalize current business   |
>
> A common sequence goes in list order. Path 1 builds AI literacy and surfaces use cases. Path 2 captures quick wins in functions that don't set the company apart. Path 3 is kept for areas where the company competes and has distinctive data. Path 4 becomes realistic once the organization has the skills and evidence from the earlier stages. This is the "organizational readiness and resource availability" logic named in the lesson goals. Paths can also run in parallel across different functions.

### The core/context × mission-critical/enabling matrix

To decide where AI investment belongs, the lesson sorts business activities on two axes:

- **Core vs. context:** does this activity set the business apart, or is it something every company must do?
- **Mission-critical vs. enabling:** would failure be severe, or does the activity support other work?

The SmartKitchen+ example fills in the matrix like this:

|                      | **Core**             | **Context**                |
| -------------------- | -------------------- | -------------------------- |
| **Mission-critical** | Appliance innovation | Supply chain and logistics |
| **Enabling**         | Marketing            | Tech support and tutorials |

Quantic's rule (from the course summary): **"Heavy investment is warranted when AI would support a core, mission-critical aspect of the business."** In the summary graphic, the mission-critical/core cell is the highlighted one.

> **Beyond the course:** This matrix comes from Geoffrey Moore's core/context framework (developed in _Dealing with Darwin_). In Moore's terms, **core** work sets the company apart and wins customer preference ("how we win"). **Context** is everything else ("table stakes"). Some context work is still **mission-critical**: Moore's example is Amazon's delivery, which customers take for granted and where mistakes are punished hard. Moore's advice is to put the best resources on mission-critical core, and to free up resources from mission-critical context (often by standardizing, outsourcing, or automating it) to fund that core. Applied to AI:
>
> - Mission-critical core suggests building custom AI (path 3) or rethinking the business model (path 4).
> - Context functions suggest buying vendor tools (path 2).
> - Enabling functions are a good fit for employees using general chatbots (path 1).

### What the practice questions checked

No practice questions were captured for this lesson. The tutor review prompts were:

- How can AI accelerate scientific discovery?
- Can you name the four main AI adoption strategies for business? (Empower employees with foundation models and chatbots; buy vendor-built apps or agents; build custom apps or agents in-house; innovate the business model.)

---

## Lesson 1.4: The AI Adoption Process

**Lesson goals:**

- Explain the key principles of leading AI adoption within an organization (slides 2–4).
- Apply leadership strategies to facilitate AI adoption and overcome organizational challenges (slides 5–7).
- Outline the step-by-step AI adoption process, from identifying use cases to implementation (slides 8–16).
- Evaluate different AI adoption approaches to determine the most effective strategy for a given organizational context (slide 17).

Opening review question: _What are the four main AI adoption strategies businesses can use?_ (See Lesson 1.3.)

### Leadership: why executives matter

The lesson's closing review question is _why executive leadership is crucial for successful AI adoption_. Quantic's answer is built into its definition of the **Chief AI Officer (CAIO)**: "a C-suite leader responsible for aligning AI strategy with business goals, identifying high-impact opportunities, and coordinating efforts across the organization to ensure cohesive and effective AI integration." Without senior ownership, AI efforts drift away from business goals, high-value opportunities are missed, and departments run disconnected pilots.

### Training at two levels

The course summary separates what each group needs:

- **Senior managers** "need to understand AI's strengths, limits, and ethical implications to make informed strategic decisions."
- **Employees** "need the skills to integrate AI into their daily workflows."

Lesson 1.5 opens by asking how leaders should **encourage AI experimentation**, which shows that experimentation is one of this lesson's leadership strategies.

> **Beyond the course: encouraging experimentation in practice.** Common tactics:
>
> - Publish a clear acceptable-use policy that says which data may go into which tools, so people feel safe trying things.
> - Provide approved, enterprise-licensed tools so people don't drift to personal "shadow AI."
> - Run hackathons and set aside time for experiments.
> - Have leaders visibly use AI themselves.
> - Share and reward successful use cases internally.
> - Treat failed pilots as learning, not as career risk.

### Identifying use cases: bottom-up and top-down

The lesson describes two directions for finding use cases:

- **Bottom Up:** "Employees and managers at all levels surface AI use cases based on their daily workflows."
- **Top Down:** "Senior leaders and department heads define AI priorities aligned with broader business goals."

The diagram shows the two as arrows pointing in opposite directions. Bottom-up finds practical, workflow-level opportunities. Top-down keeps them aligned with strategy. The lesson's process example uses a company called "BountyHunter."

### Planning and measurement

- An **AI roadmap** is "a plan that lays out the steps, timelines, and resources needed for implementation."
- **Key performance indicators (KPIs)** are "quantifiable measures that show whether objectives are being met."

The process slides (8–16) take adoption from identifying use cases through implementation. The roadmap sequences the work, and KPIs show whether each initiative is delivering.

> **Beyond the course: a worked example of the process.** Suppose a customer-service organization goes through the steps:
>
> 1. **Collect use cases** both ways. Agents suggest "draft replies to common tickets" (bottom-up). Leadership sets "cut cost per contact while keeping satisfaction" (top-down).
> 2. **Prioritize** by scoring each candidate on impact × feasibility (data availability, risk, effort). Choose one or two pilots.
> 3. **Choose a path** (Lesson 1.3). Ticket drafting is context work, so buy a vendor tool or configure a foundation model with RAG over the help-center articles.
> 4. **Roadmap:** an 8-week pilot with 20 agents, a review gate, then rollout over a quarter, with a named owner and budget.
> 5. **KPIs**, set before launch with baselines:
>    - average handle time (e.g., from 9.0 to 7.0 minutes)
>    - first-contact resolution rate
>    - customer satisfaction (CSAT) held at or above baseline
>    - share of AI drafts sent with little editing
>    - escalation and error rates
> 6. **Review and scale** or stop, based on the KPIs.
>
> KPIs should measure business outcomes, not just usage. "Number of prompts sent" shows adoption, not value.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor review prompts were:

- What are the four main AI adoption strategies businesses can use?
- Why is executive leadership crucial for successful AI adoption? (To align AI strategy with business goals, find high-impact opportunities, and coordinate across the organization, which is the CAIO's role.)

---

## Lesson 1.5: AI Adoption in Practice

**Lesson goals:**

- Analyze real-world examples of AI adoption across various industries and sectors.
- Examine case studies to identify key factors influencing successful AI implementation.
- Differentiate between AI adoption approaches in B2B, B2C, and non-profit organizations.

Opening review question: _How should leaders encourage AI experimentation?_ (See Lesson 1.4.)

### Sectors: B2B, B2C, nonprofit

The lesson compares adoption across **B2B** (business-to-business), **B2C** (business-to-consumer), and **nonprofit** organizations. Its review question asks why **B2C AI applications may have less tolerance for hallucinations than B2B applications**.

> **Beyond the course: why B2C tolerates hallucinations less.**
>
> - B2C systems talk directly to large numbers of members of the public. They are usually unsupervised, and users can't judge whether an answer is right.
> - One wrong answer, repeated across millions of users, is a reputational and legal incident. Companies have been held responsible for what their chatbots promised.
> - Consumer-protection law applies.
> - B2B users are often trained professionals with a human in the loop who checks the output, and the system works inside narrower, contractually defined tasks.
>
> The Consumer Reports handout below makes the same argument for finance. It calls for high accuracy standards for consumer-facing chatbots and for firms to stay liable for their outputs.

### Case study: Klarna

The lesson includes Klarna (slide 8). The course handout gives the figures: Klarna, "a Swedish-based buy now, pay later (BNPL) company," said its OpenAI-powered virtual assistant was handling **two-thirds of all customer service chats (2.3 million conversations) one month after its global launch**.

> **Beyond the course:** Klarna's February 27, 2024 press release added that the assistant was doing work equivalent to about 700 full-time agents. It also said customer satisfaction was on par with human agents. Treat vendor-reported figures like these as claims, and look for later independent reporting before using them as benchmarks.

### Course handout: Consumer Reports on AI in the financial sector (2024)

Quantic distributes this document, but its positions belong to **Consumer Reports (CR)**, an independent nonprofit consumer advocacy group. It is CR's August 12, 2024 response to the U.S. Treasury's Request for Information (RFI) on "Uses, Opportunities, and Risks of Artificial Intelligence in the Financial Services Sector," signed by Jennifer Chien, Senior Policy Counsel. It answers RFI Questions 7, 9, 10, 14, and 18. It shows in detail what a B2C deployment's risks look like in a regulated industry.

#### The central thesis: "a double-edged sword"

Finance has long used algorithms for underwriting and trading. CR says recent advances in machine learning are game-changing because the models "learn by themselves" and can use alternative and unstructured data.

- **Use cases** named: chatbots and virtual assistants, augmenting or automating credit underwriting, digital marketing, fraud monitoring.
- **Benefits:** more access to credit for consumers with thin credit histories, new and cheaper products, faster customer service.
- **The same uses carry risks.** Models that widen access can "perpetuate and exacerbate bias." Targeted marketing can push predatory products by exploiting behavioral biases. GenAI customer service can give wrong answers or block consumers from reaching live agents.

CR says an effective safeguard framework must cover several dimensions:

1. Strong **risk management frameworks and governance**, plus internal and external **audits and impact assessments**.
2. **Affirmative obligations** on developers and deployers, such as mitigating discrimination throughout the model pipeline and meeting high accuracy standards for consumer-facing GenAI.
3. **Individual consumer rights**, including disclosure of AI use and the right to contest AI-driven decisions.

#### Question 7: explainability and bias

**The problem.** Complex models such as neural networks are opaque "black boxes." A 2021 FICO study found that **65% of companies surveyed could not explain how specific AI decisions or predictions were made**. Without transparency:

- institutions struggle to find and fix sources of bias
- they cannot comply with **adverse action notice** requirements, which require disclosing the key factors behind an adverse credit decision
- consumers cannot see why they were rejected, fix errors, or learn how to improve their eligibility

**Two approaches to transparency** within explainable AI (XAI):

1. **Post hoc explainability**: "applying techniques on top of 'black box' models" to show how a model reaches decisions.
   - **SHAP (Shapley Additive Explanations)** explains which input features have the biggest impact on a model's conclusions. It works for **local** explanations (one particular input and output) and **global** ones (how the model works overall). CR's footnote describes SHAP as omitting features over many iterations and measuring the resulting change, giving a cumulative measure of each feature's importance and contribution.
   - **LIME (Local Interpretable Model-Agnostic Explanations)** uses simpler models built to mimic the complex one. An example is a linear **surrogate model** trained on the complex model's predictions around one data point, which shows which features drove that particular prediction. LIME gives **local** explanations.
   - **Limitations:**
     - The techniques may not be robust enough. They struggle to capture **latent variables** (inferred, not directly observed) and **interaction effects** between variables.
     - It is unclear whether they are specific and accurate enough for adverse action notices. CFPB Circular 2022-03 warned that such explanations only approximate the model, and that creditors must be able to validate those approximations.
     - They do not help institutions fine-tune models to fix the issues found.
     - They do not give explanations that non-technical stakeholders can understand.
2. **Inherent interpretability**: "building a model that is inherently interpretable and transparent from the start." What the model learns about variables, interactions, and predictive power is visible to users.
   - Benefits: a range of stakeholders can understand it, it is easier to fine-tune, and it supports clearer, more actionable adverse action notices.
   - **Main drawback:** it limits how complex the model can be, which may limit performance.

**CR's proposed approach: proportionate and specific to the use case.**

- For general explanations of how a model works, such as marketing or fraud monitoring models, post hoc techniques may be enough. They should be backed by stronger governance: human oversight, data governance, and searches for **less discriminatory alternative (LDA)** models.
- To pinpoint the specific factors behind a **consequential decision** affecting a consumer's rights, post hoc techniques may not be enough, and inherently interpretable approaches should be used.

There are currently "no uniform definitions or benchmarks" for how much transparency is enough. CR wants regulators to clarify accuracy requirements for post hoc techniques, when minimum interpretability should be required, and what counts as justification for using less interpretable models.

**CR's position:** if a tool "is so complex that the company using it cannot provide specific, accurate, clear, and actionable explanations for the outputs it generates, it should not be used in consequential decisions." CR cites **EIOPA** (the European Insurance and Occupational Pensions Authority). EIOPA says insurers should use interpretable models as far as possible where the impact on consumers is high, such as pricing and underwriting. It also notes that post hoc techniques give only rough explanations for black-box systems that use non-traditional data like **telematics**.

> **Beyond the course: SHAP in more detail.** CR's footnote simplifies how SHAP works. **Shapley values** come from cooperative game theory. A feature's value is its marginal contribution to the **prediction**, averaged over every possible order in which features could be added. It is not measured by changes in model "performance." A toy example: a credit model's baseline (average) output is 0.50. It outputs 0.70 when it knows only income, 0.30 when it knows only debt, and 0.60 when it knows both.
>
> ```text
> phi(income) = ½[(0.70 − 0.50) + (0.60 − 0.30)] = ½(0.20 + 0.30) = +0.25
> phi(debt)   = ½[(0.30 − 0.50) + (0.60 − 0.70)] = ½(−0.20 − 0.10) = −0.15
> Check: 0.50 + 0.25 − 0.15 = 0.60  (the contributions add up to the prediction)
> ```
>
> That additivity is the "A" in SHAP. With the `shap` library:
>
> ```python
> import shap
> from sklearn.ensemble import GradientBoostingClassifier
>
> model = GradientBoostingClassifier().fit(X_train, y_train)
> explainer = shap.Explainer(model, X_train)   # X_train is the background distribution
> sv = explainer(X_test)
>
> shap.plots.waterfall(sv[0])   # local: why this one applicant got this score
> shap.plots.beeswarm(sv)       # global: which features matter across all applicants
> ```
>
> Inherently interpretable alternatives include logistic regression with monotonic constraints, scorecards, and generalized additive models (GAMs and EBMs). These often come close to boosted-tree accuracy on tabular credit data.

#### Question 9: three key risks to consumers

**Risk 1: Algorithmic discrimination across the customer lifecycle.**

**Algorithmic discrimination** "occurs when an algorithmic decision system repeatedly creates unfair or inaccurate outcomes for a protected class." The biases show up as incorrect or biased decisions, causing financial exclusion or unfair pricing.

Sources of discrimination:

- **Data:** incorrect, incomplete, or unrepresentative training data, and biased collection or processing. A 2021 Stanford/University of Chicago study found that thin mortgage credit-history data for minority and low-income groups led to less precise predictions for them, which helped explain gaps in approval rates.
- **Historical bias:** underwriting data reflects past discrimination. Because of systemic racism, Black and Latinx Americans are more likely to have damaged credit or lower scores and to have been sold high-cost loans. Models trained on this data perpetuate those gaps.
- **Design and proxies:** models with hundreds or thousands of features may use **proxies** for race or other protected traits without ever using protected-class data directly. A 2022 study cited as an NYU study (Fuster et al., _Journal of Finance_) found that mortgage pricing algorithms used factors correlated with race, such as nearby college education levels, which inflated interest rates for minorities.

AI vs. traditional systems: traditional systems discriminate too, and AI/ML is not inherently more or less discriminatory. But AI/ML:

- is not as objective as it looks, because humans design it and the data shapes it
- can be deployed cheaply **at scale**, so it affects more people
- can make **automated decisions**, so bias goes unchecked
- **lacks transparency**, so bias is harder to find

The CFPB and other agencies warned in an April 2023 joint statement about automated systems that "automate discrimination." CR also stresses that AI/ML _could_ be **less** discriminatory than current approaches, but only if clear, robust standards are in place.

Across the customer lifecycle:

- Credit underwriting and pricing get the most attention, especially fintech lenders using alternative data.
- **Targeted marketing** can cause **"digital redlining"** (groups unfairly excluded from better products) or **"steering"** (groups targeted with inferior offers).
- **Fraud monitoring:** a lawsuit claims State Farm's fraud detection had a disparate impact on Black customers, with extra documentation and delayed claims. Consumers have also been locked out of bank accounts by false positives.
- CR's recommendation: anti-discrimination safeguards should cover **all** relevant use cases, not just credit.

**Risk 2: Lack of external transparency and due process rights.** CR says consumers need three due process rights.

1. **Notice that AI is used** in a consequential decision, such as whether they qualify for a loan. Examples:
   - OMB's March 2024 memo (M-24-10) requires agencies to give notice and access to documentation.
   - The 2023 EU Consumer Credit Directive requires telling consumers when a personalized offer is based on automated processing.
   - The Colorado AI Act requires deployers of high-risk systems to notify consumers before a consequential decision.
2. **Clear explanations of adverse decisions**: specific, accurate key factors and underlying data, so consumers can correct errors and understand how to improve. The Colorado AI Act requires disclosing the principal reasons, including the type and source of the data.
   - The CFPB ran a 2020 "tech sprint" on adverse action notices.
   - Its circulars said notices must give specific, accurate reasons whatever the technology, and must not rely on sample-form checklists or vague reasons.
   - Following Singapore MAS's **FEAT** principles (Fairness, Ethics, Accountability, Transparency), which highlight **counterfactuals**, CR says explanations should answer five questions:
     - How the decision was made
     - The top reasons behind it, both positive and negative
     - What actions could have produced a better outcome
     - How the decision affected the consumer
     - What redress options exist
   - CR also wants adverse action notices extended beyond credit. NYDFS's July 2024 insurance circular requires disclosing all information behind an adverse decision, including its source. Failing to do so may be an unfair or deceptive practice.
3. **A right to appeal for human review.** The Colorado AI Act and **GDPR Article 22** provide this. Appeal procedures and timeframes must be clear and accessible.

**Risk 3: GenAI-enabled customer service.**

- **GenAI** is a subset of AI/ML that can generate new content: text, images, sound.
- **LLMs** are a type of GenAI: neural-network models trained on massive unstructured data that "learn to predict the probability of the next word."
- Foundation models such as ChatGPT can cover many topics, but they carry embedded bias.

The landscape:

- Bank assistants combine NLP, LLMs, voice analytics, predictive analytics, recommendation engines, and account data.
- Estimates: **11% of banks** offer first-generation AI virtual assistants, and **28% of bank chatbots** have advanced capabilities like NLP.
- Klarna's assistant is the example of scale (see above).
- **Traditional chatbots** were rule-based and handled simple questions. **Virtual assistants** handle complex queries, make transfers and bill payments, send predictive alerts (cash shortfalls, duplicate charges), and give personalized insights. In future they may give financial advice.

Benefits: faster resolution of simple tasks, and a possible "virtual financial advisor" for people who could never afford a human one.

Risks:

- **Unable to resolve urgent issues**, through limited functionality and barriers to reaching humans, or deliberate stonewalling. In CR's February 2024 survey, chatbot users were **three times** more likely than people who dealt with a live representative to say they didn't get the help they wanted (**58% vs. 21%**), and **47%** had trouble reaching a live representative.
- **Inaccurate information**: LLMs produce outputs "based on probability, not predictive analytics or logical reasoning" and are known for **hallucinations**, "factually inaccurate statements that may be presented in a very plausible sounding manner."
- **Manipulation**: virtual _sales_ assistants optimized for profit can push unsuitable products. Targeted marketing exploits behavioral biases or produces digital redlining.

Emerging good practices for chatbots and assistants:

- clear **disclaimers** that the consumer is talking to a bot
- an **easily accessible way to escalate to a human**
- clear information about the tool's **capabilities and limitations**
- **high consumer protection standards, especially accuracy**. Using GenAI does not relieve the institution of liability for its outputs.

The technical measures CR lists for improving accuracy and reducing hallucinations:

```text
prompt engineering, routing, model fine-tuning   -> adapt LLM calls to specific tasks
retrieval augmented generation (RAG)             -> ground responses in relevant context
input guardrails                                 -> block problematic questions
output guardrails                                -> block problematic responses
rigorous, repeatable evaluation                  -> enable test-driven development
```

RAG and fine-tuning are the Lesson 1.1 concepts, here used as risk controls. For targeted marketing, CR calls for limits on data harvesting, easy opt-outs, and guidance on when tactics become **UDAAP** violations (unfair, deceptive, or abusive acts or practices).

> **Beyond the course: what the CR technical list means in engineering terms.**
>
> - **Routing** sends each request to the right model, prompt, or deterministic handler. For example, balance lookups go to an API call, not to free-text generation.
> - **Guardrails** are classifiers or rules applied before and after the LLM: refusing out-of-scope questions, blocking personal-data leaks, checking that numbers match the account data.
> - **Evaluation** means a versioned test set of real and adversarial queries with expected behavior. It runs on every prompt or model change, like a unit test suite. This is what "test-driven development" means for LLM applications.

#### Question 10: addressing fair-lending risk through the model pipeline

CR's main point is to act **throughout the model development pipeline**, not after the fact.

- **Data collection:** avoid biased collection, and make sure training data is representative and complete across groups.
- **Pre-processing:** choices about **data imputation** and **encoding** can raise or lower bias.
- **Proxies:** test for close proxies of protected traits and exclude them. Guidance is needed on variables likely to carry disparate impact, such as standardized test scores.
- **Post-deployment:** keep monitoring for emerging discrimination.
- **Modeling and training:** run a robust search for, and use, **less discriminatory alternative (LDA) models**. Techniques:
  - **Adversarial debiasing:** a second "adversary" model tries to predict protected-class status from the primary model's predictions, and the primary model is adjusted step by step until the adversary can't.
  - **Joint optimization:** optimize two objectives at once, such as accuracy and minimal disparity.
  - **Optimized searches** over combinations of variables.

  These make it possible to find models with similar performance and less disparity, "a win/win."

**Disparate impact** "involves facially neutral policies that have a disproportionately adverse effect on a protected class, regardless of intent." The doctrine's **three-step test**:

1. The plaintiff establishes a prima facie case of disparate impact.
2. The defendant must show a legitimate business justification.
3. The defendant can still be liable if an **alternative serves the same business need with less disparate impact**.

The CFPB (Regulation B commentary), HUD (its Fair Housing Act discriminatory-effects rule), and others treat the LDA search as a core element of the doctrine.

**Model multiplicity** is the research finding that "there are multiple possible models that are equally effective at a given task." It follows that when a system shows disparate impact, "in almost all cases, a less discriminatory algorithm exists" (Black et al.). So there no longer needs to be a significant trade-off between performance and fairness. The question is no longer _whether_ an LDA exists but _how_ to find and implement it. The EEOC has said that failing to adopt a less discriminatory alternative that was considered during development "may give rise to liability."

Why this suits ML:

- ML development already involves choosing among many candidate models, so disparate impact can simply be added as another selection criterion.
- An LDA search fixes discrimination **ex ante**, before consumers are harmed.
- OMB M-24-10 requires agencies to mitigate algorithmic discrimination before using AI.

Recommendations:

- The CFPB should formalize its staff's stated expectation that LDA searches are part of **ECOA** (Equal Credit Opportunity Act) compliance.
- LDA searches should extend beyond credit. NYDFS already calls for them in insurance, and UDAAP's "unfair" prong could reach discrimination.
- Regulators should give guidance on:
  - how often and how deeply to search for LDAs
  - fairness metrics, such as **adverse impact ratio (AIR)** and **standardized mean difference (SMD)**
  - debiasing techniques
  - how to judge whether an LDA is viable

> **Beyond the course: computing the fairness metrics CR names.** The **adverse impact ratio** is the favorable-outcome rate of the protected group divided by that of the control group. A common screening threshold is 0.80, the "four-fifths rule" from U.S. employment-selection guidelines.
>
> ```python
> applied  = {"control": 600, "protected": 450}
> approved = {"control": 480, "protected": 270}
>
> rate = {g: approved[g] / applied[g] for g in applied}   # control 0.80, protected 0.60
> air = rate["protected"] / rate["control"]               # 0.75 -> below 0.80, flag for review
> ```
>
> The **standardized mean difference** is used for continuous outputs such as scores or prices: (mean of protected − mean of control) / pooled standard deviation. Magnitudes around 0.2–0.3 are often treated as practically meaningful. An LDA search in practice means training many candidate models (different features, hyperparameters, constraints), plotting each model's accuracy (e.g., AUC) against AIR, and picking a model near the best accuracy with the least disparity.

#### Question 14: insurance

Insurers use AI/ML for marketing, underwriting and pricing, claims, and fraud. Documented harms:

- **Fraud flags** tied to race or proxies, as in the State Farm suit.
- **Telematics** pricing (driving data) that may create unintended disparate impact.
- **Pricing based on willingness to pay rather than risk.** A joint investigation by CR and _The Markup_ found that a proposed Allstate algorithm seemed to set prices by how much a customer would pay, or overpay, without leaving.

CR has long advocated pricing based on risk, without variables that have little causal link to claims, such as credit scores. Regulation is a "patchwork." Many state insurance laws don't recognize disparate impact. CR wants clarity on **optimized pricing**, citing EIOPA's position that willingness-to-pay optimization should be avoided where it unfairly harms consumers, especially vulnerable consumers, protected classes, and lines of business essential to financial inclusion.

#### Question 18: CR's full list of recommended enhancements

1. Clarity and consistency on internal transparency requirements, including when inherent interpretability is required
2. Requiring that consumers be told when AI helps make a consequential decision about them
3. Requiring clear, specific explanations of consequential adverse decisions
4. A right to appeal AI-driven decisions for human review
5. Good practices for chatbots and assistants: disclaimers, easy escalation to a human, clear statement of capabilities and limits
6. High consumer protection standards, including accuracy, for consumer-facing AI
7. Clearer guidance on acceptable and prohibited digital targeted marketing
8. Clarity on measures to take at every stage of the model pipeline
9. A clear expectation of robust LDA searches, in credit and other high-risk contexts, with guidance on what a robust search involves
10. Stronger, more consistent safeguards for AI in insurance
11. Clarity on whether optimized pricing models are appropriate

Legislative asks:

- strong **data privacy** laws, including **data minimization** and consumer control of their own data
- updating **ECOA** for new technology, and clarifying when institutions may collect demographic data for fair-lending testing
- broader anti-discrimination coverage

Agencies also need resources and technical expertise (continuous monitoring, AI-specific examinations) and coordination across agencies, where Treasury can play a key role.

> **Beyond the course: regulatory changes since the letter.** Policy has shifted since August 2024.
>
> - In May 2025 the CFPB published a Federal Register notice withdrawing a large set of guidance documents, including **Circular 2022-03** (adverse action notices for complex algorithms) and **Circular 2023-03** (proper use of sample forms), both cited in the letter. The underlying ECOA/Regulation B requirement to give specific reasons for adverse action still comes from the statute and regulation.
> - The Colorado AI Act (SB 24-205) was signed May 17, 2024 with an effective date of February 1, 2026, and its start was later postponed.
> - The White House Blueprint for an AI Bill of Rights and OMB M-24-10 belong to the previous administration's policy framework.
>
> Check current status before relying on any of these.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor review prompts were:

- How should leaders encourage AI experimentation?
- Why might B2C AI applications have less tolerance for hallucinations than B2B applications? (Direct, unsupervised exposure to many consumers who can't verify answers; reputational, legal, and consumer-protection consequences; B2B usually has expert users and human review.)

---

## Lesson 1.6: Future Trends in AI

**Lesson goals:**

- Analyze emerging AI trends and predict their potential impact on technology and business (slides 2–10).
- Assess the broader implications of advanced AI on organizational structures, workforce dynamics, and societal change (slide 11).
- Evaluate the challenges and opportunities presented by AI-driven transformations, considering ethical, economic, and strategic factors (slide 12).

Opening review question: _How do B2B and B2C companies differ in whom they serve?_ B2B companies sell to other businesses. B2C companies sell directly to individual consumers.

### Proprietary vs. open-source models

The lesson compares two kinds of AI model. Quantic's table lists the traits of **proprietary** models. They:

- don't expose their inner workings
- charge fees for use
- are hosted by the provider
- have user and programmatic interfaces

On the slide the **Open Source** column is left blank for the learner to fill in. The closing review question asks you to explain the difference.

> **Beyond the course: filling in the open-source column.** Open models typically:
>
> - publish their weights (and sometimes code and training details), so the model can be inspected and modified
> - are free or cheap to license, though running them costs compute
> - can be **self-hosted** on your own infrastructure or cloud, which helps with data privacy, data residency, and avoiding lock-in
> - can be fine-tuned freely
> - are accessed through whatever interface you build or a third-party host
>
> Trade-offs: proprietary frontier models have usually led in raw capability and require no infrastructure. Open models offer control, customization, and predictable costs at scale, but your team carries the operational and safety burden. Many "open" models are **open-weight** rather than fully open source. The weights are released, but training data and code may not be, and licenses may restrict use. The Open Source Initiative's Open Source AI Definition draws that line formally. For a business, the decision connects to Lesson 1.3: sensitive, mission-critical core uses often justify self-hosted or fine-tuned open models, while general productivity uses are well served by proprietary APIs.

### Other trends

One captured image shows a person cooking beside a phone displaying **"VOICE AI"**. Voice-based AI interfaces are one of the emerging trends covered. The other trend slides (2–10) were not captured.

### Implications and challenges

Slide 11 covers how advanced AI could change organizational structures, workforce dynamics, and society. It extends economic impact #5 ("transformed business structures and decision-making systems") and capability level 5 ("Organizations") from Lesson 1.2. Slide 12 evaluates challenges and opportunities through **ethical, economic, and strategic** lenses. The Consumer Reports handout (Lesson 1.5) is the course's most detailed treatment of the ethical side: bias, transparency, due process, manipulation, and accuracy.

> **Beyond the course: an ethical, economic, and strategic checklist for any AI initiative.**
>
> - **Ethical:** fairness and disparate impact, transparency and explainability, privacy, accountability, effect on workers.
> - **Economic:** total cost of ownership (licenses, compute, integration, maintenance), labor displacement versus augmentation, how fast the gains erode as competitors adopt the same tools.
> - **Strategic:** dependence on a few model providers, build vs. buy vs. open-source choices, regulatory exposure (EU AI Act, U.S. state laws, sector regulators), and whether the use case strengthens or weakens the company's core advantage.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor review prompts were:

- How do B2B and B2C companies differ in whom they serve?
- What is the difference between open-source and proprietary AI models? (Proprietary: hidden internals, fees, provider-hosted, accessed through user and programmatic interfaces. Open source: published weights or code, self-hostable, modifiable.)

---

## Glossary

Key terms from the lessons are defined in Quantic's wording. Terms from the Consumer Reports handout are defined as that handout uses them.

- **Adverse action notice** (handout): a required disclosure of the key factors behind an adverse credit decision. CR argues it should be specific, accurate, and actionable, and extended beyond credit.
- **Adverse impact ratio (AIR)** (handout): a fairness metric CR names for measuring disparity between groups.
- **AI agents:** "intelligent systems designed to make autonomous decisions and carry out tasks without needing step-by-step human instructions."
- **AI roadmap:** "a plan that lays out the steps, timelines, and resources needed for implementation."
- **Algorithmic discrimination** (handout): when "an algorithmic decision system repeatedly creates unfair or inaccurate outcomes for a protected class."
- **Artificial General Intelligence (AGI):** "AI that can perform at the level of an average human across all intellectual tasks."
- **Artificial intelligence (AI):** "a branch of computer science that enables machines to perform tasks typically requiring human intelligence."
- **Artificial Super Intelligence (ASI):** "AI that surpasses human intelligence, potentially in every domain or in crucial areas like science and strategic planning."
- **Chief AI Officer (CAIO):** "a C-suite leader responsible for aligning AI strategy with business goals, identifying high-impact opportunities, and coordinating efforts across the organization to ensure cohesive and effective AI integration."
- **Core / context; mission-critical / enabling:** the two axes of the lesson's investment matrix. Heavy investment is warranted for core, mission-critical activities.
- **Deep learning:** "a technique involving large-scale neural networks that enable them to ingest, understand, and generate high-quality text at scale."
- **Digital redlining / steering** (handout): biased targeting that excludes groups from better products, or pushes them toward inferior ones.
- **Disparate impact** (handout): "facially neutral policies that have a disproportionately adverse effect on a protected class, regardless of intent."
- **Foundation models:** "large-scale models trained on vast, diverse datasets and built to serve as the base for many different use cases."
- **Generative AI (GenAI)** (handout): a subset of AI/ML that can generate new content, including text, images, and sound.
- **Hallucinations** (handout): "factually inaccurate statements that may be presented in a very plausible sounding manner."
- **Inherent interpretability** (handout): building a model that is interpretable and transparent from the start.
- **Key performance indicators (KPIs):** "quantifiable measures that show whether objectives are being met."
- **Large language models (LLMs):** "the key type of AI model, designed to process and generate human language with remarkable fluency."
- **Less discriminatory alternative (LDA)** (handout): an alternative model that serves the same business need with less disparate impact.
- **LIME** (handout): Local Interpretable Model-Agnostic Explanations. A post hoc technique that uses simpler surrogate models to explain individual predictions.
- **Model fine-tuning:** further trains "a pre-trained model using domain-specific data."
- **Model multiplicity** (handout): the finding that "there are multiple possible models that are equally effective at a given task."
- **Multimodal models:** models that "can process, integrate, and generate different types of data—text, images, audio, video, and more."
- **Post hoc explainability** (handout): techniques applied on top of black-box models to show how they reach decisions.
- **Pre-trained models:** "AI systems already trained for general use, then fine-tuned for specific tasks."
- **Recursive self-improvement:** "the process by which AI systems enhance their own design, training, or development methods to create increasingly capable successors."
- **Retrieval-augmented generation (RAG):** "a technique that enhances a pre-trained model's responses by retrieving relevant, up-to-date information from external sources, helping overcome the limitations of static training data."
- **Scaling laws:** "principles that predict exponential improvements as models grow in size and are trained on larger datasets."
- **SHAP** (handout): Shapley Additive Explanations. Shows which features most affect a model's conclusions, both locally and globally.
- **Software generation models:** "AI systems that translate natural language into code."
- **UDAAP** (handout): unfair, deceptive, or abusive acts or practices.
- **Use case:** "the specific situation where AI is used to solve a problem or enhance a process."

---

## Where Quantic differs from other sources

- **Scaling laws as "exponential improvements."** Quantic says scaling laws predict exponential improvements. In the research (Kaplan et al.; Hoffmann et al.), they are power laws: loss falls predictably as size, data, and compute grow, with each multiplicative increase in resources buying a roughly constant gain. Gains are smooth and predictable, not exponential in capability. For the exam, use Quantic's wording.
- **Deep learning described in terms of text.** Quantic's definition talks about generating text. Deep learning in general is multi-layer neural networks applied to any kind of data. Vision and speech used it long before LLMs.
- **LLMs as "the key type of AI model."** This is the course's business emphasis. Many production AI systems are still classical ML: credit scoring, fraud detection, recommendations, forecasting.
- **"Pre-trained … then fine-tuned."** Quantic's definition implies pre-trained models are always fine-tuned. In practice many are used as they are, through prompting or RAG.
- **AGI benchmark.** Quantic uses "average human across all intellectual tasks." OpenAI's charter speaks of outperforming humans at most economically valuable work. DeepMind's Levels of AGI separates generality from performance level. Definitions are not standardized.
- **The five levels of capability** match OpenAI's internal five-level roadmap (reported by Bloomberg, July 2024). The course summary does not attribute it, and it is not an industry standard.
- **The core/context matrix** is Geoffrey Moore's framework, adapted to AI investment.
- **Handout simplifications.**
  - CR describes SHAP as omitting features and measuring changes in "model performance." Shapley values actually average each feature's marginal contribution to the _prediction_ over feature coalitions.
  - CR says LLMs predict the "next word". They predict the next token.
  - CR's statement that LLM outputs are "based on probability, not … logical reasoning" is one side of an ongoing debate.
- **Regulatory references are dated.** Several sources the handout cites have since been withdrawn or delayed, including CFPB Circulars 2022-03 and 2023-03 (withdrawn May 2025) and the Colorado AI Act's effective date. Treat the handout as a snapshot of mid-2024.

---

## Further reading

### Foundations of LLMs, RAG, and fine-tuning

- [Attention Is All You Need (Vaswani et al., 2017)](https://arxiv.org/abs/1706.03762v7): the paper that introduced the transformer, the architecture behind today's LLMs.
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401): the paper that coined "RAG" and showed retrieval plus generation beating parametric-only models on knowledge tasks.

### Scaling laws and capability levels

- [Scaling Laws for Neural Language Models (Kaplan et al., 2020)](https://arxiv.org/abs/2001.08361): the original power-law results for model size, data, and compute.
- [Training Compute-Optimal Large Language Models (Hoffmann et al., 2022, "Chinchilla")](https://arxiv.org/abs/2203.15556): shows parameters and data should grow together for a fixed compute budget.
- [Reconciling Kaplan and Chinchilla Scaling Laws](https://arxiv.org/pdf/2406.12907): explains why the two landmark scaling studies reached different conclusions.
- [Levels of AGI for Operationalizing Progress on the Path to AGI (Google DeepMind)](https://arxiv.org/html/2311.02462v5): a two-axis (generality × performance) alternative to single-ladder AGI definitions.
- [Neowin report on OpenAI's five levels](https://www.neowin.net/news/openai-unveils-roadmap-to-agi-agents-innovators-and-organizations/): a secondary summary of the Bloomberg-reported five-level ladder that matches Quantic's.

### Strategy and adoption

- [Geoffrey Moore, "Core, Context, and the Future of Work"](https://www.linkedin.com/pulse/core-context-future-work-geoffrey-moore): Moore explaining the core/context and mission-critical/enabling matrix behind Lesson 1.3.
- [Dealing with Darwin (Geoffrey Moore)](https://www.goodreads.com/book/show/129516.Dealing_with_Darwin): the book where the core/context framework is developed in full.
- [Klarna press release: AI assistant handles two-thirds of customer service chats](https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/): the primary source for the Klarna case study figures.

### Explainability

- [SHAP documentation](https://shap.readthedocs.io/): official docs and tutorials for computing local and global Shapley explanations.
- ["Why Should I Trust You?" (Ribeiro et al., the LIME paper)](https://archive.org/details/arxiv-1602.04938): the original paper describing LIME's local surrogate approach.
- [Christoph Molnar's site (author of _Interpretable Machine Learning_)](https://christophm.github.io): home of the free, widely used book on interpretable models, SHAP, LIME, and their limits.

### Fairness, law, and regulation

- [Less Discriminatory Algorithms (Black, Koepke, Kim, Barocas, Hsu)](https://www.ssrn.com/abstract=4590481): the law-review article behind the handout's model-multiplicity argument.
- [The Legal Duty to Search for Less Discriminatory Algorithms](https://arxiv.org/html/2406.06817v1): a deeper treatment of how the LDA obligation applies to ML.
- [CFPB Circular 2022-03 (Federal Register)](https://www.federalregister.gov/documents/2022/06/14/2022-12729/consumer-financial-protection-circular-2022-03-adverse-action-notification-requirements-in): the circular on adverse action notices for complex algorithms cited in the handout.
- [CFPB guidance withdrawal notice, May 2025](https://www.federalregister.gov/documents/2025/05/12/2025-08286/interpretive-rules-policy-statements-and-advisory-opinions-withdrawal): the notice withdrawing Circulars 2022-03 and 2023-03, among others.
- [Colorado SB 24-205 overview (National Law Review)](https://natlawreview.com/article/colorado-sb-24-205-addressing-ai-risk-sweeping-consumer-protection-law): a summary of the first broad U.S. state AI law and its consumer notice and disclosure duties.
- [Blueprint for an AI Bill of Rights (GovInfo)](https://www.govinfo.gov/content/pkg/GOVPUB-PREX23-PURL-gpo193638/pdf/GOVPUB-PREX23-PURL-gpo193638.pdf): an archived copy of the 2022 White House framework the handout cites for notice and due-process principles.

---

_Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 6 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not._
