# Python IV: Advanced Data Types

This course introduces Python's two remaining built-in collection types. **Dictionaries** map keys to values, and **sets** are unordered collections of unique, hashable elements. The course objectives are to "Index information efficiently using dictionaries with key-value pairs" and to "Compare and analyze data using sets."

The course has nine lessons:

| Lesson | Topic | Running example |
| --- | --- | --- |
| 1.1 | Dictionary basics: creating, adding, reading, changing, and deleting entries | City Zoo feeding chart; gas station prices |
| 1.2 | Iterating over dictionaries: `in`, `values()`, `items()`, tuple unpacking, order, sorting | Monty's Motor Mart; United Bank of Python |
| 1.3 | Dictionary operations: `len()`, `get()`, `pop()` | Monty's Motor Mart; bank accounts |
| 1.4 | Sets: creating them and how they differ from dictionaries; overview of the four container types | Café Spamalicious |
| 1.5 | Working with sets: `len()`, `in`, `remove()` vs `discard()`, hashability, set math | Café Spamalicious |
| 1.6 | Analyzing data with sets: `issubset()`, `union()`, `intersection()`, `difference()` and their operators | Café Spamalicious; squares, cubes, and fourths |
| 1.7 | Nesting data structures and choosing between them | Tic-tac-toe; PerfectDate.com; refactoring the café menu |
| 1.8 | Using the official Python documentation; the iterable reference sheet | `str.split()`, `str.index()`/`find()`, `dict.popitem()` |
| 1.9 | Capstone program: Python Gym | Gym machine and muscle tracker |

Most lessons follow the same pattern: concept slides, practice questions, a **Coding Challenge** (Quantic's sample answers appear below), and a closing **Pro tip**. Besides the lessons, Quantic provides a course summary PDF, a "Hashable Types in Python" handout, and an "Iterable Reference Sheet." All three are covered here. The course targets Python 3.9.1, the version of the documentation it links to.

---

## Lesson 1.1: Dictionary Basics

**Lesson goal:** "Create and work with dictionaries, a data type that maps keys to values."

### Motivation: parallel lists and their drawbacks

You're Head of Nutritional Services at the City Zoo and need to track what each animal eats. With only lists, you might keep two parallel lists:

```python
names = ["Ella", "Stripes", "King"]
foods = ["bark", "beef", "hay"]
```

The animal at `names[0]` eats `foods[0]`, and so on. **The drawback: "It's easy for the lists to get out of sync."** If you sorted one list but not the other, or added a name without a food, you'd get "all sorts of weird errors." Wrong answers on this question:

- "Python can only store one list at a time" is false.
- Duplicate values in a list do not cause an error. `["hay", "hay"]` is fine, and there is no `DuplicateError`.

Answering "What does King eat?" also takes two steps. The first uses **`index()`**, which "returns the numerical index of the first element in a list that matches the argument":

```python
king_index = names.index("King")
print(foods[king_index])
```

Common mistakes from the feedback:

- `index(names, ...)` treats a method as a function. The syntax is *`object`*`.`*`method`*`()`.
- `names.index(King)` is missing the quotes. The list holds strings, so you search for a string.
- `foods["King"]` fails because a list can only be indexed by number.
- `foods.king_index` is a `SyntaxError`.

Quantic's comment: "one of Python's superpowers is having elegant ways of doing things. When you think 'there's gotta be a better way,' there often is."

### Definitions

- **Dictionary:** "A Python data type that holds a collection of key-value pairs."
- **Key-value pair:** "Can be thought of like a single entry in a traditional dictionary."
- **Key:** "How you find the definition."
- **Value:** "The definition you want to find."

In the zoo example, the **names** are the keys and the **foods** are the values. Using foods as keys would let you look up an animal by its food, which is the opposite of what's needed.

### What can be a key, and what can be a value

- "Dictionary keys should only be strings, integers, or tuples that contain only strings or integers."
- "Dictionary values can be any data type."
- "You can mix data types within a single dictionary," for both keys and values.

A popover adds: "Floats and Booleans can technically be keys, but for various reasons they're not well suited to the job." The practice feedback says floats "don't work well as dictionary keys because of the way they approximate actual values."

Good keys from the practice: `42`, `"spam"`, `("a", "b")`. Bad keys: `[1, 2, 3]` (a list is *unhashable*, a term covered in Lesson 1.5), `0.3` (float), and `True` (Boolean).

Which of these groups of pairs would work as a dictionary?

| Keys | Values | Works? |
| --- | --- | --- |
| `"KodeSkool"`, `"PythonPrep"`, `"StudyHall"` | `4.78`, `3.95`, `4.42` | Yes. All keys are strings. |
| `42`, `(15, "spam")`, `"Have Food?"` | `"Elsa"`, `["int", "str"]`, `True` | Yes. Keys mix types but are all valid, and values can be anything. |
| `["Lions", 16]`, `["Snakes", 7]`, `["Hens", 23]` | `"Meat"`, `"Mice"`, `"Corn"` | No. The keys are lists. |

> **Beyond the course:** Python's real rule is that a key must be **hashable** (Lesson 1.5), so floats, Booleans, `None`, and `frozenset`s all work. Quantic steers you away from floats and Booleans for two reasons:
>
> - Equal values share a key. Because `True == 1` and `hash(True) == hash(1)`, `{1: "a", True: "b"}` becomes `{1: 'b'}`.
> - Float arithmetic is approximate. `0.1 + 0.2 == 0.3` is `False`, so a key you compute may not match the key you stored.
>
> Strings, integers, and tuples of them avoid both problems.

### Core operations

```python
my_dict = {}                         # create an empty dictionary
my_dict["key_1"] = "value_1"         # add an entry
my_dict["key_1"]                     # return a value
my_dict["key_1"] = "new_value"       # change a value
del my_dict["key_1"]                 # delete an entry
d = {"a": 1, "c": 3, "b": 2}         # create a dictionary that's already populated
```

Points the lesson makes along the way:

- **Curly braces create a dictionary.** `type({})` reports `dict`. Square brackets `[]` create a list and parentheses `()` create a tuple. Quantic prefers the name "braces" to "curly brackets" or "squiggly brackets."
- **Square brackets access entries,** for reading, adding, and changing alike. Quantic's reminder: "it's the same way with tuples." You create a tuple with parentheses but index it with brackets. `feeding("Ella")` makes `feeding` look like a function, and `feeding{"Ella"}` is invalid.
- **In a literal, a colon separates a key from its value and commas separate pairs.** `{"key1": 42, 2: "value2"}` holds `'key1': 42` and `2: 'value2'`.
- **Keys are case-sensitive.** `feeding["king"] = "straw"` creates a new entry. It does not change `"King"`.
- **Deleting uses the `del` statement,** the same syntax as for lists. `remove feeding["king"]` is wrong.
- **A missing key raises `KeyError`.** `print(feeding["Elsa"])` fails this way. It is not a `NameError`.
- **Changing a value uses the same syntax as setting it:** `feeding["Stripes"] = "chicken"`.
- **Assigning to a key that isn't there creates a new entry** (from the coding challenge PDF).

The zoo dictionary, built step by step:

```python
feeding = {}
print(type(feeding))          # <class 'dict'>
feeding["Ella"] = "bark"
feeding["Stripes"] = "beef"
feeding["King"] = "hay"
feeding["king"] = "straw"     # oops: a different key
del feeding["king"]
print(feeding["Ella"])        # bark
feeding["Stripes"] = "chicken"
```

### Conclusions Quantic expects you to draw

- Dictionaries are **mutable**, because you can change, add, and delete entries. Calling them immutable is "Silly as a goose."
- Assigning to an existing key overwrites the old value, so **keys in a dictionary are always unique**.
- Dictionaries **can't be sliced**: "Slicing requires numeric indexes."
- The rules are not reversed. *Keys* are restricted; *values* can be any type.

### Coding Challenge I: gas station prices

Tasks: define `gas_prices` for regular, plus, and super, and print it. Double each price with an augmented assignment operator and print. Add diesel and print. Delete plus (the station ran out) and print.

```python
# Challenge 1 (either form works)
gas_prices = {"regular": 2.00, "plus": 2.50,
              "super": 3.00}
print(gas_prices)

gas_prices = {}
gas_prices["regular"] = 2.00
gas_prices["plus"] = 2.50
gas_prices["super"] = 3.00
print(gas_prices)

# Challenge 2
gas_prices["regular"] *= 2
gas_prices["plus"] *= 2
gas_prices["super"] *= 2
print(gas_prices)

# Challenge 3
gas_prices["diesel"] = 4.00
print(gas_prices)

# Challenge 4
del gas_prices["plus"]
print(gas_prices)
```

The PDF's side notes: there are multiple styles for breaking up a long line (see PEP 8's Code Lay-out section). And "Yes, there is a better way of updating every entry in a dictionary. You'll learn about that next lesson."

### Pro tip: tuple unpacking

```python
a, b = 42, "spam"
```

"First, Python 'packs' a tuple with `42` and `"spam"`, and then the assignment operation 'unpacks' that tuple into the corresponding variables!"

> **Beyond the course:** The parallel-list problem from the start of the lesson has a one-line fix: `feeding = dict(zip(names, foods))`. `zip()` pairs up the two lists and `dict()` turns the pairs into entries. The `dict()` constructor also accepts keyword arguments (`dict(regular=2.0, plus=2.5)`) or any iterable of 2-item pairs.

### What the practice questions checked

- Why parallel lists are fragile: they can get out of sync.
- `names.index("King")` as method syntax with a string argument.
- Which data should be keys (names) and which values (foods).
- Valid key types (string, int, tuple of those) versus invalid ones (list, float, bool).
- `{}` creates a `dict`; access with `[]`; delete with `del`.
- Keys are case-sensitive; a missing key raises `KeyError`.
- Dictionaries are mutable, keys are unique, dictionaries can't be sliced.
- Matching the terms `index()`, dictionary, key-value pair, key, and value.

---

## Lesson 1.2: Iterating over Dictionaries

**Lesson goal:** "Examine the process of iterating over dictionary entries."

The example is the price list at Monty's Motor Mart. Multi-line dictionaries are fine; line the entries up:

```python
prices = {
    "SUV": 15000,
    "Coupe": 9000,
    "Sedan": 22000,
    "Minivan": 7000,
}
```

### Iterating gives you keys

```python
for entry in prices:
    print(entry)        # SUV, Coupe, Sedan, Minivan: just the keys
```

"When you use **in** with a dictionary, Python automatically returns an iterable with the dictionary's keys." You can also call *`dictionary`*`.keys()`, "but outside of a few specialized use cases, you don't need to bother with using the `keys()` method; `in` *`dictionary`* works fine."

### Membership checking

**Membership checking** means "Determining whether an element is in an iterable." It works the same way on strings, lists, tuples, and dictionaries, keeping in mind that `in` *`dictionary`* checks only the keys:

```python
colors = ("red", "white", "green")
if "silver" in colors:
    print("We have it!")
else:
    print("Sorry, we're out.")     # this branch runs

if "Pickup" in prices:
    print("We have one!")
else:
    print("Sorry. Try Li's Lorry Lot.")
```

### `values()` and `items()`

- **`values()`** "returns an iterable with values from a dictionary, which can be used with `in`."
- **`items()`** "returns an iterable with key-value pairs, each in the form of a tuple, which can be used with `in`." They are **tuples, not lists**; a review question tests exactly this.

```python
print(9000 in prices.values())     # True
for price in prices.values():
    print(f"${price}")

for item in prices.items():
    print(item)                    # ('SUV', 15000), ...
```

### Tuple unpacking with `items()`

A three-step build-up:

```python
# Step 1: unpack inside the loop
for item in prices.items():
    car, price = item
    print(car, price)

# Step 2: unpack directly in the for statement (the idiomatic form)
for car, price in prices.items():
    print(f"{car}: ${price}")
```

Quantic calls `for key, value in d.items():` "a very common pattern for working with dictionaries. Write this one down in your list of must-know Python techniques." The coding challenge PDF adds that this "allows you to assign meaningful variable names to the keys and the values vs. having to use indexes. That makes for more readable (and more Pythonic) code."

Common mistakes from the feedback:

- `price, car` reverses the order. Tuples come out as (key, value).
- `car: price` is key-value literal syntax, not unpacking syntax.
- `items(prices)` treats a method as a function.
- `prices.keys(), prices.values()` produces two separate iterables. Use the method that returns pairs *together*.
- `car, price = prices.items()` raises a `ValueError`, because it tries to unpack the whole collection into two variables.

### Order is preserved (Python 3.7+)

"As of Python 3.7, dictionaries preserve the order their entries were created in." Earlier versions may or may not preserve order, so don't assume any order if your code might run on a version before 3.7. Four experiments on `prices`:

| Operation | Result |
| --- | --- |
| `prices["Pickup"] = 10000` (new key) | Pickup goes **last**. The order is not alphabetical. |
| `del prices["Coupe"]` | The remaining entries **keep their order**. |
| `prices["Coupe"] = 8500` (re-adding a deleted key) | Coupe goes **last**: "Once you delete an entry from a dictionary, Python forgets it was ever there." |
| `prices["Sedan"] = 20000` (updating an existing key) | Sedan stays **in its original spot**. |

### Sorting a dictionary's entries

```python
for car, price in sorted(prices.items()):
    print(f"{car}: ${price}")
```

`sorted()` "can take any iterable and sort the iterable's elements, returning a new list. It sorts strings in alphabetical order and numbers in numeric order." It is a function, not a method (`prices.sorted(` is wrong). Writing only `prices.items(` there gives you the unsorted order.

> **Beyond the course:**
>
> - `sorted(prices.items())` sorts the tuples, so it orders by key, and by value only when two keys tie. To sort by price, pass a key function: `sorted(prices.items(), key=lambda kv: kv[1])`. Add `reverse=True` for descending order.
> - `sorted(prices)` gives you just the sorted keys.
> - The dictionary itself is not reordered. `sorted()` returns a new list.
> - `keys()`, `values()`, and `items()` return **view objects**. These are live windows onto the dictionary, so they reflect later changes.
> - Key views support set operations. For example, `d1.keys() & d2.keys()` gives the keys common to two dictionaries. This is one of the "specialized use cases" for `keys()`.
> - Membership speed differs. `key in d` is a fast hash lookup, but `value in d.values()` scans every value, so it gets slower as the dictionary grows.

### Coding Challenge II: United Bank of Python

Tasks: create a dictionary of account balances keyed by name (at least four accounts). Print each as `Ana: $1200` using tuple unpacking. Print the total deposits, computed in the same loop with an augmented assignment.

```python
# Challenge 1
accounts = {
    "Quentin": 400,
    "Vivian": 600,
    "Rashid": 450,
    "Misha": 325,
}

# Challenge 2
for holder, balance in accounts.items():
    print(f"{holder}'s balance is ${balance}.")

# Challenge 3
total_deposits = 0

for holder, balance in accounts.items():
    total_deposits += balance
    print(f"{holder}'s balance is ${balance}.")

print(f"Total deposits are ${total_deposits}.")
```

The PDF notes that this layout is "another PEP 8-approved way of breaking up a multi-line statement. The trailing comma is optional, but it makes it easy to add new entries later." The hint: the key should be whatever you use to look things up, here the holder's name.

> **Beyond the course:** You could also compute the total with `sum(accounts.values())`. The Lesson 1.8 reference sheet confirms that `sum()` works on iterables of numbers.

### Pro tip: combining dictionaries (Python 3.9+)

```python
d1 = {1: "a", 2: "b"}
d2 = {3: "c", 4: "d"}
d3 = d1 | d2          # new dict with the entries of both
d1 |= d2              # add d2's entries into d1 in place
d1.update(d2)         # same as |=, and available before 3.9
```

"If keys in `d2` are already in `d1`, they overwrite `d1`'s values." The `|` and `|=` operators don't exist before Python 3.9.

### What the practice questions checked

- Iterating over a dictionary yields only keys.
- `"Pickup" in prices` for membership checking.
- `in prices.values()` for checking values.
- `items()` returns (key, value) **tuples**.
- The name "tuple unpacking."
- Unpacking order and syntax in `for car, price in prices.items():`.
- Insertion-order behavior for adding, deleting, re-adding, and updating entries.
- `sorted(prices.items())`.
- Spotting false definitions: `in` checks keys, not values; `items()` returns tuples, not lists.

---

## Lesson 1.3: Operations on Dictionaries

**Lesson goal:** "Discover operations that can be performed on dictionaries."

### `len()`

"The `len()` function returns the number of items in a dictionary."

```python
print(len(prices))
```

Wrong answers from the practice:

- `length()` and `size()` don't exist.
- `count()` is a *list method* that counts occurrences of a value.
- `prices.len()` fails: `len()` is a function, not a method.

### `KeyError` on missing keys

`print(prices["Convertible"])` raises a `KeyError`, meaning "the dictionary doesn't have an entry with that key." Using an invalid key *type*, such as a list, raises a `TypeError` instead. Pythonistas can read a `KeyError`, "but you might want non-Pythonistas to be able to use your program as well."

### `get()`

**get()** "provides a default alternative to use when a key is not in the dictionary. If default is not specified, it returns None."

```text
dictionary.get(key[, default])
```

"The square brackets in this definition indicate that default is an optional argument." `get()` is a **method**. It returns the value for the key if the key exists, and *default* otherwise.

```python
print(prices.get("SUV", "Out of stock"))          # 15000
print(prices.get("Convertible", "Out of stock"))  # Out of stock
```

### `pop()`

The `del` statement deletes an entry but doesn't return it. `del` "is neither a method nor a function. It's a statement." To delete an entry *and* get its value back, use **pop()**. It "deletes a dictionary entry and returns it at the same time. If the key is not present, it raises a KeyError unless default is specified."

```text
list.pop(index)                 # lists: numeric index
dictionary.pop(key[, default])  # dictionaries: key
```

Dictionaries use **keys**, not numeric indices. Quantic asks: "Are you more likely to ask for the 17,493rd entry in *Webster's* or for the definition of 'serpent?'"

```python
sale_price = prices.pop("Minivan")
print(sale_price)    # 7000
print(prices)        # minivan gone
```

Wrong forms from the practice:

- `pop(prices["Minivan"])` is function syntax.
- `prices.pop(7000)` passes a value, not a key.

Behavior with a default:

- If the key is present, the entry is removed and its value returned.
- If the key is absent, "the dictionary is unchanged and `pop()` returns *default*."
- If the key is absent and you gave no default, you get a `KeyError`.

```python
>>> d = {1: "a", 2: "b"}
>>> d.pop(3, "Nope!")
'Nope!'
>>> d.pop(3)
KeyError: 3
```

The prediction exercise, starting from three cars (minivan already sold):

```python
print(prices)                                         # three key-value pairs
suv_price = prices.pop("SUV", "Out of stock")
print(suv_price)                                      # 15000
cv_price = prices.pop("Convertible", "Out of stock")
print(cv_price)                                       # Out of stock
print(prices)                                         # two key-value pairs
```

`print(prices)` shows the whole dictionary, not just its keys. A dictionary defaults to its keys only when used as an iterable.

### Review statements

- "`len()` finds the length of the longest value" is **wrong**. It returns the number of entries.
- The descriptions of `pop()` with a default and `get()` with a default (both prevent a `KeyError`) are **correct**.

### Coding Challenge III: bank operations

Tasks: print the number of accounts. Close one account, returning its balance as you close it, and print that balance and the new count. Print the balance of a non-customer with a friendly message instead of a `KeyError` (extra credit: tailor the message).

```python
# Challenge 1
print(f"The bank has {len(accounts)} accounts.")

# Challenge 2
balance = accounts.pop("Rashid")
print(f"Rashid had ${balance} in his account.")
print(f"The bank now has {len(accounts)} accounts.")

# Challenge 3 (either form)
print(accounts.get("Tim", "Tim has no account here."))

holder = "Tim"
balance = accounts.get(holder, "no account")

if balance == "no account":
    print(f"{holder} has no account here.")
else:
    print(f"{holder}'s balance is ${balance}.")
```

> **Beyond the course:** The second Challenge 3 answer uses a **sentinel value**, `"no account"`, to mean "missing." That works here, but a sentinel can collide with a real value. The Python Gym sample answer uses `pop(machine, 0)`, and a bank account with a $0 balance would look missing under the same pattern. Three safer alternatives:
>
> ```python
> # 1. Look before you leap
> if holder in accounts:
>     print(f"{holder}'s balance is ${accounts[holder]}.")
> else:
>     print(f"{holder} has no account here.")
>
> # 2. Use None as the sentinel (get() returns it by default)
> balance = accounts.get(holder)
> if balance is None:
>     print(f"{holder} has no account here.")
>
> # 3. Easier to ask forgiveness than permission (try/except)
> try:
>     print(f"{holder}'s balance is ${accounts[holder]}.")
> except KeyError:
>     print(f"{holder} has no account here.")
> ```
>
> For "missing key means start from a default," also look at `d.setdefault(key, default)`, `collections.defaultdict`, and `collections.Counter` for counting.

### Pro tip: named constants

When a constant value appears in several places, store it in one variable. Per PEP 8, constant names are UPPER_CASE ("No, we're not SHOUTING at you"):

```python
MAX_ACCOUNTS = 10

# add new account unless max reached
if len(accounts) >= MAX_ACCOUNTS:
    print(f"Already have {MAX_ACCOUNTS} accounts.")
else:
    accounts["John"] = 300
```

If the constant later changes, you change one line.

### What the practice questions checked

- `len(prices)` is a function, not `length`, `size`, or `count`.
- Bracket access with a missing key raises `KeyError`, not `IndexError`. An invalid key type raises `TypeError`.
- `get()` is a method; it returns the value if the key is present and *default* otherwise.
- `pop()` deletes and returns (`pull`, `pluck`, and `del` were the distractors).
- Dictionaries pop by key; `prices.pop("Minivan")`.
- Predicting the output of `pop()` with and without a default.
- True/false review of `len()`, `pop()`, and `get()`.

---

## Lesson 1.4: Sets

**Lesson goal:** "Create and access data in *sets*: unordered collections of unique values."

### Motivation

For one ingredient, `"Spam" in ingredients` works. For several you'd write `"Spam" in ingredients and "eggs" in ingredients`, which becomes unwieldy at three, four, or five ingredients. Sets provide "lots of powerful comparison operations." (Spam appears throughout because of a famous Monty Python sketch; the Python community uses it as a placeholder word.)

### Definition

"**Sets** in Python are much like the sets you learned about in primary-school math class."

- "A set is a collection of distinct elements. There can be no duplicates."
- "The order of the elements doesn't matter."

From the true/false practice:

- `{1, 3, 5, 3}` is not a valid set as written in math, because the elements must be distinct. Python automatically removes duplicates.
- A set **can** mix element types: {Spam, π} is a set.
- `{A, B, C}` equals `{B, A, C}`, because order doesn't matter.
- `{0}` is not the empty set. "0 is not the same as no value at all."

### Creating sets

**1. Start empty and add.** **set()** "is a function that creates an empty set." **add()** "is a method that adds elements to the set."

```python
stir_fry = set()
stir_fry.add("Spam")
stir_fry.add("pineapple")
stir_fry.add("red pepper")
stir_fry.add("onions")
print(stir_fry)
```

Similar functions create empty lists (`list()`), tuples (`tuple()`), and dictionaries (`dict()`). Programmers describe using a function or method as *calling* or *invoking* it.

Run `print(stir_fry)` several times and you'll notice two things: the set is shown in curly braces, and **the order of the elements changes each time** because sets are unordered.

**2. Curly braces with elements:**

```python
rise_and_shine = {
    "eggs", "onions", "Spam",
}
set_1 = {"eggs", "ham", "spaghetti"}
```

**3. Convert an iterable with `set()`:**

```python
ingr_list = [
    "kiwi", "cherry", "pineapple",
]
triple_trifle = set(ingr_list)
```

"`set()` without arguments creates an empty set. Give it an iterable, and it converts the object to a set." It even works on strings: `set("spam")` gives the individual letters.

Duplicates are dropped silently:

```python
print(triple_trifle)
triple_trifle.add("kiwi")
print(triple_trifle)    # still only one "kiwi"
```

### Telling sets and dictionaries apart

"Both dictionaries and sets use curly braces as delimiters, but a set has individual elements and a dictionary has key-value pairs."

```python
{1, 2, 4, 7}               # this is a set
{1: "a", 2: "b", 4: "d"}   # this is a dictionary
```

The colon gives a dictionary away. If unsure, check with `type()` in the shell. From the "Python pantry" practice:

| Literal | Result |
| --- | --- |
| `{1: "one", 2: "two"}` | dictionary |
| `{1, "one", 2, "two"}` | a set, not a dictionary |
| `{1, "one": 2, "two"}` | `SyntaxError` |
| `{"edam": "brie", "feta": "goat"}` | dictionary, not a set |
| `{"edam"; "brie"; ...}` | `SyntaxError` (semicolons) |
| `{"tellicherry" + "sichuan"}` | a **one-element** set, `{'tellicherrysichuan'}` |

### Converting a tuple to a set: three valid ways

Starting from `sauce = ("flour", "butter", "Spam stock")`:

- Replace `(` `)` with `{` `}`. This is "the most straightforward way."
- `sauce = set(sauce)`.
- `add()` each item to an empty set. This is "the most tedious way, but it will work."

Wrong ways:

- Square brackets make a list.
- `sauce.set()` fails because `set()` isn't a method.
- There is no `append()` on sets. "Append" means "to add *to the end*," which implies an order.

### Overview of the four container types

You'll sometimes hear these called "container types." Quantic's characteristics:

- **Mutable:** can add, delete, and change elements
- **Ordered:** elements follow a given order
- **Indexable:** elements can be accessed by an index (numeric or key-based)
- **Sliceable:** can select multiple elements based on numeric ranges

| | mutable | ordered | indexable | sliceable |
| --- | --- | --- | --- | --- |
| list | yes | yes | yes | yes |
| tuple | no | yes | yes | yes |
| dictionary | yes | yes | yes | no |
| set | yes | no | no | no |

Feedback worth remembering:

- **Dictionary, ordered:** yes, but "it's not alphabetical or numerical order. Rather, it's the order in which the entries were added." Before Python 3.7 there was no guaranteed order.
- **Dictionary, indexable:** yes, "you index dictionaries using keys."
- **Dictionary, sliceable:** no. "Slicing requires *numeric* indices that indicate the order of elements in the collection."
- **Set, mutable:** yes. "The only thing you can't do with a set is change an item to something else. You must remove it and replace it with the new value."
- **Set, indexable:** no. "Since sets are unordered, they don't support numeric indexing, and since there aren't keys, they can't be indexed like dictionaries." `s[1]` raises an error.

### Coding Challenge IV

Tasks:

1. A set of the first five non-zero integers using `range()`.
2. A set of the squares of 1 to 100 built with a `for` loop.
3. A set of the letters in "Spam" using curly braces.
4. A set of the letters in "Pythonista" using `set()`.
5. Print all four.

```python
set1 = set(range(1, 6))          # Challenge 1

set2 = set()                     # Challenge 2
for i in range(1, 101):
    set2.add(i ** 2)

set3 = {"S", "p", "a", "m"}      # Challenge 3
set4 = set("Pythonista")         # Challenge 4

print(set1)                      # Challenge 5
print(set2)
print(set3)
print(set4)
```

Key hints from the slides and PDF:

- Empty curly braces `{}` create an empty *dictionary*, not a set. Use `set()`.
- "`set()` will automatically expand an iterable into its elements. Since strings are iterable, that means they'll be broken up into their individual letters. To create a set with a single string, use the curly brace form."
- Conversely, `{"Spam"}` is a one-element set. "Set creation with curly braces does *not* automatically use an iterable."

> **Beyond the course:**
>
> - **Why the print order changes between runs.** String hashes are randomized per process for security (see `PYTHONHASHSEED`), so a set of strings can print in a different order on each run. Sets of small integers often look sorted, but that's an implementation detail. Never rely on set order.
> - **Comprehensions.** Challenge 2 can be written as a *set comprehension*, `{i ** 2 for i in range(1, 101)}`. Dictionaries have the same form: `{k: v for k, v in pairs}`. The next course teaches these.

### Pro tip: use the documentation

"The Python universe is so vast that even experts can't keep it all in their heads. They rely on documentation." Bookmark the docs (<https://docs.python.org/release/3.9.1/>) and browse them. Lesson 1.8 covers how to use them.

### What the practice questions checked

- Set properties: distinct elements, mixed types allowed, unordered, `{0}` is not empty.
- `set()` creates an empty set and `add()` adds elements.
- Printed sets appear in braces, in varying order.
- Telling a dictionary (colons, key-value pairs) from a set (single elements).
- Creating a set with `{ }` and with `set(iterable)`.
- Duplicates are ignored on `add()`.
- The three valid ways to turn a tuple into a set.
- The mutable/ordered/indexable/sliceable grid for list, tuple, dictionary, and set.

---

## Lesson 1.5: Working with Sets

**Lesson goals:** "Distinguish between hashable and unhashable data types, and identify which can be included in sets." "Find the number of elements in a set and iterate over it." "Differentiate between `remove()` and `discard()`." "Review mathematical operations on sets."

### `len()`, `in`, and iteration

"`len()` and `in` both work on sets."

```python
print(len(stir_fry))

if "bacon" in rise_and_shine:
    print("Bacon!")
else:
    print("Bummer.")

print("Rise and shine has:")
for ingr in rise_and_shine:
    print(ingr)
```

Wrong forms:

- `rise_and_shine == "bacon"` compares the whole set to a string.
- `for i in range(len(...))` gives numbers, not ingredients.
- `.values()` exists for dictionaries only. "Set entries are single elements."

### `remove()` vs `discard()`

"The **remove()** and **discard()** methods both delete elements from a set."

- "`remove()` raises a `KeyError` if the element isn't in the set."
- "`discard()` doesn't raise an error."

```python
triple_trifle.remove("kiwi")
triple_trifle.discard("cherry")
triple_trifle.remove("banana")    # KeyError
triple_trifle.discard("banana")   # nothing happens
```

Quantic's comment on `discard()`: "CompSci types call this 'failing silently.' Whether that's a good thing depends on your application."

| Task | Tool |
| --- | --- |
| Find the number of elements in a set | `len()` |
| Iterate over a set or check membership of one element | `in` |
| Remove an element without raising an error if it's absent | `discard()` |
| Remove an element, raising an error if it's absent | `remove()` |

### Hashability

Dictionary keys are limited to certain types. "Sets have a similar requirement: all of the elements in a set must be *hashable*." Quantic: "Hashing is complicated, and you don't need to understand the details to be a Python pro, but you do need to know what's hashable and what isn't."

"The built-in `hash(value)` function returns an integer for hashable objects and raises a `TypeError` for unhashable objects."

| Type | Hashable? | Quantic's note |
| --- | --- | --- |
| Booleans | Yes | |
| Numbers (int, float, complex) | Yes | "All integers and floats are hashable." Complex numbers too, though not taught. |
| Strings | Yes | "Even empty strings are hashable." |
| Dictionaries, lists | No | "In general, *mutable* data types are not hashable." |
| Sets | No | "Even though all their elements must be hashable, sets themselves are not." |
| Tuples with all hashable elements | Yes | |
| Tuples containing an unhashable element | No | `(1, [2, 3])`, `("a", {"b", "c"}, "d")` |

The course summary's short list of hashable types is Booleans, numbers, strings, and tuples with all hashable elements.

Which can go into a set?

- `42`: yes.
- `"spam and eggs"`: yes.
- `("bacon", ("bacon", "bacon"))`: yes. "There can't be duplicates inside a set, but there *can* be duplicates inside a tuple."
- `("kiwi", "fig")`: yes.
- `("bacon", ["bacon", "bacon"])`: no, because it contains a list.
- `["kiwi", "fig"]`: no.

To test an object, wrap it in braces in the shell, for example `{["kiwi", "fig"]}`.

#### From the "Hashable Types in Python" handout

**Hash function:** "a function that maps a set of data of any size to a value with a fixed size." For example, a hash function designed to map phrases to one of 256 values might map "I love Python!" to 226 and "Spam, Spam, Wonderful Spam!" to 66. The name comes from the dish called hash: "the inputs are chopped up and reassembled to make a new output."

In Python, "hashes are used to create a fixed-length identifier for a particular value." The characteristics Python wants in a hash function:

- "In any given program run, each time you hash a value the hash comes out the same."
- "It should be fairly unlikely that two different values will have the same hash."

**What hashes are for: the library analogy.** In a library of 100,000 unshelved books, finding one means searching shelf by shelf, so search time grows in proportion to the collection's size. A real library has an index that turns a title into a location, "so it always takes the same time to find a book." Python uses hash values the same way. A **hash table** is "a particular kind of data structure... which allows a programmer to build a collection that's searchable by hash value. Finding a value in the collection always takes the same amount of time, no matter how many values are in the collection."

**Why dictionaries and sets insist on hashing:** "It's all about speed of access." Python's designers wanted dictionaries and sets to be **scalable**, "meaning that they perform the same regardless of how many entries are in them (up to the limits of your computer's memory, of course)." Because both are organized as hash tables, "dictionary keys and set items must all be individually hashable."

**Hashable built-in types (handout list):**

- NoneType
- Boolean
- integer
- float
- string
- tuple (if all its elements are also hashable)
- range
- iterator, generator, bytes, memoryview, and frozenset (not covered in Quantic's courses)

**Why not lists, sets, and dictionaries?** They're mutable. Suppose a list could be a key:

```python
my_list = [0, 1, 2]
my_dict = {my_list: "spam"}    # TypeError: unhashable type: 'list'
```

The entry would be stored under the list's hash at that moment. If the list later changed, its hash would change, "and the hash table search function wouldn't work. To avoid this type of problem, Python's designers made mutable built-in types non-hashable."

Side notes from the handout: "Python uses a 64-bit integer as the hash value for objects. That results in over 18 quintillion different hash values." Try `hash(42)`, `hash(3.14)`, `hash("spam")`, and `hash((1, 2, 3))` in IDLE.

> **Beyond the course: how a hash table actually works**
>
> A dictionary or set keeps an internal array of slots. To store a key, Python computes `hash(key)` and uses some of its bits to pick a slot. To look a key up, it does the same and goes straight to that slot. It doesn't scan the whole collection.
>
> Different keys sometimes land in the same slot (a *collision*). Python then probes other slots and uses `==` to confirm it found the right key. So the real contract is: **if `a == b`, then `hash(a) == hash(b)` must hold**, and the hash must not change while the object is stored. That is why mutable objects can't be keys.
>
> "Always takes the same amount of time" means *average-case* O(1). Heavy collisions can degrade lookups, and the table occasionally resizes as it grows.
>
> Some extra facts:
>
> - Instances of your own classes are hashable by default, by identity.
> - `frozenset` is the immutable, hashable version of `set`, so you can put sets inside sets or use them as keys.
> - String hashes differ between runs (randomization; see `PYTHONHASHSEED`). This matches Quantic's careful wording: the same "in any given program run."

### Set math review

Using A = {1, 2, 3} and B = {2, 3, 4}:

- **Intersection** ("the set of numbers common to both sets"): {2, 3}. Notation A ∩ B.
- **Union** ("the set of numbers in either set"): {1, 2, 3, 4}. "You can think of a union as combining the two sets together and then eliminating all the duplicates." Notation A ∪ B.
- **Difference** ("the set of elements that are in the first set and not the second"): A ∖ B = {1}, and B ∖ A = {4}. Order matters.
- **Symmetric difference** ("the set of elements that are in either of the sets but not in both of them"): {1, 4}. "You can think of symmetric difference as the opposite of intersection." Notation A △ B.
- **Subset:** "A set is a subset of another if all of its elements are also in the other set." {1, 2} ⊆ {1, 2, 3}, but {1, 4} is not. Notation A ⊆ B.
- **Proper subset:** "a subset that is not equal to the other set." {1, 2, 3} is a subset of itself by definition, but not a proper subset. {a, b} is a proper subset of {a, b, c}. {c, a, b} is *not* a proper subset of {a, b, c}, because the two are equal (order doesn't matter). Notation A ⊂ B.

Subset practice:

- {Spam, pineapple} ⊆ {onions, pineapple, peppers, Spam}: yes, order is irrelevant.
- {1, 2, 3, 4} ⊆ {1, 2, 3}: no. The reverse is true, and the order of the operands matters.
- {a, 7.2, ni} ⊆ {a, b, 7.2, 3.1, ni, parrot}: yes, mixed types are fine.

Quantic notes you don't need to memorize the symbols but will recognize them later.

### Coding Challenge V

Tasks:

1. A set of the letters in "the quick brown fox jumped over the lazy sleeping dog".
2. Remove the space.
3. Print the number of unique letters.
4. Ask the user for a letter, say whether it's in the phrase, and remove it without an error.
5. Print the remaining letters one per line.

```python
# Challenge 1
letters = set("the quick brown fox jumped over the lazy sleeping dog")

# Challenge 2
letters.remove(" ")        # You could also use discard().

# Challenge 3
print(len(letters))

# Challenge 4
letter_remove = input("Which letter should I remove? ")

if letter_remove in letters:
    print("It's in there!")

letters.discard(letter_remove)

# Challenge 5
for letter in letters:
    print(letter)
```

The PDF's note on Challenge 4: "It's better to use `discard()` here. The alternative of using an `else:` clause makes for longer code."

> **Beyond the course:**
>
> - The PDF wraps the phrase across two lines for layout. In a real file the string literal must stay on one line, or be split as two adjacent literals inside parentheses.
> - The phrase contains all 26 letters, so Challenge 3 prints `26`.

### Pro tip: `set.pop()`

"`pop()` removes an arbitrary element and returns it." It's used to empty a set while processing each element:

```python
while len(a_set) > 0:
    element = a_set.pop()
    do_something_with(element)
```

Quantic promises a more Pythonic loop condition later.

> **Beyond the course:** That more Pythonic form is `while a_set:`, because empty collections are "falsy." The Python Gym lesson goals mention truthiness, but the captured slides don't teach it.

### What the practice questions checked

- `len(stir_fry)`; `"bacon" in rise_and_shine`; `for ingr in rise_and_shine`.
- `remove()` raises `KeyError` and `discard()` doesn't.
- Matching tasks to `len()`, `in`, `discard()`, and `remove()`.
- Recalling valid dictionary key types (tuples, strings, integers).
- Hashability of Booleans, numbers, strings, dictionaries/lists, sets, and tuples with and without unhashable elements.
- Which objects can go in a set.
- Intersection, union, difference in both directions, symmetric difference, subset, and proper subset, from examples and Venn diagrams.

---

## Lesson 1.6: Analyzing Data with Sets

**Lesson goal:** "Analyze sets using unions, intersections, subsets, and differences."

### Subsets: `issubset()` and `<=`

"Does this dish have both Spam and eggs?" In "math-ese": with T = {Spam, eggs} and D = the dish's ingredients, the question is **"Is T a subset of D?"**

Why the other options are wrong:

- "Is T a superset of D?" would answer yes if D = {eggs}, and you need Spam too.
- Union and intersection produce sets, not the yes/no answer you need.

"The **issubset()** method returns a Boolean value indicating whether a set is a subset of another." Call it *on* the set you're testing, and pass the set you're testing against:

```python
test_for = {"Spam", "eggs"}     # must be a set, not a list
if test_for.issubset(stir_fry):
    print("It's in there!")
else:
    print("Keep looking!")
```

Wrong forms:

- `stir_fry.issubset(test_for)` reverses the question.
- `issubset(test_for, stir_fry)` is function syntax for a method.

**Shorthand:** `set <= other` is `True` if `set` is a subset of `other`.

```python
if test_for <= rise_and_shine:
    print("It's in there!")
```

(Some slide images name this variable `rise_n_shine`. It's the same set.)

Quantic's preference: the choice is personal, "That said, unless you know `set` and `other` are sets, `<=` could be confused with 'less than or equal to.'" Hence "4 out of 5 Quantic faculty recommend `issubset()` over `<=`, despite the former being longer to type."

### Union: `union()` and `|`

Shopping for both the Stir-Fry and the Triple Trifle without buying anything twice is a **union**. Example: {1, 2, 3} ∪ {2, 3, 4} = {1, 2, 3, 4}. Intersection would miss ingredients used in only one dish. Difference would mean two trips to the store.

"The **union()** method returns a set containing all the elements from two sets."

```text
set1.union(set2)
set1 | set2
```

```python
print("Ingredients in either dish:")
for ingr in stir_fry.union(triple_trifle):
    print(ingr)

for ingr in stir_fry | rise_and_shine:
    print(ingr)
```

`union(stir_fry, triple_trifle)` is wrong, because `union()` is a method. The operand order of a union doesn't matter. On US keyboards the pipe character `|` shares a key with the backslash. Quantic: "this operator serves a different function when its operands are integers. We prefer the clarity of `union()`, but `|` is acceptable."

### Intersection: `intersection()` and `&`

"The **intersection()** method returns a set with the elements common to two sets." Example: {1, 2, 3} ∩ {2, 3, 4} = {2, 3}. Subset gives only True/False, and difference gives elements *not* shared.

```python
print("Ingredients in both dishes:")
for ingr in stir_fry.intersection(rise_and_shine):   # or rise_and_shine.intersection(stir_fry)
    print(ingr)

for ingr in stir_fry & triple_trifle:
    print(ingr)
```

Both operand orders are correct. `intersection(a, b)` is wrong (function syntax). Quantic again finds the method "clearer in our humble opinion," since `&` means something else for integers.

### Difference: `difference()` and `-`

"The **difference()** method returns a set of the elements that are in one set but not another." **Order matters**: {1, 2, 3} ∖ {2, 3, 4} = {1}, and {2, 3, 4} ∖ {1, 2, 3} = {4}.

```python
stir_fry.difference(triple_trifle)   # Spam, red pepper, onions

print("Ingredients only in stir-fry:")
for ingr in stir_fry - triple_trifle:
    print(ingr)
```

Quantic: "The concept of a 'difference' between sets is slightly different than between numeric types. We'd recommend sticking with `difference()` for clarity. If you *do* use `-`, remember it's a hyphen, not an en-dash."

### Summary table

| Question | Method | Operator |
| --- | --- | --- |
| Are the elements of one set all in another? | `issubset()` | `<=` |
| What elements are in either of two sets? | `union()` | `\|` |
| What elements are common to two sets? | `intersection()` | `&` |
| What elements are in one set but not another? | `difference()` | `-` |

From the coding challenge PDF: "Order is important for `issubset()` and `difference()`! On the other hand, `union()` and `intersection()` can be done in either order."

### Pro tip: methods accept any iterable

`issubset()`, `union()`, `intersection()`, and `difference()` "can accept any iterable as their argument." The operator forms don't.

```python
set("spam").union("ham")    # {'s', 'p', 'a', 'm', 'h'}
```

`"ham"` is converted to a set of its letters before the union.

> **Beyond the course:**
>
> - **Operators require sets.** `{1} <= [1]` raises `TypeError: '<=' not supported between instances of 'set' and 'list'`.
> - **Operations the lesson defines but doesn't code:**
>   - Symmetric difference is `a.symmetric_difference(b)` or `a ^ b`.
>   - Superset is `a.issuperset(b)` or `a >= b`.
>   - Proper subset and superset are `a < b` and `a > b`.
>   - `a.isdisjoint(b)` tests for no common elements. It appears as a distractor in Lesson 1.9.
> - **In-place versions:** `a |= b` (or `a.update(b)`), `a &= b`, `a -= b`, and `a ^= b` modify `a` instead of building a new set.
> - **More than two sets:** the methods accept several arguments, as in `a.union(b, c, d)`, and `set().union(*list_of_sets)` unions a whole collection in one call.

### Coding Challenge VI: squares, cubes, and fourths up to 10^12

Tasks:

1. Build sets of the squares, cubes, and fourth powers between 1 and 1,000,000,000,000.
2. Check whether all fourths are cubes and whether all fourths are squares.
3. Count the numbers that are squares or cubes or both.
4. Print the fourths that are also cubes.
5. Count the cubes that are not squares.

Hint: don't start with a set of all integers up to 10^12. Build each set with a loop.

```python
# Challenge 1: while-loop version
squares = set()
x = 1
while x**2 <= 1000000000000:
    squares.add(x ** 2)
    x += 1

cubes = set()
x = 1
while x**3 <= 1000000000000:
    cubes.add(x ** 3)
    x += 1

fourths = set()
x = 1
while x**4 <= 1000000000000:
    fourths.add(x ** 4)
    x += 1

# Challenge 1: for-loop version
squares = set()
for x in range(1, round(1000000000000 ** (1/2)) + 1):
    squares.add(x ** 2)

cubes = set()
for x in range(1, round(1000000000000 ** (1/3)) + 1):
    cubes.add(x ** 3)

fourths = set()
for x in range(1, round(1000000000000 ** (1/4)) + 1):
    fourths.add(x ** 4)

# Challenge 2
if fourths.issubset(cubes):
    print("Fourths are a subset of cubes.")
else:
    print("Fourths are not a subset of cubes.")

if fourths.issubset(squares):
    print("Fourths are a subset of squares.")
else:
    print("Fourths are not a subset of squares.")

# Challenge 3
squares_or_cubes = squares.union(cubes)
print(f"There are {len(squares_or_cubes)}")
print("unique squares and cubes.")

# Challenge 4
fourths_and_cubes = fourths.intersection(cubes)
print("The following fourths are also cubes:")
print(sorted(fourths_and_cubes))

# Challenge 5
cubes_not_squares = cubes.difference(squares)
print(f"There are {len(cubes_not_squares)} cubes")
print("that are not also squares.")
```

PDF notes:

- The `for` version "is a little more efficient than the previous version, but it's not quite as easy to see what's going on at first glance. This would be a great place to put comments!"
- "`sorted()` creates a sorted list from the items in any iterable. That includes sets!"
- "In the next course you'll learn a way to create each set in one line of code."

> **Beyond the course: the answers, and why**
>
> - There are 1,000,000 squares, 10,000 cubes, and 1,000 fourths.
> - **Fourths are squares** (x⁴ = (x²)²), so the subset test is True. They are **not all cubes** (2⁴ = 16 isn't a cube), so that test is False.
> - **Squares or cubes:** 1,009,900. The overlap is the sixth powers, and there are 100 of them up to 10¹², so 1,000,000 + 10,000 − 100.
> - **Fourths that are also cubes** are twelfth powers: 1, 4096, 531441, …, 10¹², ten numbers in all.
> - **Cubes not squares:** 10,000 − 100 = 9,900.
>
> **Floating-point warning.** `1000000000000 ** (1/3)` evaluates to `9999.999999999995`, not `10000`. The sample code's `round()` rescues it. `int()` would truncate to 9999 and silently miss 10¹². For exact integer roots, use `math.isqrt()` for square roots, or the `while` approach, which uses only integer arithmetic.

### What the practice questions checked

- Framing "has Spam and eggs" as a subset question.
- `test_for` must be a set; `test_for.issubset(stir_fry)` in the correct order.
- `<=` shorthand.
- Union for a shopping list.
- `stir_fry.union(triple_trifle)` (method, not function); `|`.
- Intersection for shared ingredients; either operand order; `&`.
- Difference; `stir_fry.difference(triple_trifle)` and its result; `-`.
- Matching each question to its method and operator.

---

## Lesson 1.7: Nesting Data

**Lesson goals:** "Nest data types within other data types." "Evaluate the merits of using different data structures for a programming task."

Nested data structures "involve one collection type 'inside' another, like a list of tuples or a dictionary of sets." CompSci types use the term **data structure** "to describe an approach to organizing data. Python lists, tuples, sets, and dictionaries are all considered data structures, as are more complicated combinations of the same."

### List of lists: tic-tac-toe

A board has nine cells in three rows. Each cell is blank, X, or O, and cells must change as players move.

- A row is best stored as a **list of strings**. A tuple can't change, and a set has no order.
- The board is a **list containing the three row lists**. A set of lists won't work: it's unordered, and lists aren't hashable anyway.

```python
first_row = ["X", " ", "O"]
second_row = ["O", "O", " "]
third_row = ["X", " ", "X"]

board = [
    [" ", " ", " "],
    [" ", " ", " "],
    [" ", " ", " "],
]
```

A blank cell is a single space `" "`, not an empty string `""`. Inner rows written as `" ", " ", " "` with no brackets, or as tuples, are wrong. Quantic notes that a better way to build the board would be a `for` loop appending each inner list.

Setting a cell:

```python
row = 2
col = 1
board[row][col] = "X"
for r in board:
    print(r)
```

The walkthrough:

1. `board` is a list.
2. `board[row]` with `row = 2` accesses the **third** element (zero-indexed).
3. That element is itself a list.
4. `[col]` with `col = 1` accesses its **second** element.
5. So `board[row][col]` is "the second element of the third list in `board`."

**The key rule:** in an expression like `board[row][col]`, "you move from the **outermost** part of the structure to the **innermost** as you move from left to right in the expression." Quantic calls this "left-to-right, outer-to-inner" pattern "key to nested data structures."

`board[0][2] = "O"` sets the top-right cell (row 0, third column). Two common errors are off-by-one indexing and treating the first index as the column.

### Dictionary of dictionaries: PerfectDate.com

```python
jan = {"pet": "cat",
       "love_mp": True}
pat = {"pet": "dog",
       "love_mp": False}
clients = {"Jan": jan,
           "Pat": pat}
```

Hundreds of loose dictionaries would be unmanageable. The container should be something you can iterate over *and* index by name, and only a **dictionary** does that:

- A list can't be indexed by name.
- A tuple can't be indexed by name or grown.
- A set can't hold dictionaries, which are unhashable.

Store `jan` itself as the value. Using `jan.values()`, `jan.keys()`, or `jan.items()` would lose information or indexability.

Updating a nested value works outer to inner:

```python
clients["Pat"]["love_mp"] = True
```

Wrong forms:

- `clients["love_mp"]["Pat"]` raises `KeyError`, because `clients`' keys are names.
- Curly-brace indexing is invalid. "Dictionaries are *created* with curly braces `{}` but indexed with square brackets `[]`."

Iterating:

```python
for name, data in clients.items():
    print(f"{name}: {data['pet']}")
# Jan: cat
# Pat: dog
```

Note the double quotes around the f-string, because single quotes are used inside it to index `data`. Wrong options:

- `name: data` is not unpacking syntax.
- `{name, data}` makes a set.
- `"name, data"` is a string.
- `data["name"]` raises `KeyError`.
- `data[pet]` treats `pet` as an undefined variable.

### Mixing types

| Structure | Initialization |
| --- | --- |
| A list of dictionaries | `[{}, {}]` (or `[dict(), dict()]`) |
| A dictionary with sets as values | `{"a": set(), "b": set()}`, then add with `d["a"].add(42)` |
| A list of sets | `[set(), set()]` |

### Tuples containing mutable elements

```python
sports = ["soccer", "tennis"]
hobby = ("art", "music", sports)    # a list inside a tuple
print(hobby)
sports.append("karate")
print(hobby)                        # ('art', 'music', ['soccer', 'tennis', 'karate'])
```

The contents of `hobby` **changed**. "While tuples are immutable, the elements inside of them can be mutable." You still can't add elements to or delete them from the tuple itself (`del hobby[0]` and `hobby.append(...)` fail). But "you *can* make changes to a mutable element, even if it's inside a tuple. Tuples with mutable elements are generally not hashable, so you can't use them as dictionary keys or set elements."

> **Beyond the course: references and aliasing**
>
> `hobby` changed because Python containers hold *references* to objects, not copies. `sports` and `hobby[2]` are the same list object. The same thing happens in the café refactor: `menu["Stir-Fry"]` *is* `stir_fry`, so mutating one changes the other. Consequences:
>
> - `[[" "] * 3] * 3` looks like a board but contains the *same* row three times, so setting one cell changes all three rows. Build rows independently instead: `[[" "] * 3 for _ in range(3)]`, or with a loop.
> - `d.copy()` and `list.copy()` are **shallow**: the outer container is new, but the inner objects are shared. Use `copy.deepcopy()` when you need fully independent nested data.

### Review statements

- "Nested data structures involve one collection type 'inside' another": true.
- "The outermost structure must start empty and have inner structures added one at a time": false. You can, but all the lesson's examples created the outer structure already populated.
- "Accessing elements works from inside to outside as you read left to right": false. It's outermost to innermost.
- "Indexing the outer collection gives you an inner collection, and all the methods and actions valid for that type of collection can be performed on it. If `d` is a dictionary of lists, then `d["key"]` is a list for which all list methods and functions are valid": true.

### Choosing the right structure

| Task | Best choice | Why the alternatives fail |
| --- | --- | --- |
| Thesaurus: look up synonyms by word; synonyms in order; add/delete synonyms | **dictionary of lists** | Sets are unordered. A list of lists can't be indexed by word. A list of dictionaries is "inside-out." |
| Gradebook: index tests by date, grades by student name | **dictionary of dictionaries** | Lists and tuples index only by integer, and tuples can't grow. |
| Blood samples: three measurements each; nothing can change; samples in order | **tuple of tuples** | Any list or dictionary layer is mutable. |
| Look up f(x, y) by integers x and y | **dictionary with tuples as keys** | "tuples of integers are immutable and hashable." Tuples as values can't be indexed by, and a set of tuples has nowhere to store outputs. |

### Coding Challenge VII: refactor Café Spamalicious

**Refactoring** "is the art and science of changing existing code to improve it." Tasks:

1. Build a nested structure that indexes each dish's set of ingredients by dish name.
2. Comment out the old printing code and replace it with code that uses the new structure.
3. Print all unique ingredients on the menu.

"A dictionary of sets is the right choice for this task. The dictionary allows you to index each dish by its name, and storing the ingredients in sets allows you to do the analysis you need."

```python
# here are the dishes at Cafe Spamalicious
stir_fry = {"Spam", "pineapple", "red pepper", "onions"}
rise_and_shine = {"eggs", "onions", "Spam"}
triple_trifle = {"kiwi", "cherry", "pineapple"}

# Challenge 1: here's where your nested data structure should go
menu = {
    "Stir-Fry": stir_fry,
    "Rise and Shine": rise_and_shine,
    "Triple Trifle": triple_trifle,
}

# Challenge 2: refactor the code that follows
##print(f"Stir-Fry has {len(stir_fry)} ingredients.")
print(f"Stir-Fry has {len(menu['Stir-Fry'])}")
print("ingredients.")

print("Shopping list:")
##for ingr in stir_fry.union(rise_and_shine):
for ingr in menu["Stir-Fry"].union(
        menu["Rise and Shine"]):
    print(ingr)

print("Common ingredients:")
##for ingr in stir_fry.intersection(rise_and_shine):
for ingr in menu["Stir-Fry"].intersection(
        menu["Rise and Shine"]):
    print(ingr)

# Challenge 3
all_ingr = set()
for ingr in menu.values():
    all_ingr = all_ingr.union(ingr)

print(f"All ingredients used are: {all_ingr}.")
```

PDF notes:

- "Using a nested data structure doesn't always make your code shorter. Don't worry, though, your patience will be rewarded in task 3!"
- The `for` loops would fit on a 79-character line. If you need to split one, PEP 8 offers several strategies, or you can store the set operation in an intermediate variable.
- In task 3, "At each iteration of the `for` loop, `ingr` is assigned one of the sets that are the values in the dictionary."

> **Beyond the course:** Task 3 shrinks to `all_ingr = set().union(*menu.values())`, or to `all_ingr |= ingr` inside the loop, which updates in place instead of building a new set each time.

### Pro tip: don't nest too deep

"Python lets you nest data structures as deeply as you like," for example a list of lists of lists for 3D data. But "the deeper you nest, the more complex your code will be. If you're having to nest more than three levels deep, you might want to try a different approach."

> **Beyond the course:** Nested dictionaries and lists map directly onto JSON. The `json` module's `json.loads()` and `json.dumps()` convert between the two, which is how much real-world API data arrives. When a nested dictionary starts behaving like a record with fixed fields, consider a `dataclass` or `typing.NamedTuple` instead.

### What the practice questions checked

- Choosing a list of strings for a row and a list of lists for the board.
- Writing the blank board literal.
- Tracing `board[row][col]` step by step; the outer-to-inner rule.
- Locating `board[0][2]` on the grid.
- Dictionary literal syntax for `jan` and `pat`.
- Choosing a dictionary to hold all clients; storing `jan` as the value.
- `clients["Pat"]["love_mp"] = True`.
- `for name, data in clients.items()` with `data["pet"]`.
- Initializing mixed nested structures.
- Recognizing a list inside a tuple, and that its contents can change.
- True/false nesting concepts.
- Choosing structures for the thesaurus, gradebook, blood samples, and f(x, y).

---

## Lesson 1.8: Digging into the Docs

**Lesson goals:** "Explore Python's online documentation." "Use Python's documentation to find out what operations are valid for various collection data types."

You now know six iterable types: strings, lists, ranges, tuples, dictionaries, and sets. The documentation tells you what each can do. "True Pythonistas use *online* documentation." The course uses 3.9.1 (<https://docs.python.org/release/3.9.1/>). Use the version selector at the top of the docs to match your own version.

### Navigating the docs

- **Library Reference:** "Describes the standard library that is distributed with Python." It's "the place to go for answers about what a particular data type can do." Everything there is available out of the box.
- Under **Built-in Types**, lists, tuples, and ranges are **sequence** types: "types that maintain a collection of values in a given order."
- Strings are also sequences, specifically *text sequence types* (`str`). Dictionaries are listed as *mapping types*. Sets can't be sequences because they're unordered.
- Quantic does not cover binary sequences or `frozenset`.

### Common Sequence Operations (from the docs table)

| Operation | Result |
| --- | --- |
| `x in s` | `True` if an item of `s` is equal to `x`, else `False` |
| `x not in s` | `False` if an item of `s` is equal to `x`, else `True` |
| `s + t` | the concatenation of `s` and `t` |
| `s * n` or `n * s` | equivalent to adding `s` to itself `n` times |
| `s[i]` | *i*th item of `s`, origin 0 |
| `s[i:j]` | slice of `s` from `i` to `j` |
| `s[i:j:k]` | slice of `s` from `i` to `j` with step `k` |

What the docs and the shell show:

- `+` and `*` concatenate and repeat **lists** and **tuples**.
- `+` and `*` don't work on **ranges** ("note 7" in the docs). `range(5) + range(3)` raises a `TypeError`.
- Note 6, for extra credit: when concatenating many tuples, it's better to convert them to lists.

```python
>>> ["a", "b"] + ["c"]
['a', 'b', 'c']
>>> (2, 3, 5) + (7, 9)
(2, 3, 5, 7, 9)
>>> [4, 2] * 3
[4, 2, 4, 2, 4, 2]
>>> (7) * 2       # (7) is just the integer 7
14
>>> (7,) * 2      # the comma makes a one-element tuple
(7, 7)
>>> max(["s", "p", "a", "m"])
's'
>>> min((17, -13, 3))
-13
>>> max(["spam", 42])
TypeError    # elements must be comparable to one another
```

"One of the great things about Python is being able to use the shell to verify what you think the docs are telling you." The `max()` example shows the shell filling in what the docs leave out: all elements must be comparable.

### Categorizing the types

- **Immutable:** tuple, string, range.
- **Mutable:** list, dictionary, set.
- **Sequences:** tuple, string, range, list.

Findings from the docs:

- **`in` / `not in`** work on **all six**. For dictionaries they test keys. Use `values()` or `items()` to test values or pairs.
- **`clear()`** works on **list, dictionary, and set**. For lists it's documented under *mutable sequence types* rather than in the list section itself. Immutable types (tuple, string, range) don't have it.
- **`pop()`** works on **list, dictionary, and set**, but differently on each:

| Call | Behavior |
| --- | --- |
| *list*`.pop()` | uses an optional numeric index; with no index, removes the last item |
| *set*`.pop()` | removes an arbitrary element (sets are unordered and unindexed) |
| *dictionary*`.pop()` | uses a mandatory key and an optional default value |

### The Iterable Reference Sheet

Quantic's chart, "Operations Common to Multiple Iterable Types" (superscripts refer to the notes below):

| Operation | tuple | string | range | list | dictionary | set |
| --- | --- | --- | --- | --- | --- | --- |
| `==`, `!=` | ✔ | ✔ | ✔ | ✔ | ✔¹ | ✔¹ |
| `in` / `not in` | ✔ | ✔ | ✔ | ✔ | ✔² | ✔ |
| `len()` | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| `+`, `*` | ✔ | ✔ | ✘ | ✔ | ✘ | ✘ |
| `<`, `>` | ✔³ | ✔ | ✘ | ✔³ | ✘ | ✔⁴ |
| access by index | ✔ | ✔ | ✔ | ✔ | ✔⁵ | ✘ |
| access by slice | ✔ | ✔ | ✔ | ✔ | ✘ | ✘ |
| `index()` / `count()` | ✔ | ✔⁶ | ✔ | ✔ | ✘ | ✘ |
| `min()` / `max()`⁷ | ✔ | ✔ | ✔ | ✔ | ✔² | ✔ |
| `sum()`⁸ | ✔ | ✔ | ✔ | ✔ | ✔² | ✔ |
| assign to index | ✘ | ✘ | ✘ | ✔ | ✔⁵ | ✘ |
| `del` at index | ✘ | ✘ | ✘ | ✔ | ✔⁵ | ✘ |
| `clear()` | ✘ | ✘ | ✘ | ✔ | ✔ | ✔ |
| `copy()` | ✘ | ✘ | ✘ | ✔ | ✔ | ✔ |
| `pop()` | ✘ | ✘ | ✘ | ✔ | ✔ | ✔ |
| `remove()` | ✘ | ✘ | ✘ | ✔ | ✘ | ✔ |

The sheet groups tuple, string, and range as immutable and list, dictionary, and set as mutable. It also groups tuple, string, range, and list as "ordered (sequences)" and dictionary and set as "unordered."

Notes:

1. "For unordered iterables, the comparison is made without respect to order. For example, `{0, 1} == {1, 0}` evaluates to `True`."
2. "This operation is with regard to the dictionary's keys. To operate on values, use `dict.values()`. To operate on key-value pairs (as tuples), use `dict.items()`."
3. Items are compared pairwise from index 0, and the first unequal pair decides. "If one collection is exhausted before an unequal element is found, the longer collection is considered to be greater than the shorter." Incomparable elements, such as a string and an integer, raise a `TypeError`.
4. "For sets, `s1 < s2` tests for `s1` being a proper subset of `s2`, and `s1 > s2` tests for `s1` being a proper superset of `s2`."
5. "Dictionaries are indexed by keys, not numeric indices."
6. "For strings, `index()` and `count()` accept substrings in addition to individual characters."
7. Each item must support "less than" (for `min()`) or "greater than" (for `max()`) with respect to the other items.
8. Each item must support "addition" with respect to the others. `sum()` "can't be used to concatenate an iterable of strings. The best way to do that is the expression `''.join(iterable)`."

**Why the online docs are the definitive source:** "It's always up to date with the latest version of Python," and "It covers all the language elements, including rarely used features." Quantic teaches only what's most relevant.

### Coding Challenge VIII: teach yourself three methods

Tasks:

1. Split `'I love Python!'` into words on white space.
2. Find the index of the first `"se"` in `"She sells seashells by the seashore."`.
3. Find a method that removes and returns key-value pairs, and use it in a `while` loop to empty a three-entry dictionary, printing as you go.

```python
# Challenge 1
words = "I love Python!".split()
print(words)              # ['I', 'love', 'Python!']

# Challenge 2 (either works)
phrase = "She sells seashells by the seashore."
print(phrase.index("se"))     # 4
print(phrase.find("se"))      # 4

# Challenge 3
inventory = {
    "Sedan": 22500,
    "Convertible": 26000,
    "Minivan": 13250,
}

while len(inventory) > 0:
    print(inventory.popitem())
```

PDF notes:

- "`split()` will handle longer runs of white space with no problems."
- "Either of the methods in challenge 2 will work, but only `index()` will raise an error if the string you're looking for isn't found."
- "Don't be tempted to use a `for` loop for this. As you'll learn in a later course, it won't work."

> **Beyond the course:**
>
> - `find()` returns `-1` when the substring is missing.
> - `popitem()` removes the **most recently inserted** pair (LIFO order, guaranteed since 3.7), so the loop prints Minivan first.
> - The `for` loop fails because changing a dictionary's size while iterating over it raises `RuntimeError: dictionary changed size during iteration`. To delete while looping, iterate over a snapshot such as `for k in list(d):`.

### Pro philosophy

You'll see things in the docs you don't understand. "That's okay! You can google unfamiliar terms for examples and try things out in the shell."

### What the practice questions checked

- What the Library Reference describes.
- The term "sequence."
- `+` and `*` work with lists and tuples but not ranges.
- Shell predictions, including `(7) * 2` vs `(7,) * 2`.
- `max()` and `min()` results; `max(["spam", 42])` raises `TypeError`.
- Which types are immutable; that strings are also sequences.
- `in` works on all six types.
- Which types support `clear()` and `pop()`.
- How `pop()` differs across list, set, and dictionary.
- Why the online docs are definitive.

---

## Lesson 1.9: Write a Program: Python Gym

**Lesson goal (as stated):** "Use your skills with dictionaries, sets, nested data structures, `None`, and truthiness/falsiness to write an interactive gym equipment-management program." The captured slides mention `None` only in passing, and truthiness not at all.

### Requirements

- "Store the names of the machines and what muscles each can exercise."
- "Add machines, delete machines, and change the muscles a machine exercises."
- "Print a list of all the machines and the muscles each can exercise."
- "Find all the machines that can exercise a given set of muscles."

### Designing the data structure first

- A **dictionary**, "which can hold values indexed by non-numeric keys." **Keys are machine names**; values are the muscles each machine exercises.
  - Sets can't be indexed. Tuples index only by number and are immutable. Lists can't use non-numeric keys.
- Each value is a **set**, because "find machines for a set of muscles" calls for a containment test, `issubset()`. A list or tuple only supports single-item membership.
- Correct punctuation: `"Abinator": {"obliques", "abs", "lats"}`. A comma in place of the colon is wrong, and parentheses would make a dictionary of tuples.

### Program skeleton

User-interface programs "generally work like this: an endless loop to process each user input," with an `if`/`elif` chain to pick the action. A `for i in range(10)` loop would cap the number of actions. `else choice == "L":` is invalid, because `else` never takes an expression.

**pass:** Python requires every indented code block to contain at least one line of code, and comments don't count. If empty blocks were allowed, Python couldn't tell a deliberately empty block from a forgotten indent. "The **pass** statement counts as a line of code but does nothing." Use it as a placeholder, and remove it once real code is in place; it's good form not to leave extra lines.

**Quit:** `break` exits the `while True:` loop.

### Building and testing one feature at a time

**List (L):** `items()` returns each entry as a **tuple** to unpack. A tuple can hold mutable values such as sets. `values()` or `keys()` alone gives only half the data, and there is no `pairs()` method.

```python
elif choice == "L":
    # list all machines
    for machine, muscles in machines.items():
        print(f"{machine} works out {muscles}")
# Abinator works out {'obliques', 'abs', 'lats'}
```

**Add/change (A):** a three-step process.

1. Convert the string into a list of words: `muscles.split()`.
2. Convert the list into a set: `set(muscles.split())`.
3. Using the key, assign the set into the dictionary: `machines[machine] = ...`.

```python
if choice == "A":
    # add new machine/change existing
    machine = input("Machine name: ")
    muscles = input("Muscles (sep by spaces): ")
    machines[machine] = set(muscles.split())
```

Common mistakes:

- `{muscles.split()}` raises a `TypeError`, because it tries to put the *list* into a set as one element. "You can't use curly braces to create a set from another iterable."
- `muscles.split().set()` fails because `set()` is a function.
- `machine[machines]` and `machines(machine)` are wrong; you need `machines[machine]`.

If the machine already exists, **the old entry is overwritten**. That's how the same option also changes a machine's muscles.

**Find (F):** the operation is `issubset()`.

- `union()` merges the sets and `intersection()` keeps only shared elements; neither answers the question.
- `isdisjoint()` "tests whether two sets have nothing in common."

```python
elif choice == "F":
    # find a machine to work out on
    muscles = input("Muscles (sep by spaces): ")
    muscles_to_work = set(muscles.split())

    for machine, muscles in machines.items():
        if muscles_to_work.issubset(muscles):
            print(f"You can use {machine}")
```

Pitfalls:

- `muscles.issubset(...)` reverses the test. The set you're checking goes first.
- `in muscles` "tests for individual item membership, not subsets." `{1, 2} in {1, 2, 3}` is not a subset test.
- `< muscles` tests for a *proper* subset, so an exact match would fail. `<=` would work:

```python
>>> {1, 2, 3} < {1, 2, 3}
False
>>> {1, 2, 3} <= {1, 2, 3}
True
```

> **Beyond the course:** `{1, 2} in {1, 2, 3}` returns `False` rather than raising an error, which makes this bug quiet. CPython temporarily treats the set argument as a `frozenset` and checks whether that frozenset is an *element* of the other set.

So far you've:

- created a nested data structure
- iterated through a dictionary using tuple unpacking
- converted a string to a set
- assigned values to dictionary items by key
- checked for subsets

**Why write a little, then test (all three reasons are correct):**

- "Running your code helps you see whether your design makes sense." Design changes are cheapest early.
- "Catching errors early helps keep you from repeating them elsewhere." For example, discovering that `{string.split()}` is wrong before you write it again.
- "Catching errors early makes them easier to fix," while the code is still fresh in your mind.

### Full starting program (from the PDF)

```python
# initialize machine list
machines = {
    "Abinator": {"obliques", "abs", "lats"},
    "Bicep Burner": {"pecs", "arms", "shoulders",
                     "lats"},
    "Chest Crusher": {"obliques", "abs"},
    "Delt Destroyer": {"abs", "lats", "shoulders",
                       "pecs"},
}

# loop for user input
while True:
    # print options and get choice
    print("Menu:")
    print("A - Add/change machine")
    print("L - List machines")
    print("D - Delete machine")
    print("F - Find machine for set of muscles")
    print("P - Print all muscles we can work out")
    print("Q - Quit")
    choice = input("Choice:").upper()

    # act based on choice
    if choice == "A":
        # add new machine/change existing
        machine = input("Machine name: ")
        muscles = input("Muscles (sep by spaces): ")
        machines[machine] = set(muscles.split())

    elif choice == "L":
        # list all machines
        for machine, muscles in machines.items():
            print(f"{machine} works out {muscles}")

    elif choice == "D":
        pass
        # delete a machine

    elif choice == "F":
        # find a machine to work out on
        muscles = input("Muscles (sep by spaces): ")
        muscles_to_work = set(muscles.split())

        for machine, muscles in machines.items():
            if muscles_to_work.issubset(muscles):
                print(f"You can use {machine}")

    elif choice == "P":
        pass
        # print all the muscles for entire gym

    elif choice == "Q":
        break
        # quit the program

    else:
        # tell the user their choice is invalid
        print("Invalid choice. Try again")

print("Great workout!")
```

### Coding Challenge IX: finish the program

Tasks:

- **D:** delete a machine by name, with a friendly message instead of a `KeyError` if it doesn't exist. Hint: use `dictionary.pop(key, default)` with a default that can't be a machine name.
- **P:** print all unique muscles the gym can work. Hint: start with an empty set and union it with each value. Printing it as a set is fine.

```python
    elif choice == "D":
        # delete a machine
        machine = input("Machine to delete? ")
        result = machines.pop(machine, 0)

        if result == 0:
            print("That machine doesn't exist.")

    elif choice == "P":
        # print all the muscles for entire gym
        all_musc = set()

        for muscles in machines.values():
            all_musc = all_musc.union(muscles)

        print(f"All muscles: {all_musc}")
```

The PDF notes: "Python has a more expressive way of noting a value that's not assigned: the value `None`. You'll learn about that in an upcoming lesson."

> **Beyond the course:** Cleaner versions of option D:
>
> ```python
> if machines.pop(machine, None) is None:
>     print("That machine doesn't exist.")
>
> # or, look before you leap:
> if machine in machines:
>     del machines[machine]
> else:
>     print("That machine doesn't exist.")
> ```
>
> Compare with `is None`, not `== None`. **Truthiness**, listed in the lesson goals, means that empty containers, `0`, `""`, and `None` are treated as false in `if`/`while` conditions. So `if not machines:` means "if the dictionary is empty." Be careful mixing truthiness with sentinels: `if not result:` would also treat an empty set of muscles as "missing."

### Pro tip: limit operations per statement

`machines[machine] = set(muscles.split())` splits a string into a list, converts the list to a set, and assigns into a dictionary. "This isn't a hard-and-fast rule, but generally, if you have more than 3 operations in a single statement, you should consider breaking it up for clarity's sake":

```python
muscle_list = muscles.split()
machines[machine] = set(muscle_list)
```

### What the practice questions checked

- Choosing a dictionary keyed by machine name, with sets of muscles as values (because of `issubset()`).
- Correct dictionary-of-sets literal syntax.
- `while True:` with `if`/`elif`.
- `pass` as a placeholder; `break` to quit.
- `items()` returns tuples, unpacked in the L loop.
- The three steps of A: `split()`, `set()`, `machines[machine] =`; that existing entries are overwritten.
- `issubset()` for F; building the set with `set(muscles.split())` rather than braces.
- Assembling the F loop and spotting why `in` and `<` fail.
- Why incremental testing helps.

---

## Glossary

- **add():** "a method that adds elements to the set." Adding an element that's already present has no effect.
- **Calling / invoking:** using a function or method. "Calling `set()`" means using the `set()` function.
- **Container types:** another name for data types that contain multiple elements (list, tuple, dictionary, set).
- **Data structure:** "an approach to organizing data." Lists, tuples, sets, dictionaries, and combinations of them.
- **Dictionary:** "A Python data type that holds a collection of key-value pairs." It's mutable, ordered by insertion (Python 3.7+), indexed by key, and not sliceable. Created with `{}` or `dict()`.
- **difference() / difference:** "The difference between two sets is the set of elements that are in the first set and not the second." `difference()` "returns a set of the elements that are in one set but not another." Operator `-`. Order matters.
- **discard():** removes an element from a set and "doesn't raise an error" if the element is absent ("failing silently").
- **get():** "provides a default alternative to use when a key is not in the dictionary. If default is not specified, it returns None." Syntax: `dictionary.get(key[, default])`.
- **Hash function:** "a function that maps a set of data of any size to a value with a fixed size." It should give the same output for the same value within a program run and rarely give two different values the same hash.
- **Hash table:** a data structure "which allows a programmer to build a collection that's searchable by hash value." Lookup time doesn't depend on collection size.
- **Hashable:** an object for which `hash()` returns an integer rather than raising `TypeError`. Booleans, numbers, strings, tuples of hashable elements, `None`, and `range` are hashable. Lists, sets, and dictionaries (mutable types) are not. Required of dictionary keys and set elements.
- **index():** "returns the numerical index of the first element in a list that matches the argument." On strings it finds substrings and raises an error if none is found, unlike `find()`.
- **in:** used with a dictionary, it "returns only the keys of a dictionary," for iteration and for membership checking. With sets, lists, tuples, strings, and ranges it checks or iterates over elements.
- **Indexable:** "elements can be accessed by an index (numeric or key-based)." Lists, tuples, and dictionaries are indexable; sets are not.
- **intersection() / intersection:** "the set of numbers common to both sets." `intersection()` "returns a set with the elements common to two sets." Operator `&`.
- **issubset():** "returns a Boolean value indicating whether a set is a subset of another." Operator `<=`. Order matters.
- **items():** "returns an iterable with key-value pairs, each in the form of a tuple, which can be used with `in`."
- **Key:** "How you find the definition." Quantic says keys should be strings, integers, or tuples of them; keys are unique and case-sensitive.
- **Key-value pair:** "Can be thought of like a single entry in a traditional dictionary." Written `key: value`.
- **KeyError:** raised when you access, `pop()` (without a default), or `remove()` (from a set) a key or element that isn't there.
- **Library Reference:** the part of the Python docs that "Describes the standard library that is distributed with Python." The place to check what a data type can do.
- **Membership checking:** "Determining whether an element is in an iterable."
- **Mutable:** "can add, delete, and change elements." Lists, dictionaries, and sets are mutable; tuples, strings, and ranges are immutable.
- **Nested data structure:** "one collection type 'inside' another, like a list of tuples or a dictionary of sets." Accessed outermost to innermost as you read left to right.
- **Ordered:** "elements follow a given order." Lists, tuples, and dictionaries (insertion order, 3.7+) are ordered; sets are not.
- **pass:** a statement that "counts as a line of code but does nothing." Used as a placeholder in an empty block.
- **pop():** for dictionaries, "deletes a dictionary entry and returns it at the same time. If the key is not present, it raises a KeyError unless default is specified." Syntax: `dictionary.pop(key[, default])`. Lists pop by optional numeric index (the last item by default); sets pop an arbitrary element.
- **Proper subset:** "a subset that is not equal to the other set." Operator `<` for sets.
- **Refactoring:** "the art and science of changing existing code to improve it."
- **remove():** removes an element from a set and "raises a KeyError if the element isn't in the set."
- **Scalable:** said of dictionaries and sets, meaning "they perform the same regardless of how many entries are in them."
- **Sequence:** "types that maintain a collection of values in a given order." Lists, tuples, ranges, and strings (text sequences).
- **Set:** "a collection of distinct elements. There can be no duplicates. The order of the elements doesn't matter." It's mutable, unordered, not indexable, and not sliceable, and its elements must be hashable.
- **set():** "a function that creates an empty set." Given an iterable, it "converts an iterable to a set."
- **Sliceable:** "can select multiple elements based on numeric ranges." Lists and tuples (and strings and ranges) are sliceable; dictionaries and sets are not.
- **Subset:** "A set is a subset of another if all of its elements are also in the other set." Every set is a subset of itself.
- **Symmetric difference:** "the set of elements that are in either of the sets but not in both of them."
- **Tuple unpacking:** "Allows you to assign multiple variables at once," as in `a, b = 42, "Spam"` or `for key, value in d.items():`.
- **union() / union:** "the set of numbers in either set." `union()` "returns a set containing all the elements from two sets." Operator `|`.
- **Value:** "The definition you want to find." It can be any data type.
- **values():** "returns an iterable with values from a dictionary, which can be used with `in`."

---

## Where Quantic differs from other sources

- **Dictionary key types.** Quantic says keys "should only be strings, integers, or tuples that contain only strings or integers." Python's actual rule is *any hashable object*: floats, Booleans, `None`, `frozenset`, tuples of any hashable values, and instances of your own classes. Quantic's rule is good style advice, since `True` collides with `1` and computed floats may not match exactly, not a language rule. The course's own hashable-types handout lists float and Boolean as hashable.
- **"Always takes the same amount of time."** The handout describes hash-table lookup as constant time regardless of size. Computer science texts say *average-case* O(1). Collisions and resizing make individual operations vary, and the worst case is linear.
- **"Python uses a 64-bit integer as the hash value."** This is true on 64-bit builds. The hash width follows the platform's word size. String and bytes hashes are also randomized per process, which is why Quantic qualifies the consistency guarantee with "in any given program run."
- **Dictionaries: ordered or unordered?** The lessons and course summary table say dictionaries are ordered (insertion order, 3.7+). The Iterable Reference Sheet puts dictionaries under "unordered." The Python docs guarantee insertion order for iteration, but dictionaries are not *sequences*: there is no positional indexing or slicing, and `==` ignores order.
- **"Indexable" dictionaries.** Quantic calls key-based access "indexing." The Python docs call dictionaries *mapping* types and usually reserve "index" for integer positions. The general term for `[]` access is *subscription*.
- **`sum()` on strings.** The reference sheet marks `sum()` as working on strings. It never does: `sum("abc")` raises `TypeError` because a string's items are strings, and the sheet's own note 8 says `sum()` can't concatenate strings. Use `''.join()`.
- **Methods vs operators for sets.** Quantic recommends `issubset()`, `union()`, `intersection()`, and `difference()` over `<=`, `|`, `&`, and `-` for clarity. Many experienced Python developers find the operators idiomatic when the operands are clearly sets. Both are correct, but the methods accept any iterable while the operators require sets.
- **"in dictionary returns only the keys."** Strictly, iterating a dictionary yields its keys, and `x in d` tests for a key. Neither "returns" a collection of keys; `d.keys()` returns a live view.
- **"sorted() sorts a dictionary's entries."** It returns a new list of `(key, value)` tuples ordered by key. The dictionary itself is unchanged.
- **Tuple unpacking.** Python's docs call it *sequence unpacking* or *iterable unpacking*. It works with any iterable on the right side, not just tuples.
- **Subset notation.** Quantic uses ⊆ for subset and ⊂ for proper subset. Some textbooks use ⊂ for any subset and ⊊ for proper subset, so check the convention in any math source you read.
- **Hashable "iterator, generator, memoryview."** These are hashable by object identity, not by contents. A `memoryview` is hashable only if it is read-only.

---

## Further reading

### Official Python documentation

- [Built-in Types (Library Reference)](https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset): the definitive reference for every method on `dict`, `set`, `list`, `tuple`, `str`, and `range`, including the Common Sequence Operations table used in Lesson 1.8.
- [Python 3.9.1 documentation](https://docs.python.org/release/3.9.1/): the exact version the course links to, useful when matching course examples.
- [Tutorial, Data Structures](https://docs.python.org/3/tutorial/datastructures.html): the official tutorial's concise tour of lists, tuples, sets, and dictionaries, plus comprehensions and looping techniques.
- [Glossary](https://docs.python.org/3/glossary.html): the official definitions of "hashable," "mapping," "sequence," "iterable," and related terms.
- [Data model](https://docs.python.org/3/reference/datamodel.html): explains `__hash__` and `__eq__`, the rule that equal objects must hash equal, and how to make your own classes usable as keys.
- [collections module](https://docs.python.org/3/library/collections.html): `defaultdict`, `Counter`, and `OrderedDict`, the standard tools for common dictionary patterns.
- [Sorting Techniques HOWTO](https://docs.python.org/3/howto/sorting.html): `sorted()` with `key=` and `reverse=`, for example to sort dictionary items by value.
- [Command line and environment](https://docs.python.org/3/using/cmdline.html): documents `PYTHONHASHSEED` and hash randomization, which explains why set print order changes between runs.

### Language history and style

- [What's New in Python 3.7](https://docs.python.org/3/whatsnew/3.7.html): the release in which dictionary insertion order became a language guarantee.
- [PEP 584: Add Union Operators to dict](https://peps.python.org/pep-0584/): the rationale and exact semantics for `|` and `|=` on dictionaries (Python 3.9).
- [PEP 8: Style Guide for Python Code](https://peps.python.org/pep-0008/): line-breaking styles, trailing commas, and UPPER_CASE constants, all referenced in the course.

### How dictionaries and sets work inside

- [Hash table (Wikipedia)](https://en.wikipedia.org/wiki/Hash_table): a thorough explanation of hashing, collisions, load factor, and complexity.
- [Raymond Hettinger, "Modern Python Dictionaries" (code and notes)](https://gist.github.com/gerrymanoim/3519567d6afae5361032c032e0cc44f2): companion code to a well-known PyCon 2017 talk by a core developer on how CPython's compact, ordered dictionaries evolved.
- [TimeComplexity (Python Wiki)](https://wiki.python.org/python/TimeComplexity.html): average and worst-case costs of operations on lists, dicts, and sets, useful for choosing data structures.

### Tutorials

- [Real Python: Dictionaries in Python](https://realpython.com/python-dicts/): an in-depth tutorial covering views, merging, and common idioms beyond this course.
- [Real Python: Sets in Python](https://realpython.com/python-sets/): a full treatment of set operations, including symmetric difference, the in-place operators, and `frozenset`.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 9 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
