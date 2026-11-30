# Python V: Advanced Looping

## Overview

This course builds on basic `for` loops with techniques Quantic calls more "Pythonic," meaning they avoid indexing inside loops and let Python handle the bookkeeping. It covers:

- generating a counter alongside each item with `enumerate()`
- iterating over several iterables in parallel with `zip()`, and building dictionaries with `dict(zip(...))`
- using nested `for` loops to produce every combination of elements from two iterables
- avoiding the pitfall of inserting or deleting items in a collection while iterating over it
- a capstone program, "Credit Where It's Due," that uses all of these on credit card data

The course has five lessons. Each one ends with a coding challenge, and the sample answers are in Quantic's "Python V Coding Challenges" PDF. Several lessons also end with a "Pro tip" that introduces a smaller idiom: throwaway variables, `for`/`else`, nesting `while` with `for`, slice copies, and implicit string concatenation. All of them are covered below.

One theme runs through every lesson: **seeing indexes inside a `for` loop should make you look for a better tool.** In Quantic's words from Lesson 1.2, "Seeing indexes inside `for` loops should always make you think there are rough waters ahead."

---

## Lesson 1.1: Counting with enumerate()

**Lesson goal:** Use `enumerate()` to generate a counter for application in `for` loops.

### The problem: you need an item and a count

The motivating example uses Python's rankings on the TIOBE Index, which ranks programming languages by the number of internet searches about them. TIOBE named Python its 2018 Programming Language of the Year. The rankings for 2014–2019 go in a list:

```python
# for years 2014-2019
ranks = [8, 7, 5, 5, 4, 3]
```

The goal is this output:

```text
In 2014 Python was #8.
In 2015 Python was #7.
In 2016 Python was #5.
```

You need each item from `ranks`, and the right tool for getting items one at a time is a `for` loop. You also need a count that goes up on each iteration (2014, 2015, 2016...). Quantic names two approaches you might already know and explains why neither is the best:

1. `for x in range(len(ranks)):` and then accessing elements by index. Quantic says this is "not Pythonic."
2. Initializing a variable to 2014 and incrementing it on every pass. This works, "but there's an even better way."

### Definition

> The built-in function **enumerate()** returns the values from an iterable along with a counter.

From the course summary:

> The **enumerate()** function generates a counter to go along with the elements of an iterable. It returns two-element tuples. The first element is the counter and the second is the item from the iterable.

Run this to see what it produces:

```python
for item in enumerate(ranks):
    print(item)
```

```text
(0, 8)
(1, 7)
(2, 5)
(3, 5)
(4, 4)
(5, 3)
```

What the practice questions establish:

- On each iteration, `enumerate()` returns **a tuple**. Quantic's feedback: "Parentheses and commas are dead giveaways for tuples." It does not return a key-value pair, which would have a colon.
- The first element is the **counter** and the second is the **value from the iterable**. The form is `(count, value)`.
- The count **starts at 0**. "`enumerate()` doesn't have psychic powers, so it won't know that the first element of `ranks` corresponds to the year 2014."

### Tuple unpacking the result

Because each item is a two-element tuple, you can unpack it into two loop variables:

```python
for year, rank in enumerate(ranks):
    print(f"In {year + 2014} Python was #{rank}.")
```

- The order matters: `year, rank`, not `rank, year`. "Remember that the counter comes first in the tuple."
- Print `rank` itself, not `ranks[year]`. Indexing would work, "but the whole point of using `enumerate()` is to get away from indexing in the `for` loop."
- Quantic calls `year + 2014` "still not as Pythonic as it could be." The next step fixes it.

### The optional `start` argument

The counter is zero-indexed by default. The optional `start` argument lets you begin counting at another number:

```python
for year, rank in enumerate(ranks, start=2014):
    print(f"In {year} Python was #{rank}.")
```

- `start=` is a **keyword argument**. Quantic notes you could also write `enumerate(ranks, 2014)`, because Python can tell that the second positional argument is the start value.
- These are wrong: `enumerate(ranks) + 2014` adds an integer to an iterable, and `enumerate(ranks + 2014)` does the same inside the call. Neither works.

Quantic pointed learners to the `enumerate()` entry in the official docs (Standard Library → Built-in Functions). The docs mention a `__next__()` method, which Quantic describes as "another way of describing what an iterable like `enumerate()` returns at each iteration."

### Why Pythonistas prefer `enumerate()` to a manual counter

```python
# using a separate counter
year = 2014
for rank in ranks:
    print(f"In {year} Python was #{rank}.")
    year += 1

# using enumerate()
for year, rank in enumerate(ranks, start=2014):
    print(f"In {year} Python was #{rank}.")
```

Quantic gives three reasons:

- **It's shorter.** "Pythonistas prefer shorter code as long as it's also clear what's being done."
- **Python updates the counter for you.** "Part of the art of programming is leaving as little to chance as possible." Skipping the manual increment removes a possible bug.
- **It runs faster.** Quantic says "About 25% faster in fact!"

"Tuple unpacking raises your street cred" is the wrong answer. Pythonistas care about readability and performance.

### `enumerate()` works with any iterable

| Iterable | Code | What you get |
| --- | --- | --- |
| Tuple | `enumerate(("Tuples", "are", "immutable"))` | `(0, 'Tuples')`, `(1, 'are')`, `(2, 'immutable')`, always in that order, because tuples are ordered |
| Set | `enumerate({"Spam", "Eggs", "Bacon"})` | Three `(count, item)` tuples in **arbitrary order**, because sets are unordered. The output is still tuples, not sets |
| String | `enumerate("Python's easy!")` | `(0, 'P')`, `(1, 'y')`, `(2, 't')`, ... Strings yield one character at a time |
| Dictionary | `enumerate({"name": "Joe", "age": 27})` | `(0, 'name')`, `(1, 'age')`, **keys only** |

Common mistakes from the feedback:

- For the string, `(0, "Python's")`, `(1, "easy!")` would need `enumerate(st.split())`.
- Strings don't raise a `TypeError` here. "Immutability has nothing to do with whether an object is iterable."
- For the dictionary, getting only values requires `enumerate(di.values())`.

### Enumerating a dictionary's key-value pairs

Using a dictionary's name as the iterable gives you **just the keys**. To get key-value pairs, use the `items()` method, which "returns a dictionary's key-value pairs as tuples":

```python
di = {"name": "Joe", "age": 27}
for x in enumerate(di.items()):
    print(x)
```

```text
(0, ('name', 'Joe'))
(1, ('age', 27))
```

Each iteration returns a tuple. Its first element is the **counter from `enumerate()`** and its second is **a tuple from `items()`**. The inner tuple still has parentheses, so it hasn't been unpacked yet. Watch the syntax too: `items(di)` is the right name in the wrong form. It's a method, so you write `di.items()`.

### Unpacking a nested tuple

You can unpack a nested tuple in one statement. The trick is that you have to spell out both levels of tuple:

```python
count, (key, val) = (0, ("name", "Joe"))
```

Python unpacks the `0` from the outer tuple into `count` and the inner `("name", "Joe")` tuple into `(key, val)`. It then unpacks that inner tuple into `key` and `val`.

The general pattern from the course summary:

```python
for counter, (key, val) in enumerate(d.items()):
    print(f"#{counter}: {key}, {val}")
```

### Worked example: the Thunderbirds roster

The starter file holds a dictionary `tbirds` of the 2020 US Air Force Thunderbirds roster. The keys are roles and the values are pilot names. The target output is:

```text
#1: Leader - Lt Col John Caldwell
#2: Left Wing - Maj Trevor Aldridge
#3: Right Wing - Capt Michael Brewer
```

```python
for number, (role, pilot) in enumerate(tbirds.items(), start=1):
    print(f"#{number}: {role} - {pilot}")
```

Quantic split this `for` statement across two lines with a backslash for display, and told learners to keep it on one line in their own code. Mistakes the feedback covered:

- `for number, role, pilot in ...` raises `ValueError`. Try `a, b, c = (1, (2, 3))` in the shell to see it. "You need to give Python a stronger hint."
- `(role, pilot), number` gets the order wrong, because the counter always comes first.
- `tbirds.enumerate()` fails because `enumerate()` is a **function, not a method**.
- `enumerate(tbirds.items())` without `start=1` numbers the first line `#0`.
- `enumerate(tbirds)` gets only the roles (keys).

### Summary statement (Quantic's review fill-in)

> The `enumerate()` function generates a counter to go along with the elements of an iterable. It returns two-element tuples. The first element is the counter, and the second element is the item from the iterable. The function has an optional `start` argument that starts the counter at a specific value.

### Coding Challenge I: Rodeo

Start with:

```python
from random import randint
cowboys = {
    "Regina": "",
    "Enrique": "",
    "Gaston": "",
}
```

1. The wild horses are numbered 1 to 25. Assign each rider a random horse number as the dictionary value. The hint points back to `randint(1, 100)` from the number-guessing game.
2. The rodeo starts at 3 pm. Print a program like this:

```text
3 pm: Regina riding bronco #14.
4 pm: Enrique riding bronco #9.
5 pm: Gaston riding bronco #22.
```

Quantic's sample answers:

```python
# Challenge 1
for cowboy in cowboys:
    cowboys[cowboy] = randint(1, 25)

# Challenge 2
for count, (cowboy, horse) in enumerate(cowboys.items(), start=3):
    print(f"{count} pm: {cowboy} riding bronco #{horse}.")
```

Challenge 1 changes values while iterating over the dictionary. Lesson 1.4 explains why that's allowed: you're changing values, not adding or removing keys.

### Pro tip: throwaway loop variables

Python's syntax sometimes forces you to name a variable you don't need:

```python
for i in range(25):
    print("Ni!")
```

Instead of a real name, Pythonistas use a single or double underscore (`_` or `__`). This tells other readers the variable can be safely ignored:

```python
for __ in range(25):
    print("Ni!")
```

Quantic notes that a single underscore is more common. It still uses the double underscore, which it calls a "dunder," for the rest of the course, citing an article that gives reasons to prefer it.

> **Beyond the course:** `enumerate()` returns a lazy *iterator*. It produces each `(count, item)` pair only when the loop asks for the next one, and it can be consumed only once. Its documented behavior is equivalent to this generator:
>
> ```python
> def enumerate(iterable, start=0):
>     n = start
>     for elem in iterable:
>         yield n, elem
>         n += 1
> ```
>
> Two consequences follow. First, `print(enumerate(ranks))` shows something like `<enumerate object at 0x...>` instead of the pairs. Wrap it in `list(...)` to see them. Second, if you store an `enumerate` object and loop over it twice, the second loop gets nothing.
>
> In the rodeo challenge, `randint` draws each number independently, so two riders can get the same horse. If horses must be unique, `random.sample(range(1, 26), 3)` draws three distinct numbers, which you can then pair with riders using `zip()` from the next lesson.

### What the practice questions checked

- What `enumerate()` returns on each iteration: a `(count, item)` tuple, counting from 0.
- Unpacking order: counter first, then item.
- Using `start=` (or a second positional argument) instead of arithmetic on the counter.
- Why `enumerate()` beats a manual counter: shorter, automatic, faster.
- How `enumerate()` behaves on tuples (ordered), sets (arbitrary order), strings (characters), and dictionaries (keys only).
- Using `d.items()` for key-value pairs, and the `count, (key, val)` nested-unpacking syntax.
- `enumerate()` is a function, so `enumerate(x)` and not `x.enumerate()`.

---

## Lesson 1.2: Combining Iterables with zip()

**Lesson goals:** Use `zip()` to iterate over multiple iterables simultaneously. Use `dict()` and `zip()` to combine two iterables into a dictionary.

### The problem: parallel iterables

Up to now, each `for` loop has worked on one iterable. With what you already know, you might pair kayakers with kayaks like this:

```python
kayaks = ["Drifter", "Popeye", "Minnow"]
people = ["Omeri", "Taua", "Naomi"]

for i in range(len(kayaks)):
    print(f"{people[i]} will be in {kayaks[i]}.")
```

The problem: **indexing in `for` loops is not Pythonic.** Two distractors were rejected:

- "The lists aren't ordered." They are, because lists are ordered.
- "More people than kayaks causes an `IndexError`." This loop runs over `range(len(kayaks))`, so it stops once `kayaks` runs out. You'd get the `IndexError` if you looped over `range(len(people))` and `people` were longer.

### Definition

> The built-in function **zip()** puts iterables together into a single, combined iterable.

The course summary adds that it combines them "into a single combined iterable of tuples." Quantic's picture is a zipper: two separate rows of teeth, each an "iterable object," become one "combined iterable."

### How `zip()` pairs elements

The Erie Canal example uses two tuples. `points` holds major points along the canal, starting with `"Troy"`. `dists` holds their distances from the start of the canal in Troy, NY, starting `0, 2.7, ...`.

```python
for pair in zip(dists, points):
    print(pair)
```

- The first item `zip()` returns is a tuple of **the first element of `dists`** and **the first element of `points`**, in that order.
- The second item holds **the second elements of `dists` and `points`**, and so on.

The tuple order follows the argument order. With tuple unpacking you get clean, formatted output:

```python
for point, dist in zip(points, dists):
    print(f"{point}: {dist} mi.")
```

From the course summary:

```python
for owner, dog in zip(owners, dogs):
    print(f"{owner} has a dog named {dog}.")
```

### Building a dictionary with `dict(zip(...))`

To get a dictionary with the points as keys and the distances as values:

```python
point_dists = dict(zip(points, dists))
print(point_dists)
```

Why it works: `zip(points, dists)` returns **tuples** with one item from each iterable. `dict()` takes those tuples and builds a dictionary in which **the first element of each tuple is the key and the second is the value**. Quantic cites the `dict()` docs: `dict` builds a dictionary when its positional argument is an iterable of two-object items.

From the course summary:

```python
clients = dict(zip(owners, dogs))
```

Quantic contrasts this with the unPythonic alternative:

```python
for point, dist in zip(points, dists):
    point_dists[point] = dist
```

It says this version is "more verbose and less expressive" and "about 30% slower" than `dict(zip(points, dists))`.

Practice: numbers as keys, cubes as values.

```python
nums = (1, 2, 3)
cubes = (1, 8, 27)
cube_dict = dict(zip(nums, cubes))   # {1: 1, 2: 8, 3: 27}
```

Mistakes from the feedback:

- `zip` on its own "doesn't return the dictionary itself."
- `{` would start a literal, as in `cube_dict = {1: 1, 2: 8, 3: 27}`. "There's a better way."
- `dict.zip(` assumes `zip` is a method of `dict`, but both are functions.
- `zip(cubes, nums)` makes the cubes the keys.
- `zip(nums + cubes)` gives one iterable of single-element tuples, and `dict()` rejects them. Quantic calls this a `TypeError` (see "Where Quantic differs").

### Choosing the right tool (river quiz)

| Task | Correct | Rejected, and why |
| --- | --- | --- |
| Print river names and lengths from two tuples | `for river, length in zip(rivers, lengths):` | `enumerate(rivers, lengths)`: `enumerate()` gives a counter and can't pair two iterables. `dict(rivers, lengths)`: `dict(iter1, iter2)` doesn't build a dictionary from two iterables, and a dictionary loop would also need `items()` |
| Make a dictionary of river → length | `river_lengths = dict(zip(rivers, lengths))` | `zip(dict(rivers, lengths))` has the right pieces in the wrong order. `dict(rivers, lengths)` "would be a pretty straightforward way to do it," but Python doesn't support it |
| Print a numbered list from the dictionary | `for num, (river, length) in enumerate(river_lengths.items(), start=1):` | `(river, length), num` gets the unpacking order wrong. `zip(river_lengths.items(), start=1)` raises a `TypeError`, because `zip()` doesn't generate a counter |

Quantic's note on the third task: if you didn't need a dictionary, you could replace `river_lengths.items()` with `zip(rivers, lengths)`, so you'd be enumerating over a zip.

```python
for num, (river, length) in enumerate(river_lengths.items(), start=1):
    print(f"#{num}: {river} River - {length} km.")
```

### Coding Challenge II: Tasmanian rivers (`zip()` with three iterables)

`zip()` can handle more than two iterables. With `a = [1, 2, 3]`, `b = [4, 5, 6]`, `c = [7, 8, 9]`, `zip(a, b, c)` returns `(1, 4, 7)`, then `(2, 5, 8)`, then `(3, 6, 9)`.

Target output:

```text
The Macquarie River is a 21 km-long Class 1 river.
The Arthur River is a 128 km-long Class 2 river.
The Picton River is a 20 km-long Class 3 river.
```

Quantic's sample answer:

```python
rivers = ["Macquarie", "Arthur", "Picton", "Tyenna", "North West Bay"]
distances = [21, 128, 20, 24, 24]
ratings = [1, 2, 3, 4, 5]

for river, distance, rating in zip(rivers, distances, ratings):
    print(f"The {river} River is a {distance} km-long Class {rating} river.")
```

### Pro tip: `else` on loops

You can put an `else:` block at the end of a `for` or `while` loop. If Python finishes the loop without hitting a `break`, it runs the `else:` block. If it hits `break`, it skips the `else:` block. "It's not frequently used, but you'll know what it's doing if you see it in someone else's code!"

```python
for raft, capacity in rafts.items():
    if capacity >= 7:
        print(f"We'll book {raft}.")
        break
else:
    print("We're gonna need a bigger boat.")
```

Lesson 1.5 uses this pattern in the card recommendation algorithm.

> **Beyond the course:**
>
> - **Unequal lengths.** `zip()` stops as soon as the *shortest* input runs out, without any warning. `list(zip([1, 2, 3], "ab"))` gives `[(1, 'a'), (2, 'b')]`, and the `3` is silently dropped. This is a common source of data bugs. Since Python 3.10 you can write `zip(a, b, strict=True)`, which raises `ValueError` if the inputs have different lengths (PEP 618). If you want to pad the shorter inputs instead, use `itertools.zip_longest(a, b, fillvalue=None)`.
> - **Laziness.** Like `enumerate()`, `zip()` returns a one-shot iterator. `print(zip(a, b))` shows a `zip` object, and you need `list(zip(a, b))` to see the tuples.
> - **Unzipping.** `zip(*pairs)` reverses a zip. `names, lengths = zip(*[("Arthur", 128), ("Picton", 20)])` gives `names == ("Arthur", "Picton")` and `lengths == (128, 20)`.
> - **Mental model.** `zip()` corresponds to iterating "columns" of parallel lists as "rows." If you notice yourself keeping several parallel lists in sync, that's often a sign the data wants to be a list of tuples, a dictionary, or a small class.
> - **`for`/`else` naming.** Many developers read the loop's `else` as "no break." The official tutorial describes it as the clause that runs when the loop completes without a `break`. It fits "search, and do something if not found" logic best.

### What the practice questions checked

- Why `range(len(...))` indexing is unPythonic, and when it would or wouldn't raise `IndexError`.
- The order of elements in `zip()`'s tuples, which follows the argument order.
- Writing `for a, b in zip(x, y):`.
- `dict(zip(keys, values))`: the first iterable supplies the keys, and both `dict` and `zip` are functions.
- Telling apart `zip()` (pair corresponding elements), `enumerate()` (add a counter), and `dict()` (build a dictionary from pairs).
- Combining `enumerate()` with `.items()` and nested unpacking.

---

## Lesson 1.3: Nested For Loops

**Lesson goal:** Combine two `for` loops to iterate over multiple collections.

### Setting up: a deck of cards

The lesson builds a "Python Cardroom" with a standard deck: ranks ace through king, and suits of spades, hearts, diamonds, and clubs. Start with two tuples:

```python
suits = ("Spades", "Hearts",
         "Clubs", "Diamonds")
ranks = ("Ace", "Two", "Three",
         "Four", "Five", "Six",
         "Seven", "Eight", "Nine",
         "Ten", "Jack", "Queen",
         "King")
```

The best way to iterate over a tuple and get every value is a `for` loop. A `while` loop would need a counter to index the tuple, which isn't Pythonic. `enumerate()` gives you another iterable, not a way to iterate. To get **every combination** of suit and rank, nest two `for` loops:

```python
deck = []
for suit in suits:
    for rank in ranks:
        deck.append((rank, suit))
print(deck)
```

### How nested loops execute

From the course summary:

> Nested `for` loops allow you to get all the possible combinations of elements from two iterables.
>
> Python gets an element from the outermost loop first, then iterates through all the elements in the innermost loop before moving on to the next element in the outermost loop.

Step by step, from the practice questions:

1. At the outer loop, Python sets `suit` to `"Spades"`. Tuples are ordered, so you always get the first element first. You'd only get `0` with `range(len(suits))`, and only a random element if `suits` were a set.
2. In the inner loop, Python sets `rank` to `"Ace"`, the first element of `ranks`. It would be `"S"` only if the loop were `for rank in suit`.
3. After appending that tuple, Python **gets the next `rank` and leaves `suit` unchanged**.
4. When the inner loop runs out, Python **exits that loop, returns to the outer loop, and gets the next value in `suits`**. You can see this in the deck where `King` of Spades is followed by `Ace` of Hearts. If both loops ended at that point, the deck would have only 13 cards.
5. When both iterables are exhausted, Python **exits both loops and continues with the program**. The deck holds 4 × 13 = 52 cards. There's no `IndexError`, because no indexes are involved, and the outer loop doesn't restart, which would make the program run forever.

The course summary's numeric example:

```python
for a in [1, 2, 3]:
    for b in [4, 5, 6]:
        print(a, b)
```

The output order is `1 4`, `1 5`, `1 6`, `2 4`, `2 5`, `2 6`, `3 4`, `3 5`, `3 6`. It is **not** `1 4`, `2 4`, `3 4`, `1 5`, .... "The innermost loop will iterate over its contents for each element in the outermost loop."

### Nested loops vs. `zip()`

This is a key distinction. "Nesting `for` loops works just like `zip()`" is **false**. Quantic's feedback: "`zip()` combines elements of two iterables into pairs. By contrast, nesting `for` loops generates each possible combination of elements." Zipping suits with ranks would give only four cards (Ace of Spades, Two of Hearts, Three of Clubs, Four of Diamonds).

### Shuffling and dealing

Add `from random import shuffle` at the very top of the file. Quantic promises to explain `from ... import` syntax in a later course. Then:

```python
shuffle(deck)
print(deck)
```

Run it a few times to check the shuffle. Next, deal **four hands of five cards each**.

**Data structure for the hands:** a list of empty lists.

```python
hands = [[], [], [], []]
```

- `[(), (), (), ()]` doesn't work because tuples are immutable, so you can't add cards to them.
- `{[], [], [], []}` doesn't work because sets are unordered, so you can't keep the hands straight. (In fact, lists can't be put in a set at all; see the note below.)
- Quantic says it will teach "a cleaner way to do this later in the curriculum."

**Loop order:** each hand should get one card in turn, like a real deal.

```python
for __ in range(5):        # outer: five rounds
    for hand in hands:     # inner: one card to each hand per round
        # code to deal a card here
```

If `for hand in hands:` were the outer loop, the first hand would get the first five cards, then the next hand the next five, and so on.

**Dealing a card:** remove the top card from the deck and add it to the hand.

```python
hand.append(deck.pop(0))
```

- `pop(0)` removes the first item and returns it, and `append()` adds it to the hand.
- `deck.pop()` with no index removes the **last** item (see note 2 of the docs' mutable-sequence table).
- `deck.remove(0)` is wrong because `remove()` searches for a *value*, not an index.
- `hand.add(...)` is wrong because lists have no `add()` method.

The complete deal:

```python
hands = [[], [], [], []]
for __ in range(5):
    for hand in hands:
        hand.append(deck.pop(0))

for num, hand in enumerate(hands, start=1):
    print(f"Hand {num}: #{hand}")
```

### Coding Challenge III: Print each hand

"A common nested `for` loop task is accessing individual elements in a nested data structure." Quantic's hint is to describe the task in plain language first: for each hand, print the headline "Player x's cards:", then for each card in that hand, print the rank and suit.

Target output:

```text
Player 1's cards:
Two of Clubs
Ten of Clubs
Five of Clubs
Ten of Hearts
Ace of Hearts
Player 2's cards:
Three of Hearts
...
```

Quantic's sample answer:

```python
for nth_hand, hand in enumerate(hands, start=1):
    print(f"Player {nth_hand}'s cards:")

    for card in hand:
        print(f"{card[0]} of {card[1]}")
```

Each `card` is a `(rank, suit)` tuple, so `card[0]` is the rank and `card[1]` is the suit.

### Pro tip: nesting `while` and `for`

You can nest mixed loop types just as you can nest mixed data structures. This deals every card that can be split evenly among the hands:

```python
while len(deck) >= len(hands):
    for hand in hands:
        hand.append(deck.pop(0))
```

Try it with a fifth hand added to `hands` to see what's left in `deck` afterward. With 52 cards and 5 hands, each hand gets 10 cards and 2 are left over.

> **Beyond the course:**
>
> - **Cartesian product.** A two-level nested loop over sets A and B produces the *Cartesian product* A × B, with |A| × |B| results. The standard library has it built in: `itertools.product(suits, ranks)` yields `(suit, rank)` pairs in the same order as the nested loop, with the outer loop's iterable first. A list comprehension is the other common idiom: `deck = [(rank, suit) for suit in suits for rank in ranks]`. The `for` clauses read in the same order as the nested loops.
> - **Cost.** Nested loops multiply. Two loops over n items each do n² iterations of the body, which is fine for 52 cards but matters when n is in the millions.
> - **Unpacking instead of indexing.** In the challenge solution, `for rank, suit in hand: print(f"{rank} of {suit}")` avoids `card[0]` and `card[1]`, and it fits the course's anti-indexing theme better.
> - **The "cleaner way" for empty hands** is probably `hands = [[] for __ in range(4)]`. Avoid `[[]] * 4`: it creates four references to *the same* list, so appending to one hand appends to all of them.
> - **`pop(0)` cost.** Removing from the front of a list shifts every remaining element, so it costs O(n). `pop()` from the end costs O(1). Because the deck is shuffled, dealing from the end is just as random. For true queue behavior, use `collections.deque` and its `popleft()` method.
> - **Sets of lists.** `{[], [], [], []}` doesn't just lose order. It raises `TypeError: unhashable type: 'list'`, because set members must be hashable, and mutable lists aren't.

### What the practice questions checked

- Nested loops give every combination, and `zip()` gives only corresponding pairs.
- Execution order: the inner loop finishes completely for each outer element.
- The deck has 4 × 13 = 52 cards, and both loops exit when exhausted.
- Choosing a list of lists for the hands, not tuples (immutable) or a set (unordered).
- Putting the round loop outside and the hand loop inside to deal one card at a time.
- `hand.append(deck.pop(0))`, and why `pop()`, `remove(0)`, and `add()` are wrong.

---

## Lesson 1.4: Looping Pitfalls

**Lesson goal:** Explain why you can't insert or delete items in a collection while you're iterating over it, and then troubleshoot your way around this limitation.

### The rule

From the course summary:

> Don't insert or delete items from a list, dictionary, or set while iterating over them. Instead, make a copy to iterate over.

Quantic sends learners to the note at the end of the `for` statement section of the Python reference docs. The potential problem it addresses is **inserting or deleting items from a sequence while iterating over it**. That's different from changing an item's value, and different from iterating over an unordered type like a set. In passing, Quantic defines a **suite** as the docs' formal term for "the group of indented statements following a compound statement like `for`, `if`, `while`, etc."

### Seeing the bug

```python
drivers = ["Ricky", "Danica", "Al"]
for name in drivers:
    if len(name) > 4:
        drivers.remove(name)
print(drivers)       # ['Danica', 'Al']  <- Danica survived!
```

`remove()` is a method called on the list. It is not a function `remove(name, drivers)`. `del drivers[name]` would only work if `name` were a numeric index.

**Why Danica isn't removed.** This walk-through is the core explanation, so learn it:

1. Python tracks the next item with an **internal counter**, which starts at **0**. Quantic notes that this *internal* index doesn't cause the inefficiency problems it warned about with user-written indexes.
2. `"Ricky"` (index 0) is removed. Removing an item shifts every later item one position to the left, so **`"Danica"` is now at index 0**.
3. Python increments the counter to **1**.
4. The item at index 1 is now **`"Al"`**. The loop skipped Danica, because it never ran with an index that pointed to her.

> "Since Python keeps track of the next item in the list using its internal index, changing indexes causes it to skid out of control."

### The fix: iterate over a temporary copy

The docs say to **make a temporary copy of the list**. "Since Python is iterating over a copy of the list, you're free to do whatever you want to the original."

```python
drivers = ["Ricky", "Danica", "Al"]
for name in drivers.copy():
    if len(name) > 4:
        drivers.remove(name)
print(drivers)       # ['Al']
```

There are three ways to copy a list:

- `drivers.copy()`, the `copy()` method. Note that `copy(drivers)` is the wrong syntax.
- `list(drivers)`, the built-in function that makes a list from any iterable. The course summary uses this one.
- `drivers[:]`, a slice copy (see the pro tip below).

The course summary's version:

```python
for item in list(my_list):
    if len(item) > 4:
        my_list.remove(item)
```

Two wrong fixes: "use a `while` loop and `break` statements" ("This isn't going to fix things"), and "step through the loop with a silly walk."

### Which types does the docs note cover?

The docs note applies to **mutable sequences**. Of Python's standard iterable types, that means **lists only**:

- Dictionaries and sets are mutable but not sequences. "Sequences are ordered and can be sliced."
- Tuples and strings are sequences but not mutable, so you can't add to or remove from them anyway.

### Sets and dictionaries: `RuntimeError`

Change `drivers` to a set and run the loop again. Python stops with a **`RuntimeError`**, "like a red flag on the track." You get the same error with a dictionary. It isn't an `IndexError` (sets have no indexes), and there's no such thing as an `IterationError`.

The fix is the same: copy first.

```python
drivers = {"Ricky", "Danica", "Al"}
for name in drivers.copy():
    if len(name) > 4:
        drivers.remove(name)
print(drivers)
```

Dictionaries have a `copy()` method too. For a dictionary named `track_lengths`, you'd write `track_lengths.copy()`.

### `while` loops are not restricted

```python
cars = ["Ferarri", "Ford",
        "Audi", "Ford"]

while "Ford" in cars:
    cars.remove("Ford")

print(cars)      # ['Ferarri', 'Audi']
```

This works, so the restriction on adding or removing elements **doesn't apply** to `while` loops. "You're allowed to add and remove list, set, and dictionary elements in a `while` loop."

### Changing values is fine; adding or removing is not

Quantic's "crash ahead?" quiz:

| Code | Verdict | Why |
| --- | --- | --- |
| `for t in lap_times:` with `lap_times.remove(t)` inside | Crash | Removes from the list being iterated |
| `for t in lap_times.copy():` with `lap_times.remove(t)` inside | Clear | Iterates over a copy |
| `for car in cars: cars[car] = cars[car].lower()` (dict) | Clear | "There's no rule against changing elements in a collection as you iterate over it. You just can't add or remove them." |
| `for car in cars: cars[car + 1] = cars[car].lower()` (dict) | Crash | Assigning to a new key *adds* an entry |
| `for car in cars.copy(): cars[car + 1] = ...` | Clear | Iterates over a copy |

The first case behaves just like the drivers example. With `lap_times = [42, 72, 63, 39]`, removing `72` shifts `63` into its slot, the loop moves past it, and the result is `[42, 63, 39]`. Notice that there's no error, only a wrong answer.

### Coding Challenge IV: All unique pairs

Given a list of unique entries, use nested loops to build a list of every possible pair as a tuple. For `[1, 2, 3, 4]`:

```python
[(1, 2), (1, 3), (1, 4),
 (2, 3), (2, 4), (3, 4)]
```

The order inside each tuple doesn't matter. Don't include duplicate elements such as `(1, 1)` or duplicate pairs such as both `(1, 2)` and `(2, 1)`. Do it **without using indexes**.

**Quantic's approach:** start by describing the task in plain language.

- The first element combines with the second, then the third, then the fourth, and so on to the last.
- The second combines with the third, the fourth, and so on to the last.
- The third combines with the fourth, and so on.
- This continues until the second-to-last element combines with the last.

Each bullet is one iteration of an **outer loop** over every element except the last, which is `my_list[:-1]`. On each outer iteration, an **inner loop** runs over a part of the list that is one element shorter each time. Removing the first element before the inner loop with `my_list.pop(0)` gives the right part every time. "Keep in mind that slicing returns a copy of the original sequence, so using `pop()` is safe in the outer loop."

Sample answer 1:

```python
my_list = [1, 2, 3, 4]
combos = []

for elem1 in my_list[:-1]:
    my_list.pop(0)

    for elem2 in my_list:
        combos.append((elem1, elem2))
```

Sample answer 2, which Quantic says you "might find more straightforward":

```python
my_list = [1, 2, 3, 4]
combos = []

for elem1 in my_list[:-1]:
    for elem2 in my_list:
        if elem1 != elem2 and elem1 < elem2:
            combos.append((elem1, elem2))
```

Quantic's commentary on the second version: its only disadvantage is that "it takes twice as many iterations to complete," because on every outer iteration the inner loop also passes over entries that aren't valid pairs. On the last outer iteration, for example, the inner loop goes through all of `my_list` but adds only the very last entry. Then the key advice: "unless your list is enormous, you shouldn't worry too much about performance. **Code that works right is much better than code that works fast.**"

### Pro tip: `a[:]` copies a list

The docs for `for` use `for x in a[:]:`. Recall that `var[:x]` returns elements from index 0 up to `x`, and `var[y:]` returns elements from `y` to the end. So `var[:]` returns every element from index 0 to the end. In other words, it makes a copy. Quantic notes this only works for mutable sequences, and lists are the only mutable sequence type the course covers. On an immutable sequence such as a tuple or string, `[:]` returns the same object.

> **Beyond the course:**
>
> - **Why lists misbehave silently but sets and dicts raise errors.** A list iterator holds only an integer position, so if the list shifts under it, the iterator has no way to tell. Sets and dicts are hash tables. Adding or removing entries can resize and rehash the table, which would leave the iterator's position meaningless. CPython checks for a size change and raises `RuntimeError: Set changed size during iteration` or `dictionary changed size during iteration`. Changing a dict *value* doesn't change the table's structure, which is why it's allowed. Note that the check is on *size*: some mutations, like removing one key and adding another, can slip through and still cause undefined iteration results. Don't rely on getting the error.
> - **Build a new collection instead of mutating.** The idiomatic Python fix is often not "copy, then mutate" but "filter into a new object." The official tutorial gives the same advice: it's usually simpler and safer to create a new list than to change one while looping over it.
>
>   ```python
>   drivers = [name for name in drivers if len(name) <= 4]
>   card_scores = {c: s for c, s in card_scores.items() if s <= credit_score}
>   ```
>
>   Each runs in a single O(n) pass. The copy-and-`remove()` pattern is O(n²) on lists, because every `remove()` searches and shifts. The `while "Ford" in cars` loop is also O(n²): every pass rescans the list.
> - **Another list trick.** Iterating backward, `for name in reversed(drivers):`, lets you remove the current item safely. Removal shifts only the items you've already visited.
> - **Pairs in the standard library.** `itertools.combinations(my_list, 2)` produces exactly the challenge's output and works for any element type. Sample answer 2 depends on elements being orderable with `<` (and its `elem1 != elem2` test is redundant, since `<` already rules out equal values). Sample answer 1 *empties* `my_list` down to its last element. If you need to keep the original, run it on `remaining = list(my_list)`. An index-light version that doesn't mutate: `for i, a in enumerate(items): for b in items[i + 1:]: ...`.
> - **Other mutable sequences.** Besides `list`, the standard library has `bytearray`, `array.array`, and `collections.deque`. A `deque` raises `RuntimeError` if it's changed during iteration, unlike a list.

### What the practice questions checked

- The docs note is about inserting or deleting during iteration, not changing values.
- The internal-counter explanation of why `"Danica"` is skipped.
- The fix (iterate over `.copy()`, `list(...)`, or `[:]`), with correct syntax.
- "Mutable sequence" means lists among the standard types.
- Sets and dicts raise `RuntimeError`, and the fix is again `.copy()`.
- `while` loops aren't subject to the restriction.
- Changing values during iteration is allowed. Adding keys (assigning to a new key) or removing entries is not.

---

## Lesson 1.5: Write a Program: Credit Where It's Due

**Lesson goal:** Use advanced looping techniques to work with collections of credit card info.

Scenario: on your first day at CreditZen, you and team lead Celeste build a program that gives users customized credit card recommendations. CreditZen works with three banks, and each bank offers three card types: student, travel, and cash back.

### Step 1: All nine cards, using nested loops

The right tool for building every bank/card-type combination is **nested `for` loops**, which "generate all possible combinations of the elements of two iterables." The rejected options:

- `zip()` pairs only corresponding elements.
- `else` in a `for` loop is "about doing something when the loop completes."
- `enumerate()` generates a counter.

You want all the first bank's cards, then all the second's, then all the third's, so the bank loop goes outside:

```python
banks = ["Safe", "Secure", "Trusty"]
card_types = ["Student", "Cash Back", "Travel"]
cards = []

for bank in banks:
    for card_type in card_types:
        cards.append(f"{bank} Bank {card_type}")
```

### Step 2: A dictionary of card → minimum score

Celeste supplies the minimum credit scores, in the same order as `cards`:

```python
scores = [500, 720, 420, 600, 530,
          600, 700, 605, 775]

card_scores = dict(zip(cards, scores))
```

`zip()` yields `(card, score)` tuples, and `dict()` turns them into a dictionary. Rejected answers: wrapping only in `zip(` gives an iterable of tuples, not a dictionary. `enumerate(` adds a counter nobody asked for. `combine(` isn't a function ("Python doesn't 'do' synonyms"). `scores, cards` would make the scores the keys.

### Step 3: Fixing the predecessor's filter code

The predecessor's attempt to remove cards whose requirements are too high:

```python
credit_score = int(input("Credit score? "))

for card, score in card_scores:
    if credit_score < score:
        del card_scores[card]
```

It has two bugs:

1. **It deletes from `card_scores` while iterating over it.** "Deleting from a collection while iterating over it with `for` is a no-no."
2. **It only gets the keys from `card_scores`**, because using a dictionary's bare name in a `for` loop returns only its keys.

"Not using the `remove()` method" is *not* a bug, because dictionaries have no `remove()` method. `del` is correct.

The fix:

```python
credit_score = int(input("Credit score? "))

for card, score in card_scores.copy().items():
    if credit_score < score:
        del card_scores[card]
```

- `dict(card_scores)` also works as a copy, and the coding-challenge PDF uses `dict(card_scores).items()`.
- Iterating over `card_scores.items()` directly would still clash with the `del`.
- `.values()` would put a score in `card`. A bare `:` gives only keys.

> **Beyond the course:** with the original bug, the loop crashes before any deletion happens. Each key is a string such as `"Safe Bank Student"`, and unpacking a 17-character string into `card, score` raises `ValueError: too many values to unpack`.

### Step 4: The recommendation algorithm (`break` and `for`/`else`)

Ask which type of card the user wants, then recommend the first eligible card that matches. If the user types `travel`, for example, return the first card with "travel" in its name.

```python
card_type = input("Type? ").lower()
for card in card_scores:
    if card_type in card.lower():
        print(f"Try {card} card.")
        break
```

The full version in the coding-challenge PDF adds an `else` clause that runs when no card matched (no `break`). It also uses the long-prompt style from the pro tip below:

```python
card_type = input("What type of card (student, "
                  "cash back, travel)? ").lower()

for card in card_scores:
    if card_type in card.lower():
        print(f"We recommend the {card} card!")
        break
else:
    print(f"We can't offer you a {card_type} card.")
```

Lowercasing both the input and the card name makes the match case-insensitive. The `in` operator tests for a substring.

### Step 5: Testing

Quantic had learners run these test cases:

| Credit score | Type | Expected result | Why |
| --- | --- | --- | --- |
| 705 | student | Safe Bank Student card | First eligible match in dictionary order. Trusty Bank Student also qualifies, but on Python 3.7+ the algorithm should recommend Safe first |
| 450 | cash back | no offer | Cash back cards need 720, 530, and 605 |
| 450 | travel | Safe Bank Travel card | Needs 420. Secure Bank Travel needs 600 |
| 540 | cash back | Secure Bank Cash Back card | Needs 530 |

Quantic's takeaway: "You tested multiple input conditions designed to exercise different paths that the code could take. Testing is a key part of software development." The slide image shows the stages alpha test → beta test → release.

### Step 6: List every eligible card with `enumerate()`

The Customer Experience Team wants a numbered list of *all* eligible cards:

```text
All the cards you're eligible for:
#1: the Safe Bank Student card
#2: the Secure Bank Cash Back card
...
```

The right function for getting a counter plus the dictionary's keys is `enumerate()`. "`enumerate()` replaces unPythonic index-based approaches." `zip()` combines iterables. `count()` is a *method* that counts occurrences in a sequence. `ranks()` doesn't exist. Replace the algorithm code with this, or comment it out. Quantic: "Electrons are free!" The PDF comments it out with `##`, which is IDLE's "Comment Out Region" style.

```python
print("All the cards you're eligible for:")

for num, card in enumerate(card_scores, start=1):
    print(f"#{num}: the {card} card.")
```

### Coding Challenge V: Print CreditZen's offerings with three-way `zip()`

New data, interest rates, goes in after `scores` is defined:

```python
rates = [5.2, 7.9, 14.0, 12.5, 6.7,
         19.9, 5.2, 10.0, 12.9]
```

Before asking for the user's credit score, print every offering **without using indexes**:

```text
CreditZen proudly offers:
Safe Bank Student: 5.2% (500 credit score needed)
Safe Bank Cash Back: 7.9% (720 credit score needed)
Safe Bank Travel: 14.0% (420 credit score needed)
```

The solution zips three parallel lists. Quantic notes this code could go anywhere after `scores` is defined, but it makes sense to show the offerings before the user enters a score. Here is the complete program as given in the coding-challenge PDF, with that PDF's f-string typo corrected (see "Where Quantic differs"):

```python
banks = ["Safe", "Secure", "Trusty"]
card_types = ("Student", "Cash Back", "Travel")
cards = []

for bank in banks:
    for card_type in card_types:
        cards.append(f"{bank} Bank {card_type}")

scores = [500, 720, 420, 600, 530,
          600, 700, 605, 775]

rates = [5.2, 7.9, 14.0, 12.5, 6.7,
         19.9, 5.2, 10.0, 12.9]

print("CreditZen proudly offers:")

for card, score, rate in zip(cards, scores, rates):
    print(f"{card}: {rate}% ({score} credit score "
          "needed)")

card_scores = dict(zip(cards, scores))

credit_score = int(input("Credit score? "))

for card, score in dict(card_scores).items():
    if credit_score < score:
        del card_scores[card]

print("All the cards you're eligible for:")

for num, card in enumerate(card_scores, start=1):
    print(f"#{num}: the {card} card.")
```

### Pro tip: breaking long strings across lines

If a long string sits inside parentheses, Python lets you split it into segments on separate lines, and the adjacent pieces are joined automatically:

```python
card_type = input("What type of card (student, "
                  "cash back, travel)? ").lower()
```

This works with f-strings too, but each segment that contains `{}` placeholders needs its own `f` prefix:

```python
print(f"Hi there, valued customer {name}. "
      f"We recommend the {card} card for you!")
```

> **Beyond the course:**
>
> - **Why "first match" is predictable.** Since Python 3.7, the language guarantees that dictionaries keep insertion order. Before that, the order was an implementation detail. That's why Quantic's test feedback mentions Python 3.7 or later.
> - **Filtering without copy-and-delete.** `eligible = {c: s for c, s in card_scores.items() if s <= credit_score}` builds a new dictionary in one step.
> - **Implicit concatenation needs care with spacing and commas.** Each segment is joined exactly as written, so a missing trailing space produces `"credit scoreneeded"`. In a list, a missing comma silently merges two items: `["a" "b", "c"]` is `["ab", "c"]`.
> - **Parallel lists are fragile.** `cards`, `scores`, and `rates` stay in sync only by position. In real code you'd keep one record per card, such as a tuple, dict, or dataclass. If you do zip parallel lists, `zip(..., strict=True)` (Python 3.10+) catches length mismatches.
> - **Input validation.** `int(input(...))` raises `ValueError` on non-numeric input. A later course's material on runtime errors and exception handling is where that gets handled.

### What the practice questions checked

- Picking nested loops for "all combinations" over `zip()`, `else`, or `enumerate()`.
- `dict(zip(cards, scores))` and its argument order.
- Spotting two bugs: deleting during iteration, and iterating a dict's keys only. Knowing dicts have no `remove()`.
- The fix `card_scores.copy().items()` (or `dict(card_scores).items()`).
- Writing the `for` / `if ... in ...lower()` / `break` search loop.
- Predicting outputs for the test inputs.
- `enumerate(card_scores, start=1)` for the numbered eligible-card list.

---

## Glossary

- **`break`**: Exits the innermost enclosing loop immediately. With a loop's `else` clause, a `break` means the `else` block is skipped.
- **`copy()`**: A method on lists, sets, and dictionaries that returns a copy. You iterate over the copy so the original can be changed safely: `drivers.copy()`, `track_lengths.copy()`.
- **Counter**: The running number `enumerate()` pairs with each item. It's the first element of each tuple, starts at 0 by default, and is set with `start`.
- **`dict()`**: Built-in function that, given an iterable of two-element tuples (such as the output of `zip()`), builds a dictionary using each tuple's first element as the key and second as the value.
- **`enumerate()`**: Built-in function that "generates a counter to go along with the elements of an iterable." It returns two-element tuples `(counter, item)`, starts counting at 0, and accepts an optional `start` argument "that starts the counter at a specific value." It's a function, not a method.
- **`for`/`else`**: An `else:` block attached to a `for` or `while` loop. It runs only if the loop finishes without hitting `break`.
- **Ignored (throwaway) variable**: A loop variable that syntax requires but you don't use. It's named `_` or `__` to tell readers it can be ignored. Quantic uses `__` ("dunder").
- **`items()`**: Dictionary method that returns the key-value pairs as tuples. You need it to get both keys and values in a loop, because iterating over a dictionary's name yields keys only.
- **Keyword argument**: An argument passed by name, such as `start=2014` in `enumerate(ranks, start=2014)`.
- **Looping pitfall**: Inserting or deleting items in a list, dictionary, or set while iterating over it with `for`. Lists silently skip items. Sets and dictionaries raise `RuntimeError`. The fix is to iterate over a copy.
- **Mutable sequence**: An ordered, sliceable, changeable collection. Among the standard types this course covers, that's only lists. Dicts and sets are mutable but not sequences. Tuples and strings are sequences but immutable.
- **Nested `for` loops**: A `for` loop inside another. They "allow you to get all the possible combinations of elements from two iterables." Python takes an element from the outer loop, runs through the entire inner loop, then moves to the next outer element.
- **`pop(i)`**: List method that removes the item at index `i` and returns it. `pop(0)` takes the first item. `pop()` with no index takes the last.
- **Pythonic**: Quantic's standard for idiomatic code: short but clear, letting Python handle bookkeeping such as counters and pairing, and avoiding indexes inside `for` loops.
- **`remove(x)`**: List and set method that removes the first occurrence of the *value* `x`. It is not index-based, and dictionaries don't have it (use `del d[key]`).
- **`RuntimeError`**: The error Python raises when a set or dictionary changes size while a `for` loop is iterating over it.
- **`shuffle()`**: Function from the `random` module (`from random import shuffle`) that randomly reorders a list in place.
- **Slice copy (`a[:]`)**: A slice from index 0 to the end, which makes a copy of a list. On immutable sequences it returns the same object.
- **Suite**: The Python docs' formal term for the group of indented statements after a compound statement such as `for`, `if`, or `while`.
- **Tuple unpacking (including nested)**: Assigning a tuple's elements to separate variables, as in `count, item`. For nested tuples you have to spell out the inner tuple: `count, (key, val) = (0, ("name", "Joe"))`.
- **`zip()`**: Built-in function that "puts iterables together into a single, combined iterable" of tuples. The first tuple holds every iterable's first element, the second tuple every second element, and so on. It accepts two or more iterables. `dict(zip(keys, values))` is the Pythonic way to build a dictionary from two iterables.

---

## Where Quantic differs from other sources

- **`__` vs. `_` for ignored variables.** Quantic standardizes on the double underscore and acknowledges that a single underscore is more common. Most style guides and codebases, and linters that skip unused-variable warnings, expect `_`. The Hitchhiker's Guide to Python recommends `__` because `_` is often bound to `gettext` for translations and holds the last result in the interactive shell. Be ready to read both. Also, "dunder" usually means names with double underscores on both sides, such as `__init__`. Quantic uses it for a bare `__`.
- **Nested-loop output formatting.** The course summary shows the output of `print(a, b)` as `1, 4`, `1, 5`, .... `print(a, b)` actually prints `1 4`, separated by a space with no comma. The lesson's own quiz feedback gets it right.
- **Deck tuple order in feedback.** The deck code appends `(rank, suit)`, so the second card is `('Two', 'Spades')`. Some of Quantic's feedback writes it as `('Spades', 'Two')` and `('Spades', 'King')`. Trust the code.
- **`dict(zip(nums + cubes))` error type.** Quantic's feedback calls this a `TypeError`. On current CPython it raises `ValueError` ("dictionary update sequence element #0 has length 1; 2 is required"). `dict(rivers, lengths)` with two arguments does raise `TypeError`.
- **Set ordering "in Python 3.9 or earlier."** Quantic suggests you'll see set iteration order change between runs on 3.9 or earlier. Run-to-run variation for sets of strings comes from string hash randomization, which is on by default in all current Python 3 versions unless `PYTHONHASHSEED` is fixed, so you may still see it on newer versions. Within a single run, iterating the same unchanged set gives a consistent order. Either way, never rely on set order.
- **"Mutable sequences: lists only."** This is true among the types the course covers. The standard library also has `bytearray`, `array.array`, and `collections.deque`.
- **`while` loops "aren't restricted."** This is accurate, because a `while` loop has no iterator to invalidate. But a `while` loop that walks a list by index can still skip or repeat items when you mutate it. The safety comes from re-evaluating the condition each time, as in `while "Ford" in cars`, not from `while` itself.
- **Performance figures.** "About 25% faster" (`enumerate()` vs. a manual counter) and "about 30% slower" (loop vs. `dict(zip(...))`) are Quantic's measurements and vary by Python version and data size. The real reasons to prefer the idioms are clarity and fewer bugs. Quantic agrees: "Code that works right is much better than code that works fast."
- **Docs version.** Quantic links Python 3.9.1 docs for the `for` statement note. Later documentation organizes and words this differently. The current tutorial's "Looping Techniques" section gives the same advice: create a new list rather than changing one while looping over it.
- **Typos in the coding-challenge PDF.** Challenge II's expected output has "20-km long" (the lesson slide reads "20 km-long"). Challenge V's sample expected output shows "14%" where the code prints `14.0%`. The sample `print` in Challenge V has a curly closing quote (`”`), which is a syntax error, and leaves out the space before "needed", which would print "credit scoreneeded". The corrected program is in Lesson 1.5 above.
- **Redundant condition.** Challenge IV's second sample answer tests `elem1 != elem2 and elem1 < elem2`. The `<` comparison alone is enough.

---

## Further reading

### Official Python documentation

- [Built-in Functions](https://docs.python.org/3/library/functions.html): authoritative entries for `enumerate()`, `zip()` (including `strict`), `dict()`, `list()`, and `range()`, with equivalent pure-Python code.
- [Tutorial: Data Structures, section 5.6 "Looping Techniques"](https://docs.python.org/3/tutorial/datastructures.html): the official short tour of `items()`, `enumerate()`, `zip()`, `reversed()`, and building new lists instead of mutating during a loop.
- [Tutorial: More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html): `break`, `continue`, and `else` clauses on loops, with the canonical examples.
- [Reference: Compound statements (Python 3.9)](https://docs.python.org/3.9/reference/compound_stmts.html): the version of the `for` statement section the course used, including the note about modifying a sequence during iteration and the `a[:]` idiom.
- [Built-in Types](https://docs.python.org/3/builtins/stdtypes.html): the mutable-sequence operations table (`pop`, `remove`, `copy`), plus dict views and the dict constructor's rules.
- [itertools](https://docs.python.org/3/library/itertools.html): `product` (nested loops as a function), `combinations` (Challenge IV in one line), `zip_longest`, and recipes for efficient looping.
- [Time complexity of operations on built-in types](https://docs.python.org/3/builtins/time-complexity.html): shows why `pop(0)` and `remove()` cost O(n) on lists while `pop()` and `append()` are O(1).
- [Command line and environment](https://docs.python.org/3/using/cmdline.html): explains `PYTHONHASHSEED` and hash randomization, the reason set order varies between runs.
- [What's New in Python 3.7](https://docs.python.org/3/whatsnew/3.7.html): where dict insertion order became an official language guarantee, the reason the card recommender's "first match" is predictable.

### PEPs (design rationale)

- [PEP 279: The enumerate() built-in function](https://peps.python.org/pep-0279/): why `enumerate()` was added and the alternatives that were considered.
- [PEP 618: Add Optional Length-Checking To zip](https://peps.python.org/pep-0618/): the reasoning behind `zip(..., strict=True)` and the silent-truncation bugs it prevents.

### Tutorials and style

- [Real Python: enumerate() reference](https://realpython.com/ref/builtin-functions/enumerate/): a compact reference with examples.
- [Real Python: Using the Python zip() Function for Parallel Iteration](https://realpython.com/python-zip-function/): unequal lengths, unzipping with `zip(*...)`, and building dictionaries.
- [Real Python: Python for Loops, The Pythonic Way](https://realpython.com/python-for-loop/): a broader treatment of iteration idioms, including nested loops and loop `else`.
- [Real Python: Iterators and Iterables in Python](https://realpython.com/python-iterators-iterables/): the iterator protocol (`__iter__`/`__next__`) behind the `__next__()` remark in Lesson 1.1, and why `enumerate` and `zip` objects are one-shot.
- [Real Python: Python itertools By Example](https://realpython.com/python-itertools/): worked examples of `product`, `combinations`, and friends.
- [The Hitchhiker's Guide to Python: Code Style](https://docs.python-guide.org/writing/style/): the "Create an ignored variable" idiom Quantic cites, with the reasoning for `__` over `_`.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 5 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
