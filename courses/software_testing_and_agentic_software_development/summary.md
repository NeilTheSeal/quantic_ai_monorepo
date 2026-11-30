# Software Testing and Agentic Software Development

## Overview

Quantic describes the course as teaching you to "test software using automated and continuous testing protocols, key practices in test-driven development, to ensure reliability and quality." The course-level goals are:

- Clarify the purpose and scope of each test in the **software testing hierarchy**.
- Set up a **GitHub Actions** workflow to automate unit tests.
- Develop and run **functional and integration tests**.
- Compare **system and performance testing** in on-premises and cloud production environments.

The course follows one story. **Jack** is a developer building the ordering app for **Hangry Hippo**, a burger restaurant that does food delivery. Each lesson adds a layer of testing to the app and, where possible, automates it in a CI/CD pipeline:

| Lesson | Topic | Tools used in the course |
|---|---|---|
| 1.1 | Test-driven development and the testing hierarchy | Plain Python examples |
| 1.2 | Unit testing, AAA pattern, code coverage | pytest, `django_mock_queries`, `coverage` |
| 1.3 | Automating unit tests | GitHub Actions (GHA) |
| 1.4 | Functional and integration testing | Jest, React Testing Library-style `render`, GHA |
| 1.5 | System and performance testing | Staging and production environments, SLOs, performance graphs |
| 1.6 | Security testing | SAST (PyCharm Python Security checks), DAST (ZAP baseline scan), GitHub Issues |
| 1.7 | Smoke and acceptance testing | Cypress, GHA artifacts |
| 1.8 | Software development agents and testing | OpenAI Codex |

A note on sources: for most lessons, the captured material has only slide images, key-term lists, and tutor prompts. Lesson 1.5 has full text. Wherever the slides' wording isn't available, definitions come from Quantic's own **Software Testing Summary** PDF, which counts as course material.

### The practice app and setup

The course's **Course Guide** has you set up these tools: **Git** (source control, written by Linus Torvalds), **GitHub** (hosts Git repositories for collaboration), **Visual Studio Code**, **Python** (3.8 or later; the guide says to upgrade if you have 3.7 or lower), and **Node.js** ("allows you to run JavaScript outside of a browser"; v16 or later). Quantic doesn't teach installation in the lessons because it is "largely mechanical and best performed outside of the lessons."

The practice repository is `quanticedu/clean-test-course`. It has a Django **backend** (`backend/hangry_api`, including `controllers.py` with `Delivery` and `Subtotal` classes), a React **frontend**, and workflow files in `.github/workflows` (`lesson-1.yaml`, `lesson-2.yaml`, `lesson-3.yaml`, `lesson-5-backend.yaml`, `lesson-5-frontend.yaml`, `lesson-6.yaml`). Branches come in pairs, `origin/lesson-X` (your working branch) and `origin/lesson-X-complete` (a reference solution). Edits you make on one branch don't affect the others.

The Course Guide defines three Git terms worth keeping:

- **Forking** "allows a developer to create a personal copy of a repository while maintaining file and versioning relationships with the original."
- **Branching** "allows a developer to create a branch within the original repository to develop new features or modifications without affecting the main code version."
- **Cloning** "allows a developer to create a copy of a repository on their local machine."

It also explains that **workflows are disabled in new forks by default**: "There may be secrets that need to be added before a workflow can run correctly, or there may be scheduled jobs that aren't desired in the fork." You turn them on from the fork's Actions tab. If cloning fails, you probably need an SSH key added to GitHub. When the course is finished, the guide has you delete the fork (Settings, then Danger Zone). Deletion is permanent.

### The testing hierarchy at a glance

This table summarizes the course's definitions. Each one is covered in detail in its lesson.

| Test type | Scope | What it asks | Where it runs in the course |
|---|---|---|---|
| Unit | One unit (smallest independently testable code) | Does this unit's logic work? | pytest in GHA on every push |
| Functional | One feature (a group of units tied to a user action) | Does the feature give the expected result? | Jest with mocks, in GHA |
| Integration | Front end plus back end | Do they work together (real API instead of mock)? | Jest, in GHA |
| System | Whole system | Do all components work together, in sequence, to meet functional and nonfunctional requirements? | Staging environment |
| Performance | Whole running system under load | Is it available and responsive under varying workloads (meets SLOs)? | Production, or staging that emulates production |
| Security | App before and after deployment | Does it have known vulnerabilities? | SAST on source, DAST on staging, pen tests on live |
| Acceptance / UAT | Features as users experience them | Does it meet user needs (acceptance)? Does the UX meet expectations (UAT)? | Cypress after deploy |
| Regression / Smoke | Existing features after a change | Did something that used to pass break? | Smoke subset per build |

---

## Lesson 1.1: Test-Driven Development

**Lesson goals:** explain the purpose and scope of each type of test in the software testing hierarchy, and identify situations that call for specific tests.

### Software testing and why it starts early

**Software testing** is "the process of verifying that software performs as designed and meets users' needs."

"A well-rounded test setup seeks to optimize several **key performance indicators** to measure the success of software." Lesson 1.5 sharpens the term: KPIs describe *what has happened*, while SLOs describe *what should happen*.

The lesson shows a **Waterfall** SDLC diagram: Plan, Define, Design, Build, **Test**, Deploy, Maintain, each in sequence along a time axis and ending in a "full version release." Test is highlighted as a single late stage. The diagram sets up Quantic's central claim:

> "It's easier and cheaper to fix bugs when testing starts early and continues through an app's development."

A later slide shows a timeline under a "master code" bar with a marker early on it. It illustrates testing that starts early and runs continuously alongside development of the main code line.

> **Beyond the course:** The "cheaper to fix early" idea is often drawn as a cost curve: a defect found during requirements or design costs far less than one found in production. Exact multipliers from older studies are disputed. The reasoning holds up, though. The later a defect is found, the more code depends on it, the more context the team has lost, and the more users it may have hit. Continuous testing in CI is the practical form of "testing early and throughout": every commit runs the automated suite.

### Test-driven development (TDD)

**Test-driven development** is "a process in which developers attempt to identify bugs as early as possible by:

1. Writing tests
2. Verifying that the tests catch defects
3. Writing code to be tested
4. Changing and refactoring the code until it passes tests"

**Stubs** let you test code that hasn't been written yet: "To test code that has yet to be written, developers use **stubs** that take input (if necessary) and return a fixed output without performing any logic."

**Mocking** is "using a library to simulate the behavior of an object that the system being tested relies on."

### Worked example: the delivery-fee rules

Hangry Hippo's delivery-fee rules:

| Order size | | Distance | Fee |
|---|---|---|---|
| > 10 items | AND | > 5 miles | $7.50 |
| > 5 items | AND | > 3 miles | $5.00 |
| otherwise | | | $2.50 |

Jack works TDD-style, one test case at a time. First he writes a test for the top rule:

```python
def test_delivery_fee():
    # case: 11 items, 6 miles, should be 7.50
    fee = delivery_fee(11, 6)
    print("pass" if fee == 7.50 else "fail")
```

The first implementation does only enough to satisfy what's tested so far:

```python
def delivery_fee(num_items, dist):
    if num_items > 10 and dist > 5:
        return 7.50
    return 5.00
```

He adds a second case:

```python
def test_delivery_fee():
    # case: 11 items, 6 miles, should be 7.50
    fee = delivery_fee(11, 6)
    print("pass" if fee == 7.50 else "fail")
    # case: 6 items, 4 miles, should be 5.00
    fee = delivery_fee(6, 4)
    print("pass" if fee == 5.00 else "fail")
```

Then a final case, `# case: 4 items, 2 miles, should be 2.50`, which fails against the first implementation. That forces the second iteration, which covers all three rules:

```python
def delivery_fee(num_items, dist):
    if num_items > 10 and dist > 5:
        return 7.50
    elif num_items > 5 and dist > 3:
        return 5.00
    else:
        return 2.50
```

The slide code has two typos: it writes `else if` and puts a trailing colon after `fee = delivery_fee(11, 6):`. Neither is valid Python. The blocks above are corrected (`elif`, no colon) so they run.

> **Beyond the course:** The canonical TDD cycle (Kent Beck) is usually called **red, green, refactor**:
>
> 1. **Red:** write one small test and watch it fail. The failure proves the test can detect the missing behavior. This is Quantic's "verify that the tests catch defects."
> 2. **Green:** write the simplest code that makes it pass, even hard-coded values (Jack's `return 5.00` is an example of this "fake it" move).
> 3. **Refactor:** clean up the code while all tests stay green.
>
> Repeat for each case. The `print("pass"/"fail")` style on the slides shows the idea, but real projects use a test runner that discovers tests, reports failures, and returns a nonzero exit code so CI can fail the build. In pytest, the same tests become plain `assert`s, and a parametrized table makes adding cases cheap:
>
> ```python
> import pytest
> from fees import delivery_fee
>
> @pytest.mark.parametrize("items, miles, expected", [
>     (11, 6, 7.50),  # rule 1
>     (6, 4, 5.00),   # rule 2
>     (4, 2, 2.50),   # default
>     (10, 6, 5.00),  # edge: 10 is not > 10, so rule 2 applies
>     (11, 5, 5.00),  # edge: 5 is not > 5, so rule 2 applies
>     (6, 3, 2.50),   # edge: 3 is not > 3, so default applies
>     (11, 3, 2.50),  # many items but a short distance
> ])
> def test_delivery_fee(items, miles, expected):
>     assert delivery_fee(items, miles) == expected
> ```
>
> The extra rows sit exactly on the `>` boundaries. That is where off-by-one bugs (`>` vs `>=`) hide, and it's what Lesson 1.2 calls edge cases.

### White-box and black-box testing

Quantic says "software testing falls into one of two categories":

- **White-box testing:** "Testing in which the developer knows the inner logic of the code being tested, allowing them to create test cases that exercise every option and logic branch." The lesson shows the full `delivery_fee` source here. Seeing the three branches tells you that you need at least three test cases.
- **Black-box testing:** "Testing for an expected output while ignoring the object's internal logic. It tests whether something works, not how it works." The lesson pictures a box labeled "DO NOT OPEN."

The lesson then shows the Hangry Hippo order screen (line items, subtotal, delivery fee, tax, total, and a "What's your distance?" selector) to ask which situations call for which tests. Testing that the screen shows the right total from a user's point of view is black-box. Testing each branch of the fee function is white-box.

> **Beyond the course:** Many sources add a third category, **gray-box testing**. The tester knows some internals (say, the database schema or API contract) but tests through the external interface. Unit tests are usually white-box. Functional, acceptance, and UAT tests are usually black-box.

### Regression testing (introduced)

The lesson closes by introducing **regression testing**: "Testing whether existing features continue to work after new code is integrated." Lesson 1.7 covers it in depth. The image shows a person combing through many documents with a magnifying glass, crossing out failures and checking one that passes. That's the work of rechecking earlier results after every change.

### What the practice questions checked

No graded practice was captured for this lesson. The tutor review prompt asks:

- Explain the difference between white-box and black-box testing. Know which one sees the code and aims to exercise every branch, and which one checks outputs only.

---

## Lesson 1.2: Unit Testing

**Lesson goals:** create and run unit tests, apply the AAA pattern, and identify unit-testing best practices.

### Units and unit tests

- **Units:** "The smallest pieces of code that can be tested independently."
- **Unit tests:** "Tests that verify that the logic contained in a single unit works as expected."
- **Test cases:** "Inputs intended to validate particular outputs."
- "Single unit tests commonly assess multiple test cases."
- **Edge cases:** "Test parameters that could stress a unit's logic."
- **Positive tests:** "Tests that use valid inputs to evaluate unit behavior."
- **Negative tests:** "Tests that focus on unit behavior under exceptional circumstances, such as invalid inputs or external resource failures."
- **Regress:** "When units that previously passed their tests now fail due to changes made elsewhere."

In Hangry Hippo's backend, the units under test are classes in `backend/hangry_api/.../controllers.py`. `Delivery` has a `calculate` method that counts the items in an order and applies the delivery-fee rules. `Subtotal` has a `calculate` method that totals item prices times quantities.

### The Arrange, Act, Assert (AAA) pattern

The **Arrange, Act, Assert (AAA) pattern** is "a common testing technique that separates tests into three steps:

1. During the **arrange** step, input values are defined.
2. During the **act** step, code is invoked.
3. During the **assert** step, results are verified against expectations."

The act step for the delivery tests is a single call:

```python
cost = Delivery.calculate(order,
    delivery_distance)
```

### The course's unit tests

The backend tests use pytest with **`django_mock_queries`**. `MockSet` stands in for a Django queryset (the order), and `MockModel` stands in for a model instance (an order line). That way the tests need no database. This is the course's first use of mocking.

```python
def test_LittleItems():
    #Arrange
    order = MockSet()
    order.add(MockModel(quantity=2))
    order.add(MockModel(quantity=2))
    delivery_distance = 3
    #Act
    cost = Delivery.calculate(order, delivery_distance)
    #Assert
    assert cost == 2.5
```

Here 4 items fails the "> 5 items" condition, so the default $2.50 applies. A middle-tier test, whose name is partly cut off on the slide, adds three lines of quantity 2 (6 items) at distance 4 and asserts `cost == 5`. A `test_LotsOfItems` test adds lines of quantity 5 to reach the top tier.

`Subtotal` tests set a price on a nested `MockModel` item:

```python
def test_SimpleCost():
    #Arrange
    order = MockSet()
    order.add(MockModel(quantity=5, item=MockModel(price=1.0)))
    order.add(MockModel(quantity=5, item=MockModel(price=1.0)))
    order.add(MockModel(quantity=5, item=MockModel(price=1.0)))
    #Act
    cost = Subtotal.calculate(order)
    #Assert
    assert cost == 15

def test_ComplexCost():
    #Arrange
    order = MockSet()
    order.add(MockModel(quantity=2, item=MockModel(price=3.5)))
    order.add(MockModel(quantity=1, item=MockModel(price=4.5)))
    #Act
    cost = Subtotal.calculate(order)
    #Assert
    assert cost == 11.5   # 2 x 3.5 + 1 x 4.5
```

The delivery tests live in a file such as `test_DeliveryCost.py`, which Lesson 1.5 calls "a unit test for the delivery fee function."

### Code coverage and the definition of done

**Code coverage** is "the percentage of total code covered by a testing protocol."

The lesson shows a coverage report for `hangry_api` with columns **Stmts** (statements), **Miss** (statements not run by any test), and **Cover** (percentage). Test files show 100%. Files like `admin.py` and `apps.py` show 0%. The total is 26% (261 statements, 192 missed). Reading the report tells you which parts of the app no test exercises.

**Definition of done** means "all the benchmarks a development team agrees must be achieved for a given project to be considered finished." A coverage target is one benchmark a team might include.

> **Beyond the course:** **Read coverage critically.**
>
> - **Coverage shows what ran, not what was checked.** A test that calls a function and asserts nothing still "covers" it. Mutation testing (deliberately introducing bugs and checking that tests fail) measures test strength more directly.
> - **Statement coverage vs. branch coverage.** Consider:
>
>   ```python
>   def discount(total, is_member):
>       rate = 0
>       if is_member:
>           rate = 0.1
>       return total * (1 - rate)
>   ```
>
>   One test with `is_member=True` runs every statement (100% statement coverage) but never takes the "not a member" path (50% branch coverage). Run `coverage run --branch` to measure branches.
> - **Exclude what shouldn't count.** Framework boilerplate (`apps.py`, migrations) drags the total down. Coverage tools let you omit such files so the number reflects your logic.
> - **Use a coverage gate as a floor, not a goal.** Many teams fail CI below a threshold (`coverage report --fail-under=80`) but don't chase 100%.

> **Beyond the course:** **Writing good negative tests.** pytest checks expected failures with `pytest.raises`. Suppose a team's spec said negative item counts are invalid (the course's rules don't say this):
>
> ```python
> def test_negative_items_rejected():
>     with pytest.raises(ValueError):
>         delivery_fee(-1, 2)
> ```
>
> For money, avoid exact `==` on computed floats (`0.1 + 0.2 != 0.3`). Use `pytest.approx` in tests, or `decimal.Decimal` in the code. The course's values (2.5, 5.0, 7.5, 11.5, 15) happen to be exactly representable in binary, so `==` works there.

### What the practice questions checked

No graded practice was captured. The tutor review prompts ask:

- What is the purpose of stubs? (They let you test code that doesn't exist yet by returning fixed output with no logic.)
- Describe the **Arrange** step. (It defines input values and sets up state, such as building a `MockSet` order and a distance.)

---

## Lesson 1.3: Automating Unit Tests

**Lesson goal:** build a GitHub Actions workflow that automates unit tests.

### GitHub Actions vocabulary

- **GitHub Actions (GHA):** "A CI/CD tool that developers use to build automated jobs that run when specified events occur in a GitHub repository."
- **Event:** "A trigger that developers instruct GHA to detect."
- **Job:** "A series of steps developers tell GHA to take in a particular environment when it detects an event."
- **Workflow:** in the course, a YAML file in `.github/workflows/` that pairs events with the jobs they trigger. The repo has one per lesson, such as `lesson-2.yaml`.
- **Runner:** the environment a job runs in, set with `runs-on`. Lesson 1.5 credits the runner as the part of GHA that "sets up a staging environment" for system tests.

The lesson builds the idea in plain language first:

```text
event:
    new code is committed to the repo
jobs:
    run unit tests
```

### Building the workflow step by step

The slides add the workflow one piece at a time. Put together, the `lesson-2.yaml` workflow looks like this. It's reconstructed from the slide fragments, and the deploy step is a placeholder in the course.

```yaml
name: Lesson 2
on:
  push:
    branches:
      - lesson-2

jobs:
  unit_test:
    runs-on: ubuntu-latest
    steps:
      - name: checkout
        uses: actions/checkout@v7.0.1
      - uses: actions/setup-python@v7
        with:
          python-version: '3.10'
      - name: Install test environment
        run: |
          python -m pip install --upgrade pip
          pip install pytest django_mock_queries six coverage
        working-directory:
          backend
      - name: Run unit tests
        run: |
          coverage run -m --source=./hangry_api pytest
          coverage report
        working-directory: backend

  deploy:
    needs: [unit_test]
    runs-on: ubuntu-latest
    steps:
      - run: echo Placeholder for deploy
```

What each piece does, as taught:

- `unit_test:` names the job. `runs-on: ubuntu-latest` tells GHA to run it on the latest Ubuntu virtual machine.
- `steps:` lists the steps in order. The **checkout** step (`uses: actions/checkout@...`) copies the repo onto the runner. The course gets this snippet from the action's own documentation ("Installation: copy and paste the following snippet").
- `actions/setup-python` with a `with: python-version:` block installs Python. The action's README shows the basic pattern: checkout, setup-python, then `run: python my_script.py`.
- **Install test environment** uses `run: |`, a YAML block scalar, to run several shell commands in one step, inside `working-directory: backend`.
- **Run unit tests** runs pytest under `coverage` limited to the `hangry_api` source, then prints the coverage report.
- The `deploy` job runs only after `unit_test` succeeds. The run graph shows `unit_test` (24s) followed by `deploy` (5s), triggered `on: push`.

A later slide shows a fuller `deploy` job. It sets a default working directory for every `run` step and uses `sed` to switch Django's `DEBUG` setting off before deploying. Lesson 1.6 explains why that matters.

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: backend
    steps:
      - uses: actions/checkout@v4
      - name: Disable Debug
        run: |
          sed -i 's/DEBUG = True/DEBUG = False/' ...
```

The `sed` command is cut off on the slide.

To trigger the workflow, you commit (the course's message is "added and automated unit tests") and push from VS Code's Source Control panel. Then you watch the run in the repository's Actions tab.

> **Beyond the course:** **GHA concepts the lesson relies on:**
>
> - **`on:`** sets the events. Common ones: `push` (optionally filtered by `branches`), `pull_request`, `workflow_dispatch` (manual run button), and `schedule` (cron).
> - **Jobs run in parallel by default.** `needs:` makes them sequential and skips the dependent job if the prerequisite fails. That's how "deploy only if tests pass" works.
> - **Each job gets a fresh runner.** Files don't carry over between jobs unless you upload and download artifacts. Every job re-checks out the code.
> - **`uses:` vs. `run:`.** `uses` calls a reusable action (versioned by tag, or by commit SHA for supply-chain safety). `run` executes shell commands.
> - **Runners** can be GitHub-hosted (`ubuntu-latest`, `windows-latest`, `macos-latest`) or self-hosted machines you register.
> - **Version tags change.** The slides show both `actions/checkout@v4` and `@v7.0.1`. Copy the current major version from each action's README rather than from old notes.
> - **The usual coverage command order** is `coverage run --source=./hangry_api -m pytest`. `-m` means "run this module," as with `python -m`. The course's ordering also works because `-m` is a flag and `pytest` is still the first positional argument.
> - **Speed-ups:** `actions/setup-python` can cache pip downloads (`cache: 'pip'`), and a `requirements-dev.txt` keeps dependency lists out of the YAML.

### What the practice questions checked

No graded practice was captured. The tutor review prompts ask:

- What tool runs unit tests and checks coverage in the project? (pytest, run under `coverage`.)
- What does `runs-on` do? (It picks the runner environment for the job, here the latest Ubuntu.)

---

## Lesson 1.4: Functional and Integration Testing

**Lesson goals:** discover features and their role in functional testing, tell functional and integration testing apart, and create and implement both.

### Features and functional testing

- **Features:** "Groups of tested units, each of which involves some user action."
- **Functional testing:** "Testing used to verify that each feature produces the expected results in response to such actions."
- "Functional testing typically includes negative tests to assess how errors are" handled. (The summary sidebar is cut off. Lesson 1.5 adds that negative tests "make sure everything's in place for getting users back up and running gracefully.")

Features begin as **user stories with acceptance criteria**. The lesson's example:

> "I want to be able to change my delivery distance so I can preview the delivery fee before submitting my order."
>
> 1. The delivery fee is displayed as a separate line item in the order.
> 2. The customer can select delivery distances of 0, 1, 3, 5, or 10 miles.
> 3. The delivery fee updates as the delivery distance is changed.

Each criterion becomes a testable condition. The UI pieces involved are the menu (category tabs "Handhelds" and "Appeteasers," items with a − 0 + quantity control and an "Add to order" button) and the order page's "What's your distance?" dropdown (1, 3, 5, 10 miles).

Features named in the course include **See Food Categories** and **Review an Order**.

**Robotic process automation (RPA):** "A process used by developers to automate high-volume, data-intensive, or repetitive tasks via bots." The course treats RPA as how functional and integration tests are automated: scripted bots carry out user actions. Lesson 1.5 says that because system tests are built from those tests, "RPA will also be needed here."

### Writing functional tests with Jest

The frontend is React, tested with **Jest**. A functional test renders a component inside the context it needs. Here the `Order` page gets its data from an `OrderContext` provider:

```javascript
render(
  <OrderContext.Provider
    value={{ orderName, orderItems }}>
      <Order />
  </OrderContext.Provider>
);
```

This is the **act** step: rendering the feature with arranged data (`orderName`, `orderItems`). Assertions then check what the user would see.

Tests are grouped with `describe`. Mocks are cleaned up between tests so one test's fake doesn't leak into the next:

```javascript
describe('Test Home', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });
  // tests...
});
```

The course's frontend tests are named **`Test Render`** (functional, See Food Categories), **`Test Integration Render`** (integration, See Food Categories), and **`Test Order`** (functional, Review an Order).

### Reading a Jest coverage report

Jest's report has more columns than the Python one: **% Stmts**, **% Branch**, **% Funcs**, **% Lines**, and **Uncovered Line #s**. Colors flag the levels: green is high, yellow is mid, red is low. In the course's run, "All files" shows 60.74% statements and 47.5% branches. For example, `OrderContext.js` is at 63.63% with uncovered lines 13–19, 24–28, and 40–41, and `src/pages/Order/index.js` is at 100% statements but 80% branches. The uncovered-lines column tells you exactly where to add tests.

### Integration testing

**Integration testing** is "used to verify that the front and back ends of an app work together."

The key distinction, from Lesson 1.5's feedback: "The mock from functional testing is replaced with the real API for integration testing." A functional test checks a feature on its own with mocked dependencies. An integration test checks the same feature against its real API.

### Automating them

The functional tests run in a GHA job. Deployment waits for them:

```yaml
  deploy:
    needs: [function_test]
    runs-on: ubuntu-latest
```

After committing ("added and automated functional tests") and pushing, the Lesson 3 workflow run shows a green check.

> **Beyond the course:** **A complete functional test in the AAA shape** (illustrative; file paths and names are hypothetical). This uses React Testing Library, which renders components into a DOM and lets you query the way a user would, plus `@testing-library/jest-dom` for matchers like `toBeInTheDocument`:
>
> ```javascript
> import { render, screen } from '@testing-library/react';
> import Order from '../pages/Order';
> import { OrderContext } from '../context/OrderContext';
>
> test('delivery fee appears as its own line item', () => {
>   // Arrange
>   const orderName = 'Jack';
>   const orderItems = [{ name: 'Cheese Burger', price: 5.0, quantity: 1 }];
>   // Act
>   render(
>     <OrderContext.Provider value={{ orderName, orderItems }}>
>       <Order />
>     </OrderContext.Provider>
>   );
>   // Assert
>   expect(screen.getByText(/delivery fee/i)).toBeInTheDocument();
> });
> ```
>
> **Functional vs. integration in code.** In the functional version you mock the network call. In the integration version you remove the mock so the real backend answers:
>
> ```javascript
> afterEach(() => jest.restoreAllMocks());
>
> test('functional: categories render from a mocked API', async () => {
>   jest.spyOn(global, 'fetch').mockResolvedValue({
>     json: async () => [{ id: 1, name: 'Handhelds' }],
>   });
>   render(<Home />);
>   expect(await screen.findByText('Handhelds')).toBeInTheDocument();
> });
> ```
>
> `jest.restoreAllMocks()` matters because `spyOn` replaces the real `global.fetch`. Without restoring it, a later integration test would silently keep using the fake.

### What the practice questions checked

No graded practice was captured. The tutor review prompts ask:

- What does `needs:` do in a GHA workflow? (It makes a job wait for the named jobs to succeed, such as `deploy` waiting on `function_test`.)
- What's the difference between functional and integration testing? (Functional tests a feature's results with mocks. Integration tests that front end and back end work together, with the real API in place of the mock.)

---

## Lesson 1.5: System and Performance Testing

**Lesson goals:** tell system testing apart from other forms (especially integration and functional), and compare system and performance testing in on-premises and cloud production environments.

Quantic's framing: chefs taste-test each finished dish because some ingredients that are fine alone clash when combined. Jack now tests "like a chef," checking that all the app's components work together as a system.

### System testing and system coverage

**System testing** "verifies that a system's software components work together in the production environment to meet functional and non-functional requirements."

**System coverage** is "the percentage of an app's total production environment that's validated by system tests."

The two coverage measures differ:

- *Functional* test coverage measures "the percentage of a single feature that's covered by testing."
- *System* coverage measures "how much of a production environment is covered by system tests."

TDD and the system level: "The TDD approach works well for unit, functional, and integration testing but is typically not used at the system level because it's difficult to reliably predict all the particular configurations of a whole system in advance of its development."

### How system tests differ from functional and integration tests

"Functional and integration tests only assess parts of a system, but a system test assesses the whole system while it's running." So Jack "must ensure his system tests call the app's features in the sequence(s) and context(s) they're designed for."

- System tests "may involve all of an application's integration tests and/or all of its functional tests." If Jack builds them from the functional tests, "he'd use several mocks to put the whole system through scripted scenarios."
- "Functional testing uses individual mocks to test features independently of each other, so they can be tested in any order or not at all. This isn't the case for system testing, where it's all or none."
- **Unit tests aren't used as a basis for system testing.** Functional and integration tests are.

Sorting exercise, with Quantic's answers:

| Description | Type |
|---|---|
| Checks how user errors are handled | Functional or integration (negative tests) |
| Verifies that just one feature works with its API | Functional or integration |
| Validates the order in which features run | System ("It wouldn't make sense to test receiving an order if an order hasn't been placed yet.") |
| Assesses whether all of an app's software components run well together | System |

### Architecture and deployment model affect system testing

"An app's architecture and deployment model have greater impacts on its system tests than they do on its integration tests."

- **Monoliths** have few independent parts. They offer **more** control over the production environment, which makes system testing **simpler**. "Testing is always simpler to implement when you have total control over a system." The trade-off: deployment "can be very cumbersome."
- Hangry Hippo is a **cloud-based microservice** app that "isn't entirely under Jack's control," so its system tests are **more** complex. "The more independent parts a system has, the harder that system is to control," and "with APIs running here and services running there, our system testing will take much more effort."
- Cloud lets Jack deploy quickly but "puts a premium on automating whatever he can." Automation matters more for system tests because "whole systems take far more steps to verify than single units or features do," and "a system can experience exponentially more states than a single unit or feature." Quantic adds that manual system testing *is* possible in principle: "a mass number of planned actions by real users could be orchestrated."

### Where and how system tests run

- **Environment: staging.** "System testing requires the whole system to be working, but the system isn't ready to release to users yet." Development "generally... doesn't run the whole system." In production, "the app is live for users." ("Debugging" isn't an environment.) In staging, Jack "can emulate the configuration that the system will have once it's deployed to production."
- In GHA, **a runner** sets up the staging environment.
- Tools: on top of pytest and GHA, Jack needs **`coverage`** (for system coverage analysis) and **RPA** (because system tests are built from the RPA-automated functional and integration tests).

### Performance testing and SLOs

**Performance testing** "assesses a system's availability and responsiveness under varying workloads. It's often performed in the production environment for both cloud and on-premises deployments." The alternative is a staging environment that emulates production.

**Service-level objectives (SLOs)** "are the metrics that stakeholders agree must be achieved for a system to be considered successful. An app can have many SLOs covering different requirements." Performance tests, "like other tests in TDD," are designed with these desired results in mind.

SLOs are often defined during **Non-Abstract Large System Design (NALSD)**, "an iterative process... wherein architects and developers collaborate during the design phase of the SDLC to plan a system's implementation based on forecasted workloads." Forecasted workloads, plus assumptions about network speed, data size and structure, and storage capacity, "provide data for calculating performance requirements, identifying potential bottlenecks, and addressing likely points of failure in advance."

Four important SLOs:

| SLO | Quantic's definition | Notes from feedback |
|---|---|---|
| **Availability** | "the percentage of a given time span in which a system is accessible to users" | "The best applications aim for 99.999% availability... the 'five nines' principle." |
| **Request latency** | "the max time a system takes to respond to users" | Varies by feature and action. Devs set thresholds case by case. |
| **Throughput** | "how much data a system can handle per unit of time" | Jack's goals: menu pictures download in ≤ 2 seconds, 25 simultaneous orders, up to 1,000 orders per hour. |
| **Failure rate** | "the percentage of user actions that end in error" | "Closely related to its availability." |

**KPI vs. SLO:** "KPIs describe what has happened, while SLOs describe what should happen."

- KPI: "The response time from the database was 15ms."
- SLO: "The database needs to respond within 10ms."

So "The Home page loads in 3 seconds" is a KPI, not an SLO. An SLO would be "the home page should load in 2 seconds."

> **Beyond the course:** **SLI, SLO, SLA, and error budgets.** In Google's SRE vocabulary, a *service level indicator* (SLI) is the measured quantity (close to Quantic's KPI). An *SLO* is a target value or range for an SLI. An *SLA* is a contract with consequences if it's missed. The gap between 100% and the SLO is an **error budget**:
>
> - 99.9% availability over 30 days allows 43,200 min × 0.001 ≈ **43 minutes** of downtime.
> - 99.999% over a year allows 525,600 min × 0.00001 ≈ **5.3 minutes**.
>
> Each extra nine is much more expensive. SRE practice is to choose the lowest target that keeps users happy, not to aim for five nines by default. Latency SLOs are usually stated as **percentiles** ("p99 < 300 ms") rather than a maximum, because one outlier request would otherwise define the metric.

### Long-run testing

**Long-run testing** "assesses how an application handles load over an extended period." It shows how much performance degrades over time. "The likeliest culprit behind an app's degradation over time is **memory leakage**": the app "should release an object from memory but doesn't, so the object reference is lost but the object itself still takes up memory space." Leaks make apps "slow down over time, stop taking requests, and produce unexpected output."

Reasonable durations:

- **24 hours:** "a natural candidate... since traffic over this period is generally cyclical."
- **2 weeks:** "enough time to notice variations."
- Not 1–5 minutes ("hard to identify patterns"), and not 1–12 months ("you'd likely gain the same information" from one or two weeks).

Ways to set up a long-run test, and what each one shows:

| Setup | Main benefit |
|---|---|
| Sustained load for the whole test | How the system handles extended periods of high traffic |
| Mimic user activity with peak loads and idle times | Performance during transitions between low and high traffic |
| Run a single scenario many times back to back | The effects of small scenario tweaks, test to test |
| Run multiple scenarios many times in fixed order | How repetitive tasks affect performance |
| Run variable scenarios in random order | How the system responds to unexpected inputs |

### Stress testing and peak load

**Stress testing** "assesses how an application handles *peak load* over relatively short periods." **Peak load** "is the max load a system can support at a given time." When stress testing, Jack "deliberately pushes applications beyond their expected limits to gauge how much they can truly handle."

- Stress tests run for **shorter** periods than long-run tests. They "needn't run for any longer than periods of peak load are expected to last. Any longer is what long-run tests are for."
- Peak and idle times follow large-scale usage patterns: holiday shopping peaks at Amazon and post-holiday lulls; Hangry Hippo's lunch rush followed by idle time.
- **In the cloud, coordinate with your CSP.** "Stress tests can look a lot like DoS attacks." If you don't warn your cloud service provider, it "is likely to shut down his servers as a precaution."

The four KPIs Jack watches when stress testing:

| KPI | What it indicates |
|---|---|
| **CPU performance** | The efficiency of algorithms processing data (sorting, searching, combining) |
| **Memory usage** | The volume of data cached from databases (and possibly the volume being processed) |
| **Latency** | The speed of data passing between components |
| **Storage usage** | The remaining capacity of databases and disks (permanent storage, not cached memory) |

### Metric categories: speed, scalability, duration

Long-run and stress tests produce metrics in three categories:

- **Speed:** how fast parts of the app run.
- **Scalability:** how many actions and how much data the app can process at once.
- **Duration:** how long the app can run without failing.

| Metric | Category |
|---|---|
| How long a server takes to respond to a request | Speed |
| Changes over time in how many active sessions a server can handle before it stops accepting requests | **Duration** (sessions at one moment would be scalability, but change over time makes it duration) |
| How many active users the app can handle at a given time | Scalability |
| Changes over time in the average error rate | Duration (rates can be tracked separately for HTTP, database, and application errors) |
| How much data is sent per second | Speed (bytes per second drive load times) |
| How much memory, storage, and CPU is used at any given time | Scalability (watching these at peak load shows autoscaling needs) |

### Worked diagnosis: the 7 PM spike

This is the lesson's main case study and a model for root-cause analysis. A performance report shows average server response time steady at about 30–40 ms for 24 hours, apart from one sharp spike to about 170 ms around 7 PM.

1. **Which test produced it?** A **long-run test**. A 24-hour window fits long-run testing and is too long for a stress test.
2. **CPU over time:** flat at about 15–25% all day. CPU is **not** the root cause; there's no spike after 6 PM.
3. **HTTP errors over time:** 503, 504, and 408 spike to about 65–88 around 6–7 PM, while 403 and 404 stay near zero. These are **timeout and request errors**, not unauthorized or forbidden errors. The app is timing out before it can respond.
4. **Memory consumption:** no meaningful spike after 6 PM. Memory is **not** the root cause. Next, look at individual requests.
5. **Response time per page:** the **Order** page spikes and the Home page doesn't. The Order page does three things: calculate subtotal, delivery fee, and total.
6. **Response time per API:** the **Total API** spikes to about 175 ms. Subtotal and Delivery Fee don't. Jack verifies this before assuming.
7. **Errors by API:** the Total API produces most of the HTTP 408 and 504 errors. That confirms it because "it's producing the same errors indicated in the HTTP error report," not merely because it produces more errors than the others.
8. **Database server CPU and I/O reads:** both spike around 6–7 PM (CPU to about 95%). The database is **periodically overworked**, not losing access to processing power.
9. **Root cause and fix:** the Total API calls `subtotal()` and `deliveryFee()` again, though they're already called elsewhere. That duplicates the database work. The best fix is to **redesign the Total API**. Increasing the database's CPU would only mask the problem: "Great developers get to the bottom of issues and resolve them rather than merely masking them."

Lessons Quantic draws from this:

- The Total API's code **wasn't** producing errors itself. "Any errors produced by the code or its logic would have been revealed by unit and functional tests." The problem was "the duplication of logical actions in different parts of a feature," which Jack "might not have discovered... without a long-run test."
- Hangry Hippo puts more time and resources into performance testing than any other type because it "simulates multiple users accessing the application over extended periods of time." Checking that each component works is the job of functional and integration tests.

> **Beyond the course:** **HTTP codes in this case:** 408 *Request Timeout* (the server gave up waiting for the client's request), 503 *Service Unavailable* (the server is overloaded or down), and 504 *Gateway Timeout* (a proxy or load balancer didn't get an upstream response in time). A 504 cluster usually points behind the gateway: a slow service or database, which is what Jack found. The general method is to **start broad and narrow**: system symptom, then resource metrics, then error types, then the page, then the API, then the dependency. At each step, confirm with a second signal before blaming a component. Common load-testing tools include k6, Locust, Gatling, and Apache JMeter. Industry names for Quantic's test types: long-run testing is also called **soak** or **endurance** testing, and stress tests often include **spike** tests (sudden jumps in load).

### On-premises vs. cloud: what performance testing is for

"Where an app is deployed and hosted determines the goals of performance testing."

- **On-premises:** performance tests "determine the hardware and environment needed to meet SLOs at peak load." These are then fine-tuned over time.
- **Cloud:** performance tests help "determine the best approach to autoscaling." Each microservice has its own codebase, stored separately.

### Common mistakes flagged in feedback

- Mixing up **system testing** (verifying that components work together in production) with **system coverage** (the percentage of the production environment covered).
- Believing performance testing "catches errors missed by unit, functional, and integration testing." Quantic marks this **false**. Logic errors that slip through aren't oversights of those tests; performance tests are "neither intended nor designed" to catch them. Performance tests catch a different class of problem.
- Calling a measurement ("loads in 3 seconds") an SLO. That's a KPI.
- Picking a long-run test for a short burst. For a 2–3 hour coupon-launch surge, run a **stress test**. A long-run test "would be a waste of time and resources."
- Thinking cloud microservices are easier to system test "since you can test microservices individually." Testing services one by one isn't a system test.

### What the practice questions checked

- How functional coverage and system coverage differ.
- Sorting tasks into system vs. functional/integration tests (sequence and whole-system checks are system tests).
- Monolith vs. microservice control and complexity, and why automation matters for system tests.
- Which tests form the basis of system tests (functional and integration, not unit), and that system testing happens in **staging** with a GHA **runner**, plus `coverage` and RPA.
- The definitions of availability, request latency, throughput, and failure rate.
- Sensible long-run durations (24 hours, 2 weeks) and what each long-run setup reveals.
- Stress tests are shorter than long-run tests. Match each stress-testing KPI to what it measures.
- Sorting metrics into speed, scalability, and duration, including the "changes over time means duration" twist.
- The step-by-step diagnosis of the Total API problem, and fixing the root cause rather than masking it.
- Performance-testing goals on-premises (hardware and environment for SLOs at peak) vs. in the cloud (autoscaling).
- True/false items on system coverage, KPI vs. SLO, long-run variations, and stress testing beyond peak load.

---

## Lesson 1.6: Security Testing

**Lesson goals:** identify the factors that inform an app's security posture, and compare techniques for static and dynamic application security testing.

### Security testing and risk

**Security testing** "probes for known vulnerabilities in an app before and after deployment."

**Risk assessment** is "a systematic process that identifies vulnerabilities, their associated risks, the options for mitigating them, and the potential costs of doing so."

Security posture is a business trade-off: "Different organizations take on different security risks. The extent of an enterprise's security protocol is largely a balance between the amount of risk they shoulder and the cost of addressing further issues." The lesson illustrates this with a risk dial running from Minimum to Maximum.

### The three security tests, in order

Quantic says "three types of security tests are performed in a specific order":

1. **Static application security testing (SAST):** "Scans an app's source code for known vulnerabilities before components are integrated."
2. **Dynamic application security testing (DAST):** "Testing a running app for vulnerabilities by simulating attacks in the staging environment."
3. **Penetration testing:** "Involves white-hat hackers probing a system in the live environment to expose production vulnerabilities for patching."

The core contrast: SAST reads code that isn't running and runs early. DAST attacks a running app from the outside and runs later, in staging.

### SAST in the course

The backend security workflow (`lesson-5-backend.yaml`, named "Lesson 5 SAST") runs a security check on the Python source in GHA. It reports:

```text
Execute the PyCharm security test: file:///github/workspace/backend/hangry_api/hangry_api/settings.py#L26
DJG100: Running Django in Debug mode is highly insecure and should only be used for local development purposes...
```

The finding points to the exact line in `settings.py`. That's why the deploy job from Lesson 1.3 includes a **Disable Debug** step that uses `sed` to rewrite `DEBUG = True` to `DEBUG = False` before deployment.

### DAST in the course

The frontend security workflow (`lesson-5-frontend.yaml`) runs a **ZAP baseline scan** against the deployed staging site on AWS Elastic Beanstalk (`hangry-web-dev...elasticbeanstalk.com`). The scan writes its results as a **GitHub Issue** titled "ZAP Scan Baseline Report" and saves a `zap_scan` artifact.

For this to work, the fork needs these settings:

- **Issues** enabled (repository Settings, Features).
- Settings, Actions, General: **"Allow all actions and reusable workflows."**
- Workflow permissions: **"Read and write permissions,"** so the workflow can create the issue.

The report lists alerts by name, with a plugin ID and the affected URLs:

```text
New Alerts
  Content Security Policy (CSP) Header Not Set [10038] total: 2
  Missing Anti-clickjacking Header [10020] total: 1
  Permissions Policy Header Not Set [10063] total: 3
```

Each alert names an HTTP security header the server should send. Quantic treats the scan output as input to risk assessment: you decide which findings to fix based on risk and cost.

You commit the change ("added and automated security tests") and push, as in earlier lessons.

> **Beyond the course:** **What the ZAP alerts mean and how to fix them:**
>
> - **Content-Security-Policy** limits where scripts, styles, and other resources may load from. It's the main defense in depth against cross-site scripting (XSS).
> - **Anti-clickjacking** (`X-Frame-Options: DENY` or CSP `frame-ancestors 'none'`) stops other sites from framing your page to trick users into clicking.
> - **Permissions-Policy** turns off browser features (camera, geolocation, and so on) your app doesn't use.
>
> In Django, `SecurityMiddleware`, `XFrameOptionsMiddleware`, and settings like `SECURE_*` cover many of these. `python manage.py check --deploy` lists insecure production settings, including `DEBUG`. With `DEBUG = True`, Django error pages expose stack traces, settings, and paths to anyone who triggers an error.
>
> **Other common pipeline security checks** that don't fit neatly into SAST/DAST/pen testing:
>
> - **Software composition analysis (SCA):** scanning dependencies for known CVEs (Dependabot, `pip-audit`, `npm audit`). Most modern app code is third-party, so this often finds more than SAST.
> - **Secret scanning:** catching API keys committed to the repo.
> - **IAST:** instrumentation inside a running app during tests.
>
> The OWASP Top 10 is the standard list of web-app risk categories to prioritize. Penetration tests need written authorization and a defined scope ("rules of engagement"). Probing a system without permission is illegal in most places, even with good intentions.

### What the practice questions checked

No graded practice was captured. The tutor review prompts ask:

- Explain the main difference between SAST and DAST. (SAST scans source code statically, early, before integration. DAST simulates attacks on a running app in staging.)
- (Opening Lesson 1.7) Name one factor that makes modern app security more challenging today. This lesson covered the factors that inform an app's security posture: how much risk the organization accepts and the cost of addressing further issues.

> **Beyond the course:** Good answers to "what makes modern app security harder" include: cloud and microservice architectures with many network-exposed APIs; heavy reliance on open-source dependencies (supply-chain risk); fast continuous deployment that leaves less time for manual review; more user personal data; and automated, well-tooled attackers.

---

## Lesson 1.7: Smoke and Acceptance Testing

**Lesson goals:** analyze the trade-off between comprehensive test coverage and time to build and deploy, tell acceptance testing apart from user acceptance testing, and implement automated UATs with Cypress.

### Acceptance testing vs. user acceptance testing

- **Acceptance testing:** "Assesses whether an app's features meet user needs."
- **User acceptance testing (UAT):** "Determines whether the user experience (UX) associated with a feature or features meets user expectations."

Quantic's distinction: "Acceptance testing is only concerned with whether a feature does what users need. UAT is concerned with how users interact with a given feature."

Example from the user story in Lesson 1.4. Acceptance testing asks whether the delivery fee shows as a line item and updates when the distance changes. UAT asks whether a user can actually find the distance dropdown, change it, and understand the result.

### Automating UAT with Cypress

**Cypress** runs **end-to-end (E2E)** tests in a real browser, acting as an automated user. Its launcher has you pick a browser (Chrome, Electron, or Firefox), then "Start E2E Testing." Cypress can record videos of each test run, which is useful evidence for UAT because you can watch exactly what the "user" did.

In CI, the acceptance tests run after deployment, in Cypress's official container:

```yaml
acceptance_test:
  needs: [deploy]
  runs-on: ubuntu-latest
  container: cypress/included:10.3.0
  defaults:
    run:
      working-directory: frontend
  steps:
    - uses: actions/checkout@v7.0.1
    - run: cypress run --config-file=cypress.config.js
    - uses: actions/upload-artifact@v4.6.2
      if: always()
      with:
        name: cypress-videos
        path: frontend/cypress/videos
```

New elements:

- `container:` runs the job's steps inside a Docker image that already has Cypress and browsers.
- `needs: [deploy]` means acceptance tests run against the deployed app.
- `actions/upload-artifact` with `if: always()` saves the videos **even when tests fail**, which is when you most need them.

The finished run lists the **artifacts** it produced, such as `cypress-videos` (118 KB) and `zap_scan` (82.6 KB), for download.

> **Beyond the course:** An illustrative Cypress test for the delivery-distance story. The selectors are hypothetical; real projects usually add `data-cy` attributes for stable selection:
>
> ```javascript
> describe('Delivery fee preview', () => {
>   it('updates the fee when the distance changes', () => {
>     cy.visit('/');
>     cy.contains('Cheese Burger').parent().contains('Add to order').click();
>     cy.get('[data-cy=distance]').select('5 miles');
>     cy.contains('Delivery Fee').should('be.visible');
>   });
> });
> ```
>
> Cypress commands retry automatically until an assertion passes or a timeout runs out. That removes most of the manual "wait for the page" code that makes E2E tests flaky. Acceptance criteria are often written in **Given-When-Then** form (behavior-driven development), which maps directly onto Arrange-Act-Assert.

### Regression and smoke testing

- **Regress:** "When units that previously passed their tests now fail due to changes made elsewhere."
- **Regression testing:** "Testing whether existing features continue to work after new code is integrated."
- **Smoke testing:** "Focuses on detecting regress in a representative subset of a system's total components, eliminating the need to run comprehensive tests for every build."

The trade-off: comprehensive coverage on every build is slow and delays build and deploy. A smoke suite gives fast feedback at the cost of completeness. Quantic's caveats:

> "Smoke testing does not eliminate the need for traditional testing. The risk of regression is generally the determining factor in how much smoke testing is used."

So smoke testing fits best when builds are frequent, fast feedback matters, and the risk of regression is low enough that a representative subset gives enough confidence. Comprehensive suites still run, for example before release or on a schedule.

> **Beyond the course:** In pytest you can tag a smoke subset and run it on every push, with the full suite nightly or before merge:
>
> ```python
> import pytest
>
> @pytest.mark.smoke
> def test_order_total_happy_path():
>     ...
> ```
>
> ```bash
> pytest -m smoke   # fast subset on every build
> pytest            # full suite before release
> ```
>
> Register the marker in `pytest.ini` to avoid warnings. Elsewhere, "smoke test" often means a **build verification test**: a quick check that the build starts and its most critical paths work at all, run right after a deploy. Quantic frames it specifically as regression detection on a representative subset.

### What the practice questions checked

No graded practice was captured. The tutor review prompts ask:

- (Opening Lesson 1.8) What does acceptance testing verify? (Whether an app's features meet user needs.)
- When is smoke testing most appropriate? (When you need fast feedback on frequent builds and the risk of regression lets a representative subset stand in for the full suite. It never replaces traditional testing entirely.)

---

## Lesson 1.8: Software Development Agents and Testing

**Lesson goals:** summarize how software development agents support software testing, and use one to automate testing.

### Software development agents

Quantic's summary defines **AI agents** as "language model-based systems that use reasoning models and tools to complete multi-step work largely autonomously. They can write and run tests, analyze results, and iteratively update code until all tests pass." A **software development agent** is such an agent applied to building software. The course uses **OpenAI Codex**: you sign in from the Codex page and download the desktop app.

### The agentic development cycle

The lesson's diagram:

```text
design ──> generate <── analyze
              │
              v
            test ──> push
              │
              └──(failures loop back)──> design
```

Design and analysis feed **generation** of code (and tests). Generated code is **tested**. Passing work is **pushed**. Failures loop back to design, and the agent revises. This is the TDD loop from Lesson 1.1, run largely by the agent: write tests, see them fail, write code, revise until the tests pass. The tests act as the agent's objective, machine-checkable definition of "correct."

> **Beyond the course:** **Working with a coding agent on tests effectively:**
>
> - **Give it the commands.** Tell the agent exactly how to run tests, lint, and measure coverage (for example, `cd backend && coverage run -m pytest`). Codex reads an `AGENTS.md` file in the repo for this kind of standing instruction.
> - **Watch for "teaching to the test."** An agent optimizing for green tests may weaken assertions, add special cases for test inputs, skip tests, or edit expected values. Review diffs to test files as carefully as code diffs, and consider forbidding test edits for implementation tasks.
> - **Pair agent output with CI.** The GHA pipeline from Lessons 1.3–1.7 independently re-verifies whatever the agent pushes.
> - **Use agents for the tedious parts.** Agents are strong at generating edge-case and negative tests, raising coverage on neglected files, and reproducing a bug as a failing test before fixing it.

### What the practice questions checked

No graded practice was captured. The tutor review prompt asks:

- How does an agent use test failures to improve its code? (It runs the tests, analyzes the failures, loops back to design and generation to revise the code, and repeats until all tests pass before pushing.)

---

## Glossary

Definitions follow Quantic's usage. Terms marked (usage) have no verbatim definition in the captured material and are described as the course uses them.

- **Acceptance testing:** Assesses whether an app's features meet user needs; "only concerned with whether a feature does what users need."
- **Arrange, Act, Assert (AAA) pattern:** A common technique that splits tests into three steps: arrange (input values are defined), act (code is invoked), assert (results are verified against expectations).
- **Availability (SLO):** The percentage of a given time span in which a system is accessible to users.
- **Black-box testing:** Testing for an expected output while ignoring the object's internal logic; tests whether something works, not how.
- **Code coverage:** The percentage of total code covered by a testing protocol.
- **Definition of done:** All the benchmarks a development team agrees must be achieved for a project to be considered finished.
- **Dynamic application security testing (DAST):** Testing a running app for vulnerabilities by simulating attacks in the staging environment.
- **Edge cases:** Test parameters that could stress a unit's logic.
- **Event:** A trigger that developers instruct GHA to detect.
- **Failure rate (SLO):** The percentage of user actions that end in error.
- **Features:** Groups of tested units, each of which involves some user action.
- **Functional testing:** Testing used to verify that each feature produces the expected results in response to user actions.
- **GitHub Actions (GHA):** A CI/CD tool for building automated jobs that run when specified events occur in a GitHub repository.
- **Integration testing:** Used to verify that the front and back ends of an app work together. The functional test's mock is replaced with the real API.
- **Job:** A series of steps developers tell GHA to take in a particular environment when it detects an event.
- **Key performance indicators (KPIs):** Measures a test setup optimizes to gauge software success. They describe what *has* happened (for example, "response time was 15ms").
- **Long-run testing:** Assesses how an application handles load over an extended period (typically 24 hours to 2 weeks).
- **Memory leakage:** When an app should release an object from memory but doesn't; the reference is lost but the object still takes up space. The likeliest cause of degradation over time.
- **Mocking:** Using a library to simulate the behavior of an object that the system being tested relies on.
- **Negative tests:** Tests of unit behavior under exceptional circumstances, such as invalid inputs or external resource failures.
- **Non-Abstract Large System Design (NALSD):** An iterative design-phase process in which architects and developers plan a system's implementation from forecasted workloads. SLOs are commonly defined here.
- **Peak load:** The max load a system can support at a given time.
- **Penetration testing:** White-hat hackers probing a system in the live environment to expose production vulnerabilities for patching.
- **Performance testing:** Assesses a system's availability and responsiveness under varying workloads; often done in production.
- **Positive tests:** Tests that use valid inputs to evaluate unit behavior.
- **Regress:** When units that previously passed their tests now fail due to changes made elsewhere.
- **Regression testing:** Testing whether existing features continue to work after new code is integrated.
- **Request latency (SLO):** The max time a system takes to respond to users.
- **Risk assessment:** A systematic process that identifies vulnerabilities, their associated risks, the options for mitigating them, and the potential costs of doing so.
- **Robotic process automation (RPA):** A process used to automate high-volume, data-intensive, or repetitive tasks via bots. The course uses it to automate functional, integration, and system tests.
- **Runner (usage):** The GHA environment a job runs on, set with `runs-on` (for example, `ubuntu-latest`). The part of GHA that sets up a staging environment.
- **Security testing:** Probes for known vulnerabilities in an app before and after deployment.
- **Service-level objectives (SLOs):** Metrics, agreed on by stakeholders, that must be achieved for a system to be considered successful. They describe what *should* happen.
- **Smoke testing:** Detecting regress in a representative subset of a system's components, so comprehensive tests needn't run for every build. It doesn't replace traditional testing.
- **Software development agent:** A language model-based system that uses reasoning models and tools to complete multi-step development work largely autonomously, including writing and running tests, analyzing results, and updating code until all tests pass.
- **Software testing:** The process of verifying that software performs as designed and meets users' needs.
- **Static application security testing (SAST):** Scans an app's source code for known vulnerabilities before components are integrated.
- **Stress testing:** Assesses how an application handles peak load over relatively short periods, deliberately pushing it past expected limits.
- **Stub:** Code that takes input (if necessary) and returns a fixed output without performing any logic, used to test code that has yet to be written.
- **System coverage:** The percentage of an app's total production environment that's validated by system tests.
- **System testing:** Verifies that software components work together in the production environment to meet functional and nonfunctional requirements.
- **Test cases:** Inputs intended to validate particular outputs.
- **Test-driven development (TDD):** Identifying bugs as early as possible by writing tests, verifying they catch defects, writing the code, then changing and refactoring it until it passes.
- **Throughput (SLO):** How much data a system can handle per unit of time.
- **Unit tests:** Tests that verify that the logic in a single unit works as expected.
- **Units:** The smallest pieces of code that can be tested independently.
- **User acceptance testing (UAT):** Determines whether the UX associated with one or more features meets user expectations; concerned with how users interact with a feature.
- **White-box testing:** Testing in which the developer knows the code's inner logic, so test cases can exercise every option and logic branch.
- **Workflow (usage):** A YAML file in `.github/workflows/` that defines which events trigger which jobs.

---

## Where Quantic differs from other sources

- **Integration testing scope.** Quantic defines it narrowly: front end and back end working together. Most sources use it for *any* combination of components, modules, services, or databases tested together.
- **Two categories of testing.** Quantic says all testing is white-box or black-box. Many sources add **gray-box** testing and classify tests along other axes too (functional vs. nonfunctional, manual vs. automated).
- **Stubs vs. mocks.** For Quantic, a stub stands in for *code not yet written*, and mocking simulates a *dependency*. In the common test-double vocabulary (Meszaros, Fowler), both stand in for dependencies. A **stub** returns canned answers. A **mock** also *verifies interactions*, such as "was this called once with 4.0?" A **fake** is a working lightweight implementation; `django_mock_queries`' in-memory `MockSet` behaves more like a fake.
- **TDD steps.** Quantic's four steps fold refactoring into "change and refactor until it passes." Beck's cycle keeps them apart: make the test pass with minimal code (green), *then* refactor with tests green. TDD is also usually done one small test at a time, not by writing all tests first. Quantic's delivery-fee example does follow the incremental style.
- **Code coverage as one percentage.** Tools report several kinds: statements, branches, functions, lines (Jest shows all four). Branch coverage is the stronger measure.
- **System testing location.** The definition says components work together "in the production environment," yet the lesson runs system tests in **staging**, which *emulates* production. Read "production environment" as "production-like configuration."
- **Runner and staging.** Quantic credits the GHA runner with setting up a staging environment. Strictly, a runner is just the machine that executes a job. Staging is a separate deployment target that a job may provision or deploy to.
- **Peak load.** Quantic defines it as the *max load a system can support*. Elsewhere it usually means the *highest load the system actually experiences or is expected to experience*. The maximum supportable load is often called capacity or the breaking point. The lesson's "peak load times" examples use the second sense.
- **Long-run testing** is usually called **soak** or **endurance** testing. "Long-run" is uncommon outside the course.
- **SLO vocabulary.** Google SRE separates SLI (the measurement), SLO (the target), and SLA (the contract). Quantic's KPI roughly plays the SLI role. SRE practice also warns against defaulting to five nines. Latency SLOs are normally stated as percentiles, not "the max time."
- **Throughput.** Defined as data per unit of time, but Jack's examples mix orders per hour (transactions), simultaneous orders (concurrency), and download time (closer to latency).
- **Fixed security-test order.** Quantic presents SAST, then DAST, then pen testing as a fixed order. In DevSecOps practice they overlap and run continuously, and pipelines usually add dependency scanning (SCA) and secret scanning, which the course doesn't name.
- **Acceptance testing vs. UAT.** Quantic splits them into "does it meet needs" vs. "is the UX right." Many sources treat UAT as the final kind of acceptance testing, done by real users or business stakeholders to confirm the software meets *business requirements*, not specifically UX.
- **Smoke testing.** Quantic frames it as regression detection on a representative subset. It's more often described as a quick build-verification check that critical functions work at all, run before deeper testing.
- **RPA.** In industry, RPA usually means business-process automation bots (UiPath, Automation Anywhere). Functional and E2E test automation is usually just called test automation, done with frameworks like Jest, Cypress, Selenium, or Playwright.
- **Slide code.** The Lesson 1.1 Python examples use `else if` and trailing colons on assignments, which are syntax errors in Python. The correct forms are `elif` and no colon.

---

## Further reading

### TDD, unit testing, and test design

- [Martin Fowler: Software Testing Guide](https://martinfowler.com/testing/): an index of Fowler's articles on test strategy, test doubles, and TDD; a good place to start further study.
- [Bill Wake: 3A – Arrange, Act, Assert](https://xp123.com/3a-arrange-act-assert/): the original write-up of the AAA pattern by the person who named it.
- [pytest: Get Started](https://pytest.org/en/stable/getting-started.html): the official introduction to writing and running pytest tests, including assertions and `pytest.raises`.
- [Python docs: unittest.mock — getting started](https://docs.python.org/3/library/unittest.mock-examples.html): practical examples of mocks, stubs, and patching in Python's standard library.
- [django-mock-queries](https://github.com/stphivos/django-mock-queries): the library behind the course's `MockSet` and `MockModel`, for testing Django query logic without a database.

### Test strategy and the testing hierarchy

- [Ham Vocke: Testing Microservices (The Practical Test Pyramid)](https://hamvocke.com/blog/testing-microservices/): a detailed walk through unit, integration, contract, and end-to-end layers. A revised version is published on martinfowler.com as "The Practical Test Pyramid."
- [web.dev: Pyramid or crab? Find a testing strategy that fits](https://web.dev/articles/ta-strategies): compares test-distribution shapes and how to choose a balance for your project.

### Code coverage

- [Coverage.py documentation](https://coverage.readthedocs.io/en/latest/): the tool used in the course; covers `--source`, `--branch`, excludes, and `--fail-under`.
- [Martin Fowler: Test Coverage](https://martinfowler.com/bliki/TestCoverage.html): a short essay on why coverage helps find untested code but is a poor target in itself.
- [Martin Fowler: Mutation Testing](https://martinfowler.com/bliki/MutationTesting.html): a way to measure whether tests actually detect bugs, not just run code.

### CI/CD with GitHub Actions

- [GitHub Docs: Workflow syntax for GitHub Actions](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions): the reference for `on`, `jobs`, `needs`, `runs-on`, `defaults`, `container`, and `if`.
- [GitHub Docs: Creating an example workflow](https://docs.github.com/en/actions/tutorials/create-an-example-workflow): a guided first workflow; a good refresher on Lesson 1.3.

### Front-end, functional, and end-to-end testing

- [Jest on GitHub](https://github.com/jestjs/jest): the home of the JavaScript test runner used for the course's functional and integration tests, with links to its docs.
- [React Testing Library: Introduction](https://testing-library.com/docs/react-testing-library/intro/): how to render React components and query the DOM the way users would, the style behind the course's `render(...)` tests.
- [Cypress: Testing Types](https://docs.cypress.io/app/core-concepts/testing-types): explains E2E vs. component testing in Cypress.
- [Cypress: Effective E2E testing](https://docs.cypress.io/app/end-to-end-testing/testing-your-app): practical guidance on writing reliable end-to-end tests against your app.

### Performance, reliability, and SLOs

- [Google SRE Book: Service Level Objectives](https://landing.google.com/sre/book/chapters/service-level-objectives.html): the standard treatment of SLIs, SLOs, and SLAs, and how to choose targets.
- [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/): the NALSD process the course mentions, with a full worked design.

### Security testing

- [OWASP Web Security Testing Guide](https://wstg.owasp.org/): the comprehensive, free reference for how to test web apps for security problems.
- [ZAP Baseline Scan GitHub Action](https://github.com/zaproxy/action-baseline): the DAST action behind the course's "ZAP Scan Baseline Report" issue, with configuration options.
- [PyCharm Python Security: DJG100](https://pycharm-security.readthedocs.io/en/latest/checks/DJG100.html): documentation for the exact SAST finding the course triggers (Django `DEBUG` mode).
- [PyCharm Python Security: List of Checks](https://pycharm-security.readthedocs.io/en/latest/checks/index.html): every static check the tool performs; useful for learning common Python and Django vulnerability patterns.

### Software development agents

- [OpenAI Codex CLI](https://developers.openai.com/codex/cli): official docs for running Codex from the terminal and in scripts.
- [OpenAI Codex Cloud](https://developers.openai.com/codex/cloud): official docs for running Codex tasks in the cloud and reviewing the results.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 8 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
