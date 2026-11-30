# AI-Assisted Software Development

## Overview

This course teaches you to build working software by prompting a large language model (ChatGPT), and covers enough programming background to judge, debug, test and improve what the model writes. It starts with small single-file Python utilities and works up to large systems built from a specification. It ends with a survey of current AI software-engineering tools.

The course has eight lessons in three parts:

| Part                      | Lessons                                                                           | Focus                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Foundations and prompting | 1.1 Getting Started, 1.2 Prompts for Programming, 1.3 Developing Complex Programs | What a program is, setting up Python and IDLE, the prompt template, prompting strategies, libraries          |
| Code quality              | 1.4 Debugging, 1.5 Testing, 1.6 Refactoring                                       | Bug types and tracebacks, matching debugging strategies to bug types, unit tests and test cases, refactoring |
| Scale and tooling         | 1.7 Scaling Up, 1.8 AI-Assisted Software Development                              | SRS, system architecture, Git/GitHub, the four categories of AI coding tools and their tradeoffs             |

Sources used: Quantic's course summary ("AI-Assisted Software Development"), the handouts "Getting Started with Python", "Prompts for Programming in ChatGPT" and "Binding to Events on Widgets", and the captured lessons. Most lesson slides were captured with only their learning objectives and images, not their body text. So the definitions and strategies below come mainly from Quantic's PDFs, the lesson images and the key-term lists. No practice-question text was captured. Each lesson's "What the practice questions checked" list is therefore built from that lesson's objectives and tutor review prompts.

The course's main habits, which come up throughout:

- Think through the prompt template: what the program does, existing knowledge, inputs, outputs, constraints and other instructions.
- Give ChatGPT smaller, simpler tasks.
- Ask ChatGPT to make changes rather than editing its code by hand, "This ensures it has the correct code in its context if you need to work on it further."

---

## Lesson 1.1: Getting Started

### Lesson goals

- Explain the basic operation of a computer program and what a programming language does.
- Install the tools needed to write programs in that language.
- Create and run a basic program.
- Identify the elements of a ChatGPT prompt for programming.

### ChatGPT, GPT and prompts

Quantic's definitions:

- **ChatGPT** is "a user-friendly interface to the GPT advanced language model. Among many other things, it can write computer programs in response to prompts users provide."
- **GPT** is the advanced language model behind ChatGPT.
- A **prompt** is the input a user gives ChatGPT. In this course, it's the request that tells ChatGPT what program to write.

A lesson screenshot shows ChatGPT's "Welcome back" dialog with the options **Log in**, **Sign up for free** and **Stay logged out**. Logging in unlocks "smarter responses, upload files and images, and more", and the course later relies on features such as file upload and custom instructions.

> **Beyond the course:** GPT stands for "Generative Pre-trained Transformer". A GPT model is a neural network trained to predict the next token (a piece of a word) given all the text so far. It writes code by predicting the most plausible continuation of your prompt, one token at a time. This explains several habits the course recommends. The model has no memory outside the conversation, so it only "knows" the code that is in its context. Output is sampled with some randomness, so regenerating gives a different answer. And the model can be confidently wrong, so you must run and test what it gives you.

### What a program and a programming language are

The lesson's slides on this objective weren't captured in text form. Quantic's Python guide frames the setup like this: you write code in **Python**, and "most computer languages work with an intermediary called an **Integrated Development Environment**, or IDE." In Quantic's words, IDEs "contain text editors, debuggers, and automation tools. They allow you to write code and send it to be processed by the language's interpreter."

The tutor review prompt for this lesson asks: _What is the main purpose of a programming language?_

> **Beyond the course:** A computer program is a precise sequence of instructions a computer carries out. Processors only understand machine code, which is binary instructions specific to the chip. A programming language is a human-readable notation for instructions, with strict rules (syntax) and precise meanings (semantics), plus tooling that turns it into something the machine can run. A **compiler** translates the whole program ahead of time (C, Rust, Go). An **interpreter** reads and runs it on the fly. CPython, the standard Python, does both: it compiles your `.py` source to bytecode, then a virtual machine interprets the bytecode. That's why Python can report a syntax error before any of your code runs (see Lesson 1.4). A good short answer to the review prompt: _a programming language lets humans express instructions precisely and unambiguously, in a form that can be translated into something a computer can execute._ Prompting ChatGPT adds one more layer on top: natural language goes to the model, which writes Python, which the interpreter runs.

### Installing Python and IDLE

These are the Quantic conventions worth remembering:

- **Use Python 3.** The course doesn't work with Python 2 ("a small number of critical differences"). As of 2020, Python 2 is no longer supported.
- **The course was built with Python 3.11.** Other versions may give different outputs, and "the farther back you go, the more likely it is that those differences will be significant."
- **Version numbers have three parts**, as in 3.11.4. Quantic says there "should be no functional difference between two versions with the same first two numbers (e.g. 3.11.4 and 3.11.3)." Get the highest _x_ in 3.11._x_.
- **IDLE** stands for Integrated Development and Learning Environment. It comes with the Python installer and is "great for beginners", and you'll move to other environments as your skills grow. You can use any Python IDE you already like. The name is also a nod to Eric Idle of Monty Python, the comedy troupe that inspired Python's name.
- **Windows install:** download from python.org. On the first installer screen, tick **"Add python.exe to PATH"** first, then click **Install Now** (which includes IDLE, pip and documentation). Windows 7 users can use Python 3.8.6, because Python 3.9+ won't run on Windows 7.
- **Mac install:** download the macOS installer from python.org and click through it.
- **Test the install:** open IDLE and type `print("Hello World!")` exactly ("Always match capitalization, punctuation, and spacing!"). IDLE should print `Hello World!` and show a new `>>>` prompt.

```python
print("Hello World!")
```

> **Beyond the course:** "Add python.exe to PATH" lets you type `python` (and `pip`) in any terminal. PATH is the list of folders your shell searches for commands. Without it, the terminal can't find Python even though it's installed. On Windows, the `py` launcher (`py -3.11`) also works without PATH. In professional work you'll usually make a **virtual environment** per project (`python -m venv .venv`), so each project's libraries stay separate (see Lesson 1.3).

### Creating and running a basic program

The workflow in the lesson screenshots: ChatGPT writes code, you copy it, and in IDLE you:

1. **File → New File** to open an editor window. The `>>>` shell runs one line at a time. The editor holds a whole program.
2. **Edit → Paste** the code.
3. **File → Save** with a `.py` name.
4. Run it from the **Run** menu.

ChatGPT's example of a first program was `print("Hello, World!")`. The lesson's main example was a number-guessing game. Its opening lines are shown below as captured; the rest was cut off in the screenshot.

```python
import random

def number_guessing_game():
    secret_number = random.randint(1, 100)
    attempts = 0
    max_attempts = 7

    print("Welcome to the Number Guessing Game!")
    print("I've chosen a random number between 1 and 100. Can you guess it?")
```

> **Beyond the course:** Here is a complete, runnable version you can study line by line. It shows the main building blocks of a program: importing a library (`random`), defining a function (`def`), variables, a loop (`while`), input (`input`), conversion and error handling (`int`, `try/except`), branching (`if/elif/else`) and output (`print`). The `if __name__ == "__main__":` line runs the game only when the file is run directly, not when another file imports it. That idea matters for testing in Lesson 1.5. In IDLE, **Run → Run Module** (F5) runs the file. From a terminal, `python guessing_game.py` does the same.
>
> ```python
> import random
>
> def number_guessing_game():
>     secret_number = random.randint(1, 100)
>     attempts = 0
>     max_attempts = 7
>
>     print("Welcome to the Number Guessing Game!")
>     print("I've chosen a random number between 1 and 100. Can you guess it?")
>
>     while attempts < max_attempts:
>         try:
>             guess = int(input(f"Guess {attempts + 1}/{max_attempts}: "))
>         except ValueError:
>             print("Please enter a whole number.")
>             continue
>         attempts += 1
>         if guess < secret_number:
>             print("Too low.")
>         elif guess > secret_number:
>             print("Too high.")
>         else:
>             print(f"Correct! You got it in {attempts} attempts.")
>             return
>     print(f"Out of guesses. The number was {secret_number}.")
>
> if __name__ == "__main__":
>     number_guessing_game()
> ```

### The elements of a programming prompt (first look)

The lesson took this prompt apart into labeled elements:

```text
Write a Python program for a number-guessing game. The player has seven
chances to guess a random number between 1 and 100. The game should say
whether each guess is too high or too low.
```

| Element      | Part of the prompt                                               |
| ------------ | ---------------------------------------------------------------- |
| What it does | "number-guessing game", "random number between 1 and 100"        |
| Constraints  | "Python program" (language and form)                             |
| Inputs       | "player has seven chances to guess"                              |
| Outputs      | "The game should say whether each guess is too high or too low." |
| Not used     | existing knowledge, other instructions                           |

So **not every prompt needs every element**. Lesson 1.2 gives the full template.

### Finding help

Quantic notes that "part of learning Python is learning to debug your code", and that someone in the Python community has probably already written about your problem. It lists these resources in order:

1. **Google**: search the error message, the goal, or the code that isn't working. Include the word _Python_, your operating system and your Python version.
2. **Stack Overflow**: often the first search results. "Only post a question to Stack Overflow as a last resort", because contributors are volunteers, so search thoroughly first.
3. **Python.org**: the official site, "comprehensive and oriented towards experienced programmers."
4. **Python Wiki**: maintained by Python's writers and the wider community. Search it for a specific function or method.
5. **`help()`**: Python's built-in help utility. Enter `help()` at the Python prompt.

```python
help(print)      # help on a specific object
help()           # interactive help utility; type 'quit' to leave
```

Quantic also suggests putting the lessons on one screen (or a phone/tablet) and Python on another. "Double monitors are common practice in the world of coding."

### What the practice questions checked

- What a programming language is for, and how a program runs.
- How to install Python 3.11 and IDLE, and confirm they work with `print("Hello World!")`.
- How to create, save and run a program in IDLE from ChatGPT-generated code.
- How to pick out the elements of a programming prompt (what it does, constraints, inputs, outputs), and which elements a prompt can leave out.

---

## Lesson 1.2: Prompts for Programming

### Lesson goals

- Create a basic prompt that ChatGPT can use to write a program for a specific task.
- Apply differing levels of specificity in prompting to either achieve consistency or generate new ideas.
- Forecast potential error conditions and ask ChatGPT to account for them.
- Apply techniques to fix incorrect code that ChatGPT generates.

### The prompt template

Quantic's handout lists six elements to consider when building a prompt that asks ChatGPT for code:

1. **Existing (specialized) knowledge.** What specialized knowledge already exists? Is there existing code to start from? Do you already have the steps for a calculation or procedure?
2. **Inputs.** What are the program's inputs? If the user provides them, what are they and in what format? If there are data files, what formats are they in? If the program retrieves information from the internet, which site(s) should it use?
3. **What the program should do.** And how should it handle errors from bad inputs or faulty code?
4. **Outputs.** Graphical, text-based, or both? If it writes files, in what format?
5. **Constraints.** Should it have a graphical user interface (GUI)? Should it be a web app or a desktop app? What programming language should it use?
6. **Other instructions.** Should ChatGPT explain the code? Should it offer alternative approaches?

"Some prompts might not require all of the elements, and there's no requirement to put the elements in any particular order."

Quantic's annotated example:

```text
Write a Python program to convert pounds to long tons. There are 2,240
pounds per long ton. The user will enter pounds into a graphical user
interface, and long tons should appear to two decimal places of precision.
Explain the code you write.
```

| Element                    | Text                                                                             |
| -------------------------- | -------------------------------------------------------------------------------- |
| What it does + constraints | "Write a Python program to convert pounds to long tons" (Python is a constraint) |
| Existing knowledge         | "There are 2,240 pounds per long ton."                                           |
| Inputs                     | "The user will enter pounds"                                                     |
| Constraints                | "into a graphical user interface"                                                |
| Outputs                    | "long tons should appear to two decimal places of precision."                    |
| Other instructions         | "Explain the code you write."                                                    |

> **Beyond the course:** Here is roughly what a good response to that prompt looks like. Use it to check ChatGPT's output: is there a GUI, the 2,240 constant, two-decimal formatting, and handling for non-numeric input? Python's built-in GUI toolkit is **Tkinter**. The pattern below (window, input widget, button whose `command` calls a function, label showing the result, and `mainloop()`) underlies most of the small GUI programs in this course, including the date calculator and the password manager.
>
> ```python
> import tkinter as tk
> from tkinter import messagebox
>
> POUNDS_PER_LONG_TON = 2240
>
> def convert():
>     try:
>         pounds = float(entry.get())
>     except ValueError:
>         messagebox.showerror("Invalid input", "Please enter a number of pounds.")
>         return
>     result_label.config(text=f"{pounds / POUNDS_PER_LONG_TON:.2f} long tons")
>
> root = tk.Tk()
> root.title("Pounds to Long Tons")
> tk.Label(root, text="Pounds:").pack()
> entry = tk.Entry(root)
> entry.pack()
> tk.Button(root, text="Convert", command=convert).pack()
> result_label = tk.Label(root, text="")
> result_label.pack()
> root.mainloop()
> ```

### Specificity: consistency vs. new ideas

Quantic: "**Specific and detailed prompts** are more likely to deliver correct code, while **general and open prompts** generate capabilities and features you might not have thought of." Choose deliberately. Be specific when you know what you want and need consistent, correct results. Be open when you want ideas. A common pattern is to explore with an open prompt, then lock in the features you like with a specific one.

The lesson also showed ChatGPT's **regenerate** (refresh) button. Regenerating the same prompt gives a different response. Lesson 1.4 explains when that helps.

### General prompting strategies

From Quantic's handout:

- **Custom Instructions.** Give ChatGPT information that applies to all your prompts (e.g., "Write all code in Python", "Comment all code"). The lesson showed them under **Personalization** in the account menu. **Custom instructions only apply to new conversations.** Creating or changing them doesn't affect existing conversations.
- **Delimiters.** Help ChatGPT recognize separate parts of your prompt. For example, if you include code, "put a line of three asterisks before and after it, and tell ChatGPT that's what you've done."
- **Reference existing apps** that do something similar to what you want.
- **Provide sample inputs** so ChatGPT understands their format and content.
- **Use programming terminology** to get specific constructs: "write a function that..." instead of "write a program that..." if you want reusable code.
- **Describe the user.** "Write a program for elementary school students that tests them on simple addition problems" helps ChatGPT build a UI suited to children.
- **Specify how the code should handle errors**: erroneous inputs, unavailable resources (a missing file, the network down), or runtime errors. During debugging, consider adding "Let all unanticipated runtime errors generate a traceback."

### Forecasting error conditions

The lesson asks you to think ahead about what could go wrong and put it in the prompt. Typical things to cover:

- **Bad input**: text where a number is expected, a date in the wrong format, negative quantities, empty fields.
- **Unavailable resources**: missing or unreadable files, no network, a website that changed.
- **Unanticipated runtime errors**: while debugging, let them produce a traceback rather than hiding them.

> **Beyond the course:** The reason for "let unanticipated runtime errors generate a traceback" is that a common AI-generated pattern, `try: ... except Exception: print("Something went wrong")`, swallows the traceback you need for debugging. Handle the errors you _expect_ specifically (e.g., `except ValueError` for bad input) and let the rest crash loudly during development. Once the program is stable you can add friendlier top-level handling and logging.

### Fixing incorrect code

The lesson's example was a Tkinter "Date Calculator". The user enters two dates in `mm/dd/yyyy` format, clicks **Calculate**, and a dialog reports the number of days between them. For 03/15/2023 and 03/16/2023 the dialog read "Number of days between the two dates: 1 days".

Quantic's core rule for fixing generated code: "Instead of manually editing code ChatGPT generates, ask ChatGPT to make the changes and generate a new copy. This ensures it has the correct code in its context if you need to work on it further." Lesson 1.4 covers the full set of debugging strategies.

> **Beyond the course:** The core logic of the date calculator is a few lines with the standard `datetime` module. Note the "1 days" output in the screenshot. It's a typical small flaw you'd ask ChatGPT to fix ("use 'day' when the result is 1"), and it shows why you should read the output critically even when the number is right.
>
> ```python
> from datetime import datetime
>
> def days_between(first: str, second: str, fmt: str = "%m/%d/%Y") -> int:
>     d1 = datetime.strptime(first, fmt)   # raises ValueError on bad format
>     d2 = datetime.strptime(second, fmt)
>     return abs((d2 - d1).days)
>
> n = days_between("03/15/2023", "03/16/2023")
> print(f"Number of days between the two dates: {n} day{'s' if n != 1 else ''}")
> ```

One tutor review prompt asks what you should do **after generating code and before running it**.

> **Beyond the course:** A sound answer: read the code and its explanation, and check it does what the prompt asked. Check which libraries it imports, and install any that are missing (Lesson 1.3). Check whether it reads or writes files, deletes anything, or touches the network. Never run generated code you don't understand on data you can't afford to lose.

### What the practice questions checked

- How to write a basic prompt with the template elements, especially how to state inputs and outputs.
- When to use a specific prompt (consistency, correctness) and when to use an open one (new features and ideas).
- What custom instructions are for, and that they only apply to new conversations.
- How to anticipate error conditions (bad input, missing resources, runtime errors) and ask ChatGPT to handle them.
- How to fix generated code by prompting rather than hand-editing, and what to check before running code.

---

## Lesson 1.3: Developing Complex Programs

### Lesson goals

- Make use of external libraries to bring in new capabilities to programs.
- Compare prompting approaches that involve incremental prompts vs. those that provide more complex prompts.
- Explain the benefits of providing ChatGPT with contextual information, such as example inputs and step-by-step instructions.

### Libraries and pip

Quantic: "**Libraries** are pre-written code that perform specific tasks. Python has a robust ecosystem of libraries, and ChatGPT makes use of them to help build complex programs. You manage libraries on your computer using **pip**."

The lesson's library example was a thumbnail maker. A script, `make_thumbnails.py`, sits next to a folder of images in several formats:

```text
project/
├── make_thumbnails.py
└── input_images/
    ├── image1.jpg
    ├── image2.png
    └── image3.gif
```

One tutor review prompt asks how to install a new library with pip.

> **Beyond the course:** Install a library from a terminal, not the `>>>` prompt, with `python -m pip install <package>`. On Windows, `py -m pip install <package>` also works. Using `python -m pip` guarantees the library goes into the same Python you'll run. If you get `ModuleNotFoundError: No module named 'PIL'` (a runtime error), the library isn't installed for that interpreter. The name you install isn't always the name you import: you install `pillow` but write `import PIL`.
>
> ```bash
> python -m venv .venv               # optional: per-project environment
> source .venv/bin/activate          # Windows: .venv\Scripts\activate
> python -m pip install pillow
> python -m pip freeze > requirements.txt   # record versions for others
> ```
>
> A minimal thumbnail script using Pillow:
>
> ```python
> from pathlib import Path
> from PIL import Image
>
> input_dir = Path("input_images")
> output_dir = Path("thumbnails")
> output_dir.mkdir(exist_ok=True)
>
> for path in input_dir.iterdir():
>     if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".gif"}:
>         continue
>     with Image.open(path) as img:
>         img.thumbnail((128, 128))      # keeps aspect ratio
>         img.save(output_dir / path.name)
> ```

### Incremental vs. complex prompts

The course summary says "ChatGPT does better with smaller, simpler tasks. Many of the strategies in the guide involve helping ChatGPT break down a large, complex task into smaller, simpler tasks that it can tackle one at a time." Quantic's strategies for complex tasks are:

- **Least-to-most strategy.** "Start with the basic core of the application, then once it's working prompt ChatGPT to modify the code to add a new feature or capability. Get that working, then add the next feature or capability. Repeat this process until you have the app you want. This strategy gives ChatGPT smaller problems to work on, which helps it succeed."
- **Question refinement.** Use it "to understand what ChatGPT needs in a prompt. This helps you understand what ChatGPT considers critical information for the task at hand." In practice you ask ChatGPT what it would need to know, or ask it to improve your prompt, before you request code.
- **Generated knowledge strategy.** "Prompt ChatGPT to explain its approach to the problem before generating any code. Review that approach, and prompt ChatGPT to make changes where you see flaws in its logic. Then prompt ChatGPT to follow its approach, either all at once or in small steps as suggested by the least to most strategy."
- **Give ChatGPT the steps.** Providing the steps "eliminat[es] one potential source of error (i.e., a flawed approach) and gives you more control over the operation of the resulting program."

| Approach                    | When it fits                                                         | Tradeoff                                                                 |
| --------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| One complex prompt          | Small or well-understood programs; you can state everything up front | Fewer turns, but more ways to fail at once and harder to find what broke |
| Incremental (least-to-most) | Larger programs, unfamiliar libraries, many features                 | More turns, but each step is small, checkable and easy to debug          |

### Context and the conversation log

Quantic: "ChatGPT maintains a running log of prompts and responses in a conversation, stored as tokens that represent parts of words. If that log becomes too long, ChatGPT can get distracted by old information and generate errors. In long conversations, you may need to periodically **reset the context** by summarizing where you are and including the most current version of the code."

Quantic's numbers: some of ChatGPT's underlying models can handle over 1,000,000 tokens. On average, every two words of conversation use three tokens. "That said, even conversations with much fewer tokens can cause problems."

> **Beyond the course:** A context-reset prompt can be as simple as the one below. Starting a fresh conversation with it often fixes a session that has started "forgetting" fixes or bringing back old bugs.
>
> ```text
> We're building a Tkinter password manager in Python. Current status:
> screens 1-3 work; adding/deleting entries works. Next task: add a search
> box that filters the URL list. The complete current code is between the
> lines of ***.
> ***
> <paste the full current file(s)>
> ***
> ```

### Providing contextual information: sample inputs and steps

The lesson's spreadsheet-merge example shows why sample inputs matter. Two tables share pets, but their key columns have **different names**:

```text
Pet Name | Food            Name     | Species
Fido     | Kibble          Fluffy   | Hare
Fluffy   | Hay             Whiskers | Cat

                  ↓ merged ↓

Pet Name | Species | Food
Fluffy   | Hare    | Hay
```

Only Fluffy appears in both tables, so only Fluffy appears in the result. Without seeing samples, ChatGPT can't know that "Pet Name" in one file matches "Name" in the other. The lesson also showed ChatGPT's **Add photos & files** menu option, which lets you upload sample input files directly instead of describing them.

The lesson's captured key terms include a garbled entry (`' lines: > ####`). It appears to refer to **delimiter** lines such as `####` or `***` that separate parts of a prompt, as described in Lesson 1.2.

> **Beyond the course:** The merge shown is an **inner join**: keep only rows whose key appears in both tables. Other joins keep unmatched rows too. A _left join_ keeps Fido with a blank Species, and an _outer join_ keeps Fido and Whiskers. When prompting, say which one you want. Here is the pandas version with mismatched key names:
>
> ```python
> import pandas as pd
>
> food = pd.DataFrame({"Pet Name": ["Fido", "Fluffy"], "Food": ["Kibble", "Hay"]})
> species = pd.DataFrame({"Name": ["Fluffy", "Whiskers"], "Species": ["Hare", "Cat"]})
>
> merged = (food.merge(species, left_on="Pet Name", right_on="Name", how="inner")
>               .drop(columns="Name")[["Pet Name", "Species", "Food"]])
> print(merged)
> ```

A tutor review prompt asks how to state your programming-language preference. The two answers from the course are to say it in the prompt ("Write a Python program...", a constraint) or to set it once in **Custom Instructions** ("Write all code in Python").

### What the practice questions checked

- How to install and use external libraries with pip.
- The difference between least-to-most (incremental) prompting and one large prompt, and when each fits.
- What question refinement and the generated knowledge strategy are, and how giving ChatGPT the steps removes a source of error.
- Why sample inputs (e.g., spreadsheets whose key columns have different names) and step-by-step instructions improve results.
- When and how to reset the context in a long conversation.

---

## Lesson 1.4: Debugging

### Lesson goals

- Differentiate debugging techniques based on the types of errors encountered while programming with ChatGPT.
- Identify the elements of a Python traceback.

### Bugs and their three varieties

Quantic: "**Bugs** are errors in computer programs, and the process of removing them is **debugging**. Bugs come in three general varieties:"

| Type                   | Quantic's definition                                                 | Typical Python example                                                                                            |
| ---------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Compile-time error** | "the program has bad syntax and won't even start"                    | Missing parenthesis, bad indentation → `SyntaxError`, `IndentationError`                                          |
| **Runtime error**      | "the program starts but later crashes"                               | Dividing by zero, missing file, missing library → `ZeroDivisionError`, `FileNotFoundError`, `ModuleNotFoundError` |
| **Logic error**        | "the program runs to completion but doesn't give the correct result" | Wrong formula, off-by-one loop, wrong join type                                                                   |

### Tracebacks

Quantic: "Runtime errors generate **tracebacks**, which are detailed descriptions of runtime errors. They're often a great source for ChatGPT to use when debugging a program." A traceback "provides the specific error and where in the code it occurred."

One tutor review prompt asks how to identify the error type from a traceback. The answer is the **last line**, which names the exception type and gives its message.

> **Beyond the course:** Anatomy of a Python 3.11 traceback. Given this file:
>
> ```python
> def average(values):
>     return sum(values) / len(values)
>
> print(average([]))
> ```
>
> Running it produces:
>
> ```text
> Traceback (most recent call last):
>   File "/home/me/stats.py", line 4, in <module>
>     print(average([]))
>           ^^^^^^^^^^^
>   File "/home/me/stats.py", line 2, in average
>     return sum(values) / len(values)
>            ~~~~~~~~~~~~^~~~~~~~~~~~~
> ZeroDivisionError: division by zero
> ```
>
> 1. **Header**: `Traceback (most recent call last):` means the frames are listed oldest first, so the line that actually failed is at the bottom.
> 2. **Frames**: each frame shows the file, the line number, the function (`<module>` is top-level code), the source line, and in 3.11+ markers (`^`, `~`) pointing at the exact expression.
> 3. **Exception line**: the type (`ZeroDivisionError`) and the message (`division by zero`).
>
> Read from the bottom up. First find the error type, then the deepest frame in _your_ code, since frames inside libraries are usually not where the bug is. Syntax errors look different because nothing has run yet: Python shows the file, line and a caret, with no call stack.
>
> ```text
>   File "/home/me/hello.py", line 1
>     print("Hello World!"
>          ^
> SyntaxError: '(' was never closed
> ```

### Debugging strategies, and when to use each

Quantic's handout gives these strategies with explicit guidance on when to use each. Order matters.

1. **Regenerate the prompt** "to allow ChatGPT's randomness injection to work in your favor by getting a different and hopefully correct response." **Use for simple prompts only.** "If ChatGPT has already generated three or more incorrect responses you'll need to take another approach."
2. **Paste the traceback** from a runtime error. Because it gives the specific error and its location, "ChatGPT has lots of information to put the error in context." **"This strategy should always be your first choice when you have a traceback."**
3. **Explain the problem** in plain language. Include the inputs that cause it and the expected behavior. If you can foresee a wrong "fix" (e.g., "you should change the format of your input"), tell ChatGPT that's not a valid solution. **Use early in the debugging process and for logic errors.** Runtime errors with tracebacks are better handled by pasting the traceback.
4. **Prompt ChatGPT to explain the approach** it's taking, so you can spot fundamental flaws in its logic. If you find where it goes wrong, tell it to change that part, or ask it to explain the specific step that isn't working. **Use when earlier strategies aren't getting closer to correct code.**
5. **Prompt ChatGPT to change the approach** when other techniques aren't helping _and you can't tell which part of the approach is flawed_. Say that the current approach isn't working and to try a different one. "That tells ChatGPT what to avoid," and makes it less likely that small bugs fixed earlier come back.
6. **Search the internet** when you can narrow the problem to a specific line that ChatGPT can't fix. Look for examples of that code used correctly. This is "especially useful for libraries whose interfaces may have changed after ChatGPT was trained." Then **prompt ChatGPT to make the change** so it has the correct version in its context for the rest of the conversation.

A quick way to choose a strategy:

| Situation                                           | First move                                                    |
| --------------------------------------------------- | ------------------------------------------------------------- |
| Have a traceback (runtime error)                    | Paste the traceback                                           |
| Wrong result, no crash (logic error)                | Explain the problem, with the inputs and expected output      |
| Simple prompt, first bad answer                     | Regenerate (stop after about three bad tries)                 |
| Fixes keep failing; flaw identifiable               | Ask it to explain its approach, then correct that part        |
| Fixes keep failing; flaw not identifiable           | Tell it the approach isn't working and to try a different one |
| One specific line, probably an outdated library API | Search for current examples, then have ChatGPT apply the fix  |

**Common mistakes:**

- Regenerating over and over on a complex prompt.
- Describing a crash in words instead of pasting the traceback.
- Fixing code by hand, so ChatGPT's context goes out of date.
- Accepting a "fix" that changes your requirements (such as your input format) instead of fixing the code.

> **Beyond the course:** These are general debugging habits that make every strategy above work better.
>
> - **Reproduce first:** find the smallest input that triggers the bug.
> - **Check your assumptions:** add `print()` statements, or use IDLE's debugger (Debug → Debugger) or `breakpoint()` to see actual values.
> - **Change one thing at a time.**
> - **Turn the failing case into a test** (Lesson 1.5) so the bug can't quietly come back.
>
> "Outdated library API" errors are common with LLMs. Typical signs are an `AttributeError: module 'x' has no attribute 'y'` or a `TypeError` about unexpected keyword arguments. When you search, check the library's official docs for the version you have installed (`python -m pip show <package>`).

### What the practice questions checked

- How to classify a bug as a compile-time, runtime or logic error from its symptoms.
- Which debugging strategy fits which situation, especially pasting the traceback first for runtime errors and explaining the problem for logic errors.
- The limit on regenerating (simple prompts only; switch after three or more bad responses).
- How to read the elements of a Python traceback and find the error type.

---

## Lesson 1.5: Testing

### Lesson goals

- Describe unit testing and its role in ensuring software is correct.
- Create test cases for unit testing with the help of ChatGPT.
- Fix errors in code and in tests using ChatGPT.

### Unit testing and test cases

Quantic: "**Unit testing** involves the testing of individual functions to ensure they behave correctly across the range of their inputs. Unit testing doesn't guarantee a complete program will work correctly, but if its individual functions are working correctly, it's much more likely that the whole program will also work. It also makes the whole program easier to debug."

"**Test cases** are sets of predefined inputs with the result they should produce. For each test case, testing involves:"

1. **Arrange**: "Setting up the inputs for the test case and any other setup required for the function to run."
2. **Act**: "Running the function."
3. **Assert**: "Testing that the function's output is indeed what was expected for the test case."

"Across the range of their inputs" means good test cases cover typical values, edge cases (zero, empty, boundaries) and erroneous input, not just one happy path.

### Test code lives in a separate file

The lesson shows the convention of keeping the function in one file and its tests in another, named with a `test_` prefix:

```python
# prog.py
def my_func(a, b):
    return a + b
```

```python
# test_prog.py
from prog import my_func

def test_my_func():
    if my_func(13, 29) == 42:
        print("good!")
```

The test file **imports** the function it tests. A tutor review prompt in Lesson 1.6 asks why test code should be kept separate from the main program.

> **Beyond the course:** Reasons for keeping tests separate:
>
> - The production program stays clean and isn't slowed down or cluttered by tests.
> - Test runners find tests automatically by the `test_` naming convention.
> - Importing the function forces your code into reusable, importable functions, which is good design.
> - You can regenerate or refactor the program with ChatGPT without losing the tests, and the tests then check that the new version still behaves correctly.
>
> The `if ... print("good!")` test above is a teaching simplification. If the function is wrong, it prints nothing and nothing fails. Real tests use **assertions**, so a failure is recorded and reported. The same test with the standard `unittest` module, with Arrange/Act/Assert marked:
>
> ```python
> # test_prog.py
> import unittest
> from prog import my_func
>
> class TestMyFunc(unittest.TestCase):
>     def test_adds_two_positive_numbers(self):
>         a, b = 13, 29               # Arrange
>         result = my_func(a, b)      # Act
>         self.assertEqual(result, 42)  # Assert
>
>     def test_adds_negative_numbers(self):
>         self.assertEqual(my_func(-5, -7), -12)
>
>     def test_rejects_string_plus_int(self):
>         with self.assertRaises(TypeError):
>             my_func("1", 2)
>
> if __name__ == "__main__":
>     unittest.main()
> ```
>
> Run it with `python -m unittest` (or `python test_prog.py`) from the project folder. With the popular third-party **pytest** (`python -m pip install pytest`), the same test is just `assert my_func(13, 29) == 42` inside a `test_` function, run with `pytest`.

### Creating test cases with ChatGPT

The lesson has ChatGPT write the test cases. A good testing prompt names the function and gives its file and behavior, asks for tests across the range of inputs (normal, boundary, erroneous), names the framework, and asks for the tests in a separate test file.

> **Beyond the course:** An example prompt:
>
> ```text
> The function below is in convert.py. Write unit tests using Python's
> unittest module in a separate file, test_convert.py. Cover typical
> values, zero, very large values, and erroneous input (non-numeric
> strings, negative numbers). Use one test method per test case and
> follow the arrange/act/assert pattern.
> ***
> <paste function>
> ***
> ```
>
> Review generated tests as carefully as generated code. An LLM can write an expected value that is itself wrong.

### Reading test results and fixing code _and_ tests

The lesson ran a suite of nine tests. The first run's summary line was:

```text
F.FFFE..E
========================================================================
ERROR: test_conversion_with_erroneous_input (...)
------------------------------------------------------------------------
Traceback (most recent call last):
```

Each character is one test: `.` passed, `F` failed, `E` raised an error. This run had 3 passes, 4 failures and 2 errors. Each failure or error is then reported with a header and a traceback, which you can paste into ChatGPT as in Lesson 1.4. After the fixes, the result was:

```text
.........
----------------------------------------------------------------------
Ran 9 tests in 0.166s

OK
```

The lesson objective is fixing errors **in code and in tests**. When a test fails, the code may be wrong, or the test may be wrong (an incorrect expected value, a bad setup, or a wrong assumption about how errors are reported). Decide which it is before asking ChatGPT to change anything.

> **Beyond the course:** In `unittest`, a **failure** (`F`) means an assertion was false: the code ran but gave the wrong answer, which is often a logic error. An **error** (`E`) means some other exception was raised during the test: a crash in the code or in the test setup. For example, `test_conversion_with_erroneous_input` erroring suggests the code raised an exception the test didn't expect, or the test called the function incorrectly. Don't make tests pass by weakening them. If ChatGPT proposes changing an expected value, check it by hand first.

### What the practice questions checked

- What unit testing is, what it does and doesn't guarantee, and why it makes debugging easier.
- What a test case is, and the arrange/act/assert steps.
- How to get ChatGPT to create test cases, with test code in a separate file that imports the code under test.
- How to read test output (`.`, `F`, `E`), and how to fix errors in both the code and the tests.

---

## Lesson 1.6: Refactoring

### Lesson goals

- Prompt ChatGPT to improve code segments for enhanced readability, maintainability, and performance.
- Devise techniques to modularize, decouple, and simplify intricate code.

### What refactoring is

Quantic: "**Refactoring** is changing the underlying structure of code without changing what the code does. It's done for several reasons, including performance, modernization, rehosting, maintainability, and security." The lesson objectives add **readability**.

| Reason          | Meaning                                                                     |
| --------------- | --------------------------------------------------------------------------- |
| Readability     | Easier for people to understand (clear names, simpler logic, comments)      |
| Maintainability | Easier to change and fix later                                              |
| Performance     | Runs faster or uses fewer resources                                         |
| Modernization   | Uses current language features and libraries instead of outdated ones       |
| Rehosting       | Moves code to a new platform or environment (e.g., desktop to web or cloud) |
| Security        | Removes vulnerabilities (e.g., hard-coded passwords, unsafe input handling) |

This definition answers the Lesson 1.7 tutor prompt about how refactoring differs from adding features. **Refactoring keeps behavior the same; adding a feature changes behavior.** Say which one you want when prompting, and don't mix them in one request.

### Modularize, decouple, simplify

The second objective covers three techniques for complicated code:

- **Modularize**: split large blocks into well-named functions, classes and files, each with one job.
- **Decouple**: reduce how much parts depend on each other's internals (e.g., separate UI code from data-storage code), so one part can change without breaking the others.
- **Simplify**: remove duplication, untangle nested logic, and replace convoluted constructs with clearer ones.

A tutor review prompt asks how modularization improves maintainability. Smaller, focused units are easier to understand, test on their own (Lesson 1.5) and change without unintended side effects. They also give ChatGPT smaller, simpler pieces to work on.

### Worked example from the course: binding events on Tkinter widgets

Quantic's refactoring handout uses a **password manager** app. Its main window lists URLs in a Tkinter `Listbox`, and double-clicking a URL opens a pop-up showing the username and password.

Tkinter widgets have attributes for their most common actions. A `Button`'s `command` attribute, for example, names the function called when it's clicked. But there's no `double_click` attribute on `Listbox`. Instead, "all widgets have a `bind()` method that allows you to assign functions or methods to be called with any sort of interaction (key presses, mouse hovers, etc.)" The course's code:

```python
self.url_listbox.bind(
    "<Double-Button-1>",
    lambda event:
        self.open_screen3(
            self.url_listbox.get(
                self.url_listbox.curseselection()
            )
        )
)
```

Quantic's explanation:

1. Bind an event to the `Listbox`.
2. The event to bind is a double-click of the left mouse button (`"<Double-Button-1>"`).
3. Define an anonymous function (a.k.a. a **lambda function**) that Tkinter calls when the event happens. The function gets data about the event as an argument.
4. This is the only statement in the function. From the inside out, it calls the selection method to get the number of the currently selected item, `get()` to get that item's text, and `open_screen3()` with that text.

Quantic's notes: the lambda "could also be a function or method defined as normal with the `def` statement." Also, even though the function doesn't use the event data, "you still have to specify an `event` parameter because Tkinter will pass it when it calls the function."

> **Beyond the course:** The handout spells the method `curseselection()`. The real Tkinter method is **`curselection()`** (one "e", short for "cursor selection"). Copying the handout's spelling gives `AttributeError: 'Listbox' object has no attribute 'curseselection'`. `curselection()` returns a _tuple_ of selected indices, which may be empty. Here is the same behavior refactored for readability and robustness: a named method instead of a nested lambda, and a guard for an empty selection.
>
> ```python
> def on_url_double_click(self, event):
>     selection = self.url_listbox.curselection()
>     if not selection:
>         return
>     url = self.url_listbox.get(selection[0])
>     self.open_screen3(url)
>
> # in the setup code:
> self.url_listbox.bind("<Double-Button-1>", self.on_url_double_click)
> ```
>
> Other common event strings: `"<Button-1>"` (left click), `"<Return>"` (Enter key), `"<KeyRelease>"` (after any key, useful for live search boxes), `"<Enter>"`/`"<Leave>"` (mouse hovering over or leaving a widget).

> **Beyond the course:** A safe refactoring workflow with an AI assistant:
>
> 1. Have passing tests first (Lesson 1.5). They define "what the code does".
> 2. Ask for one kind of change at a time, e.g., "Refactor for readability without changing behavior. Split `main()` into functions for loading, processing and saving."
> 3. Run the tests after each change.
> 4. Commit to version control (Lesson 1.7) after each green run, so you can roll back.
>
> A decoupling example in the password manager: move the code that reads and writes credentials into its own module (`storage.py`, with `load_entries()` and `save_entry()`). The Tkinter classes then only handle display. You can test storage without a GUI, or swap a plain file for an encrypted database without touching the UI. A security refactor here would stop storing passwords in plaintext.

### What the practice questions checked

- Quantic's definition of refactoring (structure changes, behavior doesn't) and its reasons.
- How refactoring differs from adding features.
- How to prompt ChatGPT for readability, maintainability and performance improvements.
- How modularizing, decoupling and simplifying improve maintainability.
- How to bind functions to widget events with `bind()`, including lambdas and the required `event` parameter.
- Why test code is kept separate from program code.

---

## Lesson 1.7: Scaling Up

### Lesson goals

- Design large applications using ChatGPT and software requirement specifications (SRS).
- Use git and GitHub to manage a large codebase.

### Requirements documents

Quantic: "In addition to small utility programs, AI models like ChatGPT can help develop large, complex systems. Often the best place to start is a **software requirement specification (SRS)**, which documents the functional and non-functional requirements of the system in sufficient detail for a model to develop code."

- **Functional requirements** are what the system must _do_: features and behaviors ("Users can add, edit and delete saved credentials").
- **Non-functional requirements** are how well it must do it, and under what constraints: performance, security, usability, reliability, platform ("Passwords are stored encrypted"; "Search results appear within 1 second").

The lesson's key terms also include the **product requirements document (PRD)** and **user stories**, used alongside the SRS. The captured material doesn't define them.

> **Beyond the course:** A **PRD** is usually written from the product or business side. It describes the problem, target users, goals and features, and _why_ the product should exist. An **SRS** is more technical and precise about _what the software must do_, and is detailed enough to build and test against. **User stories** are short requirement statements from a user's point of view, typically written as _"As a [type of user], I want [goal] so that [benefit]"_, often with acceptance criteria. For example: "As a returning user, I want to search my saved sites so that I can find a password quickly. _Acceptance:_ the list filters as I type; search is case-insensitive."
>
> A workable flow with an LLM:
>
> 1. Draft user stories or a PRD.
> 2. Have the model expand them into an SRS, and review it.
> 3. Have the model propose an architecture.
> 4. Build component by component (least-to-most), with tests for each.
>
> A minimal SRS outline (loosely following IEEE/ISO practice):
>
> ```text
> 1. Introduction: purpose, scope, definitions
> 2. Overall description: users, operating environment, assumptions
> 3. Functional requirements: numbered, testable (FR-1, FR-2, ...)
> 4. Non-functional requirements: performance, security, usability, reliability
> 5. External interfaces: UI, files, APIs, hardware
> 6. Data requirements: entities, formats, retention
> ```
>
> Write each requirement so it's testable. "The app must be fast" can't be tested. "Search returns results within 1 second for 10,000 entries" can.

### System architecture

Quantic: "A **system architecture** documents a system's components and how they fit together. It helps developers understand the design of a system."

For AI-assisted work, an architecture also tells the model where new code belongs and which interfaces it must respect. That keeps each prompt focused on one component, which applies the course's "smaller, simpler tasks" principle at the system level.

> **Beyond the course:** A lightweight architecture description lists components (e.g., _UI_, _application logic_, _storage_, _external APIs_), each one's responsibility, the data flowing between them, and the interfaces (function signatures, API endpoints, file formats). Diagrams help. The C4 model (context, containers, components, code) is a popular way to show architecture at increasing levels of zoom.

### Version control: Git and GitHub

Quantic: "**Version control systems (VCS)** help developers track code changes and collaborate without interfering with each other's work. **Git** is the most popular VCS, and is the foundation of **GitHub**, a platform where people store and share code repositories."

A Lesson 1.8 tutor prompt asks for the main purpose of Git in managing a large codebase. From the course's definition: tracking changes, so you can see history and roll back, and letting several developers (and AI agents) work at once without interfering with each other.

> **Beyond the course:** The basic Git workflow:
>
> ```bash
> git init                          # start tracking a folder
> git status                        # what changed?
> git add prog.py test_prog.py      # stage changes
> git commit -m "Add unit tests for my_func"   # snapshot with a message
> git log --oneline                 # history
> git switch -c feature/search      # new branch for isolated work
> git diff                          # see unstaged changes (review AI edits here)
> git switch main && git merge feature/search
> git remote add origin https://github.com/<you>/<repo>.git
> git push -u origin main           # publish to GitHub
> ```
>
> Git is especially valuable with AI tools. Commit before asking an assistant for a big change. Review its edits with `git diff`. If things go wrong, discard them (`git restore .`). Use a branch per feature or experiment. Never commit secrets such as API keys or password files: list them in a `.gitignore` file. Git is the tool on your machine. GitHub is a hosting service built around it that adds pull requests, code review, issues and automation (GitHub Actions).

### What the practice questions checked

- What an SRS includes (functional and non-functional requirements in enough detail for a model to develop code), and how it relates to PRDs and user stories.
- What a system architecture documents and why it helps.
- What version control is for, and how Git and GitHub relate.
- How refactoring requests differ from feature requests.

---

## Lesson 1.8: AI-Assisted Software Development

### Lesson goals

- Analyze tradeoffs between various approaches to AI-assisted software engineering tools.

### The general model of an AI-based engineering tool

The lesson describes an **AI-based engineering tool** with one general model:

```text
user ──► front end ──► language model
              │             ┊ (optional) additional training
              ▼             ┊ (optional) supporting data
          code base         ┊ (optional) user data
                            ┊ (optional) internet access
```

The required core is a **front end** (the interface you use) connected to a **language model** and a **code base**. The **optional** extras that make the model more capable are **additional training**, **supporting data**, **user data** and **internet access**. Tools differ mainly in their front end, how much of the code base the model can see and change, and which optional extras they add.

### The four categories

Quantic: "AI software engineering tools vary in their approach. The four categories below range from lowest to highest required technical expertise and lowest to highest multiplication of developer productivity":

- **Prompt-only tools** like Lovable (spelled "Loveable" in Quantic's summary), Replit, v0 and Bolt "are self-contained environments for developing and deploying simple web apps."
- **AI IDEs** such as Cursor, Windsurf and GitHub Copilot "integrate AI agents into IDEs, supporting development of large, complex projects."
- **Async agents** like Codex, Devin and Claude Code Web "are cloud-based AI tools that can independently make changes to a codebase."
- **CLI agents** like Claude Code, Codex CLI and Gemini CLI "work like async agents but can be invoked from the command line, enabling efficient workflows and automated actions."

Quantic's comparison table:

|                             | Prompt only | AI IDE | Async agent | CLI AI agent |
| --------------------------- | ----------- | ------ | ----------- | ------------ |
| Tech expertise required     | near zero   | some   | more        | most         |
| Dev productivity multiplied | least       | more   | most        | most         |

Note that the table rates async agents and CLI agents as **tied** for the most productivity. CLI agents are distinguished by requiring the most expertise.

The lesson's key terms also include **vibe coding**. In context it's associated with prompt-only tools: building software by describing what you want in natural language and accepting the generated result, with little or no reading or writing of code. The lesson also contrasted prompt-only tools with AI IDEs side by side.

### Analyzing the tradeoffs

| Category    | Best for                                                         | Strengths                                                                                         | Limitations                                                                                           |
| ----------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Prompt-only | Prototypes, simple web apps, non-programmers                     | Near-zero setup, hosting and deployment built in                                                  | Limited to simple apps inside the platform; least control; hard to maintain what you don't understand |
| AI IDE      | Day-to-day development of large, complex projects                | Sees your whole project; you review each change as it's made; familiar editor                     | Requires knowing how to code and use an IDE; you're in the loop for every step                        |
| Async agent | Well-defined tasks you can hand off (bug fixes, features, tests) | Works on its own in the cloud, possibly in parallel; you review the result                        | Needs clear task specs and good review skills; less immediate control                                 |
| CLI agent   | Power users, scripted and automated workflows                    | Same autonomy as async agents, plus terminal use, scripting and integration with existing tooling | Requires the most expertise (command line, Git, environments); powerful actions need guardrails       |

A tutor prompt asks when you'd choose an async agent over an IDE-based tool. From Quantic's descriptions: choose an async agent when the task is well defined and can be handed off to work on independently, so you don't need to supervise each step. Use an AI IDE when you want to work interactively, steering and reviewing changes as they happen.

> **Beyond the course:** "Vibe coding" was coined by Andrej Karpathy in early 2025 for coding where you "fully give in to the vibes" and accept AI output without reading it closely. It works well for throwaway prototypes and is risky for anything you must maintain or secure. As autonomy increases from left to right in the table, the earlier lessons matter more:
>
> - A clear SRS and architecture (Lesson 1.7) make good task specs for agents.
> - Tests (Lesson 1.5) let you check agent work automatically.
> - Git branches and diffs (Lesson 1.7) let you review and undo it.
> - Refactoring discipline (Lesson 1.6) keeps an AI-grown codebase maintainable.
>
> Practical guardrails for agents: run them on a branch or in a sandbox, limit which commands they can run without approval, keep secrets out of the repository, and review every diff before merging. Tool names and features in this space change quickly. The four _categories_ are the lasting idea.

### What the practice questions checked

- The general model of an AI-based engineering tool (front end, language model, code base, optional extras).
- The four categories (prompt-only, AI IDE, async agent, CLI agent), with example tools for each.
- How the categories compare on required expertise and productivity multiplication.
- What vibe coding is, and the tradeoffs between prompt-only tools and AI IDEs.
- When to choose an async agent over an IDE-based tool, and Git's role in managing a large codebase.

---

## Glossary

- **AI-based engineering tool**: A tool that connects a user, through a **front end**, to a **language model** and a **code base**. It can optionally add additional training, supporting data, user data and internet access.
- **AI IDE**: A tool that integrates AI agents into an IDE, "supporting development of large, complex projects" (e.g., Cursor, Windsurf, GitHub Copilot). Needs some expertise; multiplies productivity more than prompt-only tools.
- **Arrange / Act / Assert**: The three steps of running a test case: set up the inputs and anything else the function needs (arrange), run the function (act), check the output is what was expected (assert).
- **Asynchronous (async) agents**: "Cloud-based AI tools that can independently make changes to a codebase" (e.g., Codex, Devin, Claude Code Web). Need more expertise; multiply productivity the most.
- **Bugs**: Errors in computer programs.
- **ChatGPT**: "A user-friendly interface to the GPT advanced language model," which can write programs in response to prompts.
- **Command line interface (CLI) AI agents**: Tools that "work like async agents but can be invoked from the command line, enabling efficient workflows and automated actions" (e.g., Claude Code, Codex CLI, Gemini CLI). Need the most expertise; multiply productivity the most.
- **Compile-time error**: A bug where "the program has bad syntax and won't even start."
- **Custom instructions**: ChatGPT settings (under Personalization) that give information applying to all your prompts, e.g., "Write all code in Python." They only apply to new conversations.
- **Debugging**: The process of removing bugs.
- **Delimiters**: Markers, such as a line of three asterisks, that separate parts of a prompt (e.g., pasted code). Tell ChatGPT you've used them.
- **Generated knowledge strategy**: Having ChatGPT explain its approach before writing code, reviewing and correcting that approach, then having it follow the approach.
- **GPT**: The advanced language model that ChatGPT provides an interface to.
- **IDE (Integrated Development Environment)**: An intermediary containing text editors, debuggers and automation tools, used to write code and send it to the language's interpreter.
- **IDLE**: Integrated Development and Learning Environment, the beginner IDE that comes with Python and is used in the course.
- **Least-to-most (strategy)**: Build the basic core first, get it working, then add one feature or capability at a time until the app is complete, giving ChatGPT smaller problems.
- **Libraries**: "Pre-written code that perform specific tasks". Managed in Python with pip.
- **Logic error**: A bug where "the program runs to completion but doesn't give the correct result."
- **pip**: The tool for managing Python libraries on your computer.
- **Product requirements document (PRD)**: A requirements document used when planning large applications. The captured course material doesn't define it. Generally, it describes a product's purpose, users, goals and features from the product side.
- **Prompt**: The input a user gives ChatGPT. Here, the request describing the program to write.
- **Prompt-only AI software engineering tools**: "Self-contained environments for developing and deploying simple web apps" (e.g., Lovable, Replit, v0, Bolt). Need near-zero expertise; multiply productivity the least.
- **Question refinement**: Using ChatGPT to understand what it needs in a prompt, which shows what it considers critical information for the task.
- **Refactoring**: "Changing the underlying structure of code without changing what the code does." Done for performance, modernization, rehosting, maintainability, security (and readability).
- **Reset the context**: In a long conversation, summarizing where you are and including the current code, so old information doesn't distract ChatGPT.
- **Runtime error**: A bug where "the program starts but later crashes." It produces a traceback.
- **Software requirements specification (SRS)**: A document of "the functional and non-functional requirements of the system in sufficient detail for a model to develop code." Often the best place to start a large system.
- **System architecture**: Documentation of "a system's components and how they fit together," helping developers understand the design.
- **Test cases**: "Sets of predefined inputs with the result they should produce."
- **Tokens**: The units, representing parts of words, in which ChatGPT stores a conversation. On average about three tokens per two words.
- **Traceback**: A detailed description of a runtime error, giving the specific error and where it happened. Usually the best thing to give ChatGPT when debugging.
- **Unit testing**: Testing individual functions "to ensure they behave correctly across the range of their inputs."
- **User stories**: A requirements format used in planning large applications. The captured course material doesn't define it. Generally, short statements of the form "As a [user], I want [goal] so that [benefit]."
- **Version control systems (VCS)**: Systems that "help developers track code changes and collaborate without interfering with each other's work". Git is the most popular, and GitHub is built on it.
- **Vibe coding**: Associated in the course with prompt-only tools: building software by describing it in natural language and accepting the AI's output, with little direct work on the code. The captured material has no fuller definition.

---

## Where Quantic differs from other sources

- **`curseselection()` vs. `curselection()`.** The event-binding handout uses `curseselection()`. Tkinter's real method is `curselection()`, and it returns a tuple of indices. Use the correct spelling in real code.
- **"Compile-time error" in Python.** Quantic's three-way split (compile-time, runtime, logic) is the classic taxonomy from compiled languages. In Python, "compile-time" errors are `SyntaxError`/`IndentationError` raised when CPython compiles source to bytecode. For a module imported later, that can happen after the program has started. So "won't even start" is a simplification, though true for errors in the file you run. Also, a syntax error does show a traceback-like report, while Quantic links tracebacks specifically to runtime errors.
- **Logic errors "run to completion."** Some logic errors never finish (infinite loops), and some cause a crash much later than where the faulty logic is. The definition covers the typical case.
- **Unit-test example without assertions.** The course's first test example prints "good!" on success instead of asserting. Real test frameworks (`unittest`, `pytest`) depend on assertions so failures are recorded and reported.
- **Arrange/Act/Assert.** Quantic presents these steps as simply what testing involves. Elsewhere they're one named convention (AAA, credited to Bill Wake), with the equivalent Given/When/Then used in behavior-driven development.
- **Python on macOS.** The setup guide says Macs come with Python 2 and IDLE. Recent macOS versions (12.3 and later) no longer ship Python 2. You still need to install Python 3 from python.org (or another source), as Quantic says.
- **Version advice.** The course is pinned to Python 3.11. Newer 3.x versions run the course code fine in almost all cases. The "same first two numbers" rule is a good guide, since patch releases only fix bugs.
- **Tool categories are a teaching framework.** The four-way split and the expertise/productivity ratings are Quantic's simplification. Products change category over time (many IDE tools now offer background agents; many CLI agents also run in the cloud). "Loveable" in the summary is the product Lovable.
- **Token ratio.** Quantic's "two words ≈ three tokens" is a rule of thumb. The actual ratio depends on the tokenizer, the language, and especially code, which often uses more tokens per word.
- **SRS as an AI input.** Quantic defines an SRS as detailed enough "for a model to develop code." Traditional software engineering (e.g., ISO/IEC/IEEE 29148) defines it for human stakeholders, developers and testers. The content is similar but the audience differs.

---

## Further reading

### Python fundamentals and errors

- [Python Tutorial: Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html): The official explanation of syntax errors versus exceptions, reading error messages, and `try/except`.
- [traceback module documentation](https://docs.python.org/3/library/traceback.html): How Python formats and prints stack traces, useful for logging them yourself.
- [Python Packaging User Guide: Installing Packages](https://packaging.python.org/en/latest/tutorials/installing-packages/): The authoritative guide to pip, virtual environments and installing libraries correctly.

### Tkinter GUIs and event binding

- [tkinter documentation](https://docs.python.org/3/library/tkinter.html): The official reference for Python's built-in GUI toolkit.
- [TkDocs Tutorial: Tk Concepts](https://tkdocs.com/tutorial/concepts.html): A clear modern tutorial on widgets, geometry management and event handling.
- [Events and Binds in Tkinter (python-course.eu)](https://python-course.eu/tkinter/events-and-binds-in-tkinter.php): A focused explanation of `bind()` and event strings like `<Double-Button-1>`.

### Testing

- [unittest documentation](https://docs.python.org/3.8/library/unittest.html): The standard-library test framework, including assertions and the difference between failures and errors. Use the version selector for your Python version.
- [pytest: Get Started](https://docs.pytest.org/en/8.2.x/getting-started.html): The most popular third-party Python test framework, with plain `assert` statements.
- [3A: Arrange, Act, Assert (XP123)](https://xp123.com/3a-arrange-act-assert/): Bill Wake's short original write-up of the AAA pattern.
- [Arrange-Act-Assert: A Pattern for Writing Good Tests (Automation Panda)](https://automationpanda.com/2020/07/07/arrange-act-assert-a-pattern-for-writing-good-tests/): Practical guidance and examples of the pattern.

### Refactoring

- [Martin Fowler: articles tagged refactoring](https://martinfowler.com/tags/refactoring.html): The standard reference author on refactoring, with many essays and worked examples.
- [Update to refactoring.com (Martin Fowler)](https://martinfowler.com/articles/201811-update-refactoring-com.html): Introduces the online catalog of named refactorings that accompanies Fowler's book.

### Version control

- [Pro Git book](https://git-scm.com/book/en/v2): The free, official, comprehensive Git book, from basics to internals.
- [GitHub Docs: Hello World](https://docs.github.com/en/get-started/using-github/hello-world): GitHub's own short walkthrough of repositories, branches, commits and pull requests.

### Prompting

- [OpenAI: Prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering): OpenAI's official guidance on writing effective prompts for its models.
- [OpenAI Help: Prompt engineering best practices for ChatGPT](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices): Shorter, ChatGPT-focused tips that complement the course's template.
- [Least-to-Most Prompting Enables Complex Reasoning in Large Language Models](https://arxiv.org/abs/2205.10625): The research paper behind the least-to-most strategy.
- [Generated Knowledge Prompting for Commonsense Reasoning](https://arxiv.org/abs/2110.08387): The research paper behind the generated knowledge strategy.

### AI coding tools

- [Claude Code overview](https://code.claude.com/docs/en/overview): Official documentation for one of the CLI agents named in the course, a concrete picture of how CLI agents work.
- [anthropics/claude-code on GitHub](https://github.com/anthropics/claude-code): The project's repository, with installation notes and changelog.

---

_Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 8 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not._
