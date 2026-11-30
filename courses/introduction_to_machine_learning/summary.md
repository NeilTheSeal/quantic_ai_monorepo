# Introduction to Machine Learning

This guide covers Quantic's *Introduction to Machine Learning*, the first course in the MS in AI Engineering machine learning sequence. The course does three things:

- It introduces the core ideas and vocabulary of machine learning (ML): what ML is, how it differs from conventional programming, the main types of ML, and the standard ML workflow.
- It teaches the math behind the simplest ML algorithm, linear regression trained with gradient descent: the cost function, mean squared error, derivatives, and the learning rate.
- It walks through the tools (Jupyter notebooks via Google Colab, NumPy, Matplotlib/PyPlot, scikit-learn) and has you code a linear regression model from scratch in Python.

The course has two chapters:

| Chapter | Lessons |
| --- | --- |
| 1. Foundations | 1.1 Machine Learning Foundations, 1.2 Machine Learning Vocab, 1.3 Types of Machine Learning, 1.4 The Machine Learning Process |
| 2. Hands-on linear regression | 2.1 Linear Regression and the Cost Function, 2.2 Gradient Descent, 2.3 To Jupyter...and Beyond!, 2.4 Coding Our First ML Model |

The lessons are narrated by a robot instructor, "Professor Albert Go-Rithm" ("Al"). Three running examples carry over between lessons: a **spam filter** (Chapter 1), a **diner/dish predictor** (Lesson 1.2), and the **ML 101 Grade Predictor**, which predicts a SmartCase grade from minutes spent studying (Chapter 2).

---

## Lesson 1.1: Machine Learning Foundations

**Goals:** work out what it means for an ML algorithm to "improve with experience," and tell machine learning apart from conventional programming.

### AI and ML

- **Artificial intelligence (AI):** "a broad term referring to a computer's attempts to reason, adapt, and behave in human or other animal ways."
- **Machine learning (ML):** "a field of study within AI that focuses on giving computers the ability to learn without being explicitly programmed." Quantic calls this the industry-standard definition and credits it to ML pioneer **Arthur Samuel**, who coined the phrase. Quantic says Samuel "introduced AI to the world in 1956 with a program that could beat him at checkers."
- ML is "a special and highly successful type of AI." The course's diagram shows ML as a circle inside the larger AI circle, so **ML is a subset of AI**. People often use the two terms interchangeably in non-technical settings, but Quantic stresses that they mean different things.

Quantic notes that ML is driving innovation across industries (manufacturing, media, medicine, e-commerce) and quotes Andrew Ng, who has called AI "the new electricity" and said he has "a hard time thinking of an industry that [it won't] transform in the next several years."

### Conventional programming and its limits: the spam filter

In a **conventional application**, the computer follows instructions **written by a human programmer**. To change the app, a human must **change those instructions manually**. The program can't learn or improve on its own.

Example: to separate spam from legitimate email, you would hand-code rules that send an email to the spam folder when broken. Each rule that *seems* logical turns out to have problems:

| Rule | Problem (Quantic's feedback) |
| --- | --- |
| More than ten typos means spam | Your granny who has trouble spelling loses her messages. |
| Sent by a machine means spam | Password-reset emails and many other legitimate emails are machine-sent. |
| Mentions "hot singles in your area" means spam | A good signal, but you would need endless variations of the phrase. |
| From a contact in your address book means spam | Not logical at all. You would want known contacts marked "not spam." |

**Cost:** "the measure of a program's total rate of inaccuracy." You can measure it by comparing the program's outputs with the true values ("spam"/"not spam"). Cost is also called **loss**. A hand-coded spam filter tends to have a high cost.

Other problems with the do-it-yourself approach, all marked correct in the practice:

- **It can be outsmarted.** A spammer who works out the rules can write spam that breaks none of them.
- **The best set of rules is very hard to discover.** There is no trait shared by *all* spam.
- **It is too much work for one team.** Tuning the rules takes endless trial and error.
- The program would *not* "never label spam correctly." It would work sometimes and be wrong much of the time.

### What ML does instead

"With ML, programs can improve their accuracy over time via trial-and-error **training** until they function as intended." Once a program is trained and its cost is low enough, it can be **deployed** to users. Even after deployment, ML programs can keep receiving and training on data to improve.

**ML reverses the conventional formula.** Quantic's mental model:

```text
Conventional programming:  data + instructions     -> desired results
Machine learning:          data + desired results  -> instructions
```

An ML program is still fed data (emails), but it is also fed the **desired result** for each piece of data (spam / not spam). It uses that to **derive its own instructions** for sorting similar emails later. Once it has those instructions, it can be used much like a conventional program: give it new data and it predicts the result. Quantic notes that these learned instructions "may not be understandable to humans."

So ML "can be thought of... as a way of **automatically generating computer programs**." An ML program is created through trial and error called **training**, which aims to improve its accuracy by **minimizing its cost**. Quantic adds that it still takes a lot of human work to prepare, configure, and deploy such programs.

> **Beyond the course:** The "data + answers → rules" framing is often credited to François Chollet's *Deep Learning with Python*. A more formal definition comes from Tom Mitchell (1997): a program learns from experience *E* with respect to task *T* and performance measure *P* if its performance on *T*, as measured by *P*, improves with *E*. In the spam example, *T* is classifying emails, *E* is a corpus of labeled emails, and *P* is accuracy, or equivalently a low cost. "Improving with experience" means exactly this: more or better training reduces cost on the task.

### What the practice questions checked

- Conventional programs follow instructions written by humans and change only when humans edit them.
- Why hand-written spam rules fail: false positives, endless phrase variants, spammers getting around them.
- Cost means inaccuracy (also "loss"). It is *not* the time spent training.
- Inputs and outputs: conventional = data + instructions → results; ML = data + desired results → instructions.
- ML means learning *without* being explicitly programmed, and ML is a subset of AI.

---

## Lesson 1.2: Machine Learning Vocab

**Goals:** tell an algorithm from a model and see how they work together; define feature, example, and label; contrast hyperparameters with parameters.

ML has so many technical terms partly because it borrows from several fields:

- **neuroscience**, most notably neural networks, which try to mimic the brain's structure computationally
- **computer science**
- **math**: linear algebra, probability theory, and multivariable calculus
- **statistics**: statistical learning provides much of ML's groundwork, and statistics has its own vocabulary

Quantic recommends the ML Cheat Sheet glossary for looking up terms.

### Algorithms and models

**Algorithm:** "a set of instructions for solving a problem," similar to a recipe or a furniture-assembly manual.

Quantic's guessing game (a number between 0 and 100, with "too high/too low" hints) shows what makes an algorithm work:

- "Start at 0, then add 1 for each guess" is **correct but suboptimal**. It always works but could be more efficient.
- "Start at 50. If too high subtract 1, if too low add 1" is also guaranteed to work. The *optimal* algorithm starts at 50 too, but then keeps **halving the solution space** by guessing the midpoint of the remaining valid guesses.
- "Start at 100, subtract 5 each guess" fails whenever the answer isn't a multiple of 5.
- "Pick five favorite numbers" isn't guaranteed to find the answer.

> **Beyond the course:** The halving strategy is **binary search**. It needs at most ⌈log₂ 101⌉ = 7 guesses for 0 to 100, against up to 101 for counting up. "Correct" (always terminates with the right answer) and "optimal" (best possible cost) are separate properties. The same split comes back in ML: an optimizer such as gradient descent may be correct in principle yet slow, or fast yet only approximately right.

While some algorithms produce simple results such as a single number, **ML algorithms produce programs**. These are nothing like everyday apps: they are mostly mathematical equations their beneficiaries never see. The instructions in an ML algorithm tell the computer how to **create** a program and also how to **improve it over time**. There are dozens of ML algorithms, each suited to different problems, and "part of being a competent ML engineer is knowing which algorithm is right for the job."

**Model:** "the program generated by a machine learning algorithm." (Lesson 1.1 simplified this by calling the output "instructions.") You get a usable model by running the algorithm step by step, **iterating until you're happy with its accuracy**. In the spam example, model v1.0 and v2.0 still misfile items. v3.0 sorts everything correctly, so v3.0 is the one you deploy.

**A model as a function.** Once deployed (finished training, with low enough cost), a model behaves like a conventional program: it takes input data and outputs results.

$$y = f(X)$$

- $y$ is the **output** (e.g., "spam"/"not spam")
- $X$ is the **input data** (e.g., an email)
- $f()$ is the **machine learning model**, i.e. output = model(input)

Quantic says the capital $X$ has "a pretty neat reason" it will explain later in the concentration.

> **Beyond the course:** By convention, a capital letter means a **matrix**: $X$ holds many examples (rows) × many features (columns). A lowercase bold or plain $\mathbf{x}$ is one example's feature vector, and $y$ (or $\mathbf{y}$) is a vector of labels. That is why scikit-learn and most code write `X` in capitals and `y` in lowercase.

The full picture, in Quantic's three labels: **data** → **algorithm** → **model** ($y = f(X)$).

- Data: "Every ML journey begins with a big, well organized stack of data."
- Algorithm: "the engines that power the creation of machine-generated programs," responsible for both inventing and improving them.
- Model: the program the algorithm generates.

### Hyperparameters, parameters, and epochs

- **Hyperparameters:** "values manually assigned to an algorithm that define things like how quickly it should learn and how many times it should iterate through its data before outputting a model."
- **Epoch:** "a pass of an algorithm through its data." During an epoch, the algorithm updates other values to improve the model it outputs. Quantic warns that later deep learning courses define "epoch" more precisely.
  - **Too few epochs:** the algorithm spends too little time learning, so the model is inaccurate.
  - **Too many epochs:** the algorithm over-refines the model and wastes computing power.
  - ML engineers tweak this hyperparameter until it is right.
- **Parameters:** "the values an algorithm automatically assigns and reassigns to its model while iterating." They "define the inner workings of a machine-generated program, specifying how input $X$ should derive output $y$."

Quantic's "knobs and dials" picture:

- **Parameters are the knobs and dials of a model.** The algorithm generates them internally during training, and they tell the model how to process input.
- **Hyperparameters are the knobs and dials of an algorithm.** ML engineers set them manually, outside training, and they control how the algorithm learns (e.g., how fast).

Quantic's summary: "Parameters affect the model. Hyperparameters affect the algorithm."

> **Beyond the course:** In linear regression $y = wx + b$, the parameters are $w$ and $b$. The hyperparameters are the learning rate and the number of epochs (Lessons 2.2 and 2.4). A rule of thumb: if gradient descent changes it, it's a parameter. If you have to choose it before training starts, and usually tune it by trying several values and comparing results on held-out data, it's a hyperparameter.

### Data vocabulary: the diner example

A cook wants to predict what each diner will order from their age and hometown, so the kitchen can start cooking early. The ML approach is to **use data about diners' past meal choices to determine the parameters of a predictive model**. The alternative, building "if-then" statements from the chefs' and servers' experience, is an early approach to **expert systems**, not ML.

To build the model you need data about **past diners** plus the desired results (the **dishes past diners chose**). The trained model can then **predict the probabilities of a new diner ordering each dish**. A model trained to predict dishes won't learn anything about tips.

| Diner | Age | Hometown | Dish |
| --- | --- | --- | --- |
| Mike | 9 | New York | Ice Cream |
| Bella | 22 | Rome | Spaghetti |
| Eze | 41 | Lagos | Jollof |
| Jolie | 49 | NOLA | Gumbo |

Data "is generally arranged in rows and columns":

- **Example:** "an instance of data that has its own row and includes all of the example's recorded characteristics" (here, a diner and their order). Also called a **sample**.
- **Feature:** "recorded characteristics that are arranged in columns," i.e. a characteristic we want included in the model. Features are the *input*, the $X$ in $y = f(X)$.
- **Label:** "characteristics of each example the model is trying to predict, which are generally stored in the last column" (here, Dish). Labels are the $y$ in $y = f(X)$. Also called **targets**.

Choosing which data to train on is an important part of the process. The diner's *name* isn't relevant to predicting the dish.

**Terminology varies.** ML vocabulary isn't fully standardized. Quantic uses the term most common in **computer science**. For example, "features" are sometimes called "attributes" in business analytics, and Quantic says labels are sometimes called "observations" in statistics.

In the horoscope example (predict relationship status from zodiac sign):

- a row with name, sign, and status is an **example**
- name and sign are **features**
- the set of all zodiac signs is a feature
- relationship status is the **label**

Quantic: "Once a model can independently generate labels that match the training labels, it's ready for deployment!"

### What the practice questions checked

- The algorithm produces and refines the model. The model is the program, $y = f(X)$.
- In $y = f(X)$: $y$ = output (label), $X$ = input (features), $f$ = model.
- Too few epochs gives an inaccurate model. Too many wastes compute through over-refinement.
- Learning speed is a hyperparameter. Values generated during training, and values telling the model how to process input, are parameters.
- Identifying the example (row), feature (column of inputs), and label (column to predict) in a table.
- Matching: a parameter is "a specification of how the model should behave"; a hyperparameter is "a specification of how the algorithm should learn."
- The number of times the algorithm loops through the data is **epochs** (not "eras" or "parameters").
- If-then rules from experts are expert systems, not ML.

---

## Lesson 1.3: Types of Machine Learning

**Goals:** tell supervised, unsupervised, and reinforcement learning apart; tell regression problems from classification problems. The narrator's son, AJ (Albert Go-Rithm Jr.), illustrates each type.

### Supervised learning

**Supervised learning:** "a type of ML in which an algorithm is fed data that includes labels," i.e. the "answers" are attached. A supervised algorithm is always trained with **labeled** data.

*Analogy:* Al teaches AJ to read by pointing at each word and asking him to pronounce it. The learning is supervised because Al knows each correct pronunciation in advance and corrects AJ when he's wrong.

*Cost check:* Bobby (10, New York) actually ordered Ice Cream. If the model, given Bobby's data *without the label*, predicts spaghetti, the cost **goes up** when the prediction is compared with the label. Training gradually reduces cost over time.

The two main types of supervised learning:

1. **Regression problems** "deal with predicting numbers," for example the price of a house given its square footage, or the percent probability that someone clicks an ad. In the review matching: "predicting continuous values."
2. **Classification problems** "deal with predicting categories" (classes), for example which meal a restaurant patron will choose (30 menu items means 30 categories), or whether an image shows a dog or a cat. Classification splits further:
   - **Binary classification:** "data can only be labeled one of two things."
   - **Multi-class classification:** "data can be labeled into multiple classes" (more than two).

```text
Supervised learning
├── Regression
└── Classification
    ├── Binary
    └── Multi-class
```

Practice examples:

| Problem | Type |
| --- | --- |
| AJ's homework model; every answer is A, B, C, or D | Multi-class classification |
| Will a loan applicant default (given income, credit score, legal history)? | Binary classification (yes/no) |
| How many ads will a small business buy next year? | Regression (a number) |

### Unsupervised learning

**Unsupervised learning:** "data is fed to an ML algorithm without labels." A supervised model tries to predict a specific data point from a set of features. An unsupervised model tries to **identify patterns in the data on its own**. Quantic's summary: **supervised models are about prediction; unsupervised models are about discovery.** Example: an online shop with a million customers could use an unsupervised model to segment them into logical groups for tailored ads, with the model finding those categories itself.

*Analogy:* AJ browses the family library alone, finding patterns that help him locate books he likes.

The bookcase data has **no label column**:

| Book | # of images | # of pages |
| --- | --- | --- |
| Infinite Jest | 12 | 437 |
| Ulysses | 15 | 392 |
| War & Peace | 20 | 402 |
| Catwoman | 142 | 24 |
| Superman | 151 | 24 |
| Spiderman | 160 | 32 |

Whether a column counts as a label depends on the task. The task is "find books AJ prefers," so there's no label. If the task were "predict page count from image count," pages *would* be the label.

Before running the unsupervised algorithm, you tell it **how many categories** to make. That number is a **hyperparameter**, not a parameter, because you set it manually. Here it's 2. Harder problems may need trial and error to find a sensible number.

**Clusters:** "the result of an unsupervised learning algorithm that has attempted to place examples into separate categories based on their features." Clustering (grouping) is one of the most common types of unsupervised learning. It makes similarities and differences in the data easier to see. The algorithm groups the books into "literature" (few images, many pages) and "comic books" (many images, few pages). *The Invisibles* (28 pages, 157 images) falls in the **comic book** cluster.

> **Beyond the course:** The algorithm implied here is almost certainly **k-means**, where *k* (the number of clusters) is the hyperparameter. It starts with *k* centroids, assigns each point to the nearest one, moves each centroid to the mean of its points, and repeats until nothing changes. Not every clustering method needs *k*. DBSCAN and hierarchical clustering use other settings, such as a neighborhood radius or a distance cut-off. Note also that features on very different scales (pages range in the hundreds) can dominate distance calculations, which is why features are usually standardized before clustering.

### Reinforcement learning

**Reinforcement learning (RL):** "a program that learns from experience via behavior-based rewards and punishments." Over time, the rewards and punishments teach the program to behave in desired ways, much as humans learn. Example: an ML-controlled toy car in a maze gains points for reaching the end and loses points for hitting walls. It **generates its own data** from experience.

**State-action pair:** "data, generated by a machine as it interacts with its environment, that is used to train a reinforcement learning model."

AJ teaches himself to get a snack:

| State | Action | Outcome |
| --- | --- | --- |
| Kitchen entrance | Walk to burner | 0 |
| At the stove | Touch burner | -25 |
| At the stove | Run backward | 0 |
| Kitchen entrance | Walk to counter | 0 |
| At the counter | Eat pizza | +25 |

In the state "At the counter," the action "eat pizza" earns a **25-point reward**. That signals the program to repeat the action next time it's in that state.

RL is behind self-driving cars, superhuman chess AIs, AlphaGo's win over Lee Sedol, OpenAI's hide-and-seek agents, and a UC Berkeley robot that taught itself to walk.

> **Beyond the course:** Formally, RL is framed as a **Markov decision process**. At each step the agent observes a state $s$, takes an action $a$, receives a reward $r$, and moves to a new state $s'$. The training data are these **transitions** $(s, a, r, s')$; Quantic's "state-action pair" table is a simplified version. The agent learns a **policy** (what to do in each state) that maximizes *cumulative, discounted* future reward, not just the immediate reward. That matters in AJ's kitchen: "walk to counter" earns 0 but leads to the +25, so a good RL agent learns to value it. Q-learning, for example, learns a value $Q(s, a)$ for every state-action pair.

### Quick classification of problems

| Problem | Type |
| --- | --- |
| Group books into themes and moods | Unsupervised (it would become supervised if we specified the themes) |
| Cluster user-submitted photos by similarity | Unsupervised (no label to predict) |
| Predict flower species from petal shape, color, pistil length (species given in data) | Supervised |
| Computer plays table tennis against itself 5M times; winning moves rewarded | Reinforcement |
| Build a spam filter from labeled spam/non-spam emails | Supervised |
| Robot dogs get treats for fetching and time-outs for failing | Reinforcement |

Review rules:

- A model that makes predictions about **labeled** data comes from supervised learning.
- A model that describes patterns in **unlabeled** data comes from unsupervised learning.
- A model that reflects **rewards and punishments** in its environment comes from reinforcement learning.

**Deep learning** is mentioned as "another type of ML" that "uses huge datasets to pattern its algorithms like the human brain." It builds on classical ML and is more complex, so it's outside this lesson's scope.

> **Beyond the course:** Other categories worth knowing: **semi-supervised learning** (a few labels plus many unlabeled examples) and **self-supervised learning** (labels generated from the data itself, e.g. predicting the next word). Self-supervised learning is how large language models are pretrained. Deep learning isn't really a fourth category beside the other three. It's a family of models (multi-layer neural networks) that can be trained in a supervised, unsupervised, self-supervised, or reinforcement setting.

### What the practice questions checked

- Supervised learning always uses labeled data, and a wrong prediction raises the cost.
- Regression predicts numbers. Classification predicts categories, either binary (two) or multi-class (more than two).
- Supervised = prediction; unsupervised = discovery.
- Unlabeled data, and the number of clusters being a hyperparameter.
- Placing a new point (*The Invisibles*) in the right cluster.
- Reading a state-action table: the action and the reward.
- Sorting scenarios into supervised, unsupervised, or reinforcement learning.
- Matching: regression = continuous values; clustering = discrete groups in unsupervised learning; state-action pairs = environment and behavior data in RL.

---

## Lesson 1.4: The Machine Learning Process

**Goal:** tell apart the steps needed to build and deploy an ML model. Running case: **predictive maintenance** at Edison Automotive, i.e. alerting the factory that a machine needs a tune-up before it breaks. The data is labeled (faulty and working equipment), so it's a **supervised learning** job. Unlabeled data could sometimes be handled with unsupervised learning.

### The six-step ML workflow

Quantic uses "the six basic steps that are most generally agreed upon." Industry uses other variations.

```text
1. define problem -> 2. preprocess data -> 3. train model -> 4. test model -> 5. deploy
         ^                                                                       |
         +----------------------------- 6. iterate ------------------------------+
```

### Step 1: Define the problem

How you define the problem determines your approach. In supervised learning the options are **regression, binary classification, or multi-class classification**. Clustering, reinforcement learning, and state-action pairs are not supervised options.

- "Will the machine fail within a certain time?" is **binary classification** (yes/no, often coded 1/0).
- "What is the machine's remaining useful life in some unit of time?" is **regression** (a continuous number).

Quantic chooses binary classification: **"Will this machine break down within the next six months?"** (not "For how many months will this machine keep working?").

### Step 2: Preprocess the data

**Data preprocessing:** "the act of gathering, cleaning, and preparing data before it's fed through an algorithm." It's "one of the most important parts of the ML workflow." The idiom that applies is **"Garbage in, garbage out"**: no technique rescues bad data.

**Gather the right labels.** The label must match the problem: a yes/no (1/0) value for whether the machine broke down *within six months of the data being logged*. This means the examples must be **more than six months old**. The cost of repairs or the machine's type would be the wrong label.

**Select relevant features.** Irrelevant data makes the result *less* accurate. Include:

- average heat while running (a hot machine's components may be working hard)
- whether it has failed before
- total age
- time since last tune-up

Exclude the machine's color and employees' birthdays. One reason to select features carefully is the **curse of dimensionality**: each feature adds a dimension (six features means six dimensions), and more dimensions are much harder to visualize and compute.

**Clean the data.** Quantic's dataset:

| ID | Avg. heat | Last serviced | Age | Broke before? | Will break <=6mo? |
| --- | --- | --- | --- | --- | --- |
| 0 | 92F | 14mo | -1y | N | N |
| 1 | 99F | 4mo | 4y | *(blank)* | N |
| 2 | 134F | 2mo | 36mo | N | Y |
| 3 | 32C | *(blank)* | 2y | N | N |
| 4 | 20F | 16mo | 4y | Y | Y |

The problems fall into three types:

1. **Inconsistent units:** 32C (should be Fahrenheit, about 90F) and 36mo (should be years, 3y). You can fix these programmatically.
2. **Impossible or probably wrong data:** -1y (a machine can't have negative age) and 20F (implausible when the others run hot). Rechecking the records showed these were typos: 1y and 120F.
3. **Missing data:** the blank "Broke before?" for ID 1 and the blank "Last serviced" for ID 3.

You *could* drop examples with missing values, but it's better to keep them without losing accuracy. Missing values could throw off predictions, so fill them in.

**Imputation:** "filling in missing data values with statistical estimates as part of preprocessing." Quantic says that done this way the filled values "have very little impact on our model's performance." Fill numeric columns with the column **mean** (arithmetic average: sum ÷ count) and categorical columns with the **mode** (most frequent value). In the example, ID 1's "Broke before" becomes **N** (the mode) and ID 3's "Last serviced" becomes **9mo** (the mean of 14, 4, 2, 16 is 36/4 = 9). Best practice: **note where you replaced values** so you can reproduce your results.

Other preprocessing steps Quantic lists:

- make sure there are roughly even numbers of positive and negative cases
- randomize the order of the examples
- visualize the data before training to spot problems early

> **Beyond the course:** Two cautions about imputation.
>
> 1. Mean imputation shrinks a column's variance and can weaken correlations. When missingness itself carries information, adding a "was missing" indicator column often helps.
> 2. To avoid **data leakage**, compute the imputation statistics on the **training set only**, then apply them to the test set. scikit-learn's `SimpleImputer` (strategies `"mean"`, `"median"`, `"most_frequent"`) inside a `Pipeline` does this automatically.
>
> On class balance: rather than forcing a 50/50 dataset, real projects often keep the natural imbalance and use class weights, resampling, or metrics such as precision/recall that aren't fooled by imbalance.

### Splitting the data

Training on the whole dataset gives you **no way of knowing how accurate the model really is**. You'd have to test it on real equipment, which could be dangerous. So before training, data is split into two sets:

1. **Training set:** "the first set the model trains on."
2. **Testing set:** "the set the model is tested against to gauge its accuracy."

Typically **70–80% for training and 20–30% for testing** (70/30 or 80/20, not 50/50).

*Vocabulary alert:* some people call this held-out section the **validation set** and reserve an even smaller third slice as the testing set. Quantic keeps two sets for simplicity.

### Overfitting

**Overfitting:** in the lesson, "when a model learns all the random quirks and idiosyncrasies of its training data, skewing its results." The course summary phrases it as "leading it to perform well on the testing set but not on new data." Quantic's analogy: a math teacher who puts the homework questions on the exam can't tell whether students understood or just memorized.

Quantic's illustration contrasts an **appropriate model** (a straight line following the general trend) with an **overfitted model** (a wiggly curve through every point, capturing noise). "One of the most important uses of the testing set is checking whether the model is overfitted." A model that does well on the **training set** but poorly on the **testing set** is probably overfitted: it learned random coincidences that don't help on new data.

Overfitting does *not* uncover hidden patterns that make a model more powerful. It makes the model **less** accurate.

> **Beyond the course:** The opposite failure is **underfitting**: the model is too simple to capture the real pattern, so it does poorly on training *and* test data. The usual diagnostic:
>
> | Training error | Test error | Diagnosis |
> | --- | --- | --- |
> | High | High | Underfitting (high bias) |
> | Low | Much higher | Overfitting (high variance) |
> | Low | Similar and low | Good fit |
>
> Common fixes for overfitting: more data, fewer or simpler features, regularization (L1/L2 penalties on parameter size), early stopping, and cross-validation for model selection.

### Step 3: Train the model

Using the training set as input, the algorithm adjusts the model's **parameters** to minimize its **cost**. If a hyperparameter such as **the number of epochs** (how many times the algorithm goes through all the training examples) needs tweaking, that happens in this phase too.

### Step 4: Test the model

Testing is quality control: we need to know how the model will work on real machines. Quantic notes that testing is "sometimes erroneously called 'validation.'" In Quantic's words, validation is "a different step, where a separate split of the data is used to fine-tune the parameters," and it's outside this course's scope.

### Step 5: Deploy

**Deployment:** "the process of making a model's predictions available to users." It happens once the model performs well on the testing set.

- For simple projects, **serving the model's output via an API** may be enough.
- Larger enterprises use **MLops (ML operations)**: "a paradigm that streamlines ML processes and workflows." "MLops does for machine learning what DevOps does for web development." The big tech companies offer PaaS MLops tools that coordinate data storage, feature selection, training, and deployment. To deploy, MLops teams **integrate models with their existing infrastructure**.

For Edison, integration means **generating a weekly schedule in its existing technician-scheduling app from the model's predictions**. Writing a research paper doesn't count, and neither does printing the model's 20,000 parameters for technicians to crunch by hand.

> **Beyond the course:** A minimal API deployment wraps `model.predict` in an HTTP endpoint (Flask, FastAPI) and loads a serialized model at startup. MLOps adds what makes this sustainable: versioning of data, code, and models; automated retraining pipelines; monitoring of input **data drift** and prediction quality; and rollback. The software engineering parallel holds, but ML systems have an extra failure mode: the code can be unchanged while behavior degrades because the world, and therefore the data, has changed.

### Step 6: Iterate

ML is **iterative**: the whole workflow is expected to repeat, improving each time. New data (e.g., from a new sensor) may justify retraining. But **more data does not always lead to a better model**. It can confuse predictions or cause overfitting. "Execution is everything!" A deployed model is typically revisited and improved with new data and new techniques. It is never "done."

### What the practice questions checked

- Labeled data means supervised learning, so the options are regression, binary, or multi-class classification.
- Binary ("fail within 6 months?") vs. regression ("remaining useful life").
- "Garbage in, garbage out."
- The correct label and the need for examples older than six months.
- Feature relevance (heat, age, past failure, time since service; not color or birthdays).
- The three data problems: inconsistent units, impossible or wrong values, missing values.
- Imputation with means and modes.
- Why you can't train on the whole dataset; the 70–80 / 20–30 split, not 50/50.
- Overfitting = good on training, poor on testing, and it makes the model *less* accurate.
- Training adjusts parameters to minimize cost; the number of epochs is tuned there.
- Deployment means integrating with existing infrastructure; MLops.
- The order of the six steps; models are revisited after deployment.

---

## Lesson 2.1: Linear Regression and the Cost Function

**Goals:** identify a linear regression learning algorithm; read a model's graph and judge how well it fits a dataset; use mean squared error to judge a model's accuracy; calculate cost and find the most accurate model for a dataset.

### The dataset: ML 101 Grade Predictor

| minutes studied (x) | SmartCase grade (y) |
| --- | --- |
| 10 | 57 |
| 24 | 66 |
| 37 | 79 |
| 51 | 75 |
| 65 | 90 |
| 79 | 87 |
| 88 | 98 |

Plotted, grades rise roughly in a straight line with study time.

### Linear regression and judging fit

**Linear regression:** "an algorithm that models a linear relationship between data." It's a regression (supervised, numeric) problem.

The lesson compares several curves drawn over the grade data:

- an S-shaped curve
- a curve that is flat and then shoots above 100
- a U-shaped parabola
- a straight line rising from about 48 at x = 0

The straight line follows the general trend of the points and fits best. It's the kind of model linear regression produces.

**Slope-intercept form:** "an equation that defines the graph of a line." In ML it's written

$$y = wx + b$$

where $w$ is the regression line's **slope** and $b$ is where the line crosses the $y$-axis. $w$ and $b$ stand for **weight** and **bias** (Lesson 2.2). They are the model's **parameters**.

### Cost function and summation notation

**Cost function:** "a function that calculates a model's overall error rate and shows how inaccurate it is. It is also known as the **loss function**."

**Summary notation:** "shorthand for iterating through a set and finding the total sum," written with **Σ** (sigma).

$$\sum_{i=1}^{m} x_i$$

means "add all the values in the set, beginning with the first value (because $i = 1$) and ending with the $m$th value."

**Mean squared error (MSE):** "a cost function that finds the average of the squared differences between all predictions and their actual values."

$$\text{MSE} = \frac{1}{m}\sum_{i=1}^{m}\big(f(x_i) - y_i\big)^2$$

Here $m$ is the number of examples and $i$ indexes each example. Quantic's reading of the formula:

- $f(x_i) - y_i$ is the **error** for example $i$ (prediction minus actual).
- The error is **squared** "to increase the cost of predictions that are more wrong" (and so positive and negative errors don't cancel).
- Summing and dividing by $m$ gives the *mean* squared error.

**Squared error cost function.** "To make calculations more convenient, sometimes the squared error cost function is used in place of the MSE":

$$C = \frac{1}{2m}\sum_{i=1}^{m}\big(f(x_i) - y_i\big)^2$$

The extra ½ is there to "make the math easier": it cancels the 2 that appears when you differentiate the square (Lesson 2.2). This ½-version is what the course actually uses in its worked examples and in its code.

### Cost as a function of the parameters (one parameter)

Data: (1, 1), (3, 3), (5, 5). Model: $f(x) = wx$ (no $b$). Each candidate $w$ gives one cost, and plotting cost against $w$ traces a **U-shaped curve (parabola)**:

| Model | $w$ | Cost (approx., from the course graphs) |
| --- | --- | --- |
| $f(x) = 0x$ | 0 | about 5.5 |
| $f(x) = 0.5x$ | 0.5 | about 1.5 |
| $f(x) = 1x$ | 1 | **0** (the line passes through every point) |
| $f(x) = 1.5x$ | 1.5 | about 1.5 |
| $f(x) = 2x$ | 2 | about 5.5 |

The lowest point of the cost curve gives the **optimal parameter**: $w = 1$, where cost = 0.

> **Beyond the course:** Worked arithmetic with the ½-version cost ($m = 3$):
>
> - $w = 0.5$: predictions 0.5, 1.5, 2.5; errors −0.5, −1.5, −2.5; squares 0.25 + 2.25 + 6.25 = 8.75; cost = 8.75 / 6 ≈ **1.458**
> - $w = 0$: squares 1 + 9 + 25 = 35; cost = 35 / 6 ≈ **5.83**
> - $w = 1.5$: errors +0.5, +1.5, +2.5, same squares as $w = 0.5$, so cost ≈ 1.458. This is why the parabola is symmetric about $w = 1$.
> - $w = 2$: same as $w = 0$, ≈ 5.83
>
> In general, for $f(x) = wx$ on this data, $C(w) = \frac{35}{6}(w-1)^2$, an exact parabola with its minimum at $w = 1$.

### Two parameters: a 3-D bowl

Data: (1, 2.5), (3, 3.5), (5, 4.5). With both $w$ and $b$, cost depends on two variables, so the cost "graph" is a **3-D bowl-shaped surface** over the $(w, b)$ plane. Its lowest point is the minimum. The course's sample calculation:

| $w$ | $b$ | cost |
|---|---|---|
| 0.25 | 1 | 1.6146 |

The best-fit line passes exactly through all three points.

> **Beyond the course:** Checking the course's number: $f(x) = 0.25x + 1$ predicts 1.25, 1.75, 2.25. The errors are −1.25, −1.75, −2.25, the squares 1.5625 + 3.0625 + 5.0625 = 9.6875, and 9.6875 / (2·3) = **1.6146**, which confirms that the course uses the $\frac{1}{2m}$ cost. The perfect fit is $f(x) = 0.5x + 2$ (0.5 + 2 = 2.5, 1.5 + 2 = 3.5, 2.5 + 2 = 4.5), with cost 0.
>
> For linear regression with squared error, the cost surface is **convex**: a single bowl with one global minimum and no local minima. Linear regression also has a closed-form solution (the "normal equation," $\boldsymbol\theta = (X^\top X)^{-1}X^\top \mathbf{y}$), so gradient descent isn't strictly needed. The course uses it because it carries over to models without closed forms.

### What the practice questions checked

This lesson's interactive content wasn't captured beyond its figures. Its objectives were:

- picking the linear model (the straight line) among candidate curves
- using MSE to judge accuracy
- computing costs for candidate $w$ values
- finding the minimum of the cost curve ($w = 1$ for the (1,1), (3,3), (5,5) data)

---

## Lesson 2.2: Gradient Descent

**Goals:** see how gradient descent lets a learning algorithm lower its own cost automatically; understand what the learning-rate hyperparameter does and how it behaves. The narrator uses a mountain-hiking analogy. The lesson starts with the single parameter $w$ to keep things two-dimensional, then adds $b$.

### Minimum and the idea of gradient descent

Optimal **parameters** sit at the lowest point of the **cost function's** graph. **Minimum:** "the lowest point on a graph." For the simple U-shaped cost curve, the minimum is at $(1, 0)$, so the optimal $w$ is 1: the model has the least inaccuracy there. Real cost graphs are much more complicated, so we want the computer to find the minimum step by step.

**Gradient descent:** "an algorithm that takes small steps to eventually find the minimum of a cost function and the model's optimal parameters." It takes small steps toward the minimum **with each epoch** until it reaches **convergence**.

**Convergence:** "when the algorithm can no longer reduce the cost by a significant amount—a strong indication that it has reached the minimum."

Quantic notes that other optimization methods work *analytically*, "teleporting to the minimum via clever math." The course uses the *iterative* approach because it's useful in more complex models.

### Step size versus slope (the hiking analogy, reversed)

A hiker takes *small* careful steps on steep ground and *large* steps on gentle ground. Gradient descent does the **opposite**:

- **Steeper slope → bigger steps.** A steep slope means the algorithm is far from the minimum, so it can take big leaps and save computation "without much risk of overshooting."
- **Flatter slope → smaller steps.** The algorithm is near the minimum, so it takes baby steps to avoid overshooting.
- At the bottom, it has **converged on the minimum** (not "diverged"). If all went well, it has found the best-fitting parameters.

A common mistake (a true/false item): claiming gradient descent takes *smaller* steps when steeper. It's the other way around: "Big steps when the slope is steep saves time, while smaller steps nearer to the minimum guarantees accuracy."

### The derivative

**Derivative:** "measures the instantaneous rate of change (slope) of a function." The derivative $f'(w)$ gives the slope of the line **tangent** to the function at a given point. For now you can find slope as rise over run, $\frac{\Delta \text{cost}}{\Delta w}$, by counting grid squares. Quantic recommends 3Blue1Brown's *Essence of Calculus*, especially the first four videos.

Worked examples use the cost curve with its minimum at $(0, 2)$:

- At $w = -2$, the tangent goes from $(-2, 6)$ to $(-1, 2)$: rise −4, run 1, so $f'(-2) = -4$. Wrong answers in the practice: −¼, ¼, 4.
- **Negative slope → move right (positive $w$)** to go down toward the minimum. That's why it's called *descent*.
- At $w = 2$ the slope is positive, so **move left (decrease $w$)**.
- $f'(1) = 2$ (not −2, −½, or ½).
- $f'(1)$ is **flatter** than $f'(2)$, so you'd take the **larger step at $w = 2$**: steeper means probably farther from the minimum, so it's safer to take a bigger step.

> **Beyond the course:** The curve in these figures matches $C(w) = w^2 + 2$: $C(-2) = 6$, $C(1) = 3$, $C(2) = 6$, minimum $(0, 2)$. Its derivative by the power rule is $C'(w) = 2w$, which gives $C'(-2) = -4$, $C'(1) = 2$, $C'(2) = 4$, matching the counted slopes. The sign of the derivative gives the *direction* uphill, so you move against it. Its magnitude gives the steepness.

### The learning rate

**Learning rate ($\alpha$, alpha):** "a hyperparameter that sets the distance of each step in gradient descent." It's usually very small: common values range from **0.01 to 0.00001**, which makes progress slow, steady, and precise. The lesson uses larger values for illustration. "The learning rate $\alpha$ multiplied by the derivative tells us the size and direction of our step toward the minimum." Because you set it manually, α is a **hyperparameter**. That makes two hyperparameters so far: **learning rate and epochs**.

Tuning α matters. In the hiking picture it's your speed: too slow and you run out of supplies, too fast and you tumble.

- **α too low** (tiny steps): convergence **takes too long**, and progress keeps slowing because steps also shrink near the minimum.
- **α too high** (huge steps): it **overshoots the minimum** and can "ricochet outward." It doesn't "converge too quickly." Quantic points to Google's gradient-descent playground for experimenting with extreme learning rates.

### The update rule

In plain language: **the next, more optimal value = current value − learning rate × derivative**, i.e. $w - \alpha \times f'(w)$.

Worked example: $w = 1$, $\alpha = 0.1$, $f'(1) = 2$, so $w_{new} = 1 - 0.1(2) = \mathbf{0.8}$ (not 1.2). That is slightly closer to the minimum at $w = 0$, so the model is slightly more accurate. A common mistake is plugging in 3, which is $f(w)$, the *cost*, instead of the current $w$.

Quantic's sentence to memorize: *"To update a parameter with a value closer to the cost function's minimum, you take the current parameter and subtract the learning rate times the derivative of the cost function."* It's the derivative of the **cost function**, not of the linear regression model.

Single-parameter formal version:

$$\theta_{new} = \theta_c - \alpha \frac{d}{d\theta} C(\theta_c)$$

$\theta_{new}$ is the updated parameter, $\theta_c$ the current parameter, $\alpha$ the learning rate, and $C$ the cost function.

> **Beyond the course:** Iterating the example on $C(w) = w^2 + 2$ with α = 0.1 shows *why* steps shrink automatically, even though α is fixed:
>
> | Step | $w$ | $C'(w) = 2w$ | Step taken $= -\alpha C'(w)$ |
> | --- | --- | --- | --- |
> | 0 | 1.000 | 2.000 | −0.200 |
> | 1 | 0.800 | 1.600 | −0.160 |
> | 2 | 0.640 | 1.280 | −0.128 |
> | 3 | 0.512 | 1.024 | −0.102 |
>
> Each update multiplies $w$ by $(1 - 2\alpha) = 0.8$, so $w$ shrinks geometrically toward 0. Now try other learning rates. With α = 1, the factor is −1 and $w$ bounces between 1 and −1 forever. With α = 1.1, the factor is −1.2 and $w$ oscillates *and grows*, which is the "ricochet outward" divergence. For this function the iteration is stable only when 0 < α < 1. In general the safe α depends on the curvature of the cost (its second derivative, or the Hessian's largest eigenvalue).

### Many parameters: the gradient

Linear regression usually has several parameters, so the general form uses a **vector** of parameters $\boldsymbol\theta = [\theta_0, \theta_1, \ldots, \theta_n]$ and the vector form of the derivative, the **gradient** $\nabla$:

$$\boldsymbol\theta_{new} = \boldsymbol\theta_c - \alpha \nabla C(\boldsymbol\theta_c)$$

That's where the name comes from: taking derivatives with respect to several variables gives a set of derivatives called a **gradient**, hence "gradient descent," not "derivative descent." Quantic's true/false: this **is** the gradient descent equation for linear regression.

**Parameter count:** the grade model has one feature (study time) and **two parameters, $w$ and $b$**. A linear regression with $n$ features has **$n + 1$ parameters**:

$$y = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots + \theta_n x_n$$

$\theta_0$ is $b$ (bias), and $\theta_1 \ldots \theta_n$ are $w_1 \ldots w_n$ (weights). In the practice, $x$ and $f(x)$ are the feature and label, not parameters. $n - 1$ would give a one-feature model zero parameters, and $n$ or $3n$ don't match the one-feature case either.

### Partial derivatives for $w$ and $b$

Computing the gradient takes **partial derivatives** (in standard notation $\frac{\partial}{\partial\theta}$; Quantic writes $\frac{d}{d\theta}$ for simplicity). Deriving them uses the power rule and the chain rule. Quantic asks you to memorize the results for the $\frac{1}{2m}$ cost:

$$\frac{d}{dw}C(w,b) = \frac{1}{m}\sum_{i=1}^{m}\big(f(x_i) - y_i\big)\,x_i$$

$$\frac{d}{db}C(w,b) = \frac{1}{m}\sum_{i=1}^{m}\big(f(x_i) - y_i\big)$$

Memory aids from the lesson:

- Both derivatives **drop the square and the ½** from the cost, leaving $\frac{1}{m}\sum (f(x_i) - y_i)$. Dropping only one gives a wrong answer: keeping the square, or keeping the ½.
- This is because $\frac{d}{dx}x^2 = 2x$: the 2 cancels the ½.
- $w$ is the parameter multiplied by $x$ in $y = wx + b$, so **the $w$-derivative has an extra $x_i$** inside the sum. Not $\frac{x_i}{m}$ outside the sum. That extra $x_i$ is the only difference between the two.

> **Beyond the course:** Derivation via the chain rule. For one example, write the error as $e_i = wx_i + b - y_i$. Then $\frac{\partial}{\partial w}\frac{1}{2}e_i^2 = e_i \cdot \frac{\partial e_i}{\partial w} = e_i x_i$ and $\frac{\partial}{\partial b}\frac{1}{2}e_i^2 = e_i \cdot 1$. Averaging over $m$ examples gives the two formulas. The intuition: each example "pulls" $b$ in proportion to its error, and pulls $w$ in proportion to its error *times its input*. Examples with large $x$ have more leverage on the slope.

Update rules (one epoch):

$$w_{new} = w_c - \alpha\frac{1}{m}\sum_{i=1}^{m}(f(x_i) - y_i)x_i \qquad b_{new} = b_c - \alpha\frac{1}{m}\sum_{i=1}^{m}(f(x_i) - y_i)$$

Using the $b$-derivative to update $w$ is a common mistake. Each epoch repeats the process: find both partial derivatives, update both parameters, and the model gets more accurate.

**Simultaneous update:** $w$ and $b$ are updated **at the same time** in each epoch. Both new values are computed from the *current* parameters and then plugged in together. Think of it as one step across the 3-D cost bowl.

> **Beyond the course:** "Simultaneous" matters in code. If you update `w` first and then compute `db` using the *new* `w`, you're running a different (coordinate-wise) algorithm. Lesson 2.4's code gets this right because both `dw` and `db` are computed from the same `y_predicted` before either parameter changes.

### Local versus absolute minima

On more complex cost graphs, there's often no way to know whether you've reached:

- a **local minimum**: "merely a low point in a particular area"
- the **absolute minimum**: "the lowest point overall"

The danger is getting stuck in a *local* minimum. The reverse is a trap answer on the true/false. Engineers' solutions include:

- processing training examples in **smaller batches**
- **choosing examples at random**
- **initializing several sets of starting parameters randomly** and seeing which converges at the lowest cost

> **Beyond the course:** These are **mini-batch gradient descent** and **stochastic gradient descent (SGD)**, plus random restarts. In batch gradient descent (the course's version) one epoch is one update. In SGD and mini-batch training, one epoch contains many updates, one per example or batch. Their noisy steps can jolt the parameters out of shallow local minima. In high-dimensional deep learning, **saddle points** and plateaus are often a bigger practical obstacle than true local minima. Linear regression with MSE has none of these problems, since its cost is convex.

### What the practice questions checked

- Optimal parameters sit at the cost function's minimum, $(1, 0)$ with $w = 1$ in the example.
- Steep → big steps; flat → small steps; ending at the bottom = converged.
- Reading derivatives from tangent lines ($f'(-2) = -4$, $f'(1) = 2$); negative slope → move right, positive slope → move left.
- The learning rate is a hyperparameter. Too low: slow. Too high: overshoot.
- Computing one update ($1 - 0.1 \times 2 = 0.8$) and stating the rule in words.
- Labeling $\theta_{new}$, $\theta_c$, $\alpha$, and $C$ in the formula.
- One feature gives two parameters; $n$ features give $n + 1$.
- Which cost function is used; what's left after dropping the square and the ½; the extra $x_i$ for $w$; the update formulas for $w$ and $b$.
- Matching: learning rate, gradient descent, derivative, minimum (local or absolute), convergence.
- The danger is a *local* minimum.

---

## Lesson 2.3: To Jupyter...and Beyond

**Goals:** get to know Jupyter notebooks through Google Colab; use the core ML libraries NumPy, Matplotlib, and scikit-learn.

### Tools and definitions

- **Jupyter notebook:** "a development environment for learning and experimentation in which Python coexists with cells of rich text." The course runs notebooks in **Google Colab**. You open the course notebook (`ToJupyterAndBeyond.ipynb`) and choose **"Copy to Drive"** to get an editable copy of your own.
- **Markdown:** the rich-text cells of a notebook, as opposed to code cells. The lesson's review asks you to explain the difference between code cells and markdown cells.
- **NumPy:** "a Python library for mathematics and science that is essential for ML work." The course converts Python lists into NumPy arrays before using them.
- **Dot product:** "an operation that multiplies corresponding elements in two arrays and sums the product." The lesson's illustration uses the arrays `[5 2 10 4]` and `[11 6 3 7]`.
- **Matplotlib:** "a Python library that focuses on data visualization."
- **PyPlot:** "Matplotlib functions that support graphing." The lesson's sample chart ("Spaceflight to Jupiter," altitude vs. time for two rockets) points out the parts of a plot: **title, legend, axis labels, and the plotted lines**.
- **scikit-learn:** "a Python library that has the ability to split data into training and testing sets."

> **Beyond the course:** The dot product of the lesson's arrays is 5·11 + 2·6 + 10·3 + 4·7 = 55 + 12 + 30 + 28 = **125**. In NumPy: `np.dot(a, b)` or `a @ b`.
>
> The difference between notebook cells: a **code cell** runs Python in a persistent kernel, so variables survive between cells and the *execution order*, not the on-page order, determines state. A **markdown cell** renders formatted text, headings, LaTeX math, and links. Restarting the runtime and running all cells top to bottom is a good check that a notebook really works.

### Coding challenge: plot the grade data with a train/test split

Quantic's challenge ("To Jupyter... and Beyond!") turns the grade data into NumPy arrays, splits it, and draws a scatter plot that sets up the next lesson's linear regression. Quantic's sample answer:

```python
py_X = [10, 24, 37, 51, 65, 79, 88]
py_y = [57, 66, 79, 75, 90, 87, 98]

X = np.array(py_X)
y = np.array(py_y)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=3)

m1 = plt.scatter(X_train, y_train, color="purple", label="Training Set")
m2 = plt.scatter(X_test, y_test, color="pink", label="Testing Set")

plt.title("ML 101 Grade Predictor")
plt.legend()
plt.xlabel("Minutes studied")
plt.ylabel("Smartcase Grade")
```

Points to remember:

- `train_test_split` returns **four** arrays in the order `X_train, X_test, y_train, y_test`.
- `test_size=0.3` puts 30% of the data in the test set, matching the 70/30 convention from Lesson 1.4.
- `random_state` fixes the random shuffle so the split is reproducible.
- Each `plt.scatter` call takes x-values, y-values, a color, and a `label`. `plt.legend()` displays those labels.

> **Beyond the course:** The sample answer assumes these imports, which are the community-standard aliases:
>
> ```python
> import numpy as np
> import matplotlib.pyplot as plt
> from sklearn.model_selection import train_test_split
> ```
>
> With 7 examples and `test_size=0.3`, scikit-learn rounds the test count **up** (⌈2.1⌉ = 3), giving 4 training points and 3 test points. The split shuffles by default. For classification, `stratify=y` keeps class proportions equal across the two sets. In a script outside a notebook, call `plt.show()` to display the figure.

### What the practice questions checked

This lesson's interactive content wasn't captured beyond its figures. Its objectives covered:

- working in a Colab notebook (code vs. markdown cells)
- NumPy arrays and the dot product
- labeled PyPlot charts (title, legend, axis labels)
- splitting data with scikit-learn

---

## Lesson 2.4: Coding Our First ML Model

**Goals:** code a linear regression algorithm in a Jupyter notebook; build a predictive model in Python with ML techniques. The work happens in the Colab notebook `CodingOurFirstMLModel.ipynb`: copy it to Drive and turn on line numbers (Tools > Settings > Editor). Quantic's reason for building from scratch: real projects use frameworks that do much of this for you, but having done it yourself puts you "at a huge advantage compared to others who only ever learned to import the libraries."

### Setup cell

The first code cell repeats the previous lesson. After the imports, it:

1. converts the data into **NumPy arrays**
2. uses scikit-learn to create **a training/test split**
3. graphs everything with **PyPlot**

Run it so the data is in memory.

### OOP refresher (Python classes)

A **class** is a template for creating objects of a particular type.

- `__init__()` customizes the initial state of each instance.
- `self` attaches variables to a specific instance.
- A function that belongs to the object is a **method**.

### The `LinearRegression` class

The class is part of *the algorithm written as code*. It's initialized with the **hyperparameters** (`learning_rate`, `epochs`) and the **parameters** (`w`, `b`, defaulting to 0). Parameters are sometimes initialized randomly instead.

```python
def __init__(self, learning_rate, epochs, w=0, b=0):
    self.learning_rate = learning_rate
    self.epochs = epochs
    self.w = w
    self.b = b
```

Common mistakes from the feedback:

- writing `w` without a default value
- writing `learning_rate = learning_rate`, which doesn't attach anything to the instance (you need `self.`)
- writing `self += learning_rate`, which is addition, not assignment

**`predict`** implements $y = wx + b$:

```python
def predict(self, X):
    y_predicted = self.w * X + self.b
    return y_predicted
```

Writing `w * X + b` fails because `w` and `b` are instance attributes and need `self.`. Writing `self.X` is also wrong, because `X` is a method argument, not an attribute.

**`train`** loops once per **epoch** (not once per example $m$). Each pass computes predictions for every example, then applies **gradient descent** to move toward **convergence**. "During a single epoch, a model sees every example in the training set once."

```python
def train(self, X, y):
    m = X.size

    for _ in range(self.epochs):
        y_predicted = self.predict(X)
        dw = (1/m) * np.sum((y_predicted - y) * X)
        db = (1/m) * np.sum(y_predicted - y)
        self.w -= self.learning_rate * dw
        self.b -= self.learning_rate * db
```

Line-by-line points from the practice:

- `m = X.size` gives the number of examples as a single number. `X.shape` returns a *tuple* of dimension sizes. `X.array()` isn't an attribute.
- `range(self.epochs)`: the loop count is the number of epochs, not $m$, the feature count, or the learning rate.
- `y_predicted = self.predict(X)` reuses the method. Plain `predict(X)` fails because the method must be called on an instance. Writing out `self.w * X + self.b` works but duplicates code.
- `dw` and `db` translate the partial derivatives directly. `np.sum` plays the role of Σ (not `np.size`). The wrong option `np.sum(self.w * X - y)` leaves out $b$.
- The updates use **`-=`**, because it's *descent*: you move against the slope. `+=` would climb the cost.

**Refactoring with the dot product.** `np.sum((y_predicted - y) * X)` multiplies two arrays element by element and sums the result, which is exactly a dot product:

```python
dw = (1/m) * np.dot((y_predicted - y), X)
# equivalently
dw = (1/m) * ((y_predicted - y) @ X)
```

`@` replaces `np.dot()`. It isn't used together with it: `np.dot((y_predicted - y) @ X)` is wrong. "The dot product will reappear throughout the concentration."

**Cost method.** After training comes **testing** (step 4 of the workflow), so the class gets a method that computes the cost in "its full glory":

$$\frac{1}{2m}\sum_{i=1}^{m}\big(f(x_i) - y_i\big)^2$$

In code, the method's `return` expression is:

```python
return (1/(2*m)) * np.sum((y_predicted - y)**2)
```

Wrong options in the practice: `(1/(m)) * np.sum((y_predicted - y)^2)` (in Python `^` is bitwise XOR, not a power) and `np.sum((X - y)*2)` (compares inputs with labels and doubles instead of squaring).

> **Beyond the course:** A complete, runnable version of the class as assembled in this lesson. The lesson shows only the `return` expression of `mse`. Its signature follows from the later call `mse(smartcase_predictions, y_test)`, and `m` must be the number of examples being scored.
>
> ```python
> import numpy as np
>
> class LinearRegression:
>     def __init__(self, learning_rate, epochs, w=0, b=0):
>         self.learning_rate = learning_rate
>         self.epochs = epochs
>         self.w = w
>         self.b = b
>
>     def predict(self, X):
>         return self.w * X + self.b
>
>     def train(self, X, y):
>         m = X.size
>         for _ in range(self.epochs):
>             y_predicted = self.predict(X)
>             dw = (1/m) * np.dot(y_predicted - y, X)
>             db = (1/m) * np.sum(y_predicted - y)
>             self.w -= self.learning_rate * dw
>             self.b -= self.learning_rate * db
>
>     def mse(self, y_predicted, y):
>         m = y.size
>         return (1/(2*m)) * np.sum((y_predicted - y)**2)
> ```
>
> Defining your own class named `LinearRegression` shadows scikit-learn's class of the same name if you also import that one. Name yours differently in real code.

### Instantiate, train, test

```python
grade_predictor = LinearRegression(0.0008, 50000)
grade_predictor.train(X_train, y_train)
smartcase_predictions = grade_predictor.predict(X_test)
mse_value = grade_predictor.mse(smartcase_predictions, y_test)
```

- The hyperparameters are learning rate 0.0008 and 50,000 epochs. Quantic warns these are **unrepresentative** because the dataset is tiny, and more realistic values come in later courses. The default `w` and `b` (0) are kept.
- Train on **`X_train, y_train`**. Training on `X, y` would hide overfitting.
- Predict on **`X_test` only**. The test set imitates real-world input, which "doesn't come with answers attached."
- Score with **`smartcase_predictions, y_test`**: the predictions are compared with the true test labels, squared, and averaged.

### Graph and "deploy"

The "Graphing the Model" cell redraws the scatter plot and adds the fitted line. Line 8 uses `np.linspace` to create **an array of 100 evenly spaced numbers from 1 to 100**, i.e. `np.linspace(1, 100, 100)`. The placeholders `W_VALUE_HERE` and `B_VALUE_HERE` become **`grade_predictor.w`** and **`grade_predictor.b`**. Outside the class definition `self` means nothing.

> **Beyond the course:** A minimal version of that graphing step:
>
> ```python
> x_line = np.linspace(1, 100, 100)
> y_line = grade_predictor.w * x_line + grade_predictor.b
> plt.scatter(X_train, y_train, label="Training Set")
> plt.scatter(X_test, y_test, label="Testing Set")
> plt.plot(x_line, y_line, color="red", label="Prediction")
> plt.title("ML 101 Grade Predictor")
> plt.xlabel("Minutes studied")
> plt.ylabel("Smartcase Grade")
> plt.legend()
> plt.show()
> ```

The model serves its purpose when **it can predict a SmartCase grade from a length of study time**, not when it draws a nice graph. "In the business, we'd call this 'deployment.'" In the "Deploying the Model" cell, you enter planned study minutes and the learned parameters, and the model predicts your grade.

The machine-generated program is the formula Quantic reports:

$$y = 0.497x + 54.1059$$

"ML can be thought of as a way of **auto-generating computer programs**." The computer did the work of finding $w$ and $b$, so the answer isn't the generic $y = wx + b$. "Even the most sophisticated, billion-parameter model can be derived in basically the same way."

> **Beyond the course:** Example use: 60 minutes of study predicts 0.497 × 60 + 54.1059 ≈ **83.9**.
>
> Rerunning this exact code with a current scikit-learn (split: train x = 51, 24, 10, 37; test x = 65, 88, 79) gave w ≈ 0.491 and b ≈ 54.28, with a ½-MSE of about 8.6 on the test set. The closed-form least-squares fit on the same training points is w ≈ 0.490, b ≈ 54.30, so gradient descent has essentially converged. Your exact numbers depend on the split.
>
> **Why such a tiny α and so many epochs?** The feature is unscaled (x up to 88), so the cost bowl is very elongated: steep along $w$, nearly flat along $b$. Stability requires α below 2 divided by the largest curvature, about **0.0017** here. In a test, α = 0.0018 blew up to around 10⁷⁶ while α = 0.0016 stayed stable. Meanwhile $b$ moves very slowly along the flat direction, hence 50,000 epochs. **Standardizing** the feature (subtract the mean, divide by the standard deviation) makes the bowl round, which allows a much larger α and convergence in a few hundred epochs. The production equivalent is two lines:
>
> ```python
> from sklearn.linear_model import LinearRegression as SKLinearRegression
> model = SKLinearRegression().fit(X_train.reshape(-1, 1), y_train)  # sklearn expects a 2-D X
> print(model.coef_[0], model.intercept_)
> ```

### The order of steps

1. Split the data into training and test sets.
2. Initialize with hyperparameters and default parameters.
3. Define methods for prediction and gradient descent training.
4. Define a method for calculating cost.
5. Instantiate the class with data and hyperparameters.
6. Graph and deploy the model.

### What the practice questions checked

- The setup cell: NumPy arrays → train/test split → PyPlot.
- `__init__` arguments: hyperparameters `learning_rate` and `epochs`, then `w=0` and `b=0`; binding them with `self.`.
- `predict` body `self.w * X + self.b`.
- The loop runs over epochs; `X.size` vs. `X.shape`; calling `self.predict(X)`.
- The NumPy expressions for `dw` and `db`; `-=` for descent.
- The dot-product refactor (`np.dot` or `@`, not both).
- Testing comes after training; `np.sum` as Σ; the cost expression with `**2` and `1/(2*m)`.
- Train on the training set, predict on `X_test`, score against `y_test`.
- What `np.linspace(1, 100, 100)` produces; accessing `grade_predictor.w` and `.b` outside the class.
- The model's purpose (predicting grades) and its learned formula.
- The six-step order.

---

## Glossary

Definitions follow Quantic's usage.

- **Absolute minimum:** the lowest point overall on a cost graph.
- **Algorithm:** a set of (step-by-step) instructions for solving a problem. In ML, the algorithm creates the model and improves it over time.
- **Artificial intelligence (AI):** a broad term referring to a computer's attempts to reason, adapt, and behave in human or other animal ways. ML is a subset.
- **Binary classification:** a classification problem where data can only be labeled one of two things (e.g., yes/no, 1/0).
- **Classification problems:** supervised learning problems that deal with predicting categories (classes).
- **Clusters:** the result of an unsupervised learning algorithm that has tried to place examples into separate categories based on their features. **Clustering** is placing data in discrete groups in unsupervised learning.
- **Convergence:** when the algorithm can no longer reduce the cost by a significant amount, a strong sign it has reached the minimum.
- **Cost:** the measure of a program's total rate of inaccuracy. Also called **loss**.
- **Cost function:** a function that calculates a model's overall error rate and shows how inaccurate it is. Also called the **loss function**.
- **Curse of dimensionality:** each additional feature adds a dimension, and more dimensions are harder to visualize and compute. One reason to select only relevant features.
- **Data preprocessing:** gathering, cleaning, and preparing data before it's fed through an algorithm.
- **Deep learning:** mentioned only, as a type of ML that uses huge datasets to pattern its algorithms like the human brain. Outside this course's scope.
- **Deployment:** making a model's predictions available to users.
- **Derivative:** measures the instantaneous rate of change (slope) of a function, i.e. the slope of the tangent line at a point. With several variables, each one is a **partial derivative**.
- **Dot product:** an operation that multiplies corresponding elements in two arrays and sums the products (`np.dot` or `@`).
- **Epoch:** a pass of an algorithm through its data. The **number of epochs** is a hyperparameter.
- **Example:** an instance of data with its own row, including all of its recorded characteristics. Also called a **sample**.
- **Feature:** a recorded characteristic, arranged in columns. Input data, the $X$ in $y = f(X)$. Sometimes called an "attribute."
- **Gradient:** the set of (partial) derivatives of a function of several variables, written $\nabla$. It's what gives gradient descent its name.
- **Gradient descent:** an algorithm that takes small steps to eventually find the minimum of a cost function and the model's optimal parameters. Update: $\boldsymbol\theta_{new} = \boldsymbol\theta_c - \alpha\nabla C(\boldsymbol\theta_c)$.
- **Hyperparameters:** values manually assigned to an algorithm that define things like how quickly it should learn and how many times it should iterate through its data. The "knobs and dials of an algorithm." Examples: learning rate, epochs, number of clusters.
- **Imputation:** filling in missing data values with statistical estimates (e.g., column means and modes) during preprocessing.
- **Jupyter notebook:** a development environment for learning and experimentation in which Python coexists with cells of rich text. Used in the course through Google Colab.
- **Label:** the characteristic of each example the model is trying to predict, generally stored in the last column. The $y$ in $y = f(X)$. Also called a **target**.
- **Learning rate (α):** a hyperparameter that sets the size of each step in gradient descent. Usually small (0.01 to 0.00001). Too low converges slowly; too high overshoots.
- **Linear regression:** an algorithm that models a linear relationship between data, $y = wx + b$.
- **Local minimum:** a low point in a particular area of a cost graph, not necessarily the lowest overall.
- **Machine learning (ML):** a field of study within AI that focuses on giving computers the ability to learn without being explicitly programmed (attributed to Arthur Samuel). Can be seen as a way of automatically generating computer programs.
- **Markdown:** the rich-text cells of a Jupyter notebook, as opposed to code cells.
- **Matplotlib:** a Python library for data visualization.
- **Mean squared error (MSE):** a cost function that finds the average of the squared differences between all predictions and their actual values, $\frac{1}{m}\sum(f(x_i) - y_i)^2$. The course's code uses the $\frac{1}{2m}$ variant (see squared error cost function).
- **Minimum:** the lowest point on a graph. It can be local or absolute.
- **ML operations (MLops):** a paradigm that streamlines ML processes and workflows. It does for ML what DevOps does for web development, and is used by large enterprises to deploy models.
- **Model:** the program generated by an ML algorithm, thought of as a function $y = f(X)$.
- **Multi-class classification:** a classification problem where data can be labeled into multiple (more than two) classes.
- **NumPy:** a Python library for mathematics and science that is essential for ML work.
- **Overfitting:** when a model learns all the random quirks and idiosyncrasies of its training data, which skews its results. It shows up as good performance on the training set and poor performance on the testing set or new data.
- **Parameters:** values automatically assigned and reassigned by an algorithm to its model during iteration. They specify how input $X$ produces output $y$. The "knobs and dials of a model." Examples: $w$ and $b$.
- **PyPlot:** the Matplotlib functions that support graphing.
- **Regression problems:** supervised learning problems that deal with predicting numbers (continuous values).
- **Reinforcement learning (RL):** a program that learns from experience through behavior-based rewards and punishments.
- **scikit-learn:** a Python library that, among other things, can split data into training and testing sets (`train_test_split`).
- **Slope-intercept form:** an equation that defines the graph of a line. In ML, $y = wx + b$, with $w$ the slope and $b$ the y-intercept.
- **Squared error cost function:** $\frac{1}{2m}\sum(f(x_i) - y_i)^2$, sometimes used instead of the MSE to make calculations more convenient.
- **State-action pair:** data generated by a machine as it interacts with its environment, used to train a reinforcement learning model.
- **Summary notation:** shorthand for iterating through a set and finding the total, using Σ (sigma).
- **Supervised learning:** a type of ML in which an algorithm is fed data that includes labels. About prediction.
- **Testing set:** the set the model is tested against to gauge its accuracy (usually 20–30% of the data).
- **Training:** the trial-and-error process by which an ML program becomes more accurate over time by minimizing its cost.
- **Training set:** the first set the model trains on (usually 70–80% of the data).
- **Unsupervised learning:** data is fed to an ML algorithm without labels. About discovery.
- **Validation set:** in Quantic's vocabulary note, a term some people use for the held-out section, with a smaller third slice kept as the testing set. Validation is a separate step outside this course's scope.
- **Weight and bias ($w$, $b$):** the slope and intercept parameters of a linear regression model. In the general form, $\theta_0 = b$ and $\theta_1 \ldots \theta_n = w_1 \ldots w_n$.

---

## Where Quantic differs from other sources

- **"MSE" with ½.** The course summary defines MSE as $\frac{1}{m}\sum(\cdot)^2$, but the worked examples, Lesson 2.2's "What cost function are we using?", and the notebook's `mse` method all use $\frac{1}{2m}\sum(\cdot)^2$ (the course's "squared error cost function"). Most other sources, including scikit-learn's `mean_squared_error`, define MSE without the ½. So the course's `mse_value` is half the conventional MSE. The ½ only simplifies the derivative and doesn't change where the minimum is.
- **The overfitting wording in the summary.** The summary says an overfitted model performs "well on the testing set but not on new data." The lessons, and the standard definition, say it performs well on the **training** set and poorly on the testing set or new data. For the exam, use the lesson version: train good, test bad means overfitting.
- **Validation sets.** Quantic says validation uses a separate split "to fine-tune the parameters." The standard view is that a validation set is used to tune **hyperparameters** and choose between models. Parameters are fit on the training set. The usual three-way split is train / validation / test, often with cross-validation in place of a single validation set.
- **Epochs and gradient-descent steps.** Quantic treats one epoch as one gradient-descent step, which is true for *batch* gradient descent as coded in the course. With stochastic or mini-batch gradient descent (standard in deep learning), one epoch contains many steps. Strictly, "epochs" (the count) is the hyperparameter; an epoch is a single pass.
- **"Steeper slope means bigger steps without risk of overshooting."** With a fixed α, step size scales with the slope automatically. But whether a step overshoots depends on curvature and α, not on steepness alone. The divergence examples in Lessons 2.2 and 2.4 show a too-large α overshooting regardless.
- **"Convergence is a strong indication of the minimum."** It shows a point where progress stalls. That might be a local minimum, a plateau, or a saddle point (in non-convex problems), or just a learning rate too small to make visible progress.
- **"Observations" as a statistics word for labels.** In statistics, "observations" usually means the *rows* (examples). Labels are usually called the response, dependent variable, outcome, or target.
- **Deep learning as "another type of ML."** Most sources treat deep learning as a model family (neural networks) usable within supervised, unsupervised, self-supervised, or reinforcement learning, not as a fourth paradigm beside them.
- **State-action pairs.** Standard RL describes training data as transitions (state, action, reward, next state) and stresses cumulative future reward, not just per-action points.
- **MLops as "the entire PaaS."** One feedback item describes MLops as the platform itself. MLOps is more usually defined as a set of practices or a discipline (CI/CD, monitoring, and reproducibility for ML), which platforms support.
- **Imputation having "very little impact."** That's a simplification. Mean or mode imputation can bias distributions and correlations. Standard practice is to fit imputation statistics on the training data only, to avoid leakage.
- **Partial-derivative notation.** Quantic writes $\frac{d}{dw}$ for partial derivatives. Standard notation is $\frac{\partial}{\partial w}$.
- **The Samuel attribution.** The definition is universally credited to Arthur Samuel, who coined "machine learning" (in his 1959 paper on checkers). The exact wording is a later paraphrase, not a quote from that paper. The term "artificial intelligence" itself is usually credited to John McCarthy and the 1956 Dartmouth workshop.
- **The name "regression."** "Regression predicts numbers" is right for the problem type. But *logistic regression*, despite its name, is a classification algorithm, which is a common source of confusion later.

---

## Further reading

Only the scikit-learn link below was confirmed with web search. The other resources are given by title only, so you can find them by name.

**Libraries and tools**

- scikit-learn `train_test_split` reference: <https://scikit-learn.org/0.18/modules/generated/sklearn.model_selection.train_test_split.html>. This is an older (0.18) version of the reference page, but it documents the function used in the course, including that it accepts lists, NumPy arrays, sparse matrices, or pandas DataFrames and returns the train/test splits in order. The current version is on the same site.
- *scikit-learn User Guide*, sections "Cross-validation: evaluating estimator performance" and "Imputation of missing values." The standard follow-ups to the course's train/test split and imputation.
- *NumPy documentation* (`numpy.dot`, broadcasting) and the *Matplotlib Pyplot tutorial*. The official references for the array operations and plotting used in Lessons 2.3–2.4.

**Linear regression and gradient descent**

- *Google Machine Learning Crash Course*, "Linear regression" module, including the gradient-descent and learning-rate exercises. The course itself pointed to this for experimenting with extreme learning rates.
- *Stanford CS229 lecture notes* (Andrew Ng), the supervised-learning and linear-regression section. A rigorous treatment of least squares, gradient descent, and the normal equation.

**Math background**

- 3Blue1Brown, *Essence of Calculus* (YouTube series). Recommended by the course. The first four videos cover derivatives as used in gradient descent.
- Khan Academy, *Multivariable calculus*. Recommended by the course for partial derivatives and gradients.

**Concepts and terminology**

- ML Cheat Sheet glossary (ml-cheatsheet.readthedocs.io). The glossary the course recommends bookmarking.
- Jason Brownlee, "Difference Between Algorithm and Model in Machine Learning" (Machine Learning Mastery). Linked by the course for the algorithm/model distinction.

**Reinforcement learning**

- Richard Sutton and Andrew Barto, *Reinforcement Learning: An Introduction* (2nd ed.). The standard textbook, freely available from the authors, covering states, actions, rewards, policies, and Q-learning.

**History**

- Arthur Samuel, "Some Studies in Machine Learning Using the Game of Checkers" (IBM Journal, 1959). The paper behind the course's definition of machine learning.
- Andrew Ng, "Why AI Is the New Electricity" (Stanford GSB Insights). The interview the course quotes.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 8 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
