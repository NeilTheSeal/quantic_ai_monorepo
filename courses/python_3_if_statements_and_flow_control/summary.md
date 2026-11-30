# Python III: If Statements and Flow Control

## Overview

This course teaches you to write code that "branches depending upon certain conditions," and then to use `while` loops to repeat code for as long as a condition holds. It builds on Python I–II: data types, `input()`, string methods, lists and tuples, and `for` loops.

The course has two goals:

- Direct program flow with conditional branching using `if`, `elif`, and `else`.
- Go further with flow control using `while` loops.

There are eight lessons, and each one (except 1.2) ends with a coding challenge:

| Lesson | Topic | Main ideas |
| --- | --- | --- |
| 1.1 | Boolean Expressions and If Statements | Boolean expressions and values, comparison operators, `if` / `else` |
| 1.2 | Comparing Iterables | How Python orders strings, lists, and tuples |
| 1.3 | More Ways to Branch | `elif`, `and`, `or`, `not`, `in`, `not in`, ordering conditions |
| 1.4 | Combining If Statements and For Loops | `if` inside `for`, initializing variables, data cleaning |
| 1.5 | Intro to While Loops | `while`, exit conditions, infinite loops |
| 1.6 | More Ways to Exit a While Loop | flag variables, `while True:` / `break` |
| 1.7 | The Continue Statement | `continue`, and `break`/`continue` compared with `if`/`elif`/`else` |
| 1.8 | Write a Program: Number Guessing Game | Planning and building a full program, plus extensions |

The lessons use IDLE. Each lesson asks you to make a numbered folder (for example *01_boolean_expressions_and_if_statements*) and new `.py` files in it.

---

## Lesson 1.1: Boolean Expressions and If Statements

**Lesson goals:** Use `if`/`else` syntax to control the flow of a program. Write Boolean expressions that evaluate existing conditions and drive branching decisions.

### The scenario: a health-app screening question

You are coding a health app. An opening screening question asks for the user's LDL ("bad" cholesterol) level, and the answer decides what Python does next.

```python
level = int(input("LDL level? "))

if level >= 100:
    print("More tests advised.")

print("Next: blood pressure.")
```

The first line takes user input, **converts it to an integer**, and assigns the result to `level`. Quantic's reminder: "User input always comes in as a string. If we need to do any kind of math with our data, we use `int()` or `float()` to convert to a numeric type." The variable is the name on the left side of the assignment.

Tracing the code with different inputs:

| Input | Output |
| --- | --- |
| 107 | `More tests advised.` then `Next: blood pressure.` |
| 90 | `Next: blood pressure.` only |
| 100 | `More tests advised.` then `Next: blood pressure.`, because of the `=` in `>=` |

### Boolean expressions and Boolean values

The expression `level >= 100` is a **Boolean expression**: "an expression that Python can evaluate as true or false." The course summary words it as "a statement that evaluates to a Boolean value `True` or `False`." The name comes from the Boolean logic developed by the 19th-century mathematician George Boole.

The result of a Boolean expression is a new data type, the **Boolean value**. This "simple but important type can only take on the two values `True` and `False`."

In the shell, arithmetic and Boolean expressions both evaluate to a value:

```python
>>> 1 + 2
3
>>> 1 > 2
False
```

### Comparison operators

`>=` is a **comparison operator**. A comparison operator "compares the values on either side of it and decides the nature of their relationship."

| Operator | Meaning |
| --- | --- |
| `<` | less than |
| `>` | greater than |
| `<=` | less than or equal to |
| `>=` | greater than or equal to |
| `==` | equal to |
| `!=` | not equal to |

`<=` and `>=` are each two symbols that together form *one* operator. These are different from:

- arithmetic operators: `+`, `-`, `*`, `/`
- `%` (modulo) and `//` (integer division), which are useful but are not comparisons.

### `=` versus `==`

You can't test equality with `=`, because "that symbol's already reserved for variable assignment." Python's equality comparison operator is the double equals sign `==`, and `!=` means *not equal to*.

```python
>>> level = 110       # variable assignment: no output, sets level
>>> level > 100       # Boolean expression: outputs True
True
>>> level == 108
False
>>> level != 108
True
```

| `level = 110` | `level > 100` |
| --- | --- |
| is a variable assignment | is a Boolean expression |
| `=` is the *assignment operator*, not a comparison operator | contains a comparison operator |
| has no output | results in a Boolean value |
| sets the value of `level` | doesn't change `level` |

```python
>>> x = 5      # assigns 5 to x; no output
>>> x == 7     # tests whether x equals 7; outputs False
False
```

If you run `x == 7` before `x` has been assigned, Python throws an error. `x` "can't be *compared* to anything because it doesn't yet have a value."

### Python's comparison quirks

With `name = "Kermit"` and `number = 1`:

| Expression | Result | Why (Quantic's feedback) |
| --- | --- | --- |
| `name == "Kermit"` | `True` | Boolean expressions work with strings as well as numbers. |
| `name == "KERMIT"` | `False` | Comparison operators are **case-sensitive**. |
| `name.upper() == "KERMIT"` | `True` | Methods can solve the case-sensitivity problem. |
| `name > "Fozzie"` | `True` | Python compares strings in alphabetical order, with a caveat (Lesson 1.2). |
| `name < "Miss Piggy"` | `True` | Same reason. |
| `number != (3 - 2)` | `False` | It simplifies to "`number` is not equal to 1," which is false. |
| `number == 1.0` | `True` | When an integer meets a float in a Boolean expression, Python converts the integer to a float. |
| `name > number` | `TypeError` | "Python can't compare strings and numbers." |
| `0.3 + 0.3 + 0.3 == 0.9` | `False` | The computer gets `0.8999999999999999`. "Remember to *not* use `==` with floats." |

The summary puts it this way: comparisons are case-sensitive, and "they can be used to compare integers to floats, but not numbers to strings."

> **Beyond the course:** Why does `0.3 + 0.3 + 0.3` miss `0.9`? Floats are stored in binary, and 0.3 has no exact binary form, just as 1/3 has no exact decimal form. Each `0.3` is stored as the nearest representable value, and the small errors add up. The standard fix is to compare with a tolerance:
>
> ```python
> import math
> math.isclose(0.3 + 0.3 + 0.3, 0.9)   # True
> ```
>
> For money, where you need exact decimal arithmetic, use the `decimal` module.

> **Beyond the course:** Only the *ordering* operators (`<`, `>`, `<=`, `>=`) raise `TypeError` for a string against a number. `==` and `!=` work between any two types and return `False`/`True`, so `"1" == 1` is `False` with no error. That causes a common silent bug: comparing raw `input()` text to a number with `==` is always `False`, and nothing warns you.

### The `if` statement

An **if statement** "allows a program to branch based on various conditions." The summary calls it "another flow control structure that tells a program to branch based on varying conditions." The syntax:

```text
if Boolean expression:
    code block
```

In the LDL code, the Boolean expression is `level >= 100`, and the code block is just the indented `print("More tests advised.")`.

How Python handles an `if`:

1. When Python sees an `if`, it immediately **evaluates the Boolean expression**.
2. If the expression is `True`, Python **executes the indented code block**.
3. If it is `False`, Python **ignores the indented block and moves on**. It "just skips over the code block as if it didn't even exist."

### Colons and indentation

"As with `for` loops, the colon and indentation are required elements. The indents tell Python what's part of the `if` block." A blank line after an `if` block helps readability but "doesn't affect the code's function."

```python
age = 52

if age >= 50:
    print("Bone density test advised.")   # line 4
    print("Consult a doctor.")            # line 5
print("Ensure adequate calcium intake.")  # line 6
```

With `age = 52`, lines 4, 5, and 6 run. With `age = 35`, only line 6 runs.

```python
vitamin_d_lvl = 37

if vitamin_d_lvl <= 30:
    print("Low vitamin D level.")   # line 4
    print("Consult a doctor.")      # line 5

    print("D builds strong bones.") # line 7: still indented, so still in the block
```

With 37, no line after line 3 runs: "All lines after 3 are indented, so they're all part of the `if` block despite the blank line." With 25, lines 4, 5, and 7 all run.

### `else`

**else** "gives Python an action to take if the Boolean expression in the if statement evaluates to `False`."

```python
level = 80

if level >= 100:
    print("More tests advised.")
else:
    print("Healthy LDL level!")

print("Next: blood pressure.")
```

The flowchart for `if` / `else`: **evaluate Boolean expression**. If `True`, **execute the `if` block**. If `False`, **execute the `else` block**. Both paths then **continue with program**.

With only an `if` block, the block may or may not run. With an `else` block, Python executes **exactly one** of the two blocks.

```python
print("Relatives with heart disease?")
relatives = input("Answer yes or no: ")

if relatives == "yes":
    print("Risk factor elevated.")
    risk = "elevated"
else:
    print("Okay, great.")
    risk = "low"
```

Common errors: `if relatives = "yes":` uses assignment instead of comparison, and leaving off the colon breaks the syntax. `otherwise:` is not a keyword. Note that "the `else` block is run when the user input is *anything* but exactly `yes`." Later lessons deal with this.

> **Beyond the course:** Python's `if` needs no parentheses around the condition and no braces around the block, unlike C, Java, or JavaScript. Indentation *is* the syntax. An `if` condition also doesn't have to be a literal Boolean. Python tests the "truthiness" of any object: `0`, `0.0`, `""`, `[]`, `()`, `{}`, and `None` count as false, and most other values count as true. So `if items:` means "if the list is non-empty." Two more tools you'll meet: the conditional expression `status = "high" if level >= 100 else "ok"`, which picks a value inline, and `pass`, a placeholder for a block that should do nothing.

### Coding Challenge I: shipping cost (*cc_shipping.py*)

1. Define `order_cost` with any value.
2. Write an `if` / `else` block. If `order_cost` is $50 or more, set `shipping_cost` to 0 and print "Free shipping!" Otherwise, set `shipping_cost` to 10% of `order_cost`.
3. After the `if` block, define `total_cost` as the sum of the two costs, and print it.
4. Run the program with several values.

Quantic's sample answer:

```python
order_cost = 27.85

if order_cost >= 50:
    shipping_cost = 0
    print("Free shipping!")

else:
    shipping_cost = order_cost * 0.10

total_cost = order_cost + shipping_cost

print(f"Your total is ${round(total_cost,2)}.")
```

Quantic notes that you could also use `input()` to enter the order cost.

**Pro tip:** You can run `if` and `for` blocks in the shell. IDLE indents automatically after the colon, and pressing *enter* twice runs the block.

```python
>>> x = 5
>>> if x > 0:
        print("Yay!")

Yay!
```

### What the practice questions checked

- That `input()` returns a string, so you convert with `int()`/`float()`.
- Predicting output at, above, and below the `>=` boundary (100 is included).
- Listing the comparison operators and telling them apart from arithmetic, modulo, and `//`.
- Telling assignment (`=`, no output, sets a value) from comparison (`==`, returns a Boolean).
- The quirks: case sensitivity, `.upper()`, string ordering, int/float equality, `TypeError` for string-vs-number ordering, and float `==` failures.
- Which lines run, judged by indentation, including an indented line after a blank line.
- That `else` guarantees exactly one block runs. Syntax errors from a missing colon or `=` in place of `==`.

---

## Lesson 1.2: Comparing Iterables

**Lesson goal:** Analyze how Python compares lists, tuples, and strings.

### Strings are compared element by element

"Python compares strings element by element until it finds a difference. It then compares those characters and returns a Boolean value."

To compare `"Kermie"` with `"Kermit"`, Python checks `K` against `K`. They are equal, so it moves on, and keeps going through `e`, `r`, `m`, `i`. At the first difference, `e` against `t`, that one character pair decides the result: `"Kermie" < "Kermit"`.

"If two strings are the same, but one is longer, the longer string is considered greater than the shorter one." So `"Kerm" < "Kermit"`.

### Alphabetical order, Python style

The "caveat" from Lesson 1.1 is that Python's alphabetical order is not a dictionary's. Characters are ranked in this order:

| Rank | Group | Characters |
| --- | --- | --- |
| 1 | Space | (space) |
| 2 | Punctuation | `!"#$%&'()*,-./` |
| 3 | Numbers | `0-9` |
| 4 | More punctuation | `:;<=>?@` |
| 5 | Uppercase letters | `A-Z` |
| 6 | More punctuation | ``[\]^_` `` |
| 7 | Lowercase letters | `a-z` |
| 8 | Remaining punctuation | `{ | }~` |

The key consequence is that **every uppercase letter sorts before every lowercase letter**. So `"Dog" > "cat"` is `False`, because `D` comes before `c`.

### Lists and tuples

"List and tuple comparison works the same way." Elements are compared position by position until two differ:

```python
[1, 2, 4, 6, 8] < [1, 2, 4, 7]   # True: 1==1, 2==2, 4==4, then 6 < 7
```

The first list is longer, but that doesn't matter. Length only decides the result when one sequence is a prefix of the other.

"Mixing data types in lists and tuples is okay as long as Python isn't directly comparing those different data types."

```python
[1, "a"] < [2, "b"]   # True: decided at 1 vs 2, so "a" and "b" are never compared with numbers
[1, "a"] < [1, 2]     # TypeError: 1 == 1, so Python must compare "a" with 2
```

> **Beyond the course:** This is called **lexicographic ordering**. Python's "alphabetical order" chart is really the order of Unicode code points, which match ASCII for these characters. `ord()` shows a character's number: `ord(" ")` is 32, `ord("A")` is 65, `ord("a")` is 97. Every ASCII character from 32 to 126 falls in one of the chart's groups. (The chart's first punctuation row leaves out `+`, which sits between `*` and `,`.) Accented and non-Latin letters have higher code points, so `"é" > "z"`. For human-friendly sorting, use a key such as `sorted(words, key=str.casefold)`. `casefold()` is a stronger version of `lower()` meant for caseless comparison, and it handles cases like the German `ß`.

### Coding Challenge II: caseless order (*cc_caseless_order.py*)

Get around Python's case sensitivity and compare two user-entered strings in standard alphabetical order. Expected results: `"Dog"` is greater than `"cat"`, and `"kermit"` is not greater than `"Miss Piggy"`.

Quantic's sample answer:

```python
str1 = input("Enter the first string: ")
str2 = input("Enter the second string: ")

if str1.upper() > str2.upper():
    print(f"'{str1}' is greater than '{str2}'.")
else:
    print(f"'{str1}' is not greater than than '{str2}'.")
```

Converting both strings to the same case before comparing removes the uppercase-before-lowercase effect. The comparison uses the converted copies, but the message prints the originals.

### What the practice questions checked

The lesson's slides are visual walk-throughs, and the tutor review prompts focus on:

- How an `if` statement decides which block to run.
- How Python compares two lists of different lengths: element by element, with length deciding only when one is a prefix of the other.
- How Python compares lists with mixed data types: allowed unless a differing pair has incompatible types.

---

## Lesson 1.3: More Ways to Branch

**Lesson goals:** Branch to many possible outcomes with `elif`. Write Boolean expressions that test more than one condition at a time. Use a Boolean expression that checks whether an element is a member of a string, list, or tuple.

### `elif`

The car-rental company InRoads sets its policy by age: 25 and up has no restrictions, 21–25 must buy extra insurance, and under 21 can't rent. `if` / `else` gives two outcomes, but this needs three.

```python
age = int(input("Your age: "))

if age >= 25:
    print("No restrictions.")
elif age >= 21:
    print("Add insurance.")
else:
    print("No rental.")
```

**elif** is "a mashup of the words `else` and `if`." It "can be incorporated into `if` blocks to add extra branching." Unlike `for` loops, "`if` structures don't circle back to prior code."

Test inputs: 36 gives `No restrictions.` and 21 gives `Add insurance.` (which requires `>=`, not `>`). 220 gives `No restrictions.`, because "Python doesn't know that you probably don't have a 220-year-old customer." −2 gives `No rental.`

**Critical syntax elements:**

- Indentation.
- The colon at the end of every `if`, `elif`, and `else` line.
- The order: `if` starts the structure, then any `elif` blocks, and `else` comes last. "Statements must be arranged in `if`/`elif`/`else` order."

There is no rule that each block must contain a `print()`. A block can hold any actions.

**Flowchart:** Python evaluates the `if` expression. If it is `True`, the `if` block ("No restrictions.") runs. If it is `False`, Python moves to the `elif` and evaluates its expression: `True` runs the `elif` block ("Add insurance."), and `False` runs the `else` block ("No rental."). After any one block runs, Python **continues with the program**. It does not loop back.

### Many `elif`s, and only the first true one runs

You can use as many `elif` blocks as you like. "No matter how many blocks there are, as soon as a condition is `True`, Python executes that block and skips the others."

```python
if age >= 25:
    print("No restrictions.")
elif age >= 21:
    print("Add insurance.")
elif age >= 18:
    print("Co-signer needed.")
elif age >= 16:
    print("Bike rental allowed.")
else:
    print("No rental.")
```

With `age = 22`, Python evaluates only the first two expressions. `age >= 25` is `False` and `age >= 21` is `True`, so that block runs and the rest are ignored.

### `elif` versus `else`, and when to leave out `else`

- An `elif` block runs if its expression is evaluated and comes out **`True`**.
- An `else` block has **no Boolean expression**. It runs when all other expressions are **`False`**.

"Because of this, sometimes it's best not to include an `else` block." Here is a balloon-popping game:

| Scoring rules | Correct structure |
| --- | --- |
| Red +5, blue +10, any other color: no action | `if` / `elif`, with no `else` |
| Blue +50, any other color +10 | `if` / `else` |
| Yellow +5, green +10, orange +15, other: no action | `if` / `elif` / `elif` |

```python
# Rule set 1
if balloon == "red":
    score += 5
elif balloon == "blue":
    score += 10
```

Mistakes from the feedback:

- Adding `else: score = score` is unnecessary. "We don't need to remind Python that the score doesn't change."
- An `if`/`else` for rule set 1 would wrongly give 10 points to every non-red color.
- A bare `elif:` with no condition gives a `SyntaxError`. "Like `if`, `elif` must be followed by a Boolean expression."
- Don't use `elif` when there's no further condition to test.
- In rule set 3, the last block must check for orange, so it can't be an `else`.

### Order conditions from most restrictive to least restrictive

A **logical error** is code that will "run but won't do what we intended." Order matters:

```python
if age >= 21:
    print("Add insurance.")
elif age >= 25:
    print("No restrictions")
else:
    print("No rental.")
```

Ages 18 and 23 get the right response. Age 30 does not: `age >= 21` is `True`, so Python tells the user to add insurance "without ever evaluating the `age >= 25` expression."

The rule: "We can avoid logical errors like this by putting our conditions in order from **most restrictive to least restrictive**."

```python
# Works: with <, the most restrictive condition is age < 21
if age < 21:
    print("No rental.")
elif age < 25:
    print("Add insurance.")
else:
    print("No restrictions.")
```

```python
# Logical error: anything under 400 is caught by the first block
if miles <= 400:
    print("$30 fee.")
elif miles <= 200:       # never reached
    print("No fee.")
else:
    print("$75 fee.")
```

In the mileage code, even a 10-mile driver is charged the $30 fee.

### Boolean operators: `and`, `or`, `not`

New policy: rent only to drivers who are 25 or older *and* have a valid license.

```python
age = int(input("Your age: "))

print("Driver's license?")
driv_lic = input("YES/NO: ")

if age >= 25 and driv_lic == "YES":
    print("Thanks for renting!")
else:
    print("Conditions not met.")
```

`age > 25` would reject customers who are exactly 25. The last branch is `else` because there are no more conditions to test.

"In an `if` statement, Python treats everything between `if` and the colon as one big Boolean expression—thus `and` is known as a **Boolean operator**." The summary says a Boolean operator "combines multiple Boolean expressions into one larger Boolean expression."

- **`and`**: "both parts of the expression must evaluate to `True` in order for the entire expression to be `True`."
- **`or`**: "if either one or both of the expressions evaluates to `True`, the whole expression is `True`."
- **`not`**: "You can put `not` in front of any Boolean expression to negate it." It "flips the truth value of the expression."

| `age`, `driv_lic` | `age >= 25` | `driv_lic == "YES"` | `and` result |
| --- | --- | --- | --- |
| 25, `"YES"` | True | True | True |
| 24, `"NO"` | False | False | False |
| 41, `"NO"` | True | False | False |

Python is case-sensitive, so `driv_lic = "yes"` would make `driv_lic == "YES"` `False`.

| Code | Result |
| --- | --- |
| `loyalty_card == "YES" or age >= 65` with `"YES"`, 62 | True (True or False) |
| `passengers > 5 or bags > 4` with 6, 7 | True (True or True) |
| `navi == "YES" or child_seat == "YES"` with `"NO"`, `"NO"` | False. "Only when both expressions are `False`" is an `or` false. |

Python evaluates arithmetic, comparison, and Boolean operators in a set order of precedence. Quantic doesn't go into detail and points to a precedence table.

> **Beyond the course:** The precedence order runs: arithmetic first, then comparisons (including `in`, `not in`, `is`), then `not`, then `and`, then `or`. So `a or b and c` means `a or (b and c)`. Use parentheses whenever the meaning isn't obvious.
>
> `and` and `or` also **short-circuit**. `and` stops at the first false part, and `or` stops at the first true part. That lets you guard an expression: `if count != 0 and total / count > 5:` never divides by zero.
>
> A classic beginner bug is `if color == "red" or "blue":`. Python reads it as `(color == "red") or "blue"`, and the non-empty string `"blue"` is truthy, so the condition is always true. Write `color == "red" or color == "blue"`, or better, `color in ("red", "blue")`.
>
> De Morgan's laws help when you negate compound conditions: `not (a and b)` equals `(not a) or (not b)`, and `not (a or b)` equals `(not a) and (not b)`.

### Membership: `in` and `not in`

"The membership operator **in** creates a Boolean expression that evaluates to `True` if a given element is a member of a specified string, list, or tuple." It also works with dictionaries and sets, which come later.

```text
if element in string/list/tuple:
    code block
```

```python
availables = ["Kia", "Ford", "Opel"]

requested = "Ferarri"

if requested in availables:
    print(f"{requested} selected.")
else:
    print(f"{requested} unavailable.")
```

The `if` line tests whether the requested car **is a member of the list `availables`**. It is not, so `requested in availables` is `False` and the `else` message prints. (The f-string inserts the variable's value, not the word "requested.")

With a string, `in` tests for a substring. Making both sides lowercase corrects for capitalization differences:

```python
tweet = "I love inRoads!"
brand = "InRoads"

if brand.lower() in tweet.lower():
    print("Flag for review")
```

A tweet about the competitor `EvilCar` produces no output.

**not in** is the negative counterpart. It "returns `True` if an element isn't in a list or string."

```python
styles = ["SUV", "car", "van"]
request = input("Style? ")

if request not in styles:
    print("Sorry, not available.")
```

`convertible` makes `request not in styles` `True`, and `van` makes it `False`.

You can combine these operators:

```python
styles = ["SUV", "car", "van"]
request = input("Style? ")
if request in styles and age >= 25:
    print("You are good to go!")
```

### Coding Challenge III: blood pressure (*cc_blood_pressure.py*)

A chart plots systolic (top number, 70–190) against diastolic (bottom number, 40–100) and divides readings into four regions:

- **Low:** systolic up to 90 *and* diastolic up to 60.
- **Ideal:** systolic up to 120 and diastolic up to 80, and not Low.
- **Pre-high:** systolic up to 140 and diastolic up to 90, and not in the lower regions.
- **High:** systolic above 140 *or* diastolic above 90.

Define `sys` and `dia`, set directly or read with `input()` and converted to `int`, and write an `if` / `elif` / `else` block. Quantic's notes: four outcomes need at least four blocks, you can use `or` or `and`, think carefully about the order of the conditions, and test widely.

Quantic's sample answer:

```python
sys = int(input("Sys: "))
dia = int(input("Dia: "))

if sys > 140 or dia > 90:
    print("High blood pressure.")

elif sys > 120 or dia > 80:
    print("Pre-high blood pressure.")

elif sys > 90 or dia > 60:
    print("Ideal blood pressure.")

else:
    print("Low blood pressure.")
```

This is "just one method." Another starts from the bottom with `if sys < 90 or dia < 60:`. Test every region of the chart. For example, readings of 80/50, 80/70, 80/85, and 80/95 cover the bottom four regions.

> **Beyond the course:** The sample works because each `or` test catches "either number is past this threshold." Checking the most severe category first means each later `elif` only sees readings already known to be below the higher thresholds. That is the most-restrictive-first rule applied from the top down. (Real clinical categories differ. This chart is a simplified teaching example.)

**Pro tip:** You can assign a Boolean expression to a variable.

```python
ans = 42 == 6*9
```

Python evaluates `6*9` to `54`, compares `42` with `54` to get `False`, and assigns `False` to `ans`.

### What the practice questions checked

- That `elif` = `else` + `if`, and that it adds branching but doesn't loop.
- Tracing age inputs, including invalid ones (220, −2) that Python accepts without complaint.
- Required syntax: indentation, colons, and the `if`/`elif`/`else` order.
- That only the first true condition's block runs, and which expressions get evaluated at all.
- When to leave out `else`. That `elif` always needs a condition and `else` never has one.
- Spotting logical errors from badly ordered conditions. Most restrictive first.
- Evaluating `and`/`or` expressions part by part and as a whole. Case sensitivity in string tests.
- Using `in`/`not in` with lists and strings, plus `.lower()` for caseless substring search.
- Matching the terms `elif`, `else`, `in`, `and`, `or` to their descriptions.

---

## Lesson 1.4: Combining If Statements and For Loops

**Lesson goals:** Build `if` structures into `for` loops to repeat tasks for multiple elements. Use `if`/`for` combinations to perform data cleaning.

"Together, `for` loops and `if` statements make a powerful partnership." Combined, they let you "test conditions for each element in an iterable object."

### Example: counting vowels

Character frequency analysis is common in text mining, fraud detection, and cryptography. Quantic suggests planning the steps before writing code:

1. Initialize a vowel count of 0.
2. Look at each character in the string. This needs a `for` loop.
3. Test whether the character is a vowel. This needs an `if`.
4. When it is, add 1 to the vowel count.

To **initialize** a variable is to assign it a starting value. "In branching and looping structures, we often have to initialize a variable at the top of the code so that it can be used in the loop or branch."

```python
message = "Who's a good boy?"
vowels = 0

for char in message:
    if char.lower() in "aeiou":
        vowels += 1

print(f"Vowels: {vowels}")
```

Points from the practice questions:

- `for char in message:` is right. `for message in char:` has the variables backwards, and `for each char:` isn't valid Python.
- The body of a `for` loop must be indented, even when it's an `if` statement. `if char in "vowel":` is a logical error: it tests membership in the string "vowel".
- `vowels += 1` uses the **augmented assignment operator**: "take the value of `vowels`, add 1, and reassign the resulting value back to `vowels`." `= 0 + 1` would reset the count to 1 every time.
- `vowels += 1` has a **double indent**: one for the `for`, one for the `if`. That's **eight spaces**, because PEP 8 suggests four spaces per indent. Technically any consistent number works, and IDLE tracks indentation for you.
- There's no action when the expression is `False`, so you **don't need `elif` or `else`**.
- The summary `print` is not indented, so it runs once after the loop.

Results: `Who's a good boy?` has 5 vowels, `You are!` 4, `Beef or chicken?` 5, `Woof once for beef` 7.

### Indentation decides structure

"Indenting drives the behavior of a program by associating statements (or groups of statements) with particular code structures."

```python
ages = [20, 17, 56, 31]

for age in ages:
    if age >= 18:
        print("You should vote!")
    else:
        print("Can't vote yet.")
    print("Voting is awesome!")
print("Three cheers for democracy!")
```

- Line 8 (`Voting is awesome!`) is part of the `for` loop but not the `if`/`else` structure.
- Line 9 is part of neither. "It's a whole new part of the program."

| Line printed | Times |
| --- | --- |
| `You should vote!` | 3 (once per age ≥ 18) |
| `Can't vote yet.` | 1 |
| `Voting is awesome!` | 4 (once per element) |
| `Three cheers for democracy!` | 1 |

### Data cleaning with `for` + `if`

Finding and fixing data errors is called *data cleaning*. Most large datasets contain typos, missing data, or corruption.

**Scenario:** 500 people measured their resting pulse for 15 seconds. A normal rate is 60–100 bpm, which is 15–25 beats per 15 seconds. For each rate:

1. Test whether it is between 15 and 25.
2. If yes, multiply it by 4 to get beats per minute.
3. If no, replace it with NA.

Throwing out invalid data is one option. Others include replacing bad values with an average or a value from regression.

```python
rates = [17, 21, 180, 24]
conv_rates = []
for rate in rates:
    if rate >= 15 and rate <= 25:
        conv_rates.append(rate * 4)
    else:
        conv_rates.append("NA")

print(conv_rates)
```

Output: `[68, 84, 'NA', 96]`

Points from the practice questions:

- `conv_rates = []` (or `list()`) makes an empty list. `()` makes an empty tuple, which is immutable and can't be added to.
- Iterate directly with `for rate in rates:`. Using `for i in range(len(rates)):` with indexing is "inefficient (and unPythonic!)."
- The range test needs `and`. With `rate >= 15 or rate <= 25`, a value like 1000 would pass. `rate <= 15 and rate >= 25` can never be true.
- `.append(` adds to a list, not `.add(` or `.extend(`, and multiplication is `rate * 4`, not `rate ** 4`, `4rate`, or `rate x 4`.
- In practice you would also document any changes made to the data.

The course summary writes the same test as a range membership check:

```python
rates = [17, 21, 180, 24]
conv_rates = []
for rate in rates:
    if rate in range(15, 26):
        conv_rates.append(rate * 4)
    else:
        conv_rates.append("NA")
print(conv_rates)
```

> **Beyond the course:** `rate in range(15, 26)` only works for **integers**. A range contains whole numbers, so `17.5 in range(15, 26)` is `False`, even though 17.5 is within bounds. For floats, use `15 <= rate <= 25`. For the same reason, the summary's version uses 26 as the stop value, since `range` excludes its end.

### Reading `for`/`if` code

```python
for i in range(10):
    if i % 2 == 0:
        print(i)        # prints 0, 2, 4, 6, 8
    print("Spam")       # in the for, not the if: printed 10 times
```

- `range(10)` gives 0–9. `i % 2 == 0` tests divisibility by 2: the remainder of `i` divided by 2 is 0.
- If `print("Spam")` were indented into the `if` block, it would print 5 times, not once. To print it once, you would *dedent* it outside the loop.
- In the code below, `print("odd")` is outside the loop and prints once, at the end:

```python
for i in range(10):
    if i % 2 == 0:
        print(i)
print("odd")
```

### Coding Challenge IV: FizzBuzz (*cc_fizzbuzz.py*)

Print 1 to 100, but print `Fizz` for multiples of 3, `Buzz` for multiples of 5, and `FizzBuzz` for multiples of both. FizzBuzz began as a counting game and is now a common beginner exercise. Hints: picture the output first, use `%`, and revise until it works.

Quantic's sample answer:

```python
for i in range(1, 101):

    if i % 5 == 0 and i % 3 == 0:
        print("FizzBuzz")

    elif i % 3 == 0:
        print("Fizz")

    elif i % 5 == 0:
        print("Buzz")

    else:
        print(i)
```

"The instruction to print `FizzBuzz` must come *before* the `Fizz` and `Buzz` instructions, otherwise `Fizz` and `Buzz` will override `FizzBuzz`." This is the most-restrictive-first rule again.

**Pro tip: chained comparisons.** Python lets you write

```python
if 15 <= rate <= 25:
```

"It's more succinct and more expressive!" Quantic taught the `x <= max and x >= min` form first because only a few languages support chaining.

> **Beyond the course:** `a < b < c` means `a < b and b < c`, with `b` evaluated only once. Simple filter-and-transform loops like the pulse example are often written as a list comprehension with a conditional expression:
>
> ```python
> conv_rates = [rate * 4 if 15 <= rate <= 25 else "NA" for rate in rates]
> vowels = sum(1 for char in message if char.lower() in "aeiou")
> ```
>
> Learn the explicit loop first. Comprehensions are shorthand for the same logic. (Note that mixing numbers and `"NA"` strings in one list makes later math harder. Data libraries use `None` or NaN for missing values.)

### What the practice questions checked

- Planning steps, and initializing a counter before a loop.
- Correct `for`/`if` nesting and indentation (eight spaces for a double indent, four per level under PEP 8).
- `+=` versus resetting a variable. Leaving out `else` when nothing happens on `False`.
- Counting how many times each line prints, based on indentation.
- Data cleaning: `[]` versus `()`, iterating directly instead of by index, `and` versus `or` in range checks, and `.append()`.
- Order of FizzBuzz conditions. Chained comparisons.

---

## Lesson 1.5: Intro to While Loops

**Lesson goals:** Implement a loop that repeats a code block until given conditions are met. Create exit conditions for a `while` loop.

`for` loops repeat a set number of times. "However, we don't always know exactly how many times a loop should repeat". For example, the user might decide when to stop.

### The `while` loop

```python
n = 10
i = 1

while i <= n:
    print(i)
    i += 1
```

This prints 1 through 10. If you change `n`, it prints every number from 1 up to that value.

A **while loop** "repeats a code block as long as its Boolean expression evaluates to `True`."

```text
while Boolean expression:
    code block
```

**Flowchart:** **evaluate Boolean expression**. If `True`, **execute the `while` code block**, then loop back to the `while` line and evaluate again. If `False`, **continue with program**. Python exits the *loop*, not the program.

Tracing the counter: the expression is `i <= n`. It starts `True` (1 ≤ 10), and Python prints `i` and *then* adds 1. This repeats until **`i` reaches 11**. Because of `<=`, it doesn't stop at 10.

### Exit conditions and the first infinite loop

```python
answer = ""

while answer != "n":
    print("Hooray!")
    answrr = input("Again? y/n: ")   # typo on purpose

print("Thanks for playing!")
```

This never stops. The input goes into `answrr`, so `answer` never changes. "Even the smallest typo can lead to code that never stops running." To stop a runaway program, press **Ctrl-C** (Windows) or **Control-C** (Mac), or close the shell window. Fix the typo to `answer`, and the block repeats until you type `n`.

- The expression tests whether `answer` **is not equal to `"n"`**.
- For Python to evaluate it, `answer` **must already be defined**. Comment out the first line and you get an error.
- So you initialize `answer` as **an empty string**, "a nice, simple way to initialize a variable that doesn't need to have a specific meaning yet." Quantic says it will show a more Pythonic way later. Quantic also notes that it's fine to write the loop first and then work out which variables need defining.

Negations can be confusing. `answer != "n"` is `True` for `"y"`, `"N"` (case-sensitive), `""`, and `"q"`. It is `False` only for `"n"`. Starting with `""` guarantees the loop runs the first time.

**Steps Python takes:** (1) initialize `answer`, (2) evaluate the Boolean expression, (3) print `Hooray!`, (4) ask for input, (5) store it in `answer`, (6) loop back to the `while` line. Back at the top, `y` repeats the loop, `n` exits it, and anything else, such as `z`, also repeats it. Python doesn't throw an error or re-prompt. It just evaluates the expression.

The `while` syntax matches `for` and `if`: a colon, and indentation for the block. "The extra complication in a `while` loop, though, is that we need **exit conditions**: ways for the loop to end." The summary adds: "These can be based on user input or changing conditions in the code."

```python
points = 0
response = "y"

while response == "y":
    points += 1
    print("You got a point!")
    print(f"Point total: {points}")
    response = input("Play again? y/n: ")
```

The exit condition is that the **user enters anything but `y`**. Entering `n` exits, but it isn't the *only* way out.

```python
secret_words = ["spam", "eggs"]
guess = ""
print("Guess a secret word to quit!")

while guess not in secret_words:
    guess = input("Take a guess! ")
    if guess in secret_words:
        print("Brilliant!")
    else:
        print("WRONG!")
```

The exit condition is that the **user enters `spam` or `eggs`**. One is enough. Typing `exit` doesn't end the loop.

### Exits driven by changing conditions

A liquid is heated to 110 °C, cools by 2% per minute, and moves to the next phase at 30 °C. The factory wants the expected temperature printed for each minute.

```python
mins = 0
temp = 110

while temp >= 30:
    mins += 1
    temp *= 0.98
    print(f"{mins} min:")
    print(f"{temp} C")
```

- `mins += 1` is the same as `mins = mins + 1`. `mins = 1` would reset it every pass.
- `temp *= 0.98` cools by 2%, because what remains is 98%. `*=` works like `+=`, and augmented assignment works with all four arithmetic operators. `temp *= 0.02` would drop 100° to 2° in one minute.
- The f-strings insert the values. `mins + "min:"` fails because you can't concatenate a number with a string, and leaving off the `f` prints the braces literally.

The liquid drops below 30 °C after **65** minutes. (Quantic's extra-credit task is to round to two decimal places.)

**Make sure exit conditions are reachable.** The line `temp *= 0.98` is what eventually makes `temp >= 30` false.

### Infinite loops

"Python will gladly loop forever if exit conditions aren't met." An **infinite loop** is a loop that never ends. The summary defines it as "code that Python never stops executing," created when "you accidentally write exit conditions that aren't reachable."

| Edit to the cooling code | Infinite? | Why |
| --- | --- | --- |
| Delete `mins += 1` | No | `temp` still falls, so the loop still exits. Only the minute count is wrong. |
| Change to `temp += 0.98` | **Yes** | The temperature rises and never drops below 30. |
| Move `temp *= 0.98` to the end of the body | No | Printed temperatures are off by a minute, but the loop exits. |
| Dedent `temp *= 0.98` out of the loop | **Yes** | `temp` stays at 110 inside the loop. |

### Membership as a loop condition

```python
items = ["ax", "adz", "awl", "ax", "ax", "awl"]
print(items)

while "ax" in items:
    items.remove("ax")
    print(items)

print("No more axes.")
```

`remove()` **only removes one item at a time**, matched by value, not index, so a `while` loop repeats it. (`pop()` is the method that removes by index, defaulting to the last item.) Wrong conditions: `item == "ax"` (no `item` variable exists), `"ax" == items` (a string never equals a list), `"ax" == True` (never true).

### Review

- Python never runs a `while` body if the expression is `False`. It "*must* evaluate to `True`."
- `number = 15; while number > 10: ... number += 1` is infinite. The fix is `number -= 1`. Changing the condition to `number < 10`, or starting at 5, means the body never runs.
- Below, the last number printed is **16**. At 15 the condition is still true, so the body adds 1 and prints 16 before the next check fails.

```python
number = 10

while number <= 15:
    number += 1
    print(f"Your number: {number}")
```

- To end when the user types `quit`, `while response != "quit":` works and `while response == "quit":` does not.

> **Beyond the course:** To convince yourself a `while` loop ends, find a value that moves steadily toward the exit threshold on every pass, here `temp`, and check that every path through the body moves it. If some path, such as a `continue`, skips the update, the loop can hang (see Lesson 1.7). Also, `while x in items: items.remove(x)` rescans the list on each pass, which is slow for large lists. The usual idiom builds a new list: `items = [i for i in items if i != "ax"]`.

### Coding Challenge V (*cc_powers_of_2.py*, *cc_spam.py*)

1. Print all powers of 2 less than 1,000,000,000, starting with 2¹. Hints: one billion is the output limit, not the exponent. Use a counter for the exponent and increment it, and `**` is exponentiation.
2. Define a list for one of Monty Python's multi-Spam menu items and use a `while` loop to remove every Spam.

Quantic's sample answers:

```python
# Challenge 1
n = 1

while n <= 1000000000:
    print(n)
    n *= 2
```

```python
# Challenge 2
items = ["Spam", "Spam", "Spam", "egg", "Spam"]

while "Spam" in items:
    items.remove("Spam")

print(items)
```

"As long as your output starts with 2 and ends with 536,870,912, you're good!"

> **Beyond the course:** As written, the Challenge 1 sample starts at `n = 1` (that's 2⁰), so it prints 1 first. Start with `n = 2` to match the brief. It ends correctly at 536,870,912 (2²⁹). `<=` and `<` give the same result here, because one billion isn't a power of 2. Doubling the value directly, with no exponent counter, is a fine alternative to the hint's `2 ** i` approach.

**Pro tip:** If a loop needs user input to exit, make the input requirements clear. Should the user type `q`, `quit`, or `Quit`? Think it through and say so.

### What the practice questions checked

- What a counting `while` loop prints, and where it stops (`i` reaches 11 with `<=`).
- The `while` flowchart: `False` exits the loop, not the program.
- Typos that cause infinite loops, and how to stop them (Ctrl-C).
- Why loop variables must be initialized, and why `""` works.
- Evaluating negated conditions, including case sensitivity.
- Stating exit conditions precisely ("anything but `y`", "`spam` or `eggs`").
- Writing the cooling loop. Which edits cause infinite loops.
- `remove()` removes one item by value. `"ax" in items` as a loop condition.
- Off-by-one tracing when the increment comes before the print.

---

## Lesson 1.6: More Ways to Exit a While Loop

**Lesson goals:** Use flag variables to control exits from `while` loops. Exit a loop immediately with `break`.

### Flag variables

A login session should stay open as long as the user says they're still active:

```python
active = True

while active:
    reply = input("Still working? y/n: ")

    if reply == "n":
        print("Ending session.")
        active = False
    elif reply == "y":
        print("Keeping session active.")

print("Goodbye!")
```

- `active` holds the **Boolean value `True`**, not the string `"True"`. There are no quotes.
- The Boolean expression is just **the variable `active`**. A Boolean expression is anything Python can evaluate to `True` or `False`, and a variable holding `True` qualifies.
- `active = True` at the start makes the loop run the first time. After that, **user input** decides whether it continues.
- On `n`, `active` flips to `False`, and at the next check the loop exits. On `y`, it stays `True` and the loop repeats.
- So far there's no handling for other input. Try `z`, which makes the loop simply repeat. The coding challenge deals with this.

A **flag variable** is "a variable that tracks conditions in a program." "We can control the flow through a loop by adjusting a flag variable's value." The summary says: "The loop will run as long as the variable is set to `True`."

Flag examples matched to situations:

| Situation | Flag |
| --- | --- |
| A game ends because a character is smooshed | `alive = False` |
| An online ticketing session times out | `time_remains = False` |
| A 3D-printer door stays locked while the machine runs | `processing = True` |
| An autonomous vehicle waits at a stoplight | `red_light = True` |
| A baby monitor doesn't transmit background noise when the baby is silent | `voice_detected = False` |

### The problem `break` solves

```python
print("Tell us who to invite!")
print("Type 'quit' when done.")

invitees = []
name = ""

while name != "quit":
    name = input("Next person: ")
    invitees.append(name)

print(invitees)
```

The bug: **`'quit'` is added to the list**. "When you typed `quit`, Python completed that iteration and added `quit` to the list. Only *then* did Python loop to the top and get a `False`."

### `break`

```python
print("Tell us who to invite!")
print("Type 'quit' when done.")

invitees = []
name = ""

while True:
    name = input("Next person: ")

    if name.lower() == "quit":
        print("Okay, done!")
        break

    invitees.append(name.title())

print(invitees)
```

**break** "tells Python to immediately exit the loop. Python won't finish executing the loop body, and it won't return to the Boolean expression at the top."

- For any input other than `quit`, Python skips the `if` block, appends the name, and the loop repeats.
- On `quit`, `break` runs and Python **immediately exits the loop**. It then runs the first dedented line after the loop, `print(invitees)`.
- `.lower()` accepts `QUIT` or `Quit`, and `.title()` makes name capitalization consistent.

**Why `while True:`?** "The `break` statement controls the loop exit in this code, not the Boolean expression at the top of the loop," so the expression can be just `True`. The summary says: "since the `break` statement controls the loop exit, the loop starts with `while True:`." Quantic's analogy: `while True:` is "like a traffic light that can't turn red," and `while False:` is one that can't turn green, so that loop never runs.

When you see `while True:`, expect a `break` in the body. Without one you'd have an **infinite loop**, not an error and not a loop that never runs. A `while True:` loop always runs at least once. Quantic mentions there is at least one other way to leave such a loop, covered later.

### Comparing the two strategies

| Statement | Strategy |
| --- | --- |
| The Boolean expression that starts the loop has no functional effect | `while True:` / `break` |
| The loop can exit partway through the body | `while True:` / `break` (wherever the `break` is) |
| A Boolean value tracks changing conditions in the program | flag variable |
| The loop exits only at the top check, once the flag is `False` | flag variable |

> **Beyond the course:** `while True:` with a `break` in the middle is the standard Python form of the "loop-and-a-half." Use it when the exit test needs data that is only available partway through the body, such as the user's input. Python has no `do ... while` loop. A proposal to add one (PEP 315) was rejected, and `while True:` / `break` is the accepted idiom. Since Python 3.8, the assignment expression (`:=`, the "walrus") offers another form: `while (name := input("Next person: ")).lower() != "quit": invitees.append(name.title())`. Loops also accept an `else:` clause that runs only if the loop ends *without* `break`. It's useful for search loops, but it confuses many readers, so use it sparingly.

### Coding Challenge VI: ketchup (*cc_ketchup.py*)

Ask whether the user wants ketchup. Keep looping until the answer is a valid `y` or `n`, using a flag variable called `invalid`, and print suitable messages.

Quantic's sample answer:

```python
invalid = True

while invalid:

    reply = input("Ketchup? y/n: ")

    if reply.lower() == "y":
        print("Tangy!")
        invalid = False

    elif reply.lower() == "n":
        print("NO KETCHUP??")
        invalid = False

    else:
        print("Invalid response.")
```

Quantic's notes:

- "The branching structure should end with `else`, not `elif`." You want the last block "to sweep up every possible invalid response in that last block, including the scenario where the user just hits <enter>."
- `while True:` / `break` would also work, as would starting with `while reply.lower() not in ["y", "n"]:` (with `reply` initialized first).

**Pro tip, practice resources:** Practice Python, the Reddit beginner-projects community, and Exercism's Python track. Just do the projects; don't worry about Exercism's submission process.

### What the practice questions checked

- That `True` (Boolean) and `"True"` (string) are different. A variable can serve as the whole Boolean expression.
- How a flag starts the loop, how input flips it, and what happens on `y`, `n`, and other input.
- Matching flag variables to real-world situations.
- Why the `while name != "quit"` version appends `'quit'`.
- What `break` does: an immediate exit, with no finishing the body and no re-check. Where control goes next.
- Why `while True:` pairs with `break`. What happens without `break`.
- `.lower()` for the exit word, `.title()` for names.
- Telling flag-variable loops from `while True:`/`break` loops.

---

## Lesson 1.7: The Continue Statement

**Lesson goal:** Use `continue` to return to the beginning of a `while` loop without finishing the loop's body.

Sometimes "we encounter conditions that make us want to bypass a loop iteration rather than exit the loop completely."

### Building the circle-area program

The user enters radii and gets areas, as many as they want.

- The number of calculations is unknown, so use a **`while` loop**, not a `for` loop. That means you must plan **exit conditions**.
- The exit is a radius of `0`. Quantic avoids `quit` here "for reasons beyond our current scope."
- A radius of 0 should exit immediately, without computing an area, so you need **`break`**. (`else` closes branches. `del` and `pop` remove list elements.)
- Since `break` controls the exit, start with **`while True:`**. `while r == 0:` is backwards, `while r != 0:` could work but isn't the best choice, and `while r == True:` is wrong because `r` is a number.
- Read the radius and convert it with `float()` so non-integers work. Quantic's preferred form defines the prompt **outside** the loop, because it never changes. That leaves room for long prompts and makes edits easy.

```python
prompt = "Radius? 0 to quit: "
while True:
    r = float(input(prompt))

    if r == 0.0:
        print("Quitting program.")
        break

    print(f"Area: {3.14 * r**2}")
```

About `r == 0.0`, Quantic says: "You may remember us telling you earlier not to use `==` with floats. We'll teach you a better way to do this later." A radius of 6.5 gives an area of **132.665**.

**The remaining problem:** a negative radius still produces an area.

### `continue`

**continue**, like `break`, interrupts a loop:

- `break` makes Python immediately **exit a loop**.
- `continue` tells Python to **return to the beginning of a loop**. "Think of this as telling Python to 'continue' executing the `while` loop (*not* to 'continue' with the program)."

```python
if r < 0.0:
    print("Invalid radius")
    continue
```

**Where can this block go?**

| Placement | Works? | Why |
| --- | --- | --- |
| Before the `input` line | No | `r` doesn't have a value yet. |
| Right after the `input` line | Yes | If `r >= 0`, Python skips it and goes on to the next `if`. |
| After the `r == 0.0` block, before the area `print` | Yes | Zero has already exited via `break`. |
| After the area `print` | No | A bogus "area" prints first. |

The completed version:

```python
prompt = "Radius? 0 to quit: "
while True:
    r = float(input(prompt))

    if r == 0.0:
        print("Quitting program.")
        break

    if r < 0.0:
        print("Invalid radius.")
        continue

    print(f"Area: {3.14 * r**2}")
```

If you enter a letter, **Python throws an error**, because it can't convert the letter to a float. A later course covers how to handle this.

> **Beyond the course:** The error is a `ValueError`, and the standard way to handle it is `try`/`except`:
>
> ```python
> try:
>     r = float(input(prompt))
> except ValueError:
>     print("Please enter a number.")
>     continue
> ```
>
> This is also why typing "quit" was "too tricky": `float("quit")` fails before any comparison could happen. You would read the text first, check for "quit", and convert afterward. Use `math.pi` rather than 3.14 for accurate areas.

### Another way: `if` / `elif` / `else`

```python
r = ""
prompt = "Radius? 0 to quit: "

while r != 0.0:
    r = float(input(prompt))
    if r == 0.0:
        print("Quitting program.")
    elif r < 0.0:
        print("Invalid radius.")
    else:
        print(f"Area: {3.14 * r**2}")
```

"The `if` / `elif` / `else` version has an advantage: the flow and exit conditions are clearly defined in the first line of the `while` loop. In a long loop with many `break` and `continue` statements, these can sometimes be lost." When "code's function is obscured beyond intuition, it's called **spaghetti code**," and it is very hard to debug. "That said, using `break` and `continue` in a short loop like this one is perfectly fine and is common practice!"

### Practicing `break` versus `continue`

```python
# Goal: print 1 through 10.
i = 0
while True:
    i += 1
    if i == 11:
        break          # continue here would loop forever
    print(i)
```

Quantic notes that a cleaner version puts the exit in the condition: `while i < 10:`.

```python
# Goal: print 1 through 10, skipping 5.
i = 0
while i <= 10:
    i += 1
    if i == 5:
        continue       # break would stop before 6-10
    print(i)
```

```python
toppings = []
print("Add your pizza toppings!")
print("Type 'done' when you're done.")

while True:
    topping = input("Topping? ")
    if topping == "pineapple":
        print("No can do. That's gross.")
        continue       # don't add it; ask again
    if topping == "done":
        print("Okay, got 'em!")
        break          # user is done, so is the loop
    toppings.append(topping)
```

Review questions:

```python
i = 0
while i <= 20:
    i += 1
    if i % 2 != 0:
        continue
    print(i)
```

This **prints the even numbers from 2 to 20**. `i` is incremented first, so 0 is never printed, and odd numbers are skipped.

```python
# Intended: print 1-100 except multiples of 5. Actual: infinite loop.
i = 0
while i + 1 <= 100:
    if i % 5 == 0:
        continue
    print(i)
    i = i + 1
```

`i % 5 == 0` is `True` at `i = 0`, so `continue` runs every time and the increment is never reached. Move the increment above the `if`.

True or false: with `while True:`, either `break` or `continue` can serve as the exit. **False.** "`continue` tells Python to loop back to the top again, *not* to exit the loop."

> **Beyond the course:** To be precise, in a `while` loop `continue` jumps to the **condition check**, not straight into the body. If the condition is now false, the loop ends. In a `for` loop, `continue` moves to the next item. Either way, any update that sits *after* the `continue` is skipped. That's the cause of the infinite-loop bug above, and the reason Quantic's leap-year sample increments at the top of the body.

### Coding Challenge VII: leap years

From the coding challenge handout (*cc_leap_years.py*): use a `while` loop with at least one `continue` to print the leap years from 2000 through 2400, inclusive. Years divisible by 4 are leap years, except that years divisible by 100 are not, except that years divisible by 400 are.

Quantic's sample answer:

```python
year = 1999

while year < 2400:

    year += 1

    if year % 400 == 0:
        print(f"{year} is a leap year.")

    elif year % 100 == 0:
        continue

    elif year % 4 == 0:
        print(f"{year} is a leap year.")
```

Quantic explains: because of the `continue`, "we need to increment the `year` variable prior to the `if` block." Since incrementing happens first, `year` starts at 1999 to land on 2000, "this is also why we use `<` instead of `<=`."

> **Beyond the course:** The output is 98 leap years. 2000 and 2400 are included; 2100, 2200, and 2300 are excluded. In this sample the `continue` doesn't change behavior. The `elif` chain is already exclusive, and nothing follows it in the body. The exercise is about the mechanics. In real code, `calendar.isleap(year)` does the check for you.

### Coding Challenge (lesson slide): compound interest (*cc_interest.py*)

Use a `while` loop to work out how many years it takes $10 to grow to $1000 at 10% interest. Use `amt *= 1.1` to grow it by 10%. Use `continue` so that a line prints only when the amount passes another even $100. Quantic's hint: initialize `next_report` to 100, and each time the amount exceeds it, print and add 100. Expected start of the output:

```text
$108.35 at year 25.
$211.14 at year 32.
$309.13 at year 36.
$411.45 at year 39.
$547.64 at year 42.
```

Extra credit: produce the same output without `continue`.

> **Beyond the course:** The coding-challenge handout has no sample answer for this one. Here is a solution that reproduces the expected output:
>
> ```python
> amt = 10
> year = 0
> next_report = 100
>
> while amt < 1000:
>     year += 1
>     amt *= 1.1
>     if amt <= next_report:
>         continue
>     print(f"${amt:.2f} at year {year}.")
>     next_report += 100
>
> # Without continue: replace the if/continue with
> #     if amt > next_report:
> #         print(...); next_report += 100
> ```
>
> The loop ends at year 49 with $1067.19. `:.2f` formats to two decimal places.

**Pro tip:** `break` and `continue` work in `for` loops too:

```python
for i in range (1, 11):
    if i == 5:
        continue
    print(i)
```

### What the practice questions checked

- Picking `while` over `for` when the number of repetitions is unknown, and planning exit conditions.
- `break` for an immediate exit, which implies `while True:`.
- Converting input with `float()` and defining the prompt outside the loop.
- Spotting the negative-radius bug and fixing it with `continue`.
- Valid and invalid placements of the `continue` block.
- That non-numeric input raises an error at `float()`.
- Rewriting with `if`/`elif`/`else`. The clarity tradeoff (spaghetti code).
- Choosing `break` or `continue` for a stated goal. `continue` never exits a loop. Tracing loops that use `continue`, including the skipped-increment infinite loop.

---

## Lesson 1.8: Write a Program: Number Guessing Game

**Lesson goal:** Work through the process of writing a simple program from start to finish.

"Knowing syntax structures is one thing. Putting them together to accomplish a goal is another!"

### The specification

- A random number is generated and the player enters guesses.
- The player is told whether each guess is too high or too low.
- The game ends when the player guesses the number or reaches a maximum number of guesses.

### Plan before coding

**Structures needed:**

| Task | Structure |
| --- | --- |
| Feedback on each guess (too high, too low, correct) | `if` structures |
| Keep guessing until an exit condition is reached | `while` loop, because the exit depends on changing conditions, not a fixed count |
| Exit immediately on a correct guess | `break` |
| Exit immediately when the maximum is reached | `break`. The program uses two `break`s. In code this simple, spaghetti code isn't a worry. |

**Variables to define up front:** `guess_count` (guesses so far, incremented each guess), `guess_max` (maximum allowed), and `number` (the target). Defining `guess_max` once "allows us to easily change the maximum guesses allowed without having to hunt through code." A `time_elapsed` variable would only be needed if the spec had a time limit.

**Plain-language outline, in order:**

1. Initialize variables. This must happen before any looping.
2. Set up the loop.
3. Take in a guess and increment the guess counter.
4. Give feedback (high, low, or correct), with a loop exit on correct.
5. Exit if the maximum number of guesses is reached. Check correctness *first*.
6. Print a "thanks for playing" message, outside the loop so it prints once.

### Writing the code

1. Start with a comment describing the program. Comments begin with `#`.
2. Generate the number. Copy this exactly; a later course explains it. It gives a random integer from 1 to 100, including both ends:

```python
from random import randint
number = randint(1, 100)
```

1. Initialize: `guess_count = 0` (the player starts with no guesses) and `guess_max = 7`. One guess would be stingy, and 100 would make the game impossible to lose.
2. Print a welcome line, then start the loop. Because `break` handles the exit, the expression is just `True`, so no `guess` variable has to be initialized first.
3. Loop body: `guess = int(input("Guess? "))` and `guess_count += 1`.
4. A guess has **three** possible outcomes, too low, too high, or just right, so you need three blocks.

```python
if guess < number:
    print("Too low!")
elif guess > number:
    print("Too high!")
else:
    print("You got it!")
    print(f"{guess_count} guesses!")
    break
```

Mistakes from the feedback:

- `<=` is wrong in the first test, because equality is a different outcome.
- The second block can't be `else`, because `else` only goes last, and it can't be a bare `elif:`.
- `break` in the "too low" block would end the game too early.
- The third block can be `else:` or `elif guess == number:`. The second is redundant but valid. `else guess == number:` is invalid, because `else` never takes a condition.
- In the correct-guess block, give feedback first, then `break`. `continue` would wrongly ask for another guess.

1. The guess-limit block:

```python
if guess_count == guess_max:
    print("Guess limit reached.")
    print("You lose!")
    break
```

- Use `==`, not `=`.
- `break` goes at the end of the block, so the user learns why they lost, and it must be indented with the `print()`s. At the `if` level it would run every time.
- The block itself has one level of indentation: inside the `while`, but outside the other `if`/`elif`/`else`.

1. `print("Thanks for playing!")` goes at the far left margin, outside the loop. It runs once, whether the player won or lost.

**Debugging checklist:**

- Indentation: blocks inside the `if` structures need two levels, and everything after `while` is indented except the last line.
- Colons on the `while` line and on every `if`/`elif`/`else` line.
- Spelling, especially of variable names, which IDLE doesn't help you with.
- The increment line. If it's wrong, the max-guess exit never triggers. `guess_count = guess_count + 1` and `guess_count += 1` are interchangeable.

### Quantic's complete program (from the coding challenge handout)

```python
# A game in which players guess a number.

# Set number to be guessed.
from random import randint
number = randint(1, 100)

# Initialize variables and welcome user.
guess_count = 0
guess_max = 7
print("Guess a number between 1 and 100!")

# Get guess and give feedback.
while True:
    guess = int(input("\nWhat's your guess? "))
    guess_count += 1

    if guess < number:
        print("Too low!")
    elif guess > number:
        print("Too high!")
    else:
        print("You got it!")
        print(f"It took you {guess_count} guesses.")
        break

    if guess_count == guess_max:
        print("Guess limit reached!")
        print("You lose!")
        break

# Finish game.
print("\nThanks for playing!")
```

### Would these changes still work?

| Change | Result | Why |
| --- | --- | --- |
| Swap the order of `guess = ...` and `guess_count += 1` | Works | Both run on every pass, and nothing between them depends on the order. |
| Move `guess_count += 1` below the feedback `if` structure | Error | The `else` block prints `guess_count`, so it must be incremented first. |
| Put the guess-limit check *before* the feedback | Error (logical) | A correct 7th guess would hit `break` before being recognized as correct. |
| Start with `if guess == number: ... break`, then `elif <`, `elif >` | Works | The conditions don't overlap. The last could also be `else`. |

> **Beyond the course:** Why 7 guesses? If the player always guesses the middle of the remaining range (binary search), each guess halves the possibilities. 2⁷ = 128 ≥ 100, so 7 guesses are always enough to find any number from 1 to 100 with perfect play. Six are not, since 2⁶ = 64. Binary search is one of the most important algorithms in computing, and this game is a hands-on version of it.

### Coding Challenge VIII: extensions

**Extension 1: No repeat guesses.** Keep a list of guesses, and if a guess repeats, prompt again. You need to initialize the list, append to it, and add an `if` with `continue`. You decide whether duplicates count against the limit. Quantic's sample doesn't count them:

```python
# A game in which players guess a number.
# Set number to be guessed.
from random import randint
number = randint(1, 100)

# Initialize variables and welcome user.
guess_count = 0
guess_max = 7
guess_list = []
print("Guess a number between 1 and 100!")

# Get guess and give feedback.
while True:
    guess = int(input("\nWhat's your guess? "))
    if guess in guess_list:
        print("Already guessed that!")
        continue
    guess_count += 1
    guess_list.append(guess)
    if guess < number:
        print("Too low!")
    elif guess > number:
        print("Too high!")
    else:
        print("You got it!")
        print(f"It took you {guess_count} guesses.")
        break
    if guess_count == guess_max:
        print("Guess limit reached!")
        print("You lose!")
        break

# Finish game.
print("\nThanks for playing!")
```

**Extension 2: Replay loop.** At the end, ask whether to play again, and loop back if so. You wrap most of the program in an outer `while` loop driven by a `play_again` variable. IDLE's *Format → Indent* helps with re-indenting. Think carefully about which loop each line belongs in.

```python
# A game in which players guess a number.
# Set number to be guessed.
from random import randint
number = randint(1, 100)

# Initialize variables.
guess_max = 7
play_again = "y"

# Get guess and give feedback.
while play_again.lower() == "y":

    print("Guess a number between 1 and 100!")
    guess_count = 0
    while True:
        guess = int(input("\nWhat's your guess? "))
        guess_count += 1
        if guess < number:
            print("Too low!")
        elif guess > number:
            print("Too high!")
        else:
            print("You got it!")
            print(f"It took you {guess_count} guesses.")
            break
        if guess_count == guess_max:
            print("\nGuess limit reached!")
            print("You lose!")
            break

    play_again = input("\nPlay again? y/n: ")

# Finish game.
print("\nThanks for playing!")
```

`guess_count` must be reset inside the outer loop. Here the user must type `y` to replay. For an added challenge, Quantic suggests telling the user their response is invalid if it's anything other than `y` or `n`.

> **Beyond the course:** The Extension 2 sample has a bug: `number = randint(1, 100)` is *outside* the replay loop, so every round reuses the same secret number. Move that line inside the outer loop, next to `guess_count = 0`, so each game gets a new number. This is exactly the "which loop does each line belong in" question Quantic warns about.

**Extension 3: Give break a break.** Rewrite the game without `break`. You need a flag variable, and the `while` line should state the exit conditions plainly, combined with `and`.

```python
# A game in which players guess a number.
# Set number to be guessed.
from random import randint
number = randint(1, 100)

# Initialize variables and welcome user.
guess_count = 0
guess_max = 7
guessed = False
print("Guess a number between 1 and 100!")

# Get guess and give feedback.
while guess_count < guess_max and not guessed:
    guess = int(input("\nWhat's your guess? "))
    guess_count += 1

    if guess < number:
        print("Too low!")
    elif guess > number:
        print("Too high!")
    else:
        guessed = True

# Report outcome.
if guessed:
    print("You got it!")
    print(f"It took you {guess_count} guesses.")
else:
    print("\nGuess limit reached!")
    print("You lose!")

# Finish game.
print("\nThanks for playing!")
```

The win/lose report moves after the loop and is decided by the flag. This version also avoids the 7th-guess ordering problem, because the loop condition is checked only after the feedback.

**Pro tip:** Python Tutor (pythontutor.com) lets you paste code and choose *Visualize Execution* to step through it and watch variables change. When the course was written, the site supported up to Python 3.6. Most course code runs the same there.

### What the practice questions checked

- Matching tasks to structures (`if`, `while`, `break`) and choosing the starting variables.
- Ordering a plain-language program outline.
- Comment syntax (`#`). Sensible starting values for counters and limits.
- `while True:` when `break` controls the exit.
- Three outcomes need three blocks. `<` versus `<=`. Valid ways to start the last block.
- Feedback before `break`. `==` versus `=`. Indentation of `break` and of the limit block.
- Placing the closing message outside the loop.
- Judging whether reorderings break the program (increment position, check order).

---

## Glossary

- **and**: A Boolean operator. "Both parts of the expression must evaluate to `True` in order for the entire expression to be `True`."
- **Augmented assignment operator**: `+=`, `-=`, `*=`, `/=`. They update a variable in place, so `x += 1` is the same as `x = x + 1`.
- **Boolean expression**: "An expression that Python can evaluate as true or false." The summary says "a statement that evaluates to a Boolean value `True` or `False`." It often contains a comparison operator.
- **Boolean operator**: An operator such as `and` or `or` that "combines multiple Boolean expressions into one larger Boolean expression." Python treats everything between `if` and the colon as one big Boolean expression.
- **Boolean value**: A data type that "can only take on the two values `True` and `False`." It's the result of a Boolean expression.
- **break**: "Tells Python to immediately exit the loop. Python won't finish executing the loop body, and it won't return to the Boolean expression at the top." It is usually paired with `while True:`.
- **Chained comparison**: A form like `15 <= rate <= 25` that tests whether a value lies between two others. "More succinct and more expressive."
- **Comparison operator**: An operator (`<`, `>`, `<=`, `>=`, `==`, `!=`) that "compares the values on either side of it and decides the nature of their relationship." Comparisons are case-sensitive, work between ints and floats, but can't order numbers against strings.
- **continue**: Tells Python to "immediately return to the top of the loop" without finishing the current pass. It never exits a loop.
- **Data cleaning**: Finding and fixing data errors. A common use of `for`/`if` combinations.
- **elif**: "A mashup of the words `else` and `if`." It is followed by a Boolean expression and adds extra branching to an `if` structure. Its block runs if its expression is evaluated and comes out `True`.
- **else**: "Gives Python an action to take if the Boolean expression in the if statement evaluates to `False`." It has no Boolean expression and runs when all other expressions are `False`. With `else` present, exactly one block runs.
- **Exit conditions**: "Ways for the loop to end." They can be based on user input or on changing conditions in the code.
- **Flag variable**: "A variable that tracks conditions in a program." A `while` loop can run as long as the flag is `True`, and flipping it to `False` ends the loop.
- **if statement**: A flow-control structure that "allows a program to branch based on various conditions." If its Boolean expression is `True`, Python runs the indented block. Otherwise it skips the block.
- **in**: The membership operator. It "creates a Boolean expression that evaluates to `True` if a given element is a member of a specified string, list, or tuple."
- **Infinite loop**: A loop that never ends. It's "code that Python never stops executing," caused by unreachable exit conditions. Stop it with Ctrl-C.
- **Initialize**: To assign a starting value to a variable, often at the top of the code, "so that it can be used in the loop or branch."
- **Logical error**: An error where the code "will run but won't do what we intended," such as badly ordered conditions.
- **not**: Placed in front of any Boolean expression to negate it. It "flips the truth value of the expression."
- **not in**: The negative counterpart of `in`. It "returns `True` if an element isn't in a list or string."
- **or**: A Boolean operator. "If either one or both of the expressions evaluates to `True`, the whole expression is `True`."
- **Spaghetti code**: "Code that's obscured beyond readability." It can result from overusing `break` and `continue` in long, complex loops.
- **while loop**: A loop that "repeats a code block as long as its Boolean expression evaluates to `True`."

---

## Where Quantic differs from other sources

- **"Don't use `==` with floats."** Quantic gives this as a firm rule, then relaxes it for `r == 0.0`. The standard practice is to compare with a tolerance using `math.isclose()`, or to use `decimal` for exact decimal values. Comparing a float with `==` to a value the user typed directly, such as 0, is generally safe. Comparing the results of arithmetic is not.
- **"Comparisons can't compare numbers to strings."** That's true of the ordering operators, which raise `TypeError`. `==` and `!=` work across types and just return `False`/`True`.
- **"Alphabetical order: Python style."** Quantic's chart is a simplified picture of Unicode code-point order, the same as ASCII for these characters. It covers printable ASCII only, and its first punctuation row leaves out `+`. Other sources describe this as lexicographic comparison by `ord()` value.
- **Boolean expressions as `True`/`False` only.** Quantic presents `if` and `while` conditions as expressions that produce `True` or `False`. In Python, any object can be a condition through truthiness, and `and`/`or` actually return one of their operands, not necessarily a `bool`.
- **What `continue` does.** Quantic says it returns "to the beginning/top of the loop." More precisely, in a `while` loop it goes back to the condition check, which may end the loop. In a `for` loop it moves to the next item.
- **`while True:` implies `break`.** Quantic hints that other exits exist. They include `return` inside a function, an unhandled exception, and `sys.exit()`.
- **Range checks.** The lesson teaches `rate >= 15 and rate <= 25` (and chained comparisons). The summary uses `rate in range(15, 26)`, which only works for integers.
- **"Most restrictive to least restrictive."** This is Quantic's rule of thumb for ordering `if`/`elif`. The general principle is that branches are tried in order and the first match wins, so put specific or overlapping cases before general ones.
- **Initializing with `""`.** Quantic says a more Pythonic way comes later. The usual idiom is `None`.
- **Quirks in the samples worth knowing:**
  - The powers-of-2 sample starts at 1 (2⁰), not 2¹.
  - The replay-loop sample reuses the same secret number each round.
  - The `continue` in the leap-year sample doesn't change its behavior.
  - One Lesson 1.3 feedback line writes `age <= 25` where it means `age >= 25`.
  - The coding challenge handout spells the shipping file *cc_shipping.py*, uses slightly different messages from the lesson slides (for example "Guess limit reached!" versus "Guess limit reached."), and has a "than than" typo in the caseless-order sample.

---

## Further reading

### Control flow (`if`, `while`, `break`, `continue`)

- [Python Tutorial: More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html): the official tutorial chapter on `if`, `for`, `range`, `break`, `continue`, loop `else`, `pass`, and `match`.
- [Language Reference: Compound statements](https://docs.python.org/3/reference/compound_stmts.html): the exact rules for `if`, `while`, and `for`, including the loop `else` clause.
- [PEP 315: Enhanced While Loop](https://peps.python.org/pep-0315/): the rejected do-while proposal, which explains why `while True:` / `break` is the idiom.
- [PEP 572: Assignment Expressions](https://peps.python.org/pep-0572/): the walrus operator `:=`, which tightens many read-and-test `while` loops.

### Expressions, comparisons, and Boolean logic

- [Language Reference: Expressions](https://docs.python.org/3/reference/expressions.html): the official rules for value comparisons (including how sequences compare lexicographically), Boolean operators and short-circuiting, chained comparisons, membership tests, and the operator precedence table.
- [Built-in Types (truth value testing, comparisons, string methods)](https://docs.python.org/3.12/library/stdtypes.html): which objects count as true or false, plus `str.lower`, `upper`, `title`, and `casefold`.
- [Foundations of Python Programming: Precedence of Operators](https://runestone.academy/ns/books/published/fopp/Conditionals/PrecedenceofOperators.html): a beginner-friendly explanation of how arithmetic, comparison, and logical operators combine.

### Floating-point numbers

- [Python Tutorial: Floating-Point Arithmetic: Issues and Limitations](https://docs.python.org/3/tutorial/floatingpoint.html): why `0.3 + 0.3 + 0.3 != 0.9`, explained by the Python docs.
- [math module (`math.isclose`)](https://docs.python.org/3/library/math.html): the standard tool for comparing floats with a tolerance.
- [decimal module](https://docs.python.org/3/library/decimal.html): exact decimal arithmetic for money and similar uses.

### Strings and character ordering

- [Unicode HOWTO](https://docs.python.org/dev/howto/unicode.html): how Python represents characters as code points, which explains the "Python-style alphabetical order."

### Libraries used in the course

- [random module](https://docs.python.org/3/library/random.html): `randint` and the other random-number tools used in the guessing game.

### Style and tools

- [PEP 8: Style Guide for Python Code](https://peps.python.org/pep-0008/): the source of the four-spaces-per-indent convention and other layout rules.
- [Python Tutor visualizer](https://pythontutor.com/visualize.html): step through loops and branches line by line to watch variables change, as Quantic recommends.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 8 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
