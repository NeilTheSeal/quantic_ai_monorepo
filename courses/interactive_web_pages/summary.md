# Interactive Web Pages

This course from Quantic School of Business and Technology covers the JavaScript layer of front-end web development. It also covers the design thinking that decides how a web page should behave when people use it. The course is organized as seven lessons:

| Lesson | Topic | Running example |
| --- | --- | --- |
| 1.1 | JavaScript Fundamentals, Part 1: linking JS, output methods, variables, arrays, loops, conditionals | An alarm-clock program |
| 1.2 | JavaScript Fundamentals, Part 2: functions, scope, hoisting, synchronicity, `setTimeout` | A final-exam grade calculator; fixing the alarm clock |
| 1.3 | JavaScript Objects: object literals, constructors, prototypes | A course-schedule organizer (plus a Galaga-style game for illustration) |
| 1.4 | The Document Object Model: selecting, creating, modifying and removing elements | Ken's to-do list |
| 1.5 | Events and Forms: event listeners, `this`, forms, inputs, labels | Making the to-do list clickable, with a form for new tasks |
| 1.6 | Interaction Design: UX vs. interaction design, Nielsen's ten usability heuristics | Redesigning the to-do list app |
| 1.7 | Front-End Libraries and Frameworks: import/export, libraries vs. frameworks, jQuery, React | The front end / back end picture |

The lessons follow Ken, a game-design student, as he writes small programs to manage his studies. The coding work happens outside the Quantic platform, in Visual Studio Code and a browser's DevTools console. The course says plainly that it stays "fairly surface-level" in a language with a lot of depth. The notes in this guide fill in that depth where it matters.

---

## Lesson 1.1: JavaScript Fundamentals, Part 1

Lesson goals: connect JavaScript to an HTML document, use the `console.log` and `alert` methods, and survey basic JavaScript syntax and characteristics.

### What JavaScript adds to a web page

Quantic defines **JavaScript** as "a language that implements the interactivity, behavior, and logic of a web page."

The lesson shows the same Quantic landing page built three ways:

1. **HTML only**: unstyled text and images, i.e. the page's structure and content.
2. **HTML + CSS**: the same content with layout, colors and styled buttons, i.e. presentation.
3. **HTML + CSS + JavaScript**: the same styled page with interactive elements such as dropdown menus, i.e. behavior.

Remember this as the three pillars of front-end development: **HTML = structure, CSS = presentation, JavaScript = behavior.** Lesson 1.7 ends with the matching big picture. A web application has a **front end** (HTML, CSS, JavaScript) and a **back end** (server, database).

### Tools: Visual Studio Code and the browser console

The course uses **Visual Studio Code (VSC/VSCode)** as its code editor. Every project follows the same setup:

1. Create a folder holding an `.html` file and a `.js` file, for example `calculator.html` and `calculator.js`.
2. In the HTML file, type `!` to generate the basic HTML template.
3. Link the JavaScript file with a `<script>` element in the `<head>`.

You test programs by opening the HTML file in a browser. You can also call functions interactively from the browser's **DevTools console**.

### Connecting JavaScript to an HTML document

An external JavaScript file is linked with the `<script>` element's `src` attribute:

```html
<head>
  <script src="calculator.js"></script>
</head>
```

In Lesson 1.4 Quantic adds the `defer` attribute so the script can stay in the `<head>` and still reach page elements. See Lesson 1.4.

> **Beyond the course:** A `<script>` tag can hold code directly (`<script>console.log("hi")</script>`) or point to a file with `src`, but it can't do both. If `src` is present, any code inside the tag is ignored. External files are preferred because the browser can cache them, they keep HTML and behavior separate, and several pages can reuse them. The `!` shortcut is Emmet, an abbreviation engine built into VS Code. It expands to a standard HTML5 skeleton (`<!DOCTYPE html>`, `<html lang="en">`, `<head>` with `meta charset` and `viewport`, `<body>`).

### Built-in output and input methods

From Quantic's "Common JS Methods":

- **`alert()`** "displays a pop-up message in the browser."
- **`console.log()`** "logs information in the browser's console."
- **`prompt()`** "displays a pop-up message, allows the user to enter a response, then returns the user's response as a value." (`prompt()` is introduced in Lesson 1.2.)

```javascript
console.log("waka waka")   // appears in the DevTools console
alert("Wake Up!")          // modal pop-up in the browser
```

### Variables: `var`, `let`, and `const`

"In JS, variables can be declared with one of three keywords":

- **`var`** "is outdated since the ES6 revision of JavaScript in 2015."
- **`const`** "should be used when the value is a constant that you don't expect to change."
- **`let`** "is used when you do expect changes."

```javascript
var x = 1
console.log(x)   // > 1

let y = 1
console.log(y)   // > 1

const z = 1
console.log(z)   // > 1
```

For a simple value, all three produce the same output. The difference is whether the variable can be reassigned, and (as Lesson 1.2 shows) where it can be seen. In Lesson 1.2's exercises Quantic chooses `const passing = 75` because the passing grade never changes, and `let` for values read from the user.

> **Beyond the course:** The keywords differ in three ways:
>
> | | `var` | `let` | `const` |
> | --- | --- | --- | --- |
> | Scope | function | block | block |
> | Reassignable | yes | yes | no |
> | Use before declaration | gives `undefined` | `ReferenceError` (temporal dead zone) | `ReferenceError` (temporal dead zone) |
>
> `const` blocks *reassignment* of the variable. It doesn't make the value immutable. `const course1 = {...}` followed by `course1.room = 213` is perfectly legal, and Lesson 1.3 does exactly that. A common modern default is "use `const` unless you know you'll reassign, then use `let`; never use `var`." `var` is still valid JavaScript and you'll meet it in older code. "Outdated" means discouraged, not removed.

### Arrays

Quantic defines an **array** as "the list data type." Elements are accessed by a zero-based numeric index in square brackets:

```javascript
const messages = ["Game over", "Wake Up!", "Try again", "Level up"]
console.log(messages[1])   // "Wake Up!" (the second element)
```

### Control flow: loops and conditionals

Quantic's sample syntax:

```javascript
while (lives > 0) {
  console.log("waka waka")
  x -= 1
}
```

```javascript
for (statement 1; statement 2; statement 3) {
  /* code block */
}
```

- **statement 1** "is run a single time before the first iteration and is used to initialize a variable."
- **statement 2** "provides a condition for continued iteration."
- **statement 3** "increments the variable."

```javascript
if ( lives == 0 ) {
  alert( messages[1] )
} else {
  console.log( messages[3] )
}
```

`/* ... */` is a block comment. Statements don't need semicolons in Quantic's style.

### The alarm-clock program

This is the program Lesson 1.1 builds. Lesson 1.2 returns to it with the test value `time = 5`:

```javascript
let time = 5
const message = "Wake Up!"
for ( let i = 0; i <= time; i++) {
  if ( i == time ) {
    alert( message )
  } else {
    console.log( i )
  }
}
```

It logs `0` to `4` and then shows the alert. Everything happens instantly, with no real waiting between steps. Fixing that is the motivation for `setTimeout` in Lesson 1.2.

> **Beyond the course: tracing the `for` loop.** For `for (let i = 0; i <= 5; i++)`: (1) `let i = 0` runs once; (2) the condition `i <= 5` is checked *before* each iteration; (3) the body runs; (4) `i++` runs *after* each iteration; then back to step 2. So the body runs for i = 0, 1, 2, 3, 4, 5 (six times), and the loop exits when `i` becomes 6. Statement 3 can be any expression, such as `i += 2`, `i--` or `node = node.next`, not just an increment.
>
> **A bug in the summary's `while` example.** The loop tests `lives > 0` but decrements `x`, so `lives` never changes and the loop runs forever. That freezes the tab. A working version decrements the variable being tested:
>
> ```javascript
> let lives = 3
> while (lives > 0) {
>   console.log("waka waka")
>   lives -= 1
> }
> ```
>
> **`==` vs `===`.** Quantic's examples use `==` (loose equality), which converts types before comparing: `0 == "0"` is `true`, and `"" == 0` is `true`. Most style guides recommend `===` (strict equality, no conversion) everywhere. It avoids surprises that matter in Lesson 1.2, where `prompt()` returns strings.

### What the practice questions checked

The practice items for this lesson weren't captured. Its review prompt asked you to explain how to link an external JavaScript file to an HTML document: a `<script src="file.js"></script>` element, placed in the `<head>` in Quantic's setup. The slide that compares `var`, `let` and `const` tests that all three hold and log a value the same way, and that the choice between them is about intent (constant or changing).

---

## Lesson 1.2: JavaScript Fundamentals, Part 2

Lesson goals: define a function in JS; demonstrate scope, hoisting, and synchronicity at work; implement the `setTimeout` function.

Ken, short on sleep, builds a program that works out what final-exam grade he needs to pass each course. Then he fixes his alarm clock.

### Functions

Functions are "blocks of code designed to perform specific tasks." Quantic also describes a function as "a piece of reusable code that can be called anywhere within a program."

Declaring a function differs only slightly from Python. "Simply use the `function` keyword, provide a name followed by `()`, then wrap your code block in `{}`."

```python
def drink():
    print("coffee")
```

```javascript
function drink() {
  console.log("coffee")
}

drink()   // call it in the script, or type drink() in the DevTools console
```

**Parameters and arguments.** "Functions can be written to accept values in the form of **parameters**. When the function is called, values are passed as **arguments**." As in Python, `return` sends a value back.

```javascript
function add( x, y ) {
  return x + y
}

add( 3, 5 )   // 8
```

- Parameters are separated by commas (`x, y`, not `x y`).
- You could store `x + y` in a variable and return that. Returning the expression directly in one line is more common.
- From the summary: "To call the add function with inputs of 2 and 3, simply call `add(2, 3)`."

### `prompt()` and the string-concatenation trap

`prompt()` takes a string argument (the question) and returns the user's answer:

```javascript
let num1 = prompt("Type in a number.")
let num2 = prompt("Type in another number.")
alert( add(num1, num2) )
```

Points the practice made:

- The arguments must be strings. `prompt(Type in a number.)` without quotes is a syntax error.
- Don't forget the declaration keyword (`let num1 = ...`, not `num1 = ...`). `let` fits because these values aren't constants.
- A function's return value can be passed straight into another function: `alert( add(num1, num2) )`. `alert.add(num1, num2)` is wrong.

**The trap:** enter `15` and `20` and the alert shows **`1520`**, not `35`. "It turns out that the `prompt` function stores a user's response as a string value. Adding two strings together concatenates them." So `"15" + "20"` = `"1520"`.

**The fix:** convert with `parseInt`:

```javascript
let num1 = parseInt(prompt("Type in a number."))
let num2 = parseInt(prompt("Type in another number."))

function add(x, y) {
  return x + y
}

alert( add(num1, num2) )   // 35
```

**Naming convention:** JavaScript is case-sensitive, and functions use **camel case**. "There are no spaces, the first word is lowercase, then the first letter of each proceeding word is uppercase" (`parseInt`, `getElementsByTagName`).

**Where to look things up.** Quantic polled learners on which resource they used to find `parseInt`:

- **MDN Web Docs**: "Our favorite resource for all things web development." It's the resource Quantic recommends most.
- **W3Schools**: beginner-friendly and concise, but "some harder concepts can seem oversimplified."
- **GeeksforGeeks**: Quantic recommends you "steer clear," because quality is inconsistent.
- **ChatGPT or Claude**: useful interactive resources, from explaining syntax to generating examples.
- FreeCodeCamp and StackOverflow can be great, but if Quantic had to pick one resource, it would be MDN.

> **Beyond the course:** `prompt()` returns `null` if the user clicks Cancel. `parseInt` returns `NaN` ("not a number") if the string doesn't start with a digit: `parseInt("abc")` is `NaN`, and `NaN + 5` is `NaN`. `parseInt` also stops at the first non-digit, so `parseInt("12.9kg")` is `12`. Pass the radix explicitly (`parseInt(s, 10)`), or use `Number(s)`, which rejects trailing junk (`Number("12kg")` is `NaN`) and keeps decimals. Check with `Number.isNaN(value)`. The `+` operator concatenates if *either* side is a string (`"15" + 20` is `"1520"`), while `-`, `*` and `/` convert to numbers (`"15" - 5` is `10`). This implicit conversion is called type coercion.

### Scope

**Scope** "defines the areas in a program where a variable can be seen and accessed."

- **Block scope**: "A variable declared inside a code block (i.e., between `{}`) with `let` or `const` is said to have block scope. This means it can only be referenced from within the same block of code."
- **Global scope**: "A variable declared outside of all code blocks and functions has global scope. It can be referenced from anywhere in the entire program, including inside of code blocks."

Quantic's four test cases:

```javascript
// 1. Smooth: user is global, so it is visible inside the function
const user = "Ken"
function displayUser() {
  console.log(user)
}
displayUser()
```

```javascript
// 2. Smooth: coffeesDrank is global; output is 3
function drinkCoffee() {
  coffeesDrank -= 1
}
let coffeesDrank = 4
drinkCoffee()
console.log(coffeesDrank)
```

```javascript
// 3. Error: coffeesDrank is block scoped to the function
function drinkCoffee() {
  let coffeesDrank = 3
}
drinkCoffee()
console.log(coffeesDrank)   // ReferenceError
```

```javascript
// 4. Error: a variable can't be accessed before it is initialized
console.log(message)
let message = "Will this work?"
```

Case 2 tells you "Don't let the order deceive you." The function is *defined* before the variable, but it only *runs* after `let coffeesDrank = 4` has executed. Case 4 "isn't an example of scope." It leads into hoisting.

Quantic's position on terminology: "You'll find terms like *function* scope, *local* scope, and *module* scope floating around online. As long as you're familiar with *global* scope and *block* scope, you'll coast through JavaScript just fine."

> **Beyond the course:** Case 3 is technically *function scope*. Every function body creates its own scope, whatever keyword is used inside it, so even `var coffeesDrank = 3` inside the function would be invisible outside. The distinction matters for `var`, which ignores blocks such as `if` and `for` but respects functions:
>
> ```javascript
> if (true) { var a = 1; let b = 2 }
> console.log(a)   // 1: var leaks out of the if-block
> console.log(b)   // ReferenceError: let is block scoped
> ```
>
> This is a main reason `let` replaced `var`. Scopes nest, and lookup works outward: inner code sees outer variables, but outer code never sees inner ones. A function also "remembers" the variables of the scope it was defined in, even after that scope has finished running. That is a *closure*, and the next concept to learn after this course.

### Hoisting

"Rule of thumb: avoid referencing a variable before it's declared. Most of the time, doing so just causes errors."

"You can call a function before it's declared, however, which is called **hoisting**. In JS, function definitions are *hoisted* to the top of your script before execution. This means they can be called anywhere." The summary puts it this way: "JavaScript pulls all function definitions to the top of a script, allowing them to be called before they're declared in the program."

```javascript
// Variable: fails
console.log(hoistMe)
let hoistMe = "please?"
```

```javascript
// Function: works; the definition is effectively moved above the call
hoistMe()

function hoistMe() {
  console.log("Thanks")
}
```

In the matching exercise, hoisting was "the act of moving function declarations to the top of a file."

> **Beyond the course:** Nothing is physically moved. Before running a scope, the engine registers all its declarations, and each kind is treated differently:
>
> - **Function declarations** (`function f() {}`) are registered with their full body, so they can be called anywhere in the scope.
> - **`var`** is registered and set to `undefined`, so reading it early gives `undefined` with no error.
> - **`let`, `const` and `class`** are registered but left uninitialized. Reading them before the declaration line throws a `ReferenceError`. The span between the start of the scope and the declaration is the *temporal dead zone*.
> - **Function expressions** follow their variable's rules. `const f = function() {}` and `const f = () => {}` can't be called before that line.
>
> So "functions are hoisted" is true only of function *declarations*.

### The grade calculator

This exercise brings functions, `prompt`, `parseInt`, scope and hoisting together:

```javascript
const passing = 75

function getCurrent() {
  return parseInt(prompt("What is your current grade?"))
}

function getWeight() {
  return parseInt(prompt("What percentage of your grade is the final exam?"))
}

function calculate(c, w) {
  let finalScore = ((passing-(1-(w/100))*c)/(w/100))
  let rounded = Math.round(finalScore)
  return `You must get a score of ${rounded}% to pass.`
}

alert( calculate( getCurrent(), getWeight() ))
```

Key decisions and mistakes from the practice:

- `const passing = 75`: "The `const` keyword does not allow changes to the variable." `let` would work but is the wrong signal.
- Functions with no parameters still need parentheses: `function getCurrent() { }`, not `function getCurrent { }`.
- Use `prompt`, not `alert`, inside `getCurrent`/`getWeight`: "The `alert` function does not receive input from the user."
- `calculate` should return a *message*, not just a number.
- "You always need a pair of parentheses when calling a function." `calculate(getCurrent, getWeight)` passes the functions themselves, not their results.
- Quantic built it this way "so that everything is modular in case changes need to be made later."
- `passing` is **globally scoped**, so `calculate` can use it without taking it as a parameter.
- The call order doesn't matter, because each function definition is **hoisted**.

The `return` line uses a **template literal**: backtick quotes, with `${...}` inserting a value.

> **Beyond the course: where the formula comes from.** With current grade `c` worth `(1 − w/100)` of the final grade and the exam score `f` worth `w/100`:
>
> `passing = (1 − w/100)·c + (w/100)·f`, so `f = (passing − (1 − w/100)·c) / (w/100)`.
>
> **Worked example:** c = 80, w = 25. f = (75 − 0.75 × 80) / 0.25 = (75 − 60) / 0.25 = **60**. Check: 0.75 × 80 + 0.25 × 60 = 60 + 15 = 75. A result above 100 means passing is out of reach. A negative result means Ken has already passed.

### Synchronicity, asynchronous functions, and `setTimeout`

- **Synchronicity** "refers to the order in which each statement in a program is executed."
- "JavaScript is a **synchronous** programming language, which means that each statement is executed one at a time from top to bottom." In other words, "each statement must wait for the prior to finish before executing." The wrong answer, "each statement executes independently from the others," is "the opposite" of the truth.
- Synchronous "is the norm and not a bad thing," but some tasks need asynchronous processes.
- **Asynchronous** functions "can execute out of order. Other statements won't wait for them to finish."

`setTimeout` is "a common asynchronous function in JavaScript":

```javascript
setTimeout(functionRef, delay, param1)
```

| Parameter | Meaning (from the practice) |
| --- | --- |
| `functionRef` | "a reference to a function". This is **not** a function call: "Do not include the `()` when referencing a function. Only include the name." |
| `delay` | In **milliseconds** (1000 ms = 1 second). |
| (timing) | The function runs **after** the delay: "The `setTimeout` function runs through the delay, or timer, and then it executes the referenced function." |
| `param1` | "an argument that will be passed into the referenced function when it is executed." You can pass as many as you like. |

**Fixing the alarm clock:**

```javascript
setTimeout( alert, time*1000, message )   // after 5 s, calls alert(message)
```

Mistakes flagged: `alert(message)` as the first argument ("we want only the function name to reference it, not the entire function call"), and `time` as the delay (it needs milliseconds, so `time*1000`).

**The countdown trap.** Your first instinct might be `setTimeout(console.log, 1000, i)` inside the loop. "Each `setTimeout` call runs independently of the others." The loop finishes almost instantly and schedules all the timers at once, so they all fire together after one second. The fix scales the delay by the iteration:

```javascript
let time = 5
const message = "Wake Up!"
for ( let i = 1; i <= time; i++) {
  if ( i == time ) {
    setTimeout( alert, time*1000, message )
  } else {
    setTimeout( console.log, i*1000, i )
  }
}
```

With `i` = 1, 2, 3, 4 the delays are 1000, 2000, 3000 and 4000 ms, and the alert fires at 5000 ms. Using `i+1000` would give 1001, 1002, ..., which doesn't solve the problem.

"Although JavaScript is a synchronous programming language, it has many techniques for asynchronous programming."

> **Beyond the course: how this actually works.** JavaScript runs on a single thread with an *event loop*. `setTimeout` isn't part of the JavaScript language itself. It's a timer API provided by the browser (and by Node.js). The call registers a timer with the browser and returns at once. When the timer expires, the callback is placed in a task queue. The event loop runs queued callbacks only after the currently running code has finished. Consequences:
>
> - The delay is a *minimum*, not a guarantee. `setTimeout(f, 0)` still runs after all the current synchronous code.
> - A long synchronous loop blocks timers, clicks and rendering. That's why the page freezes.
> - `setTimeout` returns an ID you can pass to `clearTimeout(id)` to cancel. `setInterval` repeats.
>
> The other asynchronous tools you'll meet are callbacks (event listeners in Lesson 1.5 are one kind), **Promises**, and **`async`/`await`**, which is how `fetch()` calls to APIs (including LLM APIs) are usually written:
>
> ```javascript
> async function getData() {
>   const response = await fetch("https://example.com/data.json")
>   return await response.json()
> }
> ```

### Review: spot the bug

```javascript
function combine(word1, word2) {
  alert(word1 + word2)          // fine: + concatenates strings
}

let sheep = 0
function countSheep() {
  sheep++
  return sheep
}
alert( countSheep )             // bug: needs countSheep()

setTimeout( test(), 2000 )      // bug: should be setTimeout(test, 2000)
```

`setTimeout(test(), 2000)` calls `test` *immediately* and passes its return value (probably `undefined`) to `setTimeout`.

### What the practice questions checked

- Function syntax: `function name(params) { }`, comma-separated parameters, `return`, and calling with `()`.
- Parameters (in the definition) vs. arguments (in the call).
- `prompt` returns a string; `"15" + "20"` is `"1520"`; `parseInt` fixes it.
- `alert` shows output but doesn't collect input.
- Choosing `const` for a value that never changes, and `let` for changing values.
- Which scope cases run and which throw; accessing a `let` variable before initialization throws.
- Global variables can be used inside functions without being passed in; hoisting makes function placement irrelevant.
- `setTimeout`: function reference with no `()`, a delay in milliseconds, the callback runs after the delay, and extra arguments are forwarded.
- Timers run independently, so countdowns need `i*1000`.
- Matching: scope = a variable's "visibility"; hoisting = moving function declarations to the top; synchronicity = the order statements run in.

---

## Lesson 1.3: JavaScript Objects

Lesson goals: create object literals and constructor functions; explore the concept of prototypal inheritance.

Ken's classes are spread across campus. He wants a program that stores each course's details and retrieves them when needed.

### Why objects?

Storing each course in separate variables and functions works, but "this isn't very organized and would get tedious with multiple courses":

```javascript
const name1 = "ARTG 80"
const time1 = "8:00am"
const building1 = "Henry"
const room1 = 204

function getTime1() { /* ... */ }
function getLocation1() { /* ... */ }
```

Related data is often grouped in **an array** ("a sequence of several variables, each given a numerical index value") or **a dictionary** ("in other languages, dictionaries store data as key-value pairs"). Quantic notes: "There are no dictionaries in JavaScript." But how might we group related data *and* functions?

### Objects, properties, methods

- **Object**: "Code that stores related data and functionality." In the lesson's words, "Like an array or a dictionary, an object stores related data. However, unlike those other data structures, an object also stores functionality."
- **Property**: "A characteristic of an object, i.e., data."
- **Method**: "An action an object can perform, i.e., functionality."

The Galaga illustration:

| Object | Properties | Methods |
| --- | --- | --- |
| Enemy | `type: "wasp"`, `speed: 10` | `move()`, `hurtEnemy()` |
| Laser | `color: "red"`, `speed: 50` | `move()`, `hurtEnemy()` |
| Player | `lives: 3`, `speed: 20` | `move()`, `loseLife()`, `shoot()` |

### Object-oriented programming

**Object-oriented programming (OOP)**: "A programming paradigm in which a program's data and functionality is organized into various objects." Quantic calls it "the most common programming paradigm due to its intuitive and tangible nature."

- A **programming paradigm** "encompasses all the complementary structures and approaches used to accomplish something with code."
- Many languages, JavaScript included, are **multi-paradigm**: "they allow for different approaches in different environments."

Matching examples:

- Shopping website: a `User` object can `add()` items to their `Cart` object.
- Online library: a `User` object can check if various `Book` objects are `available`.
- Video game: a `Player` object can `move()` and collect `Coin` objects.

### Object literals

**Object literals**: "Individual objects in which each property and method is explicitly defined." This approach "is perfect for creating single objects."

Syntax rules: wrap the object in `{}`, link each name and value with `:`, and separate definitions with `,`.

```javascript
const course1 = {
  name: "ARTG 80",
  time: "8:00am",
  building: "Henry",
  room: 204,
  getTime() {
    return this.name + " at " + this.time
  },
  getLocation() {
    return this.building + ", " + this.room
  }
}
```

Common mistakes from the practice:

- Using `[...]` instead of `{...}`: "Object definitions should be wrapped in curly braces."
- `name = "ARTG 80";`: "Properties are defined with `:` in the syntax, not `=`."
- `getTime: { ... }` is not valid method syntax. Use `getTime() { ... }`.

The summary's version:

```javascript
const course1 = {
  name: "MATH 101",
  get_name() {
    return this.name
  }
}
```

### Dot notation: accessing, updating, creating

```javascript
course1.room            // 204: read a property
course1.getLocation()   // call a method
course1.room = 213      // update a property
course1.teacher         // undefined: property doesn't exist yet (no error)
course1.teacher = "Denux"   // creates the property
```

"If the property doesn't already exist, this statement will create a new property with the given name and value."

If you refresh the page, `course1.teacher` is `undefined` again. "Refreshing a page also refreshes the JavaScript code. We execute our .js file again, but everything inputted into the console from earlier is forgotten."

### The `this` keyword in methods

"To reference a property *inside* of a method definition instead of using `course1.property`, we replace `course1` with the keyword `this`." "`this` can have different implications in different contexts, but in this case, it refers to the object we're currently inside."

(The slide's illustration writes `getTime() = {`. That is a typo; the method syntax is `getTime() {`.)

> **Beyond the course:** `this` is decided by *how a function is called*, not where it's written. In `course1.getTime()` the object before the dot becomes `this`. Separate the method from its object (`const f = course1.getTime; f()`) and `this` is no longer `course1`, so you get `undefined at undefined` or an error in strict mode. Arrow functions (`() => {}`) don't get their own `this`; they use the surrounding one. That's why arrow functions are a poor choice for object methods and for the `this`-based event handlers in Lesson 1.5. Objects also support **bracket notation**, which is needed when the property name is held in a variable or isn't a valid identifier: `course1["room"]`, `course1[key]`. Plain objects are JavaScript's everyday dictionary, and `Map` is the built-in key-value collection that allows any key type.

### Constructors

Copying object literals for seven enemies or five courses "would become quite tedious." A **constructor** is "a function that serves as a template for constructing objects." It's "declared nearly the same as any other function."

```javascript
function Enemy(type){
  this.type = type;
  this.move = function(){
    /* code */
  };
}

const enemy1 = new Enemy("wasp")
const enemy2 = new Enemy("wasp")
```

- Inside the constructor, use **`this`** "when assigning properties and methods to the new object."
- Call it with **`new`**: "The `new` keyword creates a new object. The function called after the `new` keyword can then act as a constructor, referring to the object as it assigns passed-in values to its properties."

Ken's `Course` constructor, built step by step:

```javascript
function Course(name, time, building, room) {
  this.name = name
  this.time = time
  this.building = building
  this.room = room
  this.getTime = function() {
    return this.name + " at " + this.time
  }
  this.getLocation = function() {
    return this.building + ", " + this.room
  }
}

const course1 = new Course("ARTG 80", "8:00am", "Henry", 204)
const course2 = new Course("CSE 30", "9:45am", "Cowell", 210)
const course3 = new Course("CSE 111", "12:15pm", "Cowell", 120)
const course4 = new Course("MATH 19B", "2:00pm", "Kresge", 312)
const course5 = new Course("CMPM 170", "4:30pm", "Crown", 202)
```

Conventions and mistakes:

- A constructor is a `function`, not `const Course = { ... }`.
- "It's conventional to give parameters the same name as the objects' properties." In `this.name = name`, `this.name` is the object's property and `name` is the parameter. Writing it backwards (`name = this.name`) is wrong.
- Methods in a constructor are written `this.getTime = function() { ... }`. `this.getTime` is the method, and `function()` creates the function assigned to it. Plain `getTime() { ... }` inside a constructor body doesn't work: "You'll need to use the `this` keyword when creating methods as well."
- Forgetting `new` (`const course1 = Course(...)`) is the classic error: "Don't forget the *new* keyword we learned!"
- Constructor names are capitalized (`Enemy`, `Course`). The course follows this convention without stating it.
- "Building the constructor function is definitely the tricky part. Once you do it, though, constructing a new object with a single line of code is super efficient!"

(One of the lesson's comparison images includes `this.speed = speed` in an `Enemy` constructor that only takes `type`. As written, that would throw a `ReferenceError`. Add `speed` as a parameter or assign a literal such as `this.speed = 10`.)

> **Beyond the course: what `new` does.** `new Course(...)` (1) creates an empty object, (2) links its prototype to `Course.prototype`, (3) runs `Course` with `this` bound to the new object, and (4) returns that object. Without `new`, `Course(...)` is an ordinary call. It returns `undefined`, so `course1` is `undefined`. In sloppy mode it also writes `name`, `time` and so on onto the global `window` object.
>
> **A design flaw in methods-in-constructor.** `this.getTime = function(){...}` creates a *new copy* of each method for every object. The idiomatic approach puts shared methods on the prototype, so every instance uses one copy:
>
> ```javascript
> function Course(name, time) { this.name = name; this.time = time }
> Course.prototype.getTime = function () { return this.name + " at " + this.time }
> ```

### Prototypes and prototypal inheritance

In the console, typing `course1` shows a section labeled "Object Prototype", "[[Prototype]]", or "**proto**", depending on the browser.

**Prototypes**: "Built-in JavaScript objects that provide a set of generic properties and methods that every object of a particular type inherits." "There's no need to explicitly define them. These properties and methods will always be available."

`Course` "is a child of the general `Object` prototype." Methods native to the `Object` prototype include:

- `toString()`: "used to convert and return arrays and objects as strings."
- `valueOf()`: returns the primitive value of the object.
- `hasOwnProperty()`: takes a property name and reports whether it was inherited or not.
- `getTime()` is **not** one of them. It's a constructed method of `Course`.

"At its core, Javascript is an object-oriented programming language. In fact, everything is considered to be an object." There are `String` objects, `Function` objects, even `Error` objects. "Every variable, array, and function you create in JavaScript is considered an object. As objects, they inherit the same generic methods from their respective prototypes." For example, "every time you create a new array... an `Array` object is created that inherits all the properties and methods of the `Array` prototype." That's why `messages.length` works. Quantic also cites `function.arguments` as a way to "view what parameters a function takes."

Quantic's summary diagram: a **Prototype** at the top feeds both a **Constructor** (which produces several **Objects**) and an **Object Literal**. Every object ends up with the prototype's members plus its own.

"In programming, a surface-level understanding of complex concepts is often enough to get by," but deeper dives into a language's inner workings make you "a well rounded developer."

### Classes (side note)

"Classes work in much the same way that object construction and prototypal inheritance do in JavaScript." "ES6 actually added the `class` keyword and its functionality to JavaScript as syntactic sugar for objects." **Syntactic sugar** is "syntax within a programming language that's meant to make things easier to read or understand." Some developers "adamantly avoid using classes." For others, classes ease the move from other languages.

> **Beyond the course: the prototype chain and the `class` equivalent.** When you read `course1.toString`, JavaScript checks `course1`'s own properties first. If the property isn't there, it checks `Object.getPrototypeOf(course1)` (that's `Course.prototype`), then *its* prototype (`Object.prototype`), and finally reaches `null`. Inheritance is just this lookup chain. `course1.hasOwnProperty("name")` is `true` and `course1.hasOwnProperty("toString")` is `false`; the method returns `true` for *own* (non-inherited) properties. A precise correction: strings, numbers, booleans, `null` and `undefined` are *primitives*, not objects. JavaScript temporarily wraps a primitive in an object when you call a method on it (`"abc".toUpperCase()`), which is why "everything is an object" feels true. Here is `Course` as a class. Its methods automatically live on `Course.prototype`:
>
> ```javascript
> class Course {
>   constructor(name, time, building, room) {
>     this.name = name
>     this.time = time
>     this.building = building
>     this.room = room
>   }
>   getTime() { return `${this.name} at ${this.time}` }
>   getLocation() { return `${this.building}, ${this.room}` }
> }
>
> class LabCourse extends Course {        // inheritance via the prototype chain
>   getLocation() { return "Lab: " + super.getLocation() }
> }
> ```
>
> Classes are also stricter: calling `Course(...)` without `new` throws a `TypeError` instead of failing silently.

### What the practice questions checked

- Arrays (numeric index) vs. dictionaries (key-value). JavaScript has no dictionaries as such.
- Object literal punctuation: `{}` around, `:` between name and value, `,` between definitions; method syntax `name() { }`.
- Matching real systems (shop, library, game) to object structures.
- Dot notation for properties and method calls; assigning creates missing properties; missing properties read as `undefined`; a refresh wipes console changes.
- `new` creates an object; `this` assigns its properties; constructors take parameters named like their properties; constructor methods use `this.method = function() {}`; calls need `new`.
- Which methods come from the `Object` prototype (`toString`, `valueOf`, `hasOwnProperty`) and which are custom (`getTime`).

---

## Lesson 1.4: The Document Object Model

Lesson goals: define the Document Object Model; demonstrate how various properties and methods work within the DOM; build a web page that changes through interactive function calls.

Until now, programs lived in the console or in alerts. Now "we're now ready to write programs that interact with and change the content on a web page." Ken, overwhelmed by five courses, needs an interactive to-do list. The work uses starter files `dom.html`, `dom.js`, and a CSS file with a few styled classes.

### The DOM and nodes

**Document Object Model (DOM)**: "Your browser interprets an HTML document as many interconnected objects, forming a tree-like structure called the Document Object Model (DOM)." "The DOM provides a way for external scripts and programs to manipulate the content on a web page via the JavaScript properties and methods of each object."

The starter HTML and its tree:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta … />
    <title>To Do</title>
  </head>
  <body>
    <h2>
      Things to do
    </h2>
    <ul id="my-list">
      <li>Study</li>
      <li>Sleep</li>
    </ul>
  </body>
</html>
```

```text
Document
└── <html>
    ├── <head>
    │   ├── <meta>
    │   └── <title> ── "To Do"
    └── <body>
        ├── <h2> ── "Things to do"
        └── <ul>  [id: my-list]
            ├── <li> ── "Study"
            └── <li> ── "Sleep"
```

**Nodes**: "Objects in the DOM are referred to as nodes." "There are 12 node types, but nearly all the relevant content in the DOM falls under these four: `Document`, `Element`, `Attribute`, and `Text`." `DocumentFragment`, `Comment`, `CDATASection` and `ProcessingInstruction` are node types "that we rarely work with."

- **Document**: the whole document and tree. "Think of `Document` as the entry point into the DOM. We can use its properties and methods to access and manipulate any node in the document." Its members include `title`, `querySelector()`, `createElement()` and `append()`.
- **Element**: tags such as `<body>` and `<ul>`.
- **Attribute**: for example `id="my-list"` on `<ul>`.
- **Text**: the text inside elements, such as "Sleep".

### Selecting elements with `querySelector()`

"`Document`'s `querySelector()` method takes an element name and returns a reference to the first instance of that element":

```javascript
const $h2 = document.querySelector("h2")   // refers to <h2>Things to do</h2>
```

It returns **the first instance** of an element node, not all instances. The first `li` would be "Study".

**Quantic's `$` convention:** "we add a `$` to the beginning of this variable name. There are many other conventions out there, but we prefer the `$` to represent a referenced node in JavaScript to help differentiate it from other variables." It's `const $h2 = ...`, not `constant $h2 = ...`.

`querySelector()` also accepts CSS selectors. "Just like in CSS, a class is selected with a `.` while an ID is selected with a `#`":

```javascript
const $list = document.querySelector("#my-list")   // not "#ul", not ".my-list"
```

### Changing an element: `textContent`

"Once we have a reference to an element, we have access to all of its properties and methods."

```javascript
$h2.textContent = "Ken's To Do List"
```

`Node.textContent` is "the textual content of an element and all its descendants," not just the text inside the opening tag.

### Making the script wait: `defer`

"With the way our documents are set up, the JavaScript code runs *before* the HTML code, so `$h2` tries to reference a node that doesn't exist yet." A common approach is to move the `script` tag toward the bottom of the HTML. Quantic prefers to keep it near the top "for organizational reasons" and uses `defer`:

```html
<script src="dom.js" defer></script>
```

"Regardless of where the `script` tag is located, this tells the browser to execute the script only **after** the HTML content has been constructed."

> **Beyond the course:** Without `defer`, the browser stops parsing HTML when it reaches a `<script>`, then downloads and runs the script, and only then continues. A script in `<head>` therefore sees no `<body>` yet, and `querySelector` returns `null`. The resulting error is `Cannot set properties of null`. `defer` downloads in parallel, runs after parsing finishes (just before the `DOMContentLoaded` event), and keeps the order of multiple deferred scripts. `async` also downloads in parallel but runs as soon as the download finishes, in any order, so it suits independent scripts like analytics. `<script type="module">` is deferred automatically.

### How JS talks to HTML

Quantic's summary:

- "A method of the `Document` node references an `Element` node."
- "The properties and methods of the `Element` node are used to manipulate that element!"

Members to know, with MDN's descriptions as used in the practice:

| Member | What it does |
| --- | --- |
| `Node.textContent` | The textual content of an element and all its descendants |
| `Document.createElement()` | Creates a new element with the given tag name (any tag, not just a `div`) |
| `Element.append()` | Inserts a set of `Node` objects or strings after the last child of the element |
| `Element.setAttribute()` | Sets the value of a named attribute of the current node |
| `Element.remove()` | Removes the element from the DOM |
| `Element.getElementsByTagName()` | Returns every matching descendant element |

### Adding an item: `createElement`, `textContent`, `append`

Three steps: create an empty `<li>` with `createElement()`, set its `textContent`, and `append()` it to the DOM.

```javascript
const $list = document.querySelector("#my-list")

function addItem(text) {
  let $item = document.createElement("li")
  $item.textContent = text
  $list.append($item)
}

addItem("Eat")
```

Mistakes flagged:

- `function addItem("text")`: a definition takes a parameter *name*, not a string.
- `createElement("li")` on its own: "`createElement` is a method of the `document` node!"
- `textContent($item) = text`: it's a property, so write `$item.textContent = text`.
- `$list.append = $item`: "`append` is a method, not a property."
- `document.addItem("Eat")`: `addItem` is your own function, so call it directly.

(One intermediate slide card shows `item.innerText = text` while its instruction says to use `textContent`. The finished code uses `$item.textContent = text`.)

> **Beyond the course:** `textContent` vs `innerText` vs `innerHTML`. `textContent` sets or gets raw text and is fast. `innerText` takes CSS into account (for example, hidden text is skipped) and triggers layout. `innerHTML` parses the string as HTML. Never put user input into `innerHTML`: `addItem('<img src=x onerror=alert(1)>')` through `innerHTML` would run attacker code (cross-site scripting). `textContent` is safe because it never interprets markup.

### Selecting many elements and removing one

"Unlike the `querySelector()` method, which only returns the first matching element node, the `getElementsByTagName()` method returns an array with every matching element node."

```javascript
let $items = $list.getElementsByTagName("li")
```

You call it on `$list` because "each `<li>` element is a child of our `<ul>`. We can reference any child node from its parent." Access nodes by index like any array: the second item is `$items[1]`. "The `remove()` method can be used to remove any element node from the DOM."

```javascript
function removeItem(index) {
  $items[index].remove()
}

removeItem(2)   // removes the third item, "Eat"
```

Wrong forms: `function.removeItem(index)`, `$items.index(index)`, `.remove(index)` (`remove` takes no argument), and `removeItem("Eat")` (the function expects an index).

### Changing style via attributes: `setAttribute`

"We can assign a brand new attribute to an element using the `setAttribute()` method, which takes two parameters: the name and value of your attribute. The most common use for this method is changing the style of an element by assigning it a new class attribute."

```javascript
$h2.setAttribute("class", "blue")

function strikeItem(index) {
  $items[index].setAttribute("class", "strike")
}

strikeItem(2)   // the third item; not strikeItem(3)
```

Wrong forms: `function strikeItem($index)`, `$items(index)`, and `.setAttribute("class = strike")` (two separate arguments are required).

### Review: reading DOM code

| Code | What it does |
| --- | --- |
| `$cart` | names a reference variable |
| `$cart.textContent = "hi"` | updates the value of a property |
| `$cart.append(item)` | calls a method |
| `$cart = document.querySelector("ul")` | stores an element node into a reference variable |

"The same code can manage other common internet tasks, too, like adding and removing items from a virtual shopping cart."

### Optional coding challenge: "(2 left!)"

The challenge is a `<span>` (already in the HTML) that shows how many items remain, such as "Ken's To Do List (2 left!)". The steps:

1. Create a variable that references the span.
2. Create a function called `update`.
3. Create a variable `num` holding the number of list items.
4. In `update`, set the span's `textContent` to include `num`. Quantic suggests a formatted string: `` `${num} left!` ``.
5. In `update`, alert if `num` equals 0.
6. Change `num` wherever items are added, removed or struck through. `num = num + 1`, `num += 1` and `num++` all add 1.
7. Call `update` after every change to `num`, and once when the program starts.

> **Beyond the course: one possible solution.** (Quantic's official answer was behind a link; this is an independent sketch, and it assumes the span is the only `<span>` on the page.)
>
> ```javascript
> const $count = document.querySelector("span")
> let num = $items.length
>
> function update() {
>   $count.textContent = `(${num} left!)`
>   if (num == 0) {
>     alert("All done!")
>   }
> }
>
> function addItem(text) {
>   let $item = document.createElement("li")
>   $item.textContent = text
>   $list.append($item)
>   num++
>   update()
> }
>
> function removeItem(index) {
>   $items[index].remove()
>   num--
>   update()
> }
>
> function strikeItem(index) {
>   $items[index].setAttribute("class", "strike")
>   num--
>   update()
> }
>
> update()
> ```
>
> A manual counter drifts easily. Striking an item twice decrements twice, and removing a struck item decrements again. It's more robust to *derive* the count from the DOM each time `update` runs: `document.querySelectorAll("#my-list li:not(.strike)").length`.
>
> **A subtlety Quantic skips:** `getElementsByTagName` returns a **live `HTMLCollection`**, not a true array. It updates automatically as the DOM changes. After `removeItem(0)`, what was `$items[1]` becomes `$items[0]`, and items added later with `addItem` appear in it too. `querySelectorAll` returns a *static* `NodeList` snapshot instead. Neither has array methods like `map`. Convert with `Array.from($items)` when you need them.

### What the practice questions checked

- The four main node types (Document, Element, Attribute, Text).
- `querySelector` returns the *first* match; `.` selects a class and `#` an ID; the `$` naming convention; `const` (not `constant`).
- Setting `textContent` on a stored reference.
- Why code fails without `defer` and when deferred code runs (after the HTML is built).
- MDN definitions of `textContent`, `createElement`, `append` and `setAttribute`.
- Building `addItem`, `removeItem` and `strikeItem`, including where `document.` is needed, method vs. property, and zero-based indices (third item = index 2).
- Calling `getElementsByTagName` on the parent `$list`.
- Classifying DOM statements (reference variable, property update, method call, storing a node).

---

## Lesson 1.5: Events and Forms

Lesson goals: incorporate event listeners into a web page; identify the use of the form, input, and label elements; implement interactive features through the use of buttons and events.

(Much of this lesson's slide text wasn't captured. This section draws on Quantic's summary sheet and the lesson images.)

### Events and `addEventListener`

**Events**: "Occurrences within a program's environment, like a user clicking a button or an error."

"The built-in `addEventListener` method 'listens' for an event and runs a function when that event occurs. It requires two arguments:"

1. "The type of event (e.g., 'click,' 'copy,' 'drag')"
2. "A reference to a function, also called a handler function"

As with `setTimeout`, the second argument is a function *reference*, with no `()`. Quantic's vanilla-JavaScript example in Lesson 1.7 attaches the list's strike behavior to a click:

```javascript
let $item = document.getElementsByTagName('li').item(0)

$item.addEventListener('click', strikeItem)
```

### `this` inside event handlers

"Functions used in event listeners use the `this` keyword to refer to the object with the attached event listener."

That changes `strikeItem`. It no longer needs an index, because the clicked element *is* `this`:

```javascript
// Old (Lesson 1.4)
function strikeItem(index) {
  $items[index].classList.toggle("strike")
  update()
}

// New (Lesson 1.5)
function strikeItem() {
  this.classList.toggle("strike")
  update()
}
```

The new version also uses `classList.toggle("strike")`, which adds the class if it's missing and removes it if it's present. Clicking an item a second time un-strikes it. It still calls `update()` from the Lesson 1.4 challenge.

### Buttons and DOM relationships

Creating a button in HTML:

```html
<button>text</button>
```

The lesson's tree diagram puts a `<button>` inside each `<li>`:

```text
<html>
├── <head>
└── <body>
    ├── <h2>
    └── <ul>
        ├── <li> ── <button>
        └── <li> ── <button>
```

Elements form parent-child relationships, and a script can move through them, for example from a clicked button to the list item that contains it.

### Forms, inputs, and labels

- **Form element**: "A section of the document that provides controls for collecting user input, created with `<form>`."
- **Input element**: "Creates interactive UI components like text boxes, checkboxes, and file upload buttons that gather user input."
- **Label element**: "An optional element that provides a label for any input element it's paired with."

Quantic's form for adding tasks:

```html
<form class="bottom">
  <input type="text"
    id="myInput"
    placeholder="task">
  <button id="addBtn">
    Add</button>
</form>
```

The lesson also shows a rendered form with `name` and `email` text fields (placeholder text in gray), a file picker ("Choose File / no file selected"), a "Subscribe to Newsletter?" checkbox, and a Submit button.

> **Beyond the course: wiring it together.** Here is a typical way to connect the form to `addItem` and make every item clickable:
>
> ```javascript
> const $form = document.querySelector("form")
> const $input = document.querySelector("#myInput")
>
> $form.addEventListener("submit", function (event) {
>   event.preventDefault()          // stop the browser from reloading the page
>   if ($input.value.trim() === "") return   // error prevention: ignore empty tasks
>   addItem($input.value)
>   $input.value = ""
> })
>
> for (const $li of $items) {
>   $li.addEventListener("click", strikeItem)
> }
> ```
>
> Three things trip people up here:
>
> 1. **A `<button>` inside a `<form>` defaults to `type="submit"`.** Clicking it submits the form, and by default that reloads the page and wipes your DOM changes. Either call `event.preventDefault()` in a `submit` listener (as above, which also makes the Enter key work), or use `type="button"` and listen for `click`.
> 2. **Items added later have no listener.** Attach one inside `addItem`, or use *event delegation*: one listener on the `<ul>` that checks `event.target`. This works because events *bubble* up from the clicked element through its ancestors. Example: `$list.addEventListener("click", e => { if (e.target.tagName === "LI") e.target.classList.toggle("strike") })`.
> 3. **`this` vs `event.target`.** `this` (and `event.currentTarget`) is the element the listener is attached to. `event.target` is the element actually clicked. With a delete button inside an `<li>`, a handler on the button can remove its item with `this.parentElement.remove()`. `this` is undefined-like in arrow-function handlers, so use `event.currentTarget` there.
>
> **Labels.** Pair a label with an input using `for` and `id`: `<label for="myInput">Task</label>`. Clicking the label focuses the input, and screen readers announce it. A `placeholder` doesn't replace a label, because it disappears as soon as the user types. `setAttribute("class", "strike")` *replaces* every class on the element, while `classList.add/remove/toggle` changes one class and leaves the others alone.

### What the practice questions checked

The practice items for this lesson weren't captured. Its review prompts asked how `querySelector()` accesses a specific DOM element, and how `addEventListener` makes pages interactive. The answer to the second: it runs a handler function, passed by reference, whenever the named event occurs on that element, and inside the handler `this` is that element.

---

## Lesson 1.6: Interaction Design

Lesson goals: apply Jakob Nielsen's 10 usability heuristics to a web app; identify the heuristics involved in various interaction design decisions; recognize the difference between UX design and interaction design.

### UX design vs. interaction design

- **UX design**: "Every user-facing aspect of a product, i.e., its entire user experience."
- **Interaction design**: "The interactive aspects of a product's user experience, or how users and the system communicate."

Quantic's diagram places **Interaction Design** inside the larger circle of **User Experience Design**. **Visual Design** and **Sound Design** each overlap both, so they are partly interaction design and partly the wider UX.

**Five Aspects of the User Experience** (from the summary):

- Words
- Visuals
- Physical space
- Time
- Behavior

> **Beyond the course:** These five come from interaction-design theory. Gillian Crampton Smith proposed the first four "dimensions" (words, visual representations, physical objects/space, time), and Kevin Silver added behavior. A quick test for each, using the to-do app: *Words*: are labels like "Add" and "Highlight" clear? *Visuals*: do icons read correctly? *Physical space*: is it used with a mouse, a touchscreen, or a phone on a bus? *Time*: how fast is the feedback, and do animations help? *Behavior*: what happens on click, on error, on undo?

### Nielsen's ten usability heuristics

From Quantic's handout: "These are ten general principles for user interface design. They are called 'heuristics' because they are more in the nature of rules of thumb than specific usability guidelines." Below, each heuristic has Quantic's summary-sheet definition, Nielsen's wording from the handout, the handout's one-word tag, and its real-product examples. The handout's examples come from Theresa Neil's 2009 article on designingwebinterfaces.com.

**1. Visibility of system status (FEEDBACK)**

- Quantic: "A system's state should be conveyed to its users."
- Nielsen: "The system should always keep users informed about what is going on, through appropriate feedback within reasonable time."
- Examples: BaseCamp replaces the upload button with a progress indicator until the upload finishes. Picnik shows a progress message and indicator while loading. Tick shows a feedback message after an action ("Your password has been emailed"). Windows Live shows password strength as you type.

**2. Match between the system and the real world (METAPHOR)**

- Quantic: "A system should use language, features, and concepts that users may already be familiar with from the real world."
- Nielsen: "The system should speak the users' language, with words, phrases and concepts familiar to the user, rather than system-oriented terms. Follow real-world conventions, making information appear in a natural and logical order."
- Examples: iTunes is organized as a Library (music, movies, shows, audiobooks) with a Store beneath it. Mindomo lets you reorganize mind-map branches visually and non-linearly. "An outline would never work, but this matches the paradigm exactly."

**3. User control and freedom (NAVIGATION)**

- Quantic: "A system should give users opportunities to revert to any previous state."
- Nielsen: "Users often choose system functions by mistake and will need a clearly marked 'emergency exit' to leave the unwanted state without having to go through an extended dialogue. Support undo and redo." The handout adds "and a clear way to navigate."
- Examples: CollabFinder's search is easy to open, fill in, run or cancel. Wufoo marks where you are and where you can go by showing the selection in each menu. Pages shows the row and column IDs used in a cell's equation, which can be saved or cancelled. Balsamiq puts Undo/Redo in the toolbar and on the standard keyboard shortcuts.

**4. Consistency and standards (CONSISTENCY)**

- Quantic: "Follow web design standards so users can spend less time learning how to use your product and more time performing their desired tasks."
- Nielsen: "Users should not have to wonder whether different words, situations, or actions mean the same thing. Follow platform conventions."
- Examples: Gmail's folders copy desktop email clients (Inbox, Drafts, Sent Mail). Word, Excel and PowerPoint share one toolbar style and the same primary menus (Home, Insert, Page Layout...). "Consistency results in efficiency and perceived intuitiveness."

**5. Error prevention (PREVENTION)**

- Quantic: "Systems should implement preventative measures to help users avoid errors."
- Nielsen: "Even better than good error messages is a careful design which prevents a problem from occurring in the first place. Either eliminate error-prone conditions or check for them and present users with a confirmation option before they commit to the action."
- Examples: Yammer disables the Update button after a click, so a post can't be submitted twice. Luke Wroblewski's *Web Form Design* makes the primary action a prominent, larger button and shows Cancel and secondary actions as plain links. Google's auto-recommend cuts down on misspellings. Wikipedia auto-focuses its search input, which "prevents a common source of frustration, typing only to realize nothing is displayed because the field did not have focus."

**6. Recognition rather than recall (MEMORY)**

- Quantic: "Systems should rely on recognition whenever possible."
- Nielsen: "Minimize the user's memory load by making objects, actions, and options visible. The user should not have to remember information from one part of the dialogue to another. Instructions for use of the system should be visible or easily retrievable whenever appropriate."
- Examples: the Quanta IDE offers type-ahead code completion. Keynote previews each font in its own typeface instead of listing only the name.

**7. Flexibility and efficiency of use (EFFICIENCY)**

- Quantic: "A system should provide features and shortcuts that cater to users of different experience levels."
- Nielsen: "Accelerators -- unseen by the novice user -- may often speed up the interaction for the expert user such that the system can cater to both inexperienced and experienced users. Allow users to tailor frequent actions."
- Examples: OmniFocus provides a list of keyboard shortcuts and accelerators. Numbers previews common function results (sum, avg, min, max, count) when you select a column, which is quicker than using the toolbar.

**8. Aesthetic and minimalist design (DESIGN)**

- Quantic: "A system's design should balance aesthetic appeal with informational clarity."
- Nielsen: "Dialogues should not contain information which is irrelevant or rarely needed. Every extra unit of information in a dialogue competes with the relevant units of information and diminishes their relative visibility." The handout adds: "Visual layout should respect the principles of contrast, repetition, alignment, and proximity."
- Examples: Kontain's search menu shows all four principles. *Contrast*: bold labels. *Repetition*: the orange, blue and green text matches the media types. *Alignment*: strong left alignment, with the dropdown aligned right. *Proximity*: a light rule separates tags from the other options. Harvest's timesheet uses enough padding and spacing to avoid "a visual nightmare," with subtly different colors for the header, footer and summary column.

**9. Help users recognize, diagnose, and recover from errors (RECOVERY)**

- Quantic: "In cases of error, users should be told what went wrong and how it can be fixed."
- Nielsen: "Error messages should be expressed in plain language (no codes), precisely indicate the problem, and constructively suggest a solution."
- Examples: Digg gives immediate, specific feedback beside each field ("bert is already taken. Please choose a different username."). A humorous "Page Not Found" page uses a funny image but still offers alternatives (article listings, a blog link) and a course of action (report it).

**10. Help and documentation (Help)**

- Quantic: "A system should provide resources that proactively and retroactively help users learn the product."
- Nielsen: "Even though it is better if the system can be used without documentation, it may be necessary to provide help and documentation. Any such information should be easy to search, focused on the user's task, list concrete steps to be carried out, and not be too large."
- Examples: Picnik offers contextual help tips in its Collages module. GoodBarry uses embedded videos to showcase features and get people started. Zenoss shows help tips on hover that answer the likely questions about a field. BaseCamp's Help opens a new tab with search, FAQ, video tutorials and customer forums.

### Applying the heuristics to Ken's to-do list

The lesson walks through redesigning a to-do app ("My To-Do List": tasks, a "task..." input field and an **Add** button). It adds features while naming the heuristic behind each:

| Design decision (from the lesson's mockups) | Heuristic |
| --- | --- |
| "I'll let users highlight, just like they would with a real-world list." A **Highlight** tool marks a task in yellow | #2 Match between system and the real world |
| "I'll allow users to Cancel or Undo any actions they make." Either a "Delete Highlighted Task?" dialog with **Cancel**/**Yes**, or an **Undo** button | #3 User control and freedom |
| Choosing a delete control. The candidate icons were a trash can, a thumbs-down, a slashed zero and an "x"; the finished app uses the red **trash can** beside each task | Choosing the familiar convention reflects #4 Consistency and standards |
| "I'll allow experienced users to make lists faster by importing." An **Import** button | #7 Flexibility and efficiency of use |
| A streamlined layout with a single highlighted item, trash icons and a compact add bar | #8 Aesthetic and minimalist design |
| "I'll add instructions that explain how to use the to-do list." A **?** help icon | #10 Help and documentation |

The finished app has a "?" help icon, Highlight and Import tools, a trash icon on each task, and a Task field with an Add button.

Note that one design decision can serve more than one heuristic. A "Delete Highlighted Task?" confirmation is user control (#3), and it is also exactly the "confirmation option before they commit to the action" described under error prevention (#5).

> **Beyond the course: heuristic evaluation as a method.** Nielsen's heuristics are mainly used for *heuristic evaluation*. A few evaluators (three to five is the usual advice) each inspect the interface alone and record every problem along with the heuristic it violates and a severity rating. Then they merge their findings. It's cheap and quick, but it doesn't replace testing with real users. To practice, take any app you use and find one violation per heuristic. For AI products: a chat UI that streams tokens and shows "thinking..." serves #1. A "Stop generating" button and editable prompts serve #3. Showing sources and confidence, and letting users regenerate, serve #9.

### What the practice questions checked

The practice items for this lesson weren't captured. Its review prompts asked about the purpose of a form's label element (it labels the paired input) and for an example of error prevention in a web app. Examples from the handout: disabling a submit button after one click (Yammer), auto-suggest that reduces misspellings, auto-focusing an input, or a confirmation before a destructive action such as deleting a task. The learning objectives call for matching design decisions to the heuristic they serve, as in the table above, and for telling UX design (the whole experience) apart from interaction design (how users and system communicate).

---

## Lesson 1.7: Front-End Libraries and Frameworks

Lesson goals: recognize best practices for a web developer; differentiate between libraries and frameworks; examine the differences between popular front-end frameworks; survey the benefits of using jQuery and React.

(Much of this lesson's slide text wasn't captured. This section draws on Quantic's summary sheet and the lesson images. The slides on best practices for a web developer weren't captured.)

### Import and export

**Import** and **export**: "Keywords to pass functionality between files."

> **Beyond the course:** These are ES modules. A file exports what it shares, and another file imports it:
>
> ```javascript
> // math.js
> export function add(x, y) {
>   return x + y
> }
>
> // main.js
> import { add } from "./math.js"
> console.log(add(2, 3))
> ```
>
> ```html
> <script type="module" src="main.js"></script>
> ```
>
> Module scripts are deferred automatically. Each module has its own top-level scope (the "module scope" Lesson 1.2 mentioned), so top-level variables don't leak into the global scope. You also need to serve the files from a local server, since browsers block modules loaded from `file://`. Frameworks like React are built entirely on import/export.

### Libraries vs. frameworks

- **Library**: "A collection of related code that a developer can pull from to perform specific tasks or implement specific functionality."
- **Framework**: "A whole ecosystem of tools and standards that serve as scaffolding that gives an application structure."

Quantic's diagram: with a **library**, *your code* sits at the bottom and reaches up to call the library when it needs it. With a **framework**, *your code* sits *inside* the framework, which provides the overall structure and controls the flow while your code fills in the parts.

> **Beyond the course:** This difference is usually called **inversion of control**, sometimes summed up as "you call a library; a framework calls you." With jQuery, your script decides when to call `$(...)`. With React or Angular, the framework decides when your component functions run (on state changes, for example) and dictates the project structure.

### jQuery

**jQuery**: "The most popular JavaScript library."

Quantic compares selecting the first list item and attaching a click handler:

```javascript
// Vanilla JavaScript
let $item = document.getElementsByTagName('li').item(0)

$item.addEventListener('click', strikeItem)
```

```javascript
// jQuery
$('li').first().click(strikeItem)
```

The same task takes one chained line in jQuery.

> **Beyond the course:** jQuery's `$()` function takes a CSS selector and returns a wrapped set of elements. Its methods act on every element in the set and return the set, which is what makes chaining possible. jQuery became dominant (2006 to mid-2010s) because it smoothed over browser inconsistencies. Modern browsers have since adopted much of what it offered (`querySelector`, `querySelectorAll`, `classList`, `fetch`), so the vanilla code can be much shorter than Quantic's version: `document.querySelector('li').addEventListener('click', strikeItem)`. jQuery is still on a very large share of existing websites, mostly legacy ones. New projects rarely choose it. One consequence for Quantic's `$`-prefix convention from Lesson 1.4: in jQuery codebases, `$name` conventionally marks a *jQuery-wrapped* object, and `$` itself is the jQuery function.

### React and other front-end frameworks

**React**: "The leading JavaScript front-end framework."

The lesson shows the default **Vite + React** starter screen: the React and Vite logos, a "Count is 0" button, and the instruction "Edit `src/App.tsx` and save to test `HMR`." **HMR** (Hot Module Replacement) updates the page in place, without a full reload, when you save a file.

The lesson compares popular front-end frameworks, including **Angular**, **Vue** and **Svelte**.

The course ends with the overall picture of a **web application**:

```text
Web Application
├── Front End: HTML | CSS | JavaScript
└── Back End:  Server | Database
```

> **Beyond the course:** React's core idea is *declarative UI*. You describe what the UI should look like for the current state, and React updates the DOM to match. That replaces the manual `createElement`/`append`/`remove` work of Lesson 1.4. The starter's counter looks roughly like this (`.jsx`/`.tsx` files mix HTML-like JSX into JavaScript):
>
> ```jsx
> import { useState } from "react"
>
> export default function App() {
>   const [count, setCount] = useState(0)
>   return (
>     <button onClick={() => setCount(count + 1)}>
>       Count is {count}
>     </button>
>   )
> }
> ```
>
> `.tsx` means TypeScript with JSX. TypeScript is a typed superset of JavaScript that catches mistakes like the `"15" + "20"` bug at compile time. Vite is a build tool and dev server (`npm create vite@latest`), not a framework. Quick comparison: **React** is component-based with a huge ecosystem, and the meta-frameworks Next.js and Remix build on it. **Angular** (Google) is a full, opinionated framework that uses TypeScript throughout. **Vue** is approachable, with single-file components. **Svelte** compiles components away at build time, so less framework code ships to the browser. For an AI engineer, React with Next.js is the most common choice for building chat and agent UIs.

### What the practice questions checked

The practice items for this lesson weren't captured. Its review prompts asked what consistency means in web app design (heuristic #4: the same words and actions mean the same thing everywhere, and the app follows platform conventions). They also asked for the main difference between a library and a framework: your code calls a library when it needs it, whereas a framework provides the structure and calls your code.

---

## Glossary

- **Arguments**: The values passed to a function when it is called (e.g., `3, 5` in `add(3, 5)`).
- **Array**: The list data type; "a sequence of several variables, each given a numerical index value."
- **Asynchronous**: Describes functions that "can execute out of order. Other statements won't wait for them to finish" (e.g., `setTimeout`).
- **Block scope**: "The scope of a variable declared inside a code block that can only be referenced from within the same code block." It applies to `let` and `const` declared between `{}`.
- **Camel case**: The JavaScript naming convention: no spaces, first word lowercase, each following word capitalized (`parseInt`).
- **Constructor**: "A function that serves as a template for constructing objects," called with `new` and using `this` to assign properties and methods.
- **Document Object Model (DOM)**: "The interconnected objects in an HTML document, represented by a tree-like structure. The DOM provides a way for external scripts and programs to manipulate the content on a web page."
- **Events**: "Occurrences within a program's environment, like a user clicking a button or an error."
- **Export**: A keyword (with import) used "to pass functionality between files."
- **Form element**: "A section of the document that provides controls for collecting user input, created with `<form>`."
- **Framework**: "A whole ecosystem of tools and standards that serve as scaffolding that gives an application structure."
- **Global scope**: "The scope of a variable declared outside of all code blocks that can be referenced from anywhere in the entire program."
- **Handler function**: The function reference passed to `addEventListener`, run when the event occurs.
- **Heuristics**: Rules of thumb rather than specific usability guidelines; Nielsen's ten are general principles for UI design.
- **Hoisting**: "JavaScript pulls all function definitions to the top of a script, allowing them to be called before they're declared in the program."
- **Import**: A keyword (with export) used "to pass functionality between files."
- **Input element**: "Creates interactive UI components like text boxes, checkboxes, and file upload buttons that gather user input."
- **Interaction design**: "The interactive aspects of a product's user experience, or how users and the system communicate."
- **JavaScript**: "A language that implements the interactivity, behavior, and logic of a web page."
- **jQuery**: "The most popular JavaScript library."
- **Label element**: "An optional element that provides a label for any input element it's paired with."
- **Library**: "A collection of related code that a developer can pull from to perform specific tasks or implement specific functionality."
- **Method**: "An action an object can perform, i.e., functionality."
- **Multi-paradigm**: Describes languages (like JavaScript) that allow different programming approaches in different environments.
- **Nodes**: "Objects in the DOM." Most relevant content falls under `Document`, `Element`, `Attribute`, and `Text`.
- **Object**: "Code that stores related data and functionality."
- **Object literals**: "Individual objects in which each property and method is explicitly defined."
- **Object-oriented programming (OOP)**: "A programming paradigm in which a program's data and functionality is organized into various objects."
- **Parameters**: The named inputs in a function definition (e.g., `x, y` in `function add(x, y)`).
- **Programming paradigm**: All the complementary structures and approaches used to accomplish something with code.
- **Property**: "A characteristic of an object, i.e., data."
- **Prototypal inheritance**: The mechanism by which objects inherit generic properties and methods from their prototypes.
- **Prototypes**: "Built-in JavaScript objects that provide a set of generic properties and methods that every object of a particular type inherits."
- **React**: "The leading JavaScript front-end framework."
- **Scope**: "Defines the areas in a program where a variable can be seen and accessed"; a variable's "visibility" within the program.
- **Synchronicity**: "The order in which each statement in a program is executed."
- **Synchronous**: "Each statement is executed one at a time from top to bottom"; each statement waits for the prior one to finish.
- **Syntactic sugar**: Syntax meant to make code easier to read or understand (e.g., the ES6 `class` keyword over objects and prototypes).
- **UX design**: "Every user-facing aspect of a product, i.e., its entire user experience."
- **Visual Studio Code (VSC)**: The code editor used throughout the course to create and edit the HTML and JavaScript files.

---

## Where Quantic differs from other sources

- **Hoisting applies to more than functions.** Quantic says function definitions are pulled to the top and variables can't be used early. In the spec, *all* declarations are hoisted. `var` starts as `undefined`, `let`/`const`/`class` sit in a temporal dead zone (hence the error), and only function *declarations* are usable early. Function expressions and arrow functions assigned to variables are not.
- **"Block scope" for a variable inside a function.** Quantic calls it block scope. Most references call it *function scope*, which applies to `var` as well. `var` is function-scoped and ignores `if`/`for` blocks. Quantic acknowledges function, local and module scope exist, but treats global and block as enough.
- **"JavaScript is a synchronous language."** More precisely, JavaScript runs on a single thread with an event loop. `setTimeout` is provided by the host environment (browser or Node.js), not the language itself, and its delay is a minimum, not a guarantee.
- **"`var` is outdated."** It's discouraged, not deprecated or removed, and still common in legacy code.
- **for-loop statement 3 "increments the variable."** It's any expression run after each iteration (decrement, step by 2, follow a pointer).
- **"Everything is an object."** Primitives (strings, numbers, booleans, `null`, `undefined`, symbols, bigints) aren't objects. They're temporarily wrapped when you call methods on them.
- **"There are no dictionaries in JavaScript."** Plain objects are routinely used as dictionaries, and the built-in `Map` is a true key-value collection.
- **`function.arguments` to "view what parameters a function takes."** That property is non-standard and forbidden in strict mode. The parameter count is `fn.length`. Inside a function, the `arguments` object holds the *values passed*, not the parameter list.
- **`hasOwnProperty()` "returns whether it was inherited or not."** Precisely, it returns `true` when the property is the object's *own* (not inherited). Modern code prefers `Object.hasOwn(obj, key)`.
- **`getElementsByTagName()` "returns an array."** It returns a *live* `HTMLCollection`. It's array-like (index and `length`) but has no array methods, and it updates automatically as the DOM changes.
- **Attribute nodes in the tree.** Quantic's diagram draws `id=my-list` as a node in the tree. In the modern DOM, `Attr` objects belong to their element but aren't children in the tree. `Attr` objects are also not counted among an element's `childNodes`.
- **The `$` prefix for DOM references** is Quantic's own convention. In jQuery codebases `$` is the jQuery function, and `$x` usually marks a jQuery-wrapped object.
- **Methods defined in the constructor** (`this.move = function(){}`) is the style Quantic teaches. Idiomatic JavaScript puts shared methods on the prototype, or uses `class` syntax, so instances don't each carry a copy.
- **Heuristic wording.** Quantic's summary sheet paraphrases Nielsen. For example, #3 becomes "revert to any previous state," whereas Nielsen emphasizes a clearly marked "emergency exit" plus undo/redo. The handout's added line about contrast, repetition, alignment and proximity comes from Theresa Neil's article (via Robin Williams's design principles), not from Nielsen's text. Nielsen Norman Group has since lightly revised the official wording.
- **"Five Aspects of the User Experience."** Elsewhere these are usually called the *five dimensions of interaction design* (words, visual representations, physical objects/space, time, behavior), attributed to Gillian Crampton Smith and Kevin Silver.
- **"React: the leading JavaScript front-end framework."** React's own documentation calls it a *library* for building user interfaces. It becomes a full framework through tools like Next.js. In everyday use the two terms blur.
- **"jQuery: the most popular JavaScript library."** That's true by number of websites using it (mostly legacy). It's not true for new development, where vanilla DOM APIs and component frameworks have largely replaced it.
- **`==` in examples.** Quantic uses loose equality throughout. Most style guides and linters require `===`.

---

## Further reading

### JavaScript language

- [MDN: JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript): The hub for MDN's guides and reference, and Quantic's recommended resource.
- [MDN JavaScript Guide: Introduction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction): The start of the step-by-step language guide; good for filling gaps the course skips.
- [MDN JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference): An exhaustive reference for every statement, operator and built-in object.
- [The Modern JavaScript Tutorial (javascript.info)](https://javascript.info/): A thorough free tutorial that covers closures, prototypes, the event loop and more in depth.
- [MDN: `let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let): Block scoping and the temporal dead zone, which explains Lesson 1.2's "curveball" error.
- [MDN Glossary: Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting): The page Quantic links; explains the different kinds of hoisting precisely.
- [MDN: Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number): Number conversion and parsing, useful for the `prompt`/`parseInt` string trap.
- [MDN content source: Type coercion glossary entry](https://github.com/mdn/content/blob/main/files/en-us/glossary/type_coercion/index.md): Source of MDN's short explanation of why `"15" + "20"` concatenates.

### Asynchronous JavaScript

- [MDN content source: `setTimeout()`](https://github.com/mdn/content/blob/main/files/en-us/web/api/window/settimeout/index.md): Source of MDN's `setTimeout` page; covers the parameters, the minimum-delay behavior and the `this` problem.
- [MDN: `clearTimeout()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout): How to cancel a scheduled timer using the ID `setTimeout` returns.
- [MDN content source: JavaScript execution model](https://github.com/mdn/content/blob/main/files/en-us/web/javascript/reference/execution_model/index.md): Source of MDN's explanation of the event loop, job queues and run-to-completion.

### Objects, prototypes and classes

- [MDN: `this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this): How `this` is decided by the way a function is called, including in methods, constructors and event handlers.
- [MDN: `Function.prototype`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/prototype): How constructor functions connect to the objects they create.
- [MDN: `Object.getPrototypeOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf): Inspect the prototype chain directly instead of through the console's `[[Prototype]]` view.
- [MDN: Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes): The page Quantic links; covers `class` syntax, `extends` and private fields.

### The DOM, events and forms

- [MDN: DOM scripting introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting): A hands-on tutorial that mirrors Lesson 1.4 (selecting, creating and removing elements).
- [MDN: Document Object Model (DOM)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction): The reference overview of DOM concepts and interfaces.
- [MDN: `<script>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script): The authoritative description of `defer`, `async` and `type="module"`.
- [javascript.info: Scripts: async, defer](https://javascript.info/script-async-defer): A clear comparison, with timelines, of how `defer` and `async` affect page loading.
- [MDN: `addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener): Full reference, including options and the value of `this` inside handlers.
- [MDN: DOM events](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events): An overview of event types, bubbling and how event handling fits the DOM.
- [MDN content source: Your first form](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/extensions/forms/your_first_form/index.md): Source of MDN's beginner forms tutorial, covering `<form>`, `<input>`, `<label>` and buttons.

### Interaction design and usability

- [NN/g: 10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/): Nielsen Norman Group's official, current version of the heuristics, with explanations and examples.
- [NN/g: 10 Usability Heuristics Applied to Complex Applications](https://www.nngroup.com/articles/usability-heuristics-complex-applications/): Applies each heuristic to data-heavy professional software, close to what AI tooling looks like.
- [NN/g: Help and Documentation (video)](https://www.nngroup.com/videos/help-and-documentation/): A short explainer on heuristic #10 and when to provide help in context.
- [Jakob Nielsen (Wikipedia)](https://en.wikipedia.org/wiki/Jakob_Nielsen_(usability_consultant)): Background on the heuristics' author and the origins of heuristic evaluation.

### Modules, libraries and frameworks

- [MDN: JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules): A complete guide to `import`/`export` and loading modules in the browser.
- [MDN: `export`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export): Reference for named and default exports.
- [DevDocs: jQuery](https://devdocs.io/jquery/): A searchable copy of the jQuery API documentation, for reading legacy code.
- [React: Quick Start](https://react.dev/learn): React's official tutorial on components, JSX, state and events.
- [React](https://react.dev/): The official React site, with reference docs and guidance on frameworks built on React.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 7 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
