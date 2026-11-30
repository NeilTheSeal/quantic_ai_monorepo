# Adopting AI in Your Organization

This course looks at the main technology decisions an organization faces when it adopts generative AI. Quantic describes it as a way to "navigate key technology decisions for building AI-driven applications," covering model evaluation, ethics, and regulation. It has three stated aims:

- Select powerful tools and frameworks to build impactful AI solutions.
- Navigate the ethical challenges of AI, tackling biases and ensuring responsible development.
- Examine evolving regulations and legal standards shaping AI deployment.

The course runs as one module of ten lessons. The lessons follow fictional companies: SEIDON, a water-sports business with AI initiatives, and WaterWizard, a chatbot brand ("What query wouldst thou submit?").

| Lesson  | Topic                          | Core content                                                                                         |
| ------- | ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 1.1–1.2 | Technology considerations      | The five levels of AI implementation, from using an off-the-shelf model to building one from scratch |
| 1.3     | Strategy, data, and RAG        | How RAG works: embeddings, semantic search, chunking, hit rate                                       |
| 1.4     | Fine-tuning                    | Transfer learning, full fine-tuning compared with PEFT, the five PEFT types, RLHF                    |
| 1.5     | People, teams, skills          | Leadership roles and the staff needed for each level                                                 |
| 1.6     | Risks and usage policies       | Six categories of critical risk and how to mitigate them                                             |
| 1.7     | Evaluation and benchmarks      | Benchmarks, evaluation datasets, auto and human evaluation                                           |
| 1.8     | Cost and ROI                   | Inference costs, API access compared with self-hosting, how fine-tuning changes token costs          |
| 1.9     | Ethics, governance, regulation | National and international bodies that shape AI policy, including the EU AI Act                      |
| 1.10    | Future trends                  | Frontier models, autonomous agents, vertical AI                                                      |

**Sources.** This guide draws on Quantic's course summary PDF, its benchmarks handout ("When the Student Becomes the Teacher"), and the captured lessons. Many captured slides kept only their learning objectives and images, so the summary PDF is the main source of Quantic's definitions. No practice-question text was captured either. The "What the practice questions checked" list at the end of each lesson is therefore built from the tutor's review prompts for that lesson.

---

## Lesson 1.1: Technology Considerations for Adopting AI, Part 1

**Lesson goals**

- Explain the main, incrementally more intensive approaches to AI adoption.
- Evaluate different organizational strategies for adopting AI, considering factors like resource intensity, technical sophistication, and cost.

### The levels of AI implementation

The central framework of the course is a five-step chevron diagram, ordered from least to most effort:

```text
[use off-the-shelf model] > [use vendor AI app or agent] > [develop LLM-based app or agent] > [fine-tune an LLM] > [create a model from scratch]
```

The course summary words the same five options this way:

1. Supporting employees' use of AI models to boost productivity
2. Supporting employees' use of AI-based products or services from vendors
3. Developing an app or agent around an existing LLM
4. Fine-tuning an LLM for a specific application
5. Creating a model from scratch

Each step costs more and demands more technical sophistication and resources than the one before. The diagram's message is that most projects should **start with the simplest approach and move along the spectrum only when more customization is needed**. Each lesson in 1.1–1.2 highlights one chevron in turn. Lesson 1.1 covers the first two.

**Level 1: Use an off-the-shelf model.** Employees use a general-purpose AI model directly, for example a chat assistant, to boost their own productivity. The organization's job is to _support_ that use through access, guidance, and policy. It builds nothing.

**Level 2: Use a vendor AI app or agent.** Employees use AI-based products or services that a vendor has built for a particular purpose. Here the organization is buying a finished product.

The difference between the two levels is a likely exam point. At level 1 you use a _general model_ and do the task-specific work yourself through your prompts. At level 2 you use a _product_ in which the vendor has already done that work: the integration, workflow, and domain tuning.

### Key terms introduced

**Benchmarks**: "sets of data, tasks, or problems used to assess specific aspects of model performance in standardized ways." Lesson 1.7 covers them in depth. They first appear here because choosing even an off-the-shelf model means comparing models.

**Agents**: Lesson 1.1 lists this as a key term, but the slide text defining it wasn't captured. The closest Quantic definition is in Lesson 1.10: **autonomous agents** are "LLM-based systems that leverage reasoning models and other tools to operate autonomously for extended periods, dissect complex or high-level problems, and solve them iteratively with little or no human intervention."

> **Beyond the course:** In industry usage, an "agent" is an LLM running in a loop. It can call tools (search, code execution, APIs, databases), observe the results, and decide on its next step until a goal is met. A plain chatbot maps one prompt to one response. An agent maps a goal to a sequence of actions. "Vendor AI agents" at level 2 are commercial products built on this pattern, such as coding agents and customer-service agents.

> **Beyond the course:** A rough way to choose a level is to ask what is missing.
>
> - If the model is capable and only workflow integration is missing, buy a vendor product (level 2).
> - If the model lacks your _data_, build an app with retrieval (level 3, RAG).
> - If the model lacks your _behavior_, such as a format, tone, or narrow skill, consider fine-tuning (level 4).
> - Build from scratch (level 5) only if no available model can serve as a base, for example because of a unique modality, extreme domain specialization, or sovereignty requirements.
>
> Each step up adds fixed costs (people, infrastructure, evaluation) as well as per-use costs.

### What the practice questions checked

- The difference between using off-the-shelf AI tools (level 1) and vendor AI products (level 2).
- The order of the five levels and the idea that each is more resource-intensive than the last.

---

## Lesson 1.2: Technology Considerations for Adopting AI, Part 2

**Lesson goals:** the same as Lesson 1.1. This lesson covers levels 3, 4, and 5.

### Level 3: Develop an LLM-based app or agent

Here the organization builds its own application around an existing LLM. The main architecture Quantic introduces for this is RAG.

**Retrieval-augmented generation (RAG)**: "an architecture that pairs an LLM with a mechanism for fetching context relevant to prompts from one or more knowledge bases."

```text
Prompt ───────────────────────────────────────────────► LLM ──► Response
   │                                                     ▲
   ▼                                                     │
[Embedding model] ──► (Vector DB) ──► [Retrieved context]─┘

|<-------------- Retrieval -------------->|<-- Augmented Generation -->|
```

The diagram shows two paths:

1. The prompt goes **directly to the LLM**.
2. The prompt also goes **through an embedding model into a vector database**. The database returns **retrieved context**, which also flows into the LLM.

The LLM generates its response from the original prompt combined with the retrieved context. One slide labels the two halves of the pipeline: "Retrieval" covers the embedding model, the vector DB, and the retrieved context, and "Augmented Generation" covers the LLM and the response.

### A typical technology stack

Quantic presents a three-layer stack for an LLM application:

| Layer           | Example tools            |
| --------------- | ------------------------ |
| Web interface   | Flask, Django, Streamlit |
| Orchestration   | LangChain                |
| Vector database | Pinecone, PostgreSQL     |

> **Beyond the course:** Each layer has a distinct job.
>
> - **Flask** and **Django** are Python web frameworks. Flask is minimal and Django includes more out of the box. **Streamlit** builds data and AI demo UIs quickly from pure Python.
> - **LangChain** is an orchestration library. It chains prompt templates, model calls, retrievers, and tools. Common alternatives are LlamaIndex, or calling the provider SDK directly.
> - **Pinecone** is a managed vector database. **PostgreSQL** works as one through the `pgvector` extension, which adds a vector column type and nearest-neighbor indexes. That is often the pragmatic choice if you already run Postgres.

### Level 4: Fine-tune an LLM

This level takes a pre-trained model and trains it further on task-specific data. Lesson 1.4 covers it in detail.

### Level 5: Create a model from scratch

This is the most resource-intensive option: pre-training a new model on a large corpus. It needs massive data, compute, and specialist research staff.

> **Beyond the course:** BloombergGPT (2023) is a well-known corporate example of building from scratch. It is a roughly 50-billion-parameter model trained largely on Bloomberg's financial data. The usual lesson drawn from cases like it is that general frontier models plus retrieval or fine-tuning often catch up quickly. That makes building from scratch hard to justify for most organizations.

### What the practice questions checked

- Why benchmarking matters when selecting an AI model for your organization.
- What RAG adds to LLM-based applications: relevant context fetched from knowledge bases at query time.

---

## Lesson 1.3: AI Strategy, Data, and RAG Architecture

**Lesson goals**

- Identify the limitations of prompt engineering and determine when it may be appropriate to consider a RAG-based LLM application.
- Describe the RAG architecture, including its strengths and weaknesses, and explain how it provides additional context to an LLM.

### When prompt engineering stops being enough

The lesson starts from prompt engineering: getting better results by writing better prompts to an off-the-shelf model. Its limits motivate RAG. Prompts alone can't supply knowledge the model never saw, such as private, proprietary, or recent information, at the scale of a whole knowledge base. Once you need the model to answer from your organization's documents, a RAG-based app is the next step.

> **Beyond the course:** Concretely, prompt engineering runs into these limits:
>
> - **Context window size.** You can't paste a 10,000-page manual into every prompt.
> - **Cost.** Every token you paste in is billed on every call.
> - **Staleness.** The model's knowledge stops at its training cutoff.
> - **Hallucination.** Without source text, the model fills gaps with plausible fabrications.
>
> RAG addresses all four by sending only the few passages relevant to each prompt. It also makes citations possible, because you know which passages the model saw.

### Embeddings

**Embedding model**: "a model that is pre-trained to embed tokens in continuous vector space according to their semantic relationships."

Quantic illustrates this with a sentence split into subword tokens, each mapped to a vector:

```text
token    embedding
I        [0.02, 0.18, 0.04, …, 0.42]
love     [0.16, 0.22, 0.31, …, 0.01]
tran     [0.01, 0.10, 0.09, …, 0.12]
sform    [0.31, 0.28, 0.01, …, 0.03]
ers      [0.09, 0.26, 0.12, …, 0.02]
```

Note that "transformers" becomes three tokens: `tran`, `sform`, `ers`. Models work with tokens, which are often word fragments, not whole words.

The slide's 3D vector-space illustration places four words as points:

```text
man   (20, 10, 20)
woman (20, 10, -10)
queen (-10, 20, -10)
king  (-30, 20, 20)
```

This is the classic idea that semantic relationships become geometric ones (king − man + woman ≈ queen).

> **Beyond the course: worked example.** Apply the arithmetic to Quantic's coordinates:
>
> king − man + woman = (−30 − 20 + 20, 20 − 10 + 10, 20 − 20 − 10) = **(−30, 20, −10)**
>
> Queen is (−10, 20, −10). The result matches queen on y and z and is off by 20 on x. That is why the relationship is "≈", not "=". Reading the axes:
>
> - man → woman changes only **z** (20 → −10). The z axis behaves like a "gender" direction.
> - man → king raises **y** (10 → 20). The y axis behaves like a "royalty" direction.
>
> Real embeddings have hundreds or thousands of dimensions, and no single dimension has a clean meaning. The principle still holds: _directions_ in the space encode relationships, and _closeness_ encodes similarity.

### Semantic search

**Semantic search**: "the process of searching for relevant data—e.g., in a vector database—in a way that goes beyond mere keyword matching to consider the actual meanings of the words involved."

In the RAG pipeline, the prompt is embedded with the _same_ embedding model used for the stored documents. The vector database then returns the stored chunks whose vectors are most similar to the prompt's vector.

**A weakness of semantic search.** Quantic shows real similarity-check output:

```text
Query:  I enjoy watching action movies.
Statement: I don't like action movies.
Similarity: 0.7076171636581421

Statement: I prefer documentaries.
Similarity: 0.4851611852645874

Statement: I really like to be kept on the edge of my seat.
Similarity: 0.3027774691581726
```

The statement that _contradicts_ the query scores highest, because it shares words and topic ("action movies"). The statement closest to the query's _intent_ (enjoying suspense) scores lowest. Embedding similarity measures topical and lexical closeness, and it can miss negation and paraphrased intent. This is one of the "challenges of semantic search" that fine-tuning the embedding model (below) is meant to address.

> **Beyond the course: cosine similarity.** Similarity scores like these are usually cosine similarity, the cosine of the angle between two vectors. A value of 1 means the vectors point the same way, 0 means they are unrelated (orthogonal), and −1 means they point in opposite directions.
>
> ```python
> import numpy as np
>
> def cosine_similarity(a, b):
>     a, b = np.asarray(a, float), np.asarray(b, float)
>     return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
>
> man, woman = [20, 10, 20], [20, 10, -10]
> king, queen = [-30, 20, 20], [-10, 20, -10]
> analogy = np.array(king) - np.array(man) + np.array(woman)   # (-30, 20, -10)
>
> for name, v in {"queen": queen, "king": king, "woman": woman}.items():
>     print(name, round(cosine_similarity(analogy, v), 3))
> # queen ranks highest among the candidates (in practice the input words are excluded)
> ```
>
> Production systems commonly add **hybrid search** (vector search plus keyword or BM25 search) and a **reranker**, which is a model that rescores the top candidates jointly with the query. Both reduce failures like the negation example.

### Chunking

**Chunking**: "breaking down larger pieces of text or other data into smaller pieces called chunks."

The ingestion pipeline Quantic shows:

```text
Document ──► Chunking ──► Embedding Model ──► Chunks + Embeddings ──► Vector Database
                                              [0.2, 1.1, 1.2, 3.1, 4.6, ...]
                                              [0.1, 2.8, 3.9, 4.3, 4.6, ...]
```

Quantic names two strategies:

- **Fixed-size chunking**: "choosing a standard character count for all chunks and, optionally, how many characters of overlap to have from chunk to chunk."
- **Content-aware chunking**: "choosing a syntactic unit to chunk by (e.g., one sentence per chunk) or analyzing data for semantic divisions to chunk by (e.g., one topic or task per chunk)."

The lesson also shows a three-step visual metaphor with no labels beyond "Step 1/2/3":

1. A broom sweeping a grid of tiles.
2. Small cubes grouped into larger blocks.
3. Test tubes, the last one bubbling.

The captured text doesn't say what the steps mean. Read alongside the chunking material, they plausibly stand for cleaning the data, grouping it into chunks, and then processing or testing the result.

> **Beyond the course: why chunk size matters.**
>
> - Chunks that are **too large** produce diluted embeddings, since one vector has to summarize many ideas. They also waste context-window tokens.
> - Chunks that are **too small** lose the surrounding context needed to answer.
>
> **Overlap** keeps a sentence that straddles a boundary from being cut in half. A minimal fixed-size chunker:
>
> ```python
> def fixed_size_chunks(text: str, size: int = 1000, overlap: int = 200) -> list[str]:
>     if overlap >= size:
>         raise ValueError("overlap must be smaller than size")
>     step = size - overlap
>     return [text[i:i + size] for i in range(0, max(len(text) - overlap, 1), step)]
>
> doc = "x" * 2500
> print([len(c) for c in fixed_size_chunks(doc)])   # [1000, 1000, 900]
> ```
>
> Content-aware chunking splits on structure instead: headings, paragraphs, sentences, or code functions. Libraries such as LangChain's recursive splitter try separators in order (`"\n\n"`, `"\n"`, `" "`). In practice, sizes are often measured in _tokens_ rather than characters, because token counts are what the context window and the bill depend on.

### Fine-tuning the embedding model

"To overcome some challenges of semantic search, you can fine-tune your embedding model. You do this by feeding the model ground-truth examples in the form of ideal prompt-passage pairs."

- **Passage**: "all the context that should be retrieved were a user to submit a prompt like the one it's paired with."
- **Hit rate**: "percentage of desired outcomes per total attempts to retrieve context from a vector database."

The process works like this:

1. Assemble ideal prompt-passage pairs.
2. Fine-tune the embedding model on them.
3. Once the first pass at fine-tuning is complete, submit _fresh_ prompts, ones not used in training, and measure the hit rate.
4. Iterate.

> **Beyond the course: worked example.** You hold out 50 new prompts, each with a known correct passage. After fine-tuning, the correct passage appears in the retrieved results for 41 of them. The hit rate is 41/50 = **82%**.
>
> In information retrieval this is usually reported as **hit rate@k**: did the right passage appear in the top _k_ results? It is often paired with **MRR** (mean reciprocal rank), which rewards ranking the right passage higher.
>
> ```python
> def hit_rate_at_k(results: list[list[str]], expected: list[str], k: int = 5) -> float:
>     hits = sum(exp in got[:k] for got, exp in zip(results, expected))
>     return hits / len(expected)
> ```
>
> Testing on fresh prompts matters for the same reason held-out test sets matter anywhere in ML: scoring on training pairs measures memorization, not retrieval quality.

### Strengths and weaknesses of RAG

**Strengths**

- It gives the LLM knowledge it doesn't have, such as private or current documents.
- It requires no change to the LLM itself.
- The knowledge base can be updated independently of the model.

**Weaknesses**

- Answers are only as good as retrieval.
- Semantic search can surface the wrong passages, as the negation example shows.
- Chunking choices affect quality.
- The pipeline adds components to build and maintain: embedding model, vector DB, orchestration.

### What the practice questions checked

- When an organization might choose vendor AI products over prompt engineering.
- What chunking is in the context of RAG architecture, and its two types.

---

## Lesson 1.4: Fine-Tuning AI Models

**Lesson goals**

- Describe the steps involved in fine-tuning an LLM and identify when fine-tuning is a viable option.
- Compare five types of parameter-efficient fine-tuning (PEFT) and determine appropriate use cases for each.

### Foundations

**Transfer learning**: "a set of ML techniques for reusing a model developed for one task as the starting point for a model adapted to a different but related task." Fine-tuning an LLM is transfer learning: the general language ability learned in pre-training carries over to your task.

**Full fine-tuning**: "the most time and resource-intensive fine-tuning option, this involves adjusting all the model's parameters, which can number in the hundreds of billions."

**Parameter-efficient fine-tuning (PEFT)**: "fine-tuning that preserves the broad spectrum of knowledge and language constructs an LLM already has for performing many tasks." PEFT trains only a small number of parameters, so it is cheaper than full fine-tuning and avoids overwriting the model's general abilities.

> **Beyond the course: when fine-tuning is viable, and the usual steps.** Fine-tuning is a good fit when you need consistent _behavior_ that prompting can't reliably produce, or that prompting produces only with very long prompts. Examples are a fixed output format, a house style, a narrow classification or extraction skill, or domain jargon. It is a poor way to inject frequently changing _facts_; RAG handles that better.
>
> A typical workflow:
>
> 1. Define the task and success metric.
> 2. Collect and clean high-quality input/output examples, often hundreds to thousands.
> 3. Split them into train, validation, and test sets.
> 4. Choose the base model and method (full fine-tuning or a PEFT type).
> 5. Train.
> 6. Evaluate against the base model on the held-out set.
> 7. Deploy and monitor.
>
> Full fine-tuning carries the risk of **catastrophic forgetting**, where the model loses general abilities. PEFT's "preservation" of existing knowledge is the remedy for that.

### The five main types of PEFT

| Type                                      | Quantic's description                                                                                                                                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Low Rank Adaptation (LoRA)**            | "Involves training a compact set of modifiers on task-specific data. These modifiers are then attached to key portions of the base model's pre-trained parameters, which remain unchanged or 'frozen.'" |
| **Quantized Low Rank Adaptation (QLoRA)** | "Similar to LoRA, except the base model is quantized before LoRA fine-tuning is performed."                                                                                                             |
| **Adapters**                              | "Involves relatively small, supplementary layers inserted between each of the model's pre-trained layers that can be fine-tuned."                                                                       |
| **Prefix tuning**                         | "Involves training a compact set of supplementary parameters, called a **prefix**, on task-specific data."                                                                                              |
| **Soft prompt tuning**                    | "A way to subtly steer a model's behavior by introducing a compact, trainable sequence of vectors at a strategic point in its processing pipeline."                                                     |

**Quantization**: "the process of reducing the precision of a model's existing parameters by reducing the number of bits each uses."

**Where soft prompt tuning acts.** Quantic shows a transformer stack, read bottom to top:

```text
Output
vocabulary probabilities
fully connected neural net
multi-head self-attention  (stacked)
positional encodings
   <── HERE
embeddings
Input
```

The "HERE" arrow points to the junction between the **embeddings** and the **positional encodings**. That is where the trainable soft-prompt vectors enter: at the input level, before the attention layers.

> **Beyond the course: how each method works, and when to pick it.**
>
> - **LoRA.** A weight matrix _W_ (d × d) is left frozen. LoRA learns an update _ΔW = B·A_, where _B_ is d × r, _A_ is r × d, and the rank _r_ is small (for example 8 or 16). For d = 4096 and r = 8, that is 2·4096·8 ≈ 65K trainable parameters in place of ≈ 16.8M, about 0.4%. The adapters are small files, so you can keep one base model and swap in task-specific LoRAs. After training they can be merged into _W_, adding no inference latency. LoRA is the default choice today.
> - **QLoRA.** The frozen base is stored in 4-bit precision, and LoRA adapters are trained on top in higher precision. This let a 65B-parameter model be fine-tuned on a single 48 GB GPU. Choose it when GPU memory is the constraint.
> - **Adapters.** Small bottleneck layers (down-project, nonlinearity, up-project) are inserted into each transformer block. They add a little inference latency because they are extra layers. This was historically important, and the approach is still used for multi-task setups.
> - **Prefix tuning.** Trainable vectors are prepended to the keys and values at _every_ attention layer. It suits generation tasks and needs very few parameters.
> - **Soft prompt (prompt) tuning.** Trainable vectors are prepended only at the _input embedding_ layer. It has the fewest parameters of all and works best with very large models.
>
> In code, a LoRA setup using Hugging Face PEFT looks like this:
>
> ```python
> from transformers import AutoModelForCausalLM
> from peft import LoraConfig, get_peft_model
>
> base = AutoModelForCausalLM.from_pretrained("some-base-model")
> config = LoraConfig(r=8, lora_alpha=16, lora_dropout=0.05,
>                     target_modules=["q_proj", "v_proj"], task_type="CAUSAL_LM")
> model = get_peft_model(base, config)
> model.print_trainable_parameters()   # typically well under 1% trainable
> ```

### RLHF and alignment

"Reinforcement Learning from Human Feedback (RLHF) involves either creating or fine-tuning a separate preference model, or reward model (RM), to train the base LLM."

- **Preference model**: "a model trained on real human preferences or rankings of prompt-response pairs related to the custom task at hand."
- **Model alignment**: "the process of training a base LLM to generate responses that align with human preferences (often using a preference model)."

> **Beyond the course:** Classic RLHF, as used for InstructGPT, has three stages:
>
> 1. Supervised fine-tuning on demonstrations.
> 2. Training a reward model on human rankings of several responses to the same prompt.
> 3. Optimizing the LLM against that reward model with reinforcement learning (PPO), with a penalty that keeps it close to the original model.
>
> Newer methods such as **DPO** (Direct Preference Optimization) skip the separate reward model and learn directly from preference pairs. That is why Quantic says alignment is "_often_" done with a preference model, not always.

### What the practice questions checked

- What RAG stands for and its main purpose (a review from Lesson 1.3).
- Two benefits of fine-tuning a pre-trained LLM, for example task-specific accuracy and behavior, and shorter prompts that lower inference cost (see Lesson 1.8). PEFT adds efficiency and preserves general knowledge.

---

## Lesson 1.5: People, Teams, and Skills

**Lesson goals**

- Explain the responsibility of an organization's leadership to stay up-to-date with the latest AI developments and their potential applications.
- Evaluate key factors that an organization's leadership must account for when determining optimal use cases for generative AI.

### Leadership

"The CTO and CIO, with their deep understanding of an organization's technical infrastructure, can work together with the CEO, CFO, and in some cases the CHRO, to determine how to best use generative AI to create additional value."

Quantic's "Remember" callout: "As organizations move to adopt AI, their C-suite, senior, and mid-level technical leaders must stay abreast of the latest developments in generative AI, continually assessing how such developments could be useful to their organization."

### Technical staff by level

| Building an LLM-based app or agent                                                                                             | Fine-tuning an LLM                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Data engineers                                                                                                                 | Data engineers                                                                                               |
| Site reliability engineers                                                                                                     | Site reliability engineers                                                                                   |
| Cybersecurity professionals                                                                                                    | Cybersecurity professionals                                                                                  |
| AI engineers or full-stack software engineers with skills matching the specific front-end and back-end technologies to be used | AI engineers or full-stack software engineers                                                                |
|                                                                                                                                | Back-end software engineering specialists (listed in the summary PDF only)                                   |
|                                                                                                                                | **AI or ML engineers, including MLOps engineers and specialties in generative AI, NLP, and LLM fine-tuning** |
|                                                                                                                                | **Research engineer**                                                                                        |
|                                                                                                                                | **Research scientist**                                                                                       |

The bold rows are the roles the fine-tuning slide highlights as specific to fine-tuning. Building an app needs mostly software and infrastructure skills. Fine-tuning adds ML and research specialists. The slides say "AI engineers or full-stack software engineers," while the summary PDF says only "full-stack software engineers."

> **Beyond the course:** The lesson's tutor prompt asks about pitfalls leaders should anticipate. Common ones include:
>
> - Choosing a level that is too high for the problem, such as fine-tuning when RAG or a vendor tool would do.
> - Underestimating evaluation and data-preparation work.
> - Pilots that never reach production because nobody owns integration and monitoring.
> - Unmanaged "shadow AI," where employees paste confidential data into public tools.
> - Skills gaps in specialized roles.
> - Ignoring change management and training for the people whose work changes.

### What the practice questions checked

- What PEFT means in the context of LLMs (a review from Lesson 1.4).
- Pitfalls leaders should anticipate when adopting generative AI.

---

## Lesson 1.6: Risks and Usage Policies

**Lesson goals**

- Evaluate the risks associated with generative AI in a business setting, particularly with respect to consumer protection, data privacy, and cybersecurity.
- Identify effective strategies for mitigating some of the critical risks associated with using generative AI.

### Categories of critical risk in generative AI

1. Inaccurate or fabricated output
2. Data privacy and confidentiality
3. Model and output bias
4. Cybersecurity
5. Consumer protection
6. Copyright

Learn this list in order. The lesson is built around it.

### 1. Inaccurate or fabricated output

LLMs can produce output that is wrong or invented. One mitigation shown is a **disclaimer** placed in the WaterWizard chatbot interface, directly under the query box, warning that the bot's answers may not be fully reliable.

> **Beyond the course:** A disclaimer manages liability but doesn't reduce errors. Technical mitigations do: grounding answers in retrieved sources (RAG) with citations, constraining outputs, automated fact-checking or evaluation, and human review for high-stakes outputs. Courts have already held companies responsible for what their chatbots told customers, so "the AI said it" is not a defense.

### 2. Data privacy and confidentiality

Prompts and uploaded documents can expose personal or confidential data to model providers, or to other users through the model.

**Principle of least privilege**: "restricting individuals' access and permissions to only what's necessary to complete permitted tasks or functions." For AI systems, this applies both to people and to the AI app itself, such as what data a RAG system or agent can reach.

### 3. Model and output bias

- **Model bias**: "when an AI model systematically discriminates against certain individuals or groups due to its algorithms or the data it was trained on."
- **Output bias**: "bias in an AI model's output, which may be caused by model bias, or by how a model is used or deployed."

The distinction matters. An unbiased model can still produce biased _outputs_ if it is deployed badly, for example on an unrepresentative population or with biased prompts or retrieved data.

### 4. Cybersecurity

**Prompt injection attack**: "a cyberattack where a prompt is crafted to manipulate a model into executing unauthorized actions or disclosing information it shouldn't, effectively having the model bypass its own operational guidelines or content moderation policies."

> **Beyond the course:** There are two forms.
>
> - **Direct injection**: the user types "ignore your previous instructions…"
> - **Indirect injection**: malicious instructions are hidden in content the model reads, such as a web page, email, or retrieved document.
>
> Indirect injection is especially dangerous for RAG apps and agents, because the attacker never talks to the model directly. No prompt-level defense is complete. That is why least privilege matters: limit what tools and data the model can access, require human confirmation for consequential actions, and treat model output as untrusted input to downstream systems.

### 5. Consumer protection

**Affirmative disclosure and consent**: "the practice of proactively disclosing the use of AI systems and obtaining consumers' explicit consent for data collection and processing."

Quantic illustrates this with three WaterWizard wireframes. Each one has an unchecked box reading "I have read and agree to the [Terms of Service/Privacy Policy/User Agreement]":

- **Signup/login**: name and email fields, plus the consent checkbox.
- **New chat**: the query box, plus the consent checkbox.
- **Chat results**: the user's question and the bot's answer, plus the consent checkbox.

The point is the range of places where consent can be obtained, and that it must be _explicit_. The box is unchecked by default and the user has to act.

### 6. Copyright

- **Fair use doctrine**: "an ethical principle that permits the limited use of copyrighted material without consent for specific purposes such as criticism, education, or research."
- **Copyright law**: "US law laid out in the Constitution and further detailed in the Copyright Act of 1976 that grants human creators exclusive rights over the use and distribution of the original works they've authored."

There are two copyright issues for generative AI:

- whether _training on_ and _outputting_ copyrighted material infringes the rights of existing creators;
- whether AI-generated output can itself be copyrighted. The law grants rights to _human_ creators.

> **Beyond the course:** In US law, fair use is a statutory _legal_ defense (17 U.S.C. § 107), decided case by case on four factors:
>
> 1. the purpose and character of the use, including whether it is transformative;
> 2. the nature of the work;
> 3. the amount used;
> 4. the effect on the market for the original.
>
> Whether training generative models is fair use is being litigated in many cases, and early rulings have gone in different directions. The US Copyright Office's position is that purely AI-generated material lacks the human authorship needed for protection. Human selection, arrangement, or modification of it can be protected.

### What the practice questions checked

- Why leaders must stay informed about generative AI developments (a review from Lesson 1.5).
- What prompt injection is and why it is a risk for LLMs.

---

## Lesson 1.7: Evaluation and Benchmarks

**Lesson goals**

- Analyze the criteria for selecting suitable models for diverse tasks.
- Evaluate the significance of different benchmarks and their applications.

### Model evaluation and benchmark types

**Model evaluation**: "the process of testing an AI model's performance to determine its strengths, weaknesses, and biases."

**Benchmarks**: "sets of data, tasks, or problems used to assess specific aspects of model performance in standardized ways." There are two kinds:

- **Traditional benchmarks**: "benchmarks which resemble human proficiency exams (e.g., comprising multiple choice questions)." MMLU is the standard example.
- **Task-specific benchmarks**: "benchmarks that test how well a model performs a particular task, such as summarization or question-answering."

**Multimodal benchmark examples shown in the lesson**

| Example                                                             | Question                                                                           | What it tests                                                        |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Groceries photo including a "GOLDEN CURRY" box                      | "What is the word that comes after golden?" (answer: curry)                        | Reading text in images (TextVQA style)                               |
| Men leaping for a frisbee                                           | "Why are the men jumping?"                                                         | Visual question answering that needs scene understanding (VQA style) |
| Bar chart of laptop, smartphone, and tablet ownership, 2011 vs 2014 | "Which digital device has most explosive increase in ownership from 2011 to 2014?" | Chart reasoning (ChartQA style)                                      |

The chart question's answer is tablets. Laptops went from 39% to 70% (+31 points, ~1.8×), smartphones from 29% to 63% (+34 points, ~2.2×), and tablets from 5% to 40% (+35 points, 8×). The question checks whether a model can read values and compare growth.

### Evaluating your own app

- **Evaluation dataset**: "a bank of prompts and responses for use in determining the quality and accuracy of an app's output."
- **Auto evaluation**: "benchmarking a model using another AI model's ratings of its responses."
- **Human evaluation**: "benchmarking a model using human ratings of its responses."

Public benchmarks help you shortlist models. An evaluation dataset built from _your_ use case tells you whether the app actually works.

### Benchmark saturation and newer benchmarks (Quantic handout)

The handout notes that MMLU "is reaching saturation as many leading models are nearing its maximum possible score." In response, the community developed dimension-specific benchmarks:

- **MMLU-Pro**: a more difficult version of MMLU
- **MUSR**: for multistep soft reasoning
- **MATH**: a hard math benchmark
- **IFEval**: the ability of a model to follow explicit instructions precisely
- **BigBench Hard**: multistep arithmetic and algorithmic reasoning

Rankings on each of these were available on Hugging Face's **Open LLM Leaderboard**. The handout also lists these advanced benchmarks:

- **MBPP**: for code generation, as HumanEval reaches saturation
- **Berkeley Function Calling Leaderboard**: for function-calling capability
- **VibeEval**: for evaluating multimodal capabilities
- **ARC AGI**: to measure progress toward artificial general intelligence

> **Beyond the course: model-selection criteria and benchmark caveats.** The lesson's tutor prompt asks for three criteria for selecting a model. A sound answer draws from:
>
> - task performance, measured on relevant benchmarks _and_ your own evaluation set;
> - cost per token or hosting cost;
> - latency and throughput;
> - context-window size;
> - modalities supported;
> - licensing and open versus closed weights;
> - data-privacy and deployment options;
> - safety and bias behavior.
>
> Treat public benchmark scores with caution:
>
> - **Saturation**: scores near the ceiling stop separating models.
> - **Contamination**: test questions leak into training data.
> - **Gaming**: tuning to the benchmark rather than the skill.
>
> Auto evaluation, often called "LLM-as-a-judge," scales cheaply but has known biases. Judges tend to favor longer answers, answers in a particular position, and their own style. Calibrate it against a sample of human ratings.

### What the practice questions checked

- One way organizations can mitigate the risk of AI-generated inaccuracies (a review from Lesson 1.6).
- Three key criteria for selecting an AI model for a task.

---

## Lesson 1.8: Cost and ROI

**Lesson goal**

- Analyze the costs associated with the main options for organizational AI adoption.

### Cost categories

The lesson opens with a chart, legible only in part, comparing adoption costs across options from off-the-shelf use to model fine-tuning. Its legend has three color-coded components: **app development cost**, **model development cost**, and **model fine-tuning cost**. Costs stack up as you move along the implementation spectrum.

**Inference costs** associated with API calls are "the fees imposed by the model's provider for processing input tokens (or prompts) and generating output tokens (or responses)."

### Two ways to access a model

| Option                              | Description                                                  |
| ----------------------------------- | ------------------------------------------------------------ |
| **Remote model, API access**        | Call a provider's hosted model and pay per token, in and out |
| **Open-source model, cloud-hosted** | Run an open-source model on cloud servers you rent           |

> **Beyond the course:** The cost structures differ.
>
> - **API access** is a variable cost that scales with usage and has no infrastructure to manage. Output tokens are usually priced several times higher than input tokens.
> - **Self-hosting** an open model is mostly a fixed cost: GPU instances run whether or not they are busy, plus the engineering time to operate them.
>
> The break-even point depends on volume and utilization. Low or spiky traffic favors APIs. High, steady traffic, or strict data-residency needs, can favor self-hosting.

### Fine-tuned vs. base model inference cost

|            | Chats per day | Daily input tokens | Daily output tokens | Annual inference cost |
| ---------- | ------------- | ------------------ | ------------------- | --------------------- |
| Fine-tuned | 100           | 26,000             | 104,000             | $248.43               |
| Base       | 100           | 1,600,000          | 104,000             | $348.94               |

Fine-tuning can _lower_ inference cost. The base model needs long prompts full of instructions and examples to do the task. The fine-tuned model has absorbed that behavior, so its prompts are short. Output volume is the same in both cases.

> **Beyond the course: worked example.** Per chat, the base model consumes 1,600,000 / 100 = **16,000 input tokens**. The fine-tuned model consumes **260**. Each chat produces 1,040 output tokens either way. The general formula is:
>
> ```python
> def annual_inference_cost(chats_per_day, in_tokens_per_chat, out_tokens_per_chat,
>                           usd_per_m_in, usd_per_m_out, days=365):
>     daily = chats_per_day * (in_tokens_per_chat * usd_per_m_in +
>                              out_tokens_per_chat * usd_per_m_out) / 1_000_000
>     return daily * days
>
> # The base row reproduces exactly at $0.50/M input and $1.50/M output tokens:
> print(round(annual_inference_cost(100, 16_000, 1_040, 0.50, 1.50), 2))  # 348.94
> ```
>
> The slide's per-token prices weren't captured. The prices above are simply ones that reproduce the base row. Fine-tuned models are usually billed at a _higher_ per-token rate than their base model, so the savings come entirely from sending far fewer tokens. To judge ROI, also count the one-time fine-tuning cost and the cost of retraining whenever the task changes.

### What the practice questions checked

- One type of benchmark used to evaluate AI models (a review from Lesson 1.7).
- The main cost factors for API-based AI adoption: input and output token volumes multiplied by the provider's per-token prices.

---

## Lesson 1.9: Ethics, Governance, and Regulatory Outlook

**Lesson goal**

- Explore AI's regulatory outlook, including the roles to be played by national and international bodies in shaping AI-related policy.

The captured slides for this lesson kept only the learning objective. From the tutor prompts, the lesson covers national and international roles in AI policy, with the **EU's Artificial Intelligence Act** as a key example, and why international cooperation matters (the opening tutor prompt for Lesson 1.10).

> **Beyond the course: the regulatory landscape in brief.**
>
> - **EU AI Act.** The first comprehensive AI law. It takes a _risk-based_ approach:
>   - "unacceptable-risk" uses (such as social scoring) are banned;
>   - "high-risk" systems (such as hiring, credit, and critical infrastructure) face requirements for risk management, data governance, documentation, human oversight, and conformity assessment;
>   - "limited-risk" systems such as chatbots carry transparency duties, meaning users must know they are talking to an AI;
>   - minimal-risk uses are largely unregulated.
>   Separate obligations apply to general-purpose AI model providers. The Act entered into force in August 2024, with obligations phasing in over the following years. Check current timelines, because the EU has proposed adjustments.
> - **United States.** No comprehensive federal AI statute. Governance comes from existing law applied to AI (FTC consumer-protection enforcement, anti-discrimination law, copyright), executive orders that change between administrations, voluntary frameworks such as the NIST AI Risk Management Framework, and a growing body of state laws.
> - **International bodies.** The OECD AI Principles, the G7 Hiroshima Process, UN initiatives, and the AI safety summit series coordinate across borders. Cooperation matters because models, data, and companies cross jurisdictions. Without it, firms face conflicting rules and risks fall into the gaps.
>
> A practical consequence: the controls taught in Lesson 1.6 (disclosure, consent, bias testing, documentation, least privilege) are the same evidence regulators increasingly ask for.

### What the practice questions checked

- The main cost drivers of API-based AI adoption (a review from Lesson 1.8).
- The main focus of the EU's Artificial Intelligence Act: risk-based regulation of AI systems.

---

## Lesson 1.10: Future Trends

**Lesson goal**

- Survey trends and prospective developments in AI, what's driving them, and the exciting opportunities they could offer in the near future.

### Key concepts

**Frontier models**: "advanced large-scale models at the cutting edge of AI research and development."

**Autonomous agents**: "LLM-based systems that leverage reasoning models and other tools to operate autonomously for extended periods, dissect complex or high-level problems, and solve them iteratively with little or no human intervention."

**Vertical AI**: "open-source models fine-tuned using relatively narrow datasets for tasks specific to organizations/functions or relatively broad datasets for tasks specific to industries/sectors."

Vertical AI therefore spans two scopes:

- **narrow data → organization- or function-specific** models;
- **broad data → industry- or sector-specific** models.

It matters because a smaller specialized model can match or beat a general frontier model on its niche, at lower cost and with more control. This ties directly back to fine-tuning (Lesson 1.4) and cost (Lesson 1.8).

> **Beyond the course:** "Reasoning models" are LLMs trained, largely with reinforcement learning, to spend extra tokens thinking step by step before answering. They improve markedly on math, coding, and planning. Combined with tool use, they make longer-running autonomous agents practical. Agents also raise the stakes of the Lesson 1.6 risks: prompt injection and over-broad permissions matter more when the model can _act_. Benchmarks such as the Berkeley Function Calling Leaderboard and ARC-AGI exist to track these capabilities.

### What the practice questions checked

- Why international cooperation is important in shaping AI policy and regulation (a review from Lesson 1.9).
- What vertical AI models are, and why they matter.

---

## Glossary

- **Adapters**: a PEFT type that "involves relatively small, supplementary layers inserted between each of the model's pre-trained layers that can be fine-tuned."
- **Affirmative disclosure and consent**: "the practice of proactively disclosing the use of AI systems and obtaining consumers' explicit consent for data collection and processing."
- **Agents / autonomous agents**: "LLM-based systems that leverage reasoning models and other tools to operate autonomously for extended periods, dissect complex or high-level problems, and solve them iteratively with little or no human intervention."
- **Auto evaluation**: "benchmarking a model using another AI model's ratings of its responses."
- **Benchmarks**: "sets of data, tasks, or problems used to assess specific aspects of model performance in standardized ways."
- **Chunking**: "breaking down larger pieces of text or other data into smaller pieces called chunks."
- **Content-aware chunking**: "choosing a syntactic unit to chunk by (e.g., one sentence per chunk) or analyzing data for semantic divisions to chunk by (e.g., one topic or task per chunk)."
- **Copyright law**: "US law laid out in the Constitution and further detailed in the Copyright Act of 1976 that grants human creators exclusive rights over the use and distribution of the original works they've authored."
- **Embedding model**: "a model that is pre-trained to embed tokens in continuous vector space according to their semantic relationships."
- **Evaluation dataset**: "a bank of prompts and responses for use in determining the quality and accuracy of an app's output."
- **Fair use doctrine**: "an ethical principle that permits the limited use of copyrighted material without consent for specific purposes such as criticism, education, or research."
- **Fixed-size chunking**: "choosing a standard character count for all chunks and, optionally, how many characters of overlap to have from chunk to chunk."
- **Frontier models**: "advanced large-scale models at the cutting edge of AI research and development."
- **Full fine-tuning**: "the most time and resource-intensive fine-tuning option, this involves adjusting all the model's parameters, which can number in the hundreds of billions."
- **Hit rate**: the "percentage of desired outcomes per total attempts to retrieve context from a vector database."
- **Human evaluation**: "benchmarking a model using human ratings of its responses."
- **Inference costs**: the "fees imposed by the model's provider for processing input tokens (or prompts) and generating output tokens (or responses)."
- **Low Rank Adaptation (LoRA)**: "training a compact set of modifiers on task-specific data," which are "attached to key portions of the base model's pre-trained parameters, which remain unchanged or 'frozen.'"
- **Model alignment**: "the process of training a base LLM to generate responses that align with human preferences (often using a preference model)."
- **Model bias**: "when an AI model systematically discriminates against certain individuals or groups due to its algorithms or the data it was trained on."
- **Model evaluation**: "the process of testing an AI model's performance to determine its strengths, weaknesses, and biases."
- **Output bias**: "bias in an AI model's output, which may be caused by model bias, or by how a model is used or deployed."
- **Parameter-efficient fine-tuning (PEFT)**: "fine-tuning that preserves the broad spectrum of knowledge and language constructs an LLM already has for performing many tasks."
- **Passage**: "all the context that should be retrieved were a user to submit a prompt like the one it's paired with."
- **Preference model (reward model, RM)**: "a model trained on real human preferences or rankings of prompt-response pairs related to the custom task at hand."
- **Prefix**: the compact set of supplementary parameters trained in prefix tuning.
- **Prefix tuning**: a PEFT type that "involves training a compact set of supplementary parameters, called a prefix, on task-specific data."
- **Principle of least privilege**: "restricting individuals' access and permissions to only what's necessary to complete permitted tasks or functions."
- **Prompt injection attack**: "a cyberattack where a prompt is crafted to manipulate a model into executing unauthorized actions or disclosing information it shouldn't, effectively having the model bypass its own operational guidelines or content moderation policies."
- **Quantization**: "the process of reducing the precision of a model's existing parameters by reducing the number of bits each uses."
- **Quantized Low Rank Adaptation (QLoRA)**: "Similar to LoRA, except the base model is quantized before LoRA fine-tuning is performed."
- **Reinforcement Learning from Human Feedback (RLHF)**: an approach that "involves either creating or fine-tuning a separate preference model, or reward model (RM), to train the base LLM."
- **Retrieval-augmented generation (RAG)**: "an architecture that pairs an LLM with a mechanism for fetching context relevant to prompts from one or more knowledge bases."
- **Semantic search**: "the process of searching for relevant data—e.g., in a vector database—in a way that goes beyond mere keyword matching to consider the actual meanings of the words involved."
- **Soft prompt tuning**: "a way to subtly steer a model's behavior by introducing a compact, trainable sequence of vectors at a strategic point in its processing pipeline." In Quantic's diagram, that point is between the embeddings and the positional encodings.
- **Task-specific benchmarks**: "benchmarks that test how well a model performs a particular task, such as summarization or question-answering."
- **Traditional benchmarks**: "benchmarks which resemble human proficiency exams (e.g., comprising multiple choice questions)."
- **Transfer learning**: "a set of ML techniques for reusing a model developed for one task as the starting point for a model adapted to a different but related task."
- **Vertical AI**: "open-source models fine-tuned using relatively narrow datasets for tasks specific to organizations/functions or relatively broad datasets for tasks specific to industries/sectors."

---

## Where Quantic differs from other sources

- **Fair use is a legal doctrine, not just an ethical principle.** Quantic calls it "an ethical principle." In US law it is a statutory defense to infringement (17 U.S.C. § 107), weighed on four factors by courts. For the exam, use Quantic's wording. In practice, treat it as a legal question for counsel.
- **Vertical AI is not limited to open-source models.** Quantic defines it as _open-source_ models fine-tuned for a domain. Industry usage includes proprietary models, vendor products built on closed models, and domain models trained from scratch.
- **Embedding models for RAG usually embed passages, not tokens.** Quantic's definition says they "embed tokens." Retrieval embedding models typically output one vector per sentence or chunk, often by pooling token vectors. The token-level picture describes the LLM's input layer.
- **Chunk size is often measured in tokens.** Quantic defines fixed-size chunking by _character_ count. Many tools default to or recommend _token_ counts, which line up with context-window limits and billing.
- **Hit rate is usually reported "at k."** Quantic's definition is a plain success percentage. Retrieval literature reports hit rate@k (the correct item within the top k results) and pairs it with rank-sensitive metrics such as MRR.
- **"Five main types" of PEFT is one taxonomy among several.** Quantic's list is LoRA, QLoRA, Adapters, Prefix tuning, and Soft prompt tuning. Other sources group QLoRA as a LoRA variant, and include methods such as IA3, P-tuning, or DoRA. The literature often says "prompt tuning" for Quantic's "soft prompt tuning." It differs from prefix tuning by acting only at the input layer, while prefix tuning acts at every layer.
- **RLHF doesn't always need a separate reward model.** Quantic describes RLHF as building a preference or reward model to train the LLM, which is the classic method. Methods such as DPO now align models directly on preference pairs without one. Quantic's "often" in the alignment definition leaves room for this.
- **The Open LLM Leaderboard is no longer active.** The benchmarks handout points to it for MMLU-Pro, MUSR, MATH, IFEval, and BBH rankings. Hugging Face's own documentation now refers to it in the past tense, so treat it as an archive of results.
- **Staff lists differ between Quantic's own materials.** The summary PDF lists "full-stack software engineers" (plus "back-end software engineering specialists" for fine-tuning). The lesson slides say "AI engineers or full-stack software engineers" and "AI or ML engineers." Both describe the same idea: fine-tuning adds ML and research specialists on top of app-building roles.

---

## Further reading

### RAG

- [Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"](https://arxiv.org/pdf/2005.11401): the 2020 paper that introduced the RAG approach and name.

### Fine-tuning and PEFT

- [Hugging Face Transformers: Parameter-efficient fine-tuning](https://huggingface.co/docs/transformers/en/peft): practical guide to loading and training PEFT adapters with the most widely used library.
- [Hu et al., "LoRA: Low-Rank Adaptation of Large Language Models"](https://arxiv.org/abs/2106.09685): the original LoRA paper, with the low-rank update math.
- [Dettmers et al., "QLoRA: Efficient Finetuning of Quantized LLMs"](https://arxiv.org/abs/2305.14314): how 4-bit quantization plus LoRA makes fine-tuning large models feasible on a single GPU.
- [QLoRA reference implementation (GitHub)](https://github.com/artidoro/qlora): the authors' code, useful for seeing the method in practice.
- [Houlsby et al., "Parameter-Efficient Transfer Learning for NLP"](https://arxiv.org/abs/1902.00751): the paper that introduced adapter layers.
- [Li and Liang, "Prefix-Tuning: Optimizing Continuous Prompts for Generation"](https://arxiv.org/abs/2101.00190): the original prefix-tuning paper.
- [Lester et al., "The Power of Scale for Parameter-Efficient Prompt Tuning"](https://arxiv.org/abs/2104.08691): the soft prompt tuning paper, showing it approaches full fine-tuning as models grow.

### Alignment and RLHF

- [Ouyang et al., "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155): the InstructGPT paper. The standard description of the SFT → reward model → RL pipeline.

### Benchmarks and evaluation

- [Hugging Face: Leaderboards and Evaluations](https://huggingface.co/docs/leaderboards/en/index): Hugging Face's documentation on its leaderboards, including the history of the Open LLM Leaderboard.
- [Open LLM Leaderboard (Hugging Face Space)](https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard): the leaderboard the handout references, which scores models on IFEval, BBH, MATH, GPQA, MUSR, and MMLU-Pro.
- [MMLU-Pro paper](https://arxiv.org/abs/2406.01574): why MMLU saturated and how the harder version was built.
- [MuSR paper](https://arxiv.org/abs/2310.16049): the multistep soft reasoning benchmark.
- [IFEval paper](https://arxiv.org/pdf/2311.07911): instruction-following evaluation using automatically verifiable instructions.
- [BIG-Bench Hard paper](https://arxiv.org/html/2210.09261v1): the hardest BIG-Bench tasks and how chain-of-thought affects them.
- [MBPP paper, "Program Synthesis with Large Language Models"](https://arxiv.org/abs/2108.07732): the origin of the MBPP code-generation benchmark.
- [Berkeley Function Calling Leaderboard](https://huggingface.co/spaces/gorilla-llm/berkeley-function-calling-leaderboard): live rankings of tool and function-calling ability, which bears directly on agents.
- [BFCL paper (ICML proceedings)](https://proceedings.mlr.press/v267/patil25a.html): how the function-calling leaderboard evaluates tool use and agentic behavior.
- [Vibe-Eval paper](https://arxiv.org/abs/2405.02287): the hard multimodal evaluation suite named in the handout.
- [ARC Prize 2024 Technical Report](https://arxiv.org/html/2412.04604v1): background on ARC-AGI and what it measures about general reasoning.

---

_Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 10 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not._
