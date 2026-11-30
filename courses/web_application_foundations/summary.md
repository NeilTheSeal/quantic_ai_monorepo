# Web Application Foundations

## Course overview

Quantic describes the course as a guide to how "the key components of a web-based application integrate to build a secure and dynamic app." According to its stated goals, you should be able to:

- break down basic examples of business logic in action
- explain the essential functions of the HTTP protocol
- describe how web frameworks speed up web app development
- identify common hacking techniques and how to prevent them

The course has six short lessons. All of them follow one running scenario: you are the new head of marketing at **DogsWithJobs.com** (DWJ), a social media start-up for "high-achieving pups and their employers." To work with the developers, you take a tour of the company's tech stack:

| Lesson | Guide | Topic |
| --- | --- | --- |
| 1.1 Web App Basics | (narrator) | Clients, servers, databases, static versus dynamic, front end versus back end |
| 1.2 Front Ends and Native Apps | Ji-yoon, senior front-end engineer | UI/UX, HTML/CSS/JS, responsive design, browser-based versus native apps |
| 1.3 Back Ends and APIs | Patel, senior back-end engineer | APIs, business logic, HTTP, API endpoints |
| 1.4 Databases | Patel (and his dog Peanut) | Relational databases, SQL, big data, NoSQL |
| 1.5 Web Frameworks | (the boss) | Web, UI, JavaScript, and back-end frameworks; developer experience |
| 1.6 Cybersecurity | Maria, cybersecurity consultant | Penetration testing, attack surface, common attacks and defenses |

The course is conceptual and aimed at non-specialists. It teaches vocabulary and mental models, not code. For an engineer, the value lies in learning Quantic's exact definitions and framings, because the exam tests those. The "Beyond the course" notes fill in the technical depth.

---

## Lesson 1.1: Web App Basics

**Lesson goals:**

- Tell a client apart from a server.
- Tell a static web page apart from a dynamic web app.
- Identify the two main components of a modern web app: the front end and the back end.

### Clients and servers

On the web, computers play one of two roles: *client* or *server*. "**Clients** make requests to servers, and **servers** respond." This request–response exchange is, in Quantic's words, "what underlies the internet as we know it."

Definitions from the course summary:

- **Client:** "Machine or application that makes a request of a server."
- **Server:** "Machine or application that responds to requests from clients."

Quantic notes that clients and servers are technically *software programs*, but the devices running them are often called clients and servers too. The course says this distinction "will rarely make a difference day to day."

Most clients are user devices such as laptops and smartphones. To load a Quantic lesson, your device sends a **request** to Quantic's server, and the server sends back a **response** containing the content. The course diagram shows a client laptop sending a request along an upper arrow to a server rack, which sends the response back along a lower arrow.

**The four kinds of request.** Clients can ask to **read, create, edit, or delete** information on a server. The summary puts it as: "get data from the server, add new data to the server, edit data on the server, and delete data on the server."

These client actions send a request to a server:

- **Entering login credentials:** the client asks the server to validate them. Sending data to the server is a request too.
- **Navigating to a URL.**
- **Submitting changes to a user profile:** an *edit* request.

Turning on a tablet does **not** send a request, because it doesn't need the internet.

**What servers need.** Servers must handle many requests at once and store large amounts of data, so they usually run on **powerful computers**. They must also be ready whenever a client calls, so servers **should ideally always be online**. That is why hosting companies advertise guarantees such as "99.9% guaranteed uptime." Quantic's diagram shows one server connected to a desktop, a laptop, a tablet, and a smartphone: many clients sharing one server.

### Databases

A server stores and edits information, such as user data, using a database.

- **Database:** "An organized collection of information that is accessed by queries." A *query* is a question posed to a database. Query languages let you ask a database for information and get structured responses back.

On DogsWithJobs, each dog's profile data would be stored in a database.

**How the pieces work together** (Slide 6):

| Action | What happens next | Common mistake (from feedback) |
| --- | --- | --- |
| Pedro navigates to DogsWithJobs.com | The server sends the page content to the client | Thinking the content goes to "Pedro's server." Pedro's device is a **client**. |
| Hideo changes his pet's profile to "board-certified emotional support Chihuahua" | The server updates Hideo's information in the database | Thinking the updated profile is stored on the client. "Clients request data; they don't store data." |
| The server sends Fifi's saved profile picture | The client displays Fifi's face | Thinking the client downloads the picture to its hard drive. "The client simply displays the image in the web browser." |

> **Beyond the course:** "Clients don't store data" is a teaching simplification. Browsers keep data in an HTTP cache (which is how images load instantly the second time), cookies, `localStorage`/`sessionStorage`, and IndexedDB. The accurate version: the client doesn't hold the *authoritative* copy of shared data. The server and its database are the source of truth, and anything on the client is a cache or temporary state. For the exam, use Quantic's version.

### Static web pages and dynamic web apps

In the early web, "servers had a relatively easy job." Most content was **static web pages**:

- **Static web page:** "A page with the same content for every user." Every visitor gets exactly the same content: "One request, one response."

**The main drawback** is that content can't be customized for each user. Without knowing anything about a visitor, the author has to take a one-size-fits-all approach. The wrong answers in the practice question are useful to know:

- *"Authors can't change their content"*: wrong. Authors can edit static pages with the same tools they used to publish them.
- *"Authors can't monetize"*: wrong. Static sites can serve ads. They just can't tailor ads to each user, so each ad is less effective.
- *"The content looks outdated"*: wrong. A simple request–response relationship doesn't mean simple styling. Static pages can look as modern as you like.

As the internet grew, static pages were joined by **dynamic web apps**:

- **Dynamic web app:** "An app that provides customized content for each user." Example: instead of one front page for everyone, Facebook shows each user a newsfeed based on their friend list.

Quantic notes that social media apps drove the shift to "Web 2.0," a mid-2000s movement focused on user-generated content and interactivity. Its key point: **"Modern web apps involve both static and dynamic content."** DogsWithJobs has both.

**Sorting DWJ content (Slide 9):**

| Content | Classification | Reason |
| --- | --- | --- |
| Marketing page advertising DWJ to the public | Static | It pulls in visitors and needs no dynamic content |
| Feed of the top ten dog jobs in your zip code | Dynamic | It needs unique information about the user |
| Contact page with team emails and bios | Static | It doesn't change based on user input |
| Chatroom to DM a potential employer | Dynamic | It needs complex, dynamic features |
| FAQ page | Static | Same for everyone |

**What a dynamic app needs that a static page doesn't (Slide 10):**

- **Databases to store user information.** Without them, your information would be lost when you closed the browser.
- **Ways to connect user input to a database.** This is a preview of APIs in Lesson 1.3.
- **A system for usernames and passwords.** Verifying a user's identity is called **user authentication**, "one of the trickiest areas of web development."
- *Not needed:* more complex styling. "The building blocks of the web remain the same across platforms."

> **Beyond the course:** The static/dynamic line is blurrier today. A "static" site (prebuilt HTML files served from a CDN) can still run JavaScript that calls APIs and personalizes the page in the browser. Engineers usually separate two questions. *Where is the HTML generated?* At build time (static site generation), per request on the server (server-side rendering), or in the browser (client-side rendering). *Is the content personalized?* Quantic's static/dynamic split is about the second question.

### Front end and back end

As web apps grew more complex, two terms came into use:

- **Front end:** "The part of an app the user interacts with, which runs on the client." Client-side code is called the front end because the client is what the user sees.
- **Back end:** "The part of an app that runs on a server and responds to front-end/client requests." Server-side code deals with features the user doesn't see.

Users interact with the **back end** *indirectly*, via the **front end**.

Quantic calls them "two sides of the same coin. You can't have an app without both ends." Without the front end you couldn't **display content to the user**. Without the back end you couldn't **store or interact with data**.

**Front-end or back-end job? (Slide 13):**

| Feature | Team | Quantic's reasoning |
| --- | --- | --- |
| A "Biography" section showing breed, favorite snack, most-chewed toy | Front end | It displays information. *Storing* profile data is back-end work, but building the form and display is front-end work. |
| Pulling all large breeds from the database and matching them with security-guard jobs | Back end | Requesting and manipulating data |
| Checking whether *EagerBeagle99*'s login has the correct password | Back end | "That's user authentication! A definite back-end task." |
| A "Like" button that explodes with animated hearts | Front end | Building good user interactions is core front-end work |
| Making sure the database returns profile features quickly | Back end | Database performance belongs to the back end |
| Storing *EagerBeagle99*'s picture for efficient retrieval | Back end | Storage |

**Applied scenario (Slides 14–15).** The Chief Product Officer wants a landing page at `dogswithjobs.com/dating` for "DogsWithJobs Dating":

- Promo content that looks the same for everyone is a **static web page**.
- It only displays content and doesn't store or manipulate data, so contact the **front-end team**.
- The machines that visit and view the page are **clients**.
- When users create accounts, the **server** stores and operates on their data.

**Logging in, in Quantic's terms (Slide 15):** the user enters credentials via the **client**, which sends **a read request** to the **server**, which checks the input against the stored credentials. The server then sends a **response** saying whether they match.

Why it's a read request, according to the feedback: the user isn't deleting an account, isn't creating anything (they're already a member), and isn't editing account details. They're just logging in.

> **Beyond the course: requests in practice.** The four request kinds are usually called **CRUD** (Create, Read, Update, Delete) and map onto HTTP methods, which Lesson 1.3 touches on:
>
> | CRUD | Quantic's wording | Typical HTTP method |
> | --- | --- | --- |
> | Create | add new data | `POST` |
> | Read | get data | `GET` |
> | Update | edit data | `PUT` (replace) or `PATCH` (partial) |
> | Delete | delete data | `DELETE` |
>
> Logging in is conceptually a "read" (checking credentials), as Quantic says. In real systems it's almost always sent as a `POST`. Credentials go in the request body, never in the URL, and a successful login usually *creates* something: a session or a token. Expect Quantic's "read request" answer on the exam, but don't design APIs that way.
>
> **Uptime arithmetic:** 99.9% uptime allows about 0.1% × 8,760 h ≈ 8.8 hours of downtime a year. 99.99% allows about 53 minutes. This is why "nines" are a standard way to state availability targets.

### What the practice questions checked

- Filling in the client → *request*, server → *response* diagram.
- Which user actions send a request (login, navigating to a URL, editing a profile) and which don't (turning on a device).
- That servers run on powerful computers and should ideally always be online.
- What happens next in client/server/database scenarios, including that clients don't store data.
- The main drawback of static pages: no customization.
- Classifying DWJ content as static or dynamic.
- What dynamic apps require: databases, a link from user input to the database, and authentication, but not more complex styling.
- That users reach the back end indirectly through the front end, and what each end is needed for.
- Assigning features to front-end or back-end teams.
- That logging in is a *read* request from the client to the server, followed by a response.

---

## Lesson 1.2: Front Ends and Native Apps

**Lesson goals:**

- Identify the functions a front end supports.
- Explain responsive design.
- Compare browser-based apps with native apps.

### User interface and user experience

The core task of front-end engineers is building user interfaces.

- **User interface (UI):** "All the elements a user sees and interacts with, including graphics, typography, controls, etc." Everything on screen, "from graphics and typography to buttons and sliders," is part of the UI. Think of it as the point of contact between **human and machine**, not between client and server.

Quantic credits Doug Engelbart's 1968 presentation, "The Mother of All Demos," with introducing the concept of a user interface to the world.

**The workflow.** Companies often hire a **UI designer**, who designs the sizes, shapes, colors, and typography in graphic design software before any code is written. The **front-end engineer** then **builds the UI in code** so it can be displayed on the **client**.

A common mistake from the feedback: it isn't the front-end engineer's job to critique the design. "The designer is an aesthetics expert," so defer to them. Because the UI appears on the user's device, it's a client-side application.

- **User experience (UX):** "How an app's design feels. Considerations include where buttons are placed, how a user flows through different screens, and which elements grab the user's eye."

The contrast to remember: **UI designers focus on how an interface looks; UX designers focus on how it feels.** Quantic's example is that social media UX designers work to make apps as habit-forming as possible.

In the scenario, Ji-yoon says the **UX** team found that putting the like button in the corner makes users 36% more likely to favorite a picture (that's a *feel/behavior* finding). The **UI** team then delivered the graphic design files (that's *look*).

### HTML, CSS, and JavaScript

Front-end engineers use three languages to turn graphical designs into working web pages:

- **Hypertext Markup Language (HTML):** "Provides the basic structure and content of a web page" (text, images, hyperlinks).
- **Cascading Style Sheets (CSS):** "Styles the colors, fonts, layouts, and overall look and feel of a web page."
- **JavaScript (JS):** "Makes a web page interactive."

Quantic calls all three "programming languages" but notes "fierce debate" over HTML's status: "Don't be thrown off if you hear HTML referred to as a markup language instead." The summary's key point: "HTML, CSS, and JS work together to create the modern, interactive web experience we've come to expect."

**Which language for which task (Slide 7):**

| Task | Language | Feedback on mistakes |
| --- | --- | --- |
| Show each dog's face and a short text bio | HTML | Content must exist in HTML before CSS can style it |
| Show a friendly message when a new user clicks Like | JavaScript | HTML can't provide interactivity. "*Any* other interactive or dynamic content will be, too!" |
| Size the welcome banner to 75% of screen width | CSS | CSS styles width, height, and other properties of HTML elements |
| Turn a word into a link to another page | HTML | Hyperlinks are structure and content |
| Present certain kinds of text the same way everywhere | CSS | Consistent layout is styling |

> **Beyond the course: the three layers in one file.** Here is a minimal DWJ profile card showing each language's job:
>
> ```html
> <!DOCTYPE html>
> <html lang="en">
> <head>
>   <meta charset="utf-8">
>   <meta name="viewport" content="width=device-width, initial-scale=1">
>   <style>
>     /* CSS: look and feel */
>     .card { font-family: sans-serif; max-width: 320px; border: 1px solid #ccc; padding: 1rem; }
>     .card img { width: 100%; border-radius: 8px; }
>     .like { background: coral; color: white; border: none; padding: .5rem 1rem; }
>   </style>
> </head>
> <body>
>   <!-- HTML: structure and content -->
>   <div class="card">
>     <img src="fifi.jpg" alt="Fifi in a green sun hat">
>     <h2>Fifi</h2>
>     <p>Will woof 4 food. <a href="/jobs">See open jobs</a></p>
>     <button class="like" id="like">Like</button>
>     <p id="msg"></p>
>   </div>
>   <script>
>     // JavaScript: interactivity
>     document.getElementById("like").addEventListener("click", () => {
>       document.getElementById("msg").textContent = "Thanks for the like!";
>     });
>   </script>
> </body>
> </html>
> ```
>
> In practice, CSS and JS usually live in separate files linked from the HTML. Browsers can also run WebAssembly, and many teams write TypeScript that compiles to JavaScript. HTML, CSS, and JS are still the native languages of the browser, which is what Quantic means by "the building blocks of the web."

### The front end's job with back-end data

Front-end developers ("dev" is industry shorthand for developer) aren't done once the UI is coded. They also have to make sure the app can **read and interact with back-end data**, and that requires care when writing requests to the server.

**Good and bad practices (Slide 9):**

- **Good:** request only the data that's absolutely necessary. Asking for more slows the app down and makes the data harder to work with.
- **Good:** don't let a user register unless the email address is properly formatted ("chewtoy99" isn't valid). Checking that user input meets specifications is called **form validation**.
- **Bad:** showing an extremely technical error message when the server can't find a resource. Show a friendly "Whoops!" instead. "Providing good error messages is a front-end job."
- **Good:** don't let a user register a username unless it's unique among those already registered.

In summary, a front-end developer translates the **UI/UX** team's designs into code and makes thoughtful **requests** to the back end.

> **Beyond the course:** Client-side validation is for *user experience*: instant feedback and fewer wasted round trips. It is **not** a security control. Anyone can skip your front end and send raw HTTP requests with tools like `curl`. Every rule that matters must also be enforced on the server. A username can only be guaranteed unique by the back end, typically with a `UNIQUE` constraint in the database. Otherwise two users registering at the same moment can both pass a front-end check. Two front-end problems with names: requesting too much data is called **over-fetching**, and needing many requests to assemble one screen is **under-fetching**. Both shape API design; GraphQL was created partly to address them.

### Responsive design

Suppose you code a newsfeed that looks great on a laptop, but on a phone nothing is where it should be. A laptop screen is proportionally much **wider** than a phone screen, so the layout **doesn't translate well**. Width is the dimension that matters most for layout. Height, resolution, and brightness are distractors.

- **Responsive design:** "Styling web content to fit multiple screen widths (e.g., desktop, tablet, and mobile)." Also: "layouts that adjust to the width of the client device."

Ji-yoon's example: the DWJ page was made responsive by **displaying text and images in a single column on mobile**. A common mistake: adding animations when users click is *not* responsive design. "Responsive design is about creating content that's responsive to the device, not user actions."

> **Beyond the course: how it's done.** Responsive layouts mainly use CSS **media queries**, fluid units (percentages, `fr`, `rem`), and flexible layout systems (Flexbox, Grid). They also need the viewport meta tag shown above, without which mobile browsers render a zoomed-out desktop layout. Ji-yoon's single-column change looks like this:
>
> ```css
> .feed {
>   display: grid;
>   grid-template-columns: repeat(3, 1fr); /* three columns on wide screens */
>   gap: 1rem;
> }
>
> @media (max-width: 600px) {
>   .feed {
>     grid-template-columns: 1fr; /* single column on phones */
>   }
> }
> ```
>
> A common approach is **mobile-first**: write the single-column layout as the default and add columns with `min-width` queries as screens get wider.

### Browser-based apps and native apps

Besides adapting layouts, front-end engineers must decide whether the app lives **in the web browser** or runs **natively**.

- **Browser-based app:** "An app that's designed to be accessed through a web browser." On a laptop you'd most likely open a browser and go to `dogswithjobs.com`. You *could* use a dedicated native app on a laptop, but that's less likely.
- **Native app:** "An app that runs directly on the client's device," more precisely on the device's **operating system**. On a phone you get one by downloading it from the app store and tapping its icon.

Quantic warns: "Don't mistake the device itself for the operating system." An iPhone native app is likely built with different tools than an Android one, even though both are phones.

The course's example: visiting `instagram.com` in a mobile browser shows a prominent "Get the App" button that pushes you toward the native app. "All the apps on your phone are native apps."

**Native app trade-offs (Slide 16):**

| Claim | Feature of native apps? | Quantic's explanation |
| --- | --- | --- |
| Some can run without an internet connection | Yes | They don't need a browser, so they don't necessarily need a connection |
| Cheaper to build because one codebase serves all devices | **No** | Native apps must be custom-built for each OS, so they tend to cost *more* than browser-based apps |
| Run faster than browser apps | Yes | Running on the local OS lets them use the device's hardware more easily |
| Can use device tools and files (calendar, photos, camera) | Yes | They run on the OS |

Quantic summarizes native apps as "costly and time-consuming to assemble," but with several advantages: **access to files, smoother UI, and offline use**. They are not cheaper, not easier on engineers, and not easier to localize.

> **Beyond the course:** The divide has narrowed. **Progressive Web Apps (PWAs)** are browser apps that can be installed, work offline through service workers, and use a growing set of device APIs. **Cross-platform frameworks** such as React Native and Flutter let one codebase target both iOS and Android, which weakens the "one build per OS" cost argument. These frameworks still produce native apps and still need platform-specific work for some features. Quantic's comparison holds for the classic case: fully native (Swift/Kotlin) versus a plain website.

### What the practice questions checked

- The UI as the point of contact between *human and machine*.
- The designer designs; the front-end engineer builds the UI in code, displayed on the client.
- Telling UX (feel, behavior) apart from UI (look) in the Ji-yoon dialogue.
- Assigning tasks to HTML, CSS, or JS.
- Good front-end request habits: minimal data, form validation, friendly errors, unique usernames.
- The front end's two jobs: implement UI/UX designs and make thoughtful requests.
- Width is the layout problem; responsive design means adapting to the device (single column on mobile), not to user actions.
- Browser-based (type the URL) versus native (download from the app store).
- Native advantages (offline, speed, device access) versus the false claim of lower cost.
- Matching UI, UX, responsive design, browser-based app, and native app to their definitions.
- Front-end languages are HTML, CSS, and JS; "many languages are acceptable" is true only on the back end.

---

## Lesson 1.3: Back Ends and APIs

**Lesson goals:**

- Explain what an API is and how it works.
- Explore basic examples of business logic.
- Survey the core functions of the HTTP protocol.

### The data deli

Recall that the front end builds the **user interface** *and* must **read and interact with data on the server**. Storing and serving data is the back end's job. In Quantic's diagram, the client says "Bring me a newsfeed, please" and the server replies "Not a problem!" A key idea: "The front end doesn't need to know *how* this data is produced. It simply sends requests and handles the responses."

Does the front end just help itself to whatever is on the server, "like a bad roommate raiding your fridge"? No. Something has to prepare the data and serve it in an organized way. The back end is like a deli: it serves the client **exactly what it asks for**, with timely, organized responses to each request.

### Application Programming Interface (API)

"The formal name for this 'data deli' is an **Application Programming Interface (API)**."

- **API (lesson wording):** "An interface that connects the front end to a wide variety of back-end resources: databases, other APIs, and the app's business logic."
- **API (summary wording):** "An interface that connects the front end to back-end resources, ensuring the app's data remains organized and bug-free."

Quantic's diagram is a storefront labeled **API** in the middle. A **client** laptop sends a request to it. Behind it sit **databases**, a smaller storefront labeled **Other APIs**, and a calculator labeled **business logic**. A sandwich on a plate stands for the response going back to the client.

**1. The API as gatekeeper to the database.** If every request must pass through the API, it helps keep:

- **The database secure from hackers.** With only one way in or out, the database is more secure, and its location is harder for hackers to find.
- **The database organized and bug-free.** With a single point of entry, devs know exactly how data is input and modified on every request, so errors are less likely.

The API does *not* convert users to paying subscribers or display interactive content on the client.

**2. Connecting to other APIs.** DWJ plans a monthly subscription for loyal users, with a fee charged on the first of each month for access to paywalled content. Instead of processing payments itself, DWJ's API sends transactions to the **Stripe API**. (Stripe is a payment processor that calls itself the "payments infrastructure of the internet.") Benefits of outsourcing to Stripe:

- **More customer trust:** customers are more likely to complete a purchase when a successful multinational handles their information.
- **Saved time and money:** building recurring billing yourself is hard, slow work.
- **Greater security:** "Leave it to the experts and hackers will be less likely to succeed."
- *Not* "more control over the payment code." Control passes to Stripe, which Quantic says is a good thing here.

**3. Enforcing business logic.**

- **Business logic:** "The internal ruleset that governs how data flows through the app."

DWJ's example rule: no dog under the age of two may work on the platform. A one-year-old's job application goes to the API, which checks the rule (the diagram shows `age > 2` / "dog years?"), and the response is "too young!":

```text
age = 1
age > 2
False
```

**Good and bad uses of the API (Slide 10):**

- **Good:** new dog profiles go through the API as gatekeeper to the database, so data stays safe and organized. "Controlling access to the database is one of the API's most important jobs."
- **Bad:** building an in-house payment platform and routing customers' credit card data to an internal database. That's expensive and risky; a start-up should use a third-party API.
- **Good:** before businesses can post jobs, the API checks that they've verified their account identity, and returns an error if not. This helps prevent scams and is an example of business logic.

**Back-end languages.** "Writing and maintaining APIs is a huge part of our day-to-day job on the back-end team." Front-end code is written in **HTML, CSS, and JS**, but an API can be written in **a wide variety of languages**. Some of the most popular are **Python, Java, and JavaScript**.

> **Beyond the course: an API in a few lines.** Here is a DWJ endpoint with business logic, written in Flask, a Python microframework (Lesson 1.5):
>
> ```python
> from flask import Flask, jsonify, request
>
> app = Flask(__name__)
>
> MIN_WORKING_AGE = 2  # business rule: no dog under two may work
>
> @app.post("/applications")
> def apply_for_job():
>     data = request.get_json()
>     if data["age"] < MIN_WORKING_AGE:
>         return jsonify(error="too young!"), 422   # rule violated
>     # ... validate further, then write to the database ...
>     return jsonify(status="post success!"), 201  # created
> ```
>
> Note an edge case. Quantic's text says dogs *under two* are ineligible, which means `age >= 2` passes. The diagram's check is `age > 2`, which would reject a dog that is exactly two. Off-by-one mismatches between a written business rule and its code are a classic bug. When you implement business logic, take the rule from the specification, not from a sketch.
>
> "API" is also a much broader term than "front end to back end." It means any defined interface one piece of software offers to another: a library's functions, an operating system's system calls, or a model provider's inference endpoint. What Quantic describes is specifically a **web API** (often a REST or HTTP API).

### Hypertext Transfer Protocol (HTTP)

How do the front end and the API talk when they're written in different languages? Through a shared protocol you've already used: the `http` at the start of `http://www.dogswithjobs.com`.

- **Hypertext Transfer Protocol (HTTP):** "A procedure for sharing data that both clients and servers can understand."

It works like the familiar request–response pattern:

1. The front end sends an **HTTP request** to the API, specifying what the client wants to do on the server. The front end uses JavaScript to send it.
2. The API sends back an **HTTP response**, telling the client whether the request succeeded. If the client asked to read data, the response also contains that data. The back end can use any of its languages to send the response.

### API endpoints

When the front end sends a request, it also specifies the *API endpoint*.

- **API endpoint:** "An address, written almost exactly like a web page's URL, that returns a resource from the server."

Examples:

```text
http://api.dogswithjobs.com/jobs/nyc      # all dog jobs in NYC
http://api.dogswithjobs.com/dogs/pugs     # profiles of all pugs
http://api.dogswithjobs.com/users         # where Bella's profile update is sent
```

A common mistake from the feedback: `http://dogswithjobs.com/dogs/pugs` "looks more like a web page's URL than an API endpoint." Quantic's tell is that "the 'API' in the address lets us know this is an API endpoint."

**What goes in a request and what goes in a response (Slide 15):**

| Element | Belongs to | Notes |
| --- | --- | --- |
| A description of what the client wants to do | Request | Create, read, update, or delete. "GET request" and "POST request" are just different HTTP request actions. |
| The API endpoint for the requested data | Request | "Like an address on a letter, the client must specify *where* the data it's requesting lives." |
| A status code saying whether the server succeeded | Response | `404: Not Found` is a status code. Other codes show success or other errors. |

**Applied review (Slide 16):**

- The back-end interface that answers front-end requests with organized packages of data is the **API**. A database only *stores* the data, and HTTP is the shared language, not the interface.
- Rejecting a second account registered with the same email is a job for **business logic**, not HTTP or endpoints. An endpoint is "just a special URL that serves a resource from the API."
- Routing status updates through the API before they reach the database gives **security and proper data organization**.
- Bella the Bulldog's profile edit sends an HTTP request containing **the specifics of the data she wants to update**, likely as a **PATCH** request. A status code comes with the *response*, and her profile picture stays on the front end.
- `http://api.dogswithjobs.com/users` is an **API endpoint**, not an "HTTP location" or a generic URL.

> **Beyond the course: what HTTP messages look like.** HTTP is a text-based protocol (HTTP/2 and HTTP/3 encode the same meaning in binary frames). Bella's update might look like this:
>
> ```http
> PATCH /users/42 HTTP/1.1
> Host: api.dogswithjobs.com
> Content-Type: application/json
> Authorization: Bearer eyJhbGciOi...
>
> {"title": "Head of Security"}
> ```
>
> ```http
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> {"id": 42, "name": "Bella", "title": "Head of Security"}
> ```
>
> A request has a **method** (the action), a **path** (the endpoint), **headers** (metadata such as content type and credentials), and an optional **body**. A response has a **status code**, headers, and an optional body. Status codes are grouped by first digit: **1xx** informational, **2xx** success (`200 OK`, `201 Created`, `204 No Content`), **3xx** redirection, **4xx** client error (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `429 Too Many Requests`), and **5xx** server error (`500 Internal Server Error`, `503 Service Unavailable`).
>
> From the browser, the front end sends this with JavaScript's `fetch`:
>
> ```javascript
> const res = await fetch("https://api.dogswithjobs.com/users/42", {
>   method: "PATCH",
>   headers: { "Content-Type": "application/json" },
>   body: JSON.stringify({ title: "Head of Security" }),
> });
> if (!res.ok) showFriendlyError(); // a front-end job, per Lesson 1.2
> ```
>
> Putting `api.` in the hostname is a common *convention*, not a rule. Many APIs live at paths like `example.com/api/v1/...`. What makes an address an endpoint is that it returns data (usually JSON) for programs rather than a page for people. A common design style, **REST**, models endpoints as nouns (`/dogs`, `/jobs/17`) and uses HTTP methods as the verbs.

### What the practice questions checked

- The front end's two jobs: the user interface, and reading/interacting with data on the server (storing and serving data is the back end's job).
- The back end serves "exactly what it asks for."
- What a gatekeeper API achieves: security plus organized, bug-free data.
- Benefits of outsourcing payments to Stripe (trust, time and money, security), not more control.
- Applying a business rule: the one-year-old is "too young!"
- Judging API design choices (gatekeeping, no in-house card storage, identity verification as business logic).
- Front end = HTML/CSS/JS; APIs = many languages.
- Typing `http` as the protocol.
- Request versus response, and choosing the `api.` endpoint for pugs.
- Sorting the action description and endpoint (request) from the status code (response).
- The final API-building review: API, business logic, security/organization, PATCH payload, endpoint.

---

## Lesson 1.4: Databases

**Lesson goals:**

- Learn the core concepts of relational databases.
- Assess how big data changed database engineering.
- Identify the problems non-relational databases solve.

Databases are part of the back end. To restate: a database is **an organized collection of information** accessed by **queries**. Don't confuse this with the definition of a server, "a program that sends responses to requests." Most of this lesson is about the different ways databases can be organized.

### From a table to a relational database

**What to store for a status update.** Fifi's owner posts "will woof 4 food" on 2/5/23. The database needs:

- the time of posting
- Fifi's name
- Fifi's profile picture
- the text of the message

It does **not** store the CSS that styles the post ("The front end will handle all the presentation of this data. We just need to store it!") or the page's HTML ("That's not part of Fifi's post!").

**First attempt: one table**, like a spreadsheet:

```text
Name | Picture  | Date   | Text
Fifi | fifi.jpg | 2/5/23 | will woof 4 food
```

The post is a hit, so a day later a second row is added:

```text
Name | Picture  | Date   | Text
Fifi | fifi.jpg | 2/5/23 | will woof 4 food
Fifi | fifi.jpg | 2/6/23 | got a treat! #delicious
```

**The problem:** the name and picture columns contain **duplicate data**. Over time this creates lots of unnecessary data. The distractors are wrong: databases *can* be organized in tables, there aren't too many rows, and hacking isn't the issue. The question to solve is how to show these are Fifi's posts without re-recording all her details each time.

**Solution: split the data into related tables.** Assign Fifi's name and picture to a **user ID** in a new table B. Each post in table A then just refers to her user ID:

```text
Table B (users)
User ID | Name | Picture
101     | Fifi | fifi.jpg

Table A (posts)
Post ID | User | Date   | Text
001     | 101  | 2/5/23 | will woof 4 food
002     | 101  | 2/6/23 | got a treat! #delicious
```

- **Relational database:** "A database with multiple tables that are related to each other via ID numbers."

Quantic's structural summary: relational databases "are grouped into multiple tables, where columns are data types and rows are specific values. Tables are related to each other via unique IDs, which are entered into one another's rows."

### SQL

- **Structured Query Language (SQL):** "Computer language used to pose questions to relational databases." The lesson calls it "a simple way of posing questions to databases" that "can combine data from multiple tables in a single response."

SQL is pronounced "sequel" or "S-Q-L." It is relatively simple and easy to learn. SQL is so central to relational databases that they are often called **SQL databases**.

> **Beyond the course: Fifi's tables in SQL.** The "ID numbers" are formally **keys**. A **primary key** uniquely identifies each row (User ID, Post ID). A **foreign key** is a column that refers to another table's primary key (the posts table's `user_id`). Removing duplication by splitting data into related tables is called **normalization**.
>
> ```sql
> CREATE TABLE users (
>   user_id INTEGER PRIMARY KEY,
>   name    TEXT NOT NULL,
>   picture TEXT
> );
>
> CREATE TABLE posts (
>   post_id   INTEGER PRIMARY KEY,
>   user_id   INTEGER NOT NULL REFERENCES users(user_id),  -- foreign key
>   posted_on DATE NOT NULL,
>   body      TEXT NOT NULL
> );
>
> INSERT INTO users VALUES (101, 'Fifi', 'fifi.jpg');
> INSERT INTO posts VALUES (1, 101, '2023-02-05', 'will woof 4 food');
> INSERT INTO posts VALUES (2, 101, '2023-02-06', 'got a treat! #delicious');
>
> -- "Combine data from multiple tables in a single response": a JOIN
> SELECT u.name, u.picture, p.posted_on, p.body
> FROM posts AS p
> JOIN users AS u ON u.user_id = p.user_id
> ORDER BY p.posted_on;
> ```
>
> If Fifi changes her picture, you update one row in `users` and every post shows the new picture. That is the "relatively simple way to keep data accurate" upside below. You can try all of this locally with SQLite (`sqlite3 dwj.db`), which needs no server.

### Relational databases: upsides and downsides

| Statement | Up or down | Quantic's explanation |
| --- | --- | --- |
| They support complex relationships between many tables | Upside | Data can be embedded in any number of tables, so complex structures are relatively easy to build |
| They're a relatively simple way to keep data accurate and error-free | Upside | If one row is referenced in 100 tables, you change only the original row |
| Chaotic, unstructured data is hard to retrieve | Downside | They need a lot of structure. You must know the shape of your data *before* designing tables, which "can feel inflexible" |
| The query language is easy to learn yet handles complex queries | Upside | SQL is "well loved" and makes retrieving complex data simple |
| Lookups across many interconnected tables can be slow | Downside | The more complex the relationships, the longer a query can take |
| Tightly linked tables are hard to spread across servers | Downside | DWJ could keep upgrading a single server, but that is very costly |

**History.** E. F. Codd at IBM invented the concepts behind relational databases in 1970, and they set the standard for data storage for decades. They are "still hugely popular."

### Big data

The limitations of relational databases began to show around the mid-2000s, when the web began generating **big data**.

- **Big data:** "Data sets so large and complex that they can't be managed with traditional methods."

**The three Vs:**

- **Velocity:** it is generated quickly.
- **Volume:** it takes up a lot of space. Quantic cites an estimate of more than 300 terabytes created every day.
- **Variety:** it includes diverse types of data. Quantic's example is email: messages vary in length, may or may not have attachments, and go to one recipient or many.

**What went wrong for relational databases:**

- They were **too structured** for a huge variety of data. Forcing every datum into a predefined row and column is too rigid.
- They struggled with **very large volumes**. Tightly linked tables are hard to spread across servers, so relational databases "prefer to make a single server more powerful, which comes with limitations."
- *Not* a problem: posing questions. "SQL handles that task just fine."

### Non-relational (NoSQL) databases

- **Non-relational database (NoSQL database):** "Database that's organized in a more flexible, scalable way in order to deal with the challenges of big data." "NoSQL" is short for **"Not Only SQL."**

They are **flexible and scalable**, not "structured, consistent" (those describe relational databases). They can spread data across multiple servers as they grow, so they scale more easily.

**Two big differences from relational databases:**

1. Their data can be **less structured**.
2. Their data is **easier to distribute across multiple computers**.

Beyond those two points there's a lot of variety. Quantic names four structures: **document**, **graph**, **key-value**, and **wide-column** databases.

**Drawbacks:**

- They're **less mature**. They haven't been widely used nearly as long as SQL databases. Mature technology is usually more reliable and stable, and newer technology tends to change significantly over time.
- They're **not standardized**, so it's harder to **switch your database provider**. Moving from a key-value store to a multi-dimensional table store would be "extremely tricky."

**Relational or non-relational? (Slide 15):**

| Trait | Type |
| --- | --- |
| Spreads data across multiple servers as demand grows | Non-relational |
| Stores a wide variety of data types in unstructured ways | Non-relational |
| Connects tables using unique ID numbers | Relational |
| Excels at consistent, highly structured data | Relational |
| Called "NoSQL" ("not only SQL") | Non-relational |
| Used in critical business applications for decades; stable and mature | Relational |
| Excels at big data (high volume, variety, velocity) | Non-relational |

> **Beyond the course: the four NoSQL families.** The course popup text wasn't captured, so here is the standard picture.
>
> | Family | Data model | Typical use | Examples |
> | --- | --- | --- | --- |
> | Document | JSON-like documents, each with its own shape | User profiles, content, catalogs | MongoDB, Couchbase, Firestore |
> | Key-value | A huge dictionary: key to opaque value | Caching, sessions, counters | Redis, DynamoDB |
> | Wide-column | Rows with flexible, sparse column families, partitioned across nodes | Very high write volume, time series | Cassandra, HBase, Bigtable |
> | Graph | Nodes and edges as first-class data | Social graphs, recommendations, fraud rings | Neo4j, Amazon Neptune |
>
> In a document store, Fifi's posts might be embedded in her user document. This is deliberate duplication (denormalization) for fast reads:
>
> ```json
> {
>   "_id": 101,
>   "name": "Fifi",
>   "picture": "fifi.jpg",
>   "posts": [
>     {"date": "2023-02-05", "text": "will woof 4 food"},
>     {"date": "2023-02-06", "text": "got a treat! #delicious", "tags": ["delicious"]}
>   ]
> }
> ```
>
> **Scaling vocabulary.** Making one server bigger is **vertical scaling** (scaling up). Adding more servers is **horizontal scaling** (scaling out). Splitting data across servers is **sharding** or **partitioning**. Quantic's claim that relational databases struggle to scale out was the classic view. Since then, replication, sharding tools, and "distributed SQL" or NewSQL systems (Google Spanner, CockroachDB) have narrowed the gap. Many NoSQL systems also added stronger schemas and transactions. The current default for most applications is still a relational database such as PostgreSQL, with specialized stores added for specific workloads.
>
> For AI engineering, **vector databases** (or vector indexes such as pgvector inside PostgreSQL) are another specialized store. They hold embeddings for similarity search in retrieval-augmented generation.
>
> **Big data's Vs.** The three-V framing is usually credited to analyst Doug Laney (2001). Many sources add **veracity** (trustworthiness) and **value** to make "five Vs."

### What the practice questions checked

- Database = organized collection of information accessed by *queries* (not the server definition).
- What a post needs stored (time, name, picture, text), not CSS or HTML.
- Spotting duplicated name and picture data.
- Upsides and downsides of relational databases.
- Matching velocity, volume, and variety.
- Why relational databases struggled with big data (too rigid, hard to scale) and that SQL querying wasn't the problem.
- NoSQL = flexible, scalable; "Not Only SQL."
- NoSQL drawbacks: less mature, harder to switch providers.
- Sorting traits into relational versus non-relational.

---

## Lesson 1.5: Web Frameworks

**Lesson goals:**

- Examine the role web frameworks play in developing web apps.
- Survey the uses of different web frameworks.

*Note for this guide:* the captured lesson for 1.5 has only slide headings and one diagram, so the definitions below come from Quantic's course summary. The lesson opens with "the boss" arriving at the end of Lesson 1.4. The review question at the start of Lesson 1.6 ("how back-end frameworks help improve security in web applications") shows that the lesson linked back-end frameworks to security.

### Core definitions

- **Web framework:** "A prebuilt set of tools and resources for building and managing web apps."
- **Developer experience (DX):** "The way a developer feels while writing code. Frameworks can help enhance the DX." DX parallels UX from Lesson 1.2: UX is how the *user* feels, DX is how the *developer* feels.

### Kinds of framework

- **UI framework:** "A set of pre-built elements to help style websites." Quantic's trade-off: "Apps built with a given UI framework tend to look like other apps built using the same framework."
- **JavaScript framework:** "Pre-built elements to help manage the flow of information to and from the user."
- **Back-end framework:** "Tools used on the server side to get an API up and running quickly. Back-end frameworks can be large and complex or lightweight and simple. The latter is sometimes called a **microframework**."

**Quantic's UI-framework diagram (Slide 6)** compares three columns. Without a framework, you hand-write style rules for each element:

```css
.header {
    font-size: 20px;
    font-weight: bold;
}

.logo {
    size: 250px;
    placement: center;
    color: purple;
}

.sign-in {
    color: coral;
    text: white...
```

With a framework, you import it and place ready-made components:

```text
import UIFramework

<DWJ Header />
<Logo />
<Sign In Button />
```

The **output** is the same page either way: the title "DogsWithJobs," a purple dog-silhouette logo, and a coral "Sign in" button with white text. The lesson: frameworks replace detailed style rules with reusable components. Both snippets are illustrative pseudo-code. `size`, `placement`, and `text` aren't real CSS properties.

> **Beyond the course: real examples and why frameworks matter.**
>
> | Category | Examples | What you get |
> | --- | --- | --- |
> | UI / CSS frameworks and component libraries | Bootstrap, Tailwind CSS, Material UI | Consistent, responsive styling and ready-made components |
> | JavaScript (front-end) frameworks | React (strictly a library), Angular, Vue, Svelte | Components, state management, efficient re-rendering when data changes |
> | Large ("batteries-included") back-end frameworks | Django (Python), Ruby on Rails, Spring (Java), Laravel (PHP) | Routing, ORM/database layer, authentication, admin, templating, security defaults |
> | Microframeworks | Flask, FastAPI (Python), Express (Node.js) | Routing and request/response handling; you choose the rest |
>
> The Flask example in Lesson 1.3 shows the microframework style: a few lines give you a working endpoint. FastAPI is very common for serving machine-learning models as HTTP APIs, so you're likely to use it in AI engineering work.
>
> **How back-end frameworks improve security** (the Lesson 1.6 review question): mature frameworks ship defenses by default. Their ORMs build **parameterized queries** (protecting against SQL injection), their templates **auto-escape** output (protecting against cross-site scripting), they include **CSRF tokens**, password-hashing utilities, and session management, and they receive security patches from a large community. Code you write yourself has to get each of these right on its own.

### What the practice questions checked

The practice content for this lesson wasn't captured. Based on the lesson goals and summary, expect to:

- Define web framework, DX, UI framework, JavaScript framework, back-end framework, and microframework.
- Explain why frameworks speed up development (prebuilt tools, better DX).
- Recall the UI-framework trade-off: apps built with the same framework look alike.
- Tell large back-end frameworks apart from lightweight microframeworks.

---

## Lesson 1.6: Cybersecurity

**Lesson goals:**

- Describe the process of ethical hacking.
- Identify common hacking techniques and how to prevent them.

Maria, DWJ's cybersecurity consultant, will try to break into the network: "If you can't keep me out, you wouldn't be able to keep out a real hacker either."

### Penetration testing

- **Penetration testing:** "A friendly hacker tries to identify possible entry points into a system then shares any vulnerabilities with system administrators. Penetration testers are also called ethical hackers." Abbreviated "pentest" and "pentester." The matching definition: "ethically hacking a network to improve its defenses."

### Why it matters

Quantic's framing statistics:

- Cybercrime is "on track to cost the world $10.5T by 2025" (a Cybersecurity Ventures projection).
- According to Statista, 155.8 million people in the US alone have had data leaked.

The headlines Quantic uses as examples:

- the SolarWinds hack of the US federal government
- SlickWraps customers all emailed by hackers
- Equifax leaking personal data of 147 million people
- ransomware shutting down a fuel pipeline for the eastern US

Quantic also suggests checking your own email and phone number on **HaveIBeenPwned**. If you've been leaked, change those passwords.

**Consequences of a hack** (all correct): harm to your users, loss of existing customers, extremely expensive recovery (possibly including a ransom), and difficulty winning new customers because of reputational damage. The distractor "employees not taking security seriously" is wrong: after a hack, they'll probably take it *more* seriously.

### Attack surface

- **Attack surface:** "The sum of all the vulnerabilities in a system." In the lesson: "it's the total area of the app that's exposed to an adversary." The matching definition: "the area of the app that is vulnerable to attack."

Rule of thumb: **places where data enters the system or travels between components are most vulnerable**. More internal parts are harder to attack.

| DWJ component | Part of the attack surface? | Why |
| --- | --- | --- |
| User login field on the front page | Yes | User input goes to the back end and database. Unimpeded malicious code can wreck the system. |
| Employee HR app login (paystubs, benefits, PTO) | Yes | A compromised employee account is a way into the rest of the system and lets an attacker impersonate the employee |
| DWJ data in transit during an API interaction | Yes | Unprotected data can be "sniffed" by eavesdroppers |
| Back-end logic that renders the welcome message for signed-in users | **No** | It's internal logic, not a typical external attack point. (If that code is exposed, there are bigger problems.) |
| Office Wi-Fi, phones, and email accounts | Yes | Suspicious attachments and scam calls are cyberattacks too |

### Attack 1: SQL injection

Maria tries to slip code into the status-update form, which expects plain text:

```sql
SELECT UserId, Name, Password FROM Users WHERE UserId = 105 or 1=1;
```

Appending `or 1=1` makes the `WHERE` condition always true, which could expose every user's name and password.

- **SQL injection (summary):** "An attack where the hacker uses a text input field to send malicious code to the server for execution. This attack is prevented by sanitizing inputs."
- **SQL injection (lesson):** "a type of cyber attack where an attacker tricks a website into running harmful commands by entering special text into its input fields, allowing them to access and change the website's stored information."

The attack fails. In Quantic's story, the front-end team blocked it by **preventing certain keywords from being sent to the server**. Because the defense works by keeping input clean, it's called **sanitizing input**.

A common mistake from the feedback: it isn't "blocking input." The input still reaches the server; it is "simply cleansed of any code that could execute on the back end." Quantic points to xkcd's comic on SQL injection (#327, "Exploits of a Mom"). In the review, the best defense against "dirty SQL code in a comment" is to **sanitize inputs so no SQL keywords are passed to the server**. Hiring someone to check every comment by hand doesn't scale to thousands of comments a day.

> **Beyond the course: how injection really works and the real fix.** The attacker doesn't usually type a whole `SELECT`. They type a *fragment* that the server pastes into its own query:
>
> ```python
> # VULNERABLE: string concatenation
> user_id = request.form["user_id"]          # attacker submits: 105 or 1=1
> sql = "SELECT UserId, Name, Password FROM Users WHERE UserId = " + user_id
> cursor.execute(sql)                        # returns every row
> ```
>
> The industry-standard defense is **parameterized queries** (prepared statements). The query structure and the data travel separately, so input can never become code:
>
> ```python
> # SAFE: placeholder; the driver treats the value strictly as data
> cursor.execute(
>     "SELECT UserId, Name FROM Users WHERE UserId = ?",
>     (request.form["user_id"],),
> )
> ```
>
> Defense in depth adds server-side input validation (for example, "must be an integer"), least-privilege database accounts, and ORMs that parameterize automatically. Keyword blocklists, as in Quantic's story, are fragile: they're easy to bypass with encodings and case tricks, and they reject legitimate text such as a post saying "select the best toy." Front-end filtering alone protects nothing, because attackers can send requests directly to the API.
>
> Notice also that the example table has a `Password` column that would come back readable. Real systems store passwords only as **salted, slow hashes** (bcrypt, scrypt, Argon2), never as plain text or reversible encryption.

### Attack 2: eavesdropping and encryption

Clients and servers communicate using **HTTP**, not CSS, an API, or a database. (The feedback here says an API "is an interface that connects back-end resources. It doesn't connect the front end and back end." See the differences section below.) Maria hacks the Wi-Fi to watch requests in transit, but the messages are encrypted.

- **Encryption:** "The temporary translation of data into an unreadable form. Only after the data has arrived at its location is it decrypted, or made readable again." Matching definition: "translating data into a temporarily unreadable form."

An **"S" at the end of "HTTP"** or a **lock icon** in the URL bar means the page is encrypted. The S stands for **"secure."** "Encrypting HTTP requests and responses while they're in transit helps to keep your data safe."

> **Beyond the course:** HTTPS is HTTP sent over **TLS** (Transport Layer Security). TLS gives three guarantees. **Confidentiality** means eavesdroppers see gibberish. **Integrity** means tampering is detected. **Authentication** means the server's **certificate**, signed by a trusted certificate authority, proves you're talking to the real `dogswithjobs.com`. The handshake uses public-key cryptography to agree on a shared symmetric key, which then encrypts the session efficiently. Encryption protects data **in transit** (TLS) and **at rest** (encrypted disks and database fields). Don't confuse encryption, which is reversible with a key, with **hashing**, which is one-way and is what passwords need. The lock icon means the *connection* is encrypted. It does not mean the site is trustworthy; phishing sites use HTTPS too.

### Attack 3: weak passwords, brute force, and MFA

Maria collects employee emails from the contact page and runs a **dictionary of popular passwords** against each account. Quantic notes that such dictionaries come pre-installed on **Kali Linux**, an operating system built for ethical hacking. The demo login shows `patel@dogswithjobs.com` with the password `password12345`.

**Defense:** require all employees to create **strong passwords**. The front-end team should block account creation until a password meets the security requirements. A common mistake from the feedback: personally checking each employee's password is wrong. "You shouldn't know your employees' passwords!" Instead, the password program should require a combination of letters, numbers, and symbols.

- **Brute-force attack:** "An attempt to crack passwords by having a computer enter every possible combination of keys. This attack is prevented by strong password policies, limiting login attempts, and using multifactor authentication."

DWJ's employee portal, like most secure login pages, stops this by **limiting login attempts**. This is why you get "only a few attempts remaining" warnings. "Only allowing passwords that can't be guessed" is wrong: with unlimited attempts, "any password could be brute forced!" In the review, a script trying every combination to break into a celebrity dog's account is best stopped by **limiting login attempts to five per hour**. Requiring mixed-case letters doesn't help, because a brute-force attacker tries every combination anyway. Locking the celebrity's account isn't the answer either.

- **Multifactor authentication (MFA):** "The practice of requiring more than one proof of a user's identity at login." Also called **2FA** (two-factor authentication). Matching definition: "requiring more than one proof of identity."

Even if Maria cracked a password, MFA would stop her. A login with MFA requires the **email and password plus a code sent to a cellphone**. Authenticator apps serve the same purpose. Wrong answers: calling the front office, a government ID number, or "solemn swearing with a hand placed on a holy book."

> **Beyond the course: why rate limiting beats complexity, with numbers.** An 8-character password of lowercase letters and digits has 36⁸ ≈ 2.8 × 10¹² possibilities. At **5 guesses per hour** (Quantic's rate limit), trying them all would take about 64 million years. If attackers steal the password database and attack it **offline**, rate limits don't apply. Against a fast, unsalted hash on GPU hardware, billions of guesses per second would exhaust that keyspace in minutes. Hence the layers: rate limiting protects the login form, slow salted hashes protect the stored passwords, and MFA protects the account even when the password is known.
>
> Vocabulary: Maria's list-based guessing is a **dictionary attack**. Trying passwords leaked from *other* sites is **credential stuffing**, which is why password reuse is dangerous. MFA factors are usually grouped as something you **know** (password), something you **have** (phone, hardware key), and something you **are** (biometrics). SMS codes are the weakest common second factor because of SIM-swap attacks. Authenticator apps and phishing-resistant hardware keys or passkeys (FIDO2/WebAuthn) are stronger.

### Attack 4: Distributed Denial of Service (DDoS)

- **Distributed denial of service (DDoS):** "An attack where the hacker attempts to overwhelm a server by flooding it with requests from thousands of virtual bots. This attack is prevented by blocking suspicious traffic and increasing server capacity."

In the lesson: bots send thousands of requests at once and take the site offline. Too many requests use up too much of the server's processing power, and "without enough memory remaining to run its operating system, the server crashes." The diagram shows five robots each shouting "request!" at a server that is on fire.

**Simple protections:**

- **Block suspicious traffic from making multiple requests.** Not *all* traffic: "That would take down the app, which is what the attackers want!"
- **Increase server capacity.** More capacity handles more requests.
- **Reduce the attack surface** so the bots have fewer entry points.
- Most large companies outsource DDoS protection to an infrastructure platform such as **Cloudflare**. The basic steps above are "the least we can do."

In the review, a disgruntled ex-employee's bot swarm is best stopped by **limiting requests from suspicious clients**, along with minimizing the attack surface and making sure servers can handle traffic spikes. Encrypting requests doesn't help. Sanitizing doesn't help either: "The problem isn't that the bots are sending malicious code."

> **Beyond the course:** "Distributed" means the traffic comes from many sources, usually a **botnet** of compromised machines. That's why blocking one IP address doesn't work. Attacks are commonly grouped as **volumetric** (saturating network bandwidth), **protocol** (exhausting connection state, such as SYN floods), and **application-layer** (expensive HTTP requests). A server under attack often doesn't crash; it simply can't answer legitimate users, which is the "denial of service." Defenses include rate limiting (often returning `429 Too Many Requests`), CDNs and anycast networks that absorb traffic, web application firewalls, and autoscaling. Autoscaling raises capacity but can also raise your bill.

### Attack 5: social engineering

"Computers are usually not the weakest link in an organization's security. People are!"

- **Social engineering:** "An attempt to obtain unauthorized access to systems by manipulating people. This attack is prevented by vigilance and user education."

Defense requires well-trained, vigilant employees. **What belongs in DWJ's training (Slide 18):**

| Protocol | Include? | Named attack |
| --- | --- | --- |
| "Feel free to use a flash drive left in the break room" | No | **Baiting**: leaving malicious hardware in plain sight |
| Confirm a suspicious coworker email through another channel | Yes | **Phishing**: impersonating coworkers by email to request sensitive information |
| Hold the door for a vending-machine repairman with full hands | No; politely ask for his key first | **Tailgating**: following someone into a secure area |
| Install software updates ASAP on all company hardware | Yes | Updates often fix security vulnerabilities |

In the review: an email from `ceo@D0gsWithJobz.com` promises the intern a six-figure promotion in exchange for his banking details. Note the lookalike domain. The intern should **contact his supervisor to confirm**. Testing the sender with fake details or taking interns' email away are wrong answers.

> **Beyond the course:** Other common variants are **spear phishing** (targeted at one person using researched details), **business email compromise** (fake executive or vendor payment requests, like the "CEO" email), **vishing** (phone) and **smishing** (SMS), and **pretexting** (an invented scenario such as "I'm from IT"). Technical controls such as email authentication (SPF, DKIM, DMARC), MFA, and verification steps for payment changes back up training.
>
> On penetration testing: real pentests always run under **written authorization with an agreed scope** (systems, dates, techniques). Without that, the same activity is illegal intrusion. Maria's "I'm going to break into your network today" presumes that agreement.

### What the practice questions checked

- Real-world consequences of hacks (all four correct; the "employees won't care" distractor is wrong).
- Classifying DWJ components as inside or outside the attack surface. Entry points and data in transit are in; internal rendering logic is out.
- The name of the SQL injection defense: *sanitizing input*, not blocking.
- That clients and servers communicate over HTTP.
- The "S" in HTTPS means "secure."
- Defending against dictionary attacks with strong-password requirements, not by checking passwords personally.
- Defending against brute force by limiting login attempts.
- MFA = password plus a code sent to a phone.
- DDoS defenses: block suspicious traffic (not all traffic) and increase capacity.
- Social-engineering training protocols (baiting, phishing, tailgating, updates).
- Matching penetration testing, attack surface, encryption, MFA, and social engineering to their definitions.
- Matching each attack to its best defense (sanitizing, confirming with a supervisor, limiting logins, limiting suspicious requests).

---

## Glossary

Definitions as Quantic uses them. Terms that are named in practice feedback rather than formally defined are marked "(from feedback)."

- **API endpoint:** "An address, formatted much like a URL, that returns a resource from a server." Example: `http://api.dogswithjobs.com/jobs/nyc`.
- **Application Programming Interface (API):** "An interface that connects the front end to back-end resources, ensuring the app's data remains organized and bug-free." It connects to databases, other APIs, and business logic, and acts as the database's gatekeeper. Quantic's metaphor is a "data deli."
- **Attack surface:** "The sum of all the vulnerabilities in a system"; "the total area of the app that's exposed to an adversary."
- **Back end:** "The part of an app that runs on a server and responds to front-end/client requests."
- **Back-end framework:** "Tools used on the server side to get an API up and running quickly." Can be large and complex or lightweight and simple.
- **Baiting** (from feedback): leaving malicious hardware, such as a flash drive, in plain sight.
- **Big data:** "Data sets so large and complex that they can't be managed with traditional methods." Characterized by the three Vs.
- **Browser-based app:** "An app that's designed to be accessed through a web browser."
- **Brute-force attack:** "An attempt to crack passwords by having a computer enter every possible combination of keys." Prevented by strong password policies, limiting login attempts, and MFA.
- **Business logic:** "Internal ruleset that governs how data flows through the app." Enforced by the API.
- **Cascading Style Sheets (CSS):** "Styles the colors, fonts, layouts, and overall look and feel of a web page."
- **Client:** "Machine or application that makes a request of a server."
- **Database:** "Organized collection of information accessed by queries."
- **Developer experience (DX):** "The way a developer feels while writing code. Frameworks can help enhance the DX."
- **Distributed denial of service (DDoS):** "An attack where the hacker attempts to overwhelm a server by flooding it with requests from thousands of virtual bots." Prevented by blocking suspicious traffic and increasing server capacity.
- **Dynamic web app:** "An app that provides customized content for each user."
- **Encryption:** "The temporary translation of data into an unreadable form." It is decrypted on arrival.
- **Ethical hacker:** another name for a penetration tester.
- **Form validation** (from feedback): ensuring user input meets certain specifications, such as a properly formatted email address.
- **Front end:** "The part of an app the user interacts with, which runs on the client."
- **HTTPS:** HTTP with an "S" for "secure." The page's requests and responses are encrypted in transit. Shown by a lock icon.
- **Hypertext Markup Language (HTML):** "Provides the basic structure and content of a web page" (text, images, hyperlinks).
- **Hypertext Transfer Protocol (HTTP):** "A procedure for sharing data that both clients and servers can understand." Carries HTTP requests and HTTP responses.
- **HTTP request:** sent by the front end. Specifies what the client wants to do (create, read, update, delete, such as GET, POST, PATCH) and the API endpoint.
- **HTTP response:** sent by the API. Says whether the request succeeded, using a status code (such as `404: Not Found`), and contains the data for reads.
- **JavaScript (JS):** "Makes a web page interactive."
- **JavaScript framework:** "Pre-built elements to help manage the flow of information to and from the user."
- **Microframework:** a lightweight, simple back-end framework.
- **Multifactor authentication (MFA):** "The practice of requiring more than one proof of a user's identity at login." Also 2FA.
- **Native app:** "An app that runs directly on the client's device," on its operating system. Can work offline, run faster, and use device features; costs more because each OS needs its own build.
- **Non-relational database (NoSQL database):** "Database that's organized in a more flexible, scalable way in order to deal with the challenges of big data." NoSQL = "Not Only SQL." Types: document, graph, key-value, wide-column.
- **Penetration testing:** "A friendly hacker tries to identify possible entry points into a system then shares any vulnerabilities with system administrators."
- **Phishing** (from feedback): impersonating someone, such as a coworker, by email to request sensitive information.
- **Query:** a question posed to a database.
- **Relational database:** "A database with multiple tables that are related to each other via ID numbers." Also called a SQL database.
- **Responsive design:** "Styling web content to fit multiple screen widths (e.g., desktop, tablet, and mobile)."
- **Sanitizing input:** cleansing user input of code that could run on the back end. Quantic's defense against SQL injection.
- **Server:** "Machine or application that responds to requests from clients." Runs on powerful computers and should ideally always be online.
- **Social engineering:** "An attempt to obtain unauthorized access to systems by manipulating people." Prevented by vigilance and user education.
- **SQL injection:** "An attack where the hacker uses a text input field to send malicious code to the server for execution." Prevented by sanitizing inputs.
- **Static web page:** "A page with the same content for every user."
- **Status code:** part of an HTTP response saying whether the server succeeded, such as `404: Not Found`.
- **Structured Query Language (SQL):** "Computer language used to pose questions to relational databases." Pronounced "sequel" or "S-Q-L."
- **Tailgating** (from feedback): following an authorized person through a secured door.
- **Three Vs of big data:** **velocity** (generated quickly), **volume** (takes up a lot of space), **variety** (diverse types of data).
- **UI framework:** "A set of pre-built elements to help style websites." Apps built with the same one tend to look alike.
- **User authentication:** the process of verifying a user's identity. A back-end task and "one of the trickiest areas of web development."
- **User experience (UX):** "How an app's design feels." Covers button placement, flow between screens, and what grabs the eye.
- **User interface (UI):** "All the elements a user sees and interacts with, including graphics, typography, controls, etc." The point of contact between human and machine.
- **Web framework:** "A prebuilt set of tools and resources for building and managing web apps."

---

## Where Quantic differs from other sources

- **What an API is.** Quantic defines an API as the interface connecting the front end to back-end resources. In general usage, an API is any defined interface between software components: libraries, operating systems, and web services alike. What Quantic describes is a *web API*. Quantic is also inconsistent: Lesson 1.6 feedback says an API "connects back-end resources" and "doesn't connect the front end and back end," which contradicts Lesson 1.3. For the exam, use Lesson 1.3's definition, and remember that *HTTP* is the answer for "the shared language clients and servers use."
- **"Clients don't store data."** This simplification ignores browser caches, cookies, and local storage. The more accurate statement is that the server holds the authoritative copy.
- **Login as a "read request."** That's right conceptually. In practice, logins are sent as HTTP `POST` with credentials in the body, and they usually create a session or token.
- **SQL injection defense.** Quantic teaches "sanitizing inputs," shown as the *front end* blocking SQL keywords. Security references such as OWASP treat **parameterized queries** on the server as the primary defense. They regard keyword blocklists as fragile and client-side filtering as no protection, since attackers can call the API directly.
- **Front-end validation and uniqueness checks.** Quantic presents form validation and unique-username checks as front-end good practice. They improve UX, but they must be enforced on the back end (and by database constraints) to be reliable.
- **Password policy.** Quantic recommends requiring "a combination of letters, numbers, and symbols." Current NIST guidance (SP 800-63B) favors length, screening against lists of breached or common passwords, and rate limiting over mandatory composition rules. Composition rules tend to produce predictable passwords like `Password1!`.
- **Brute force versus dictionary attack.** Quantic's Slide 13 attack (a list of popular passwords) is usually called a *dictionary attack*. "Brute force" strictly means trying every combination, as Quantic's definition says.
- **Encryption and passwords.** Quantic covers encryption only in transit. Stored passwords should be *hashed* (one-way), not encrypted. The SQL injection example's readable `Password` column is itself a bad practice.
- **Attack surface.** Quantic calls it "the sum of all the vulnerabilities." Standard definitions describe it as the sum of entry and exit points (inputs, interfaces, data paths) an attacker could *try*, whether or not they are actually vulnerable. Quantic's practice question follows the entry-point view.
- **DDoS mechanics.** "The server runs out of memory and crashes" is one outcome. Many attacks instead saturate network bandwidth or connection tables, and the service becomes unreachable without crashing.
- **Relational databases and scale.** "Hard to spread across servers" was the classic 2000s view. Replication, sharding, and distributed SQL systems have narrowed the gap, and relational databases remain the default for most applications.
- **"Related via ID numbers."** The formal terms are *primary* and *foreign keys*. Keys need not be numbers.
- **NoSQL as "Not Only SQL."** This is the common expansion. The term began as a 2009 meetup name and was later read as "Not Only SQL."
- **Three Vs.** Many sources extend these to five (adding veracity and value).
- **Endpoints contain "api."** That's a common naming convention, not a requirement. Many APIs use paths like `/api/v1/...`.
- **HTML as a programming language.** Quantic calls HTML, CSS, and JS three "programming languages" while acknowledging the debate. Most references call HTML a markup language and CSS a style-sheet language.
- **Native apps cost more because each OS needs its own build.** True for fully native development. Cross-platform frameworks (React Native, Flutter) and Progressive Web Apps soften this trade-off.
- **Origin of the user interface.** Quantic credits Engelbart's 1968 demo with introducing the UI concept. That demo was hugely influential (the mouse, hypertext, windowed screens), but interactive graphical interfaces predate it, for example Ivan Sutherland's Sketchpad (1963).
- **Business-logic edge case.** The rule "no dog under two" and the diagram's `age > 2` disagree for a dog that is exactly two.

---

## Further reading

### Web fundamentals (front end)

- [MDN: Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development): Mozilla's structured, free curriculum for HTML, CSS, and JavaScript, the best single follow-on to Lesson 1.2.
- [MDN: What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript): a clear explanation of how JS adds interactivity on top of HTML and CSS.
- [MDN Glossary: Responsive Web Design](https://developer.mozilla.org/en-US/docs/Glossary/Responsive_web_design): a concise definition, with links to media queries and flexible layouts.

### Client–server, HTTP, and APIs

- [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview): how requests, responses, and the client–server model actually work.
- [MDN: HTTP messages](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages): the anatomy of requests and responses (method, path, headers, body, status line).
- [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods): the reference for GET, POST, PATCH, DELETE and the rest, including how they map to CRUD.
- [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status): every status code by class, from 200 to 404 to 429.
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.pdf): the authoritative IETF specification of HTTP methods, status codes, and headers, for when you need the exact rules.
- [Fielding's dissertation, Chapter 5: REST](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm): the original definition of the REST style behind most "API endpoint" designs.
- [MDN: Introduction to the server side](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction): what back-end code does and how dynamic sites differ from static ones.

### Web frameworks

- [MDN: Server-side web frameworks](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks): what back-end frameworks provide and how to choose one, with examples from Django, Flask, Express, and others.

### Databases

- [IBM Research: "A Relational Model of Data for Large Shared Data Banks"](https://research.ibm.com/publications/a-relational-model-of-data-for-large-shared-data-banks): Codd's 1970 paper, the origin of relational databases mentioned in Lesson 1.4.
- [IBM History: The relational database](https://www.ibm.com/history/relational-database): an accessible history of how Codd's idea became SQL and the database industry.

### Security

- [OWASP Top 10](https://nest.owasp.org/projects/top-ten): the industry-standard list of the most critical web application security risks, injection among them.
- [OWASP Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html): practical guidance on parameterized queries and input validation, the professional version of "sanitize inputs."
- [OWASP Multifactor Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html): factor types, their relative strengths, and implementation pitfalls.
- [NIST SP 800-63B: Digital Identity Guidelines (Authentication)](https://pages.nist.gov/800-63-4/sp800-63b.html): the US government standard behind modern password and MFA policy, including rate limiting and breached-password screening.
- [Cloudflare Learning: What is HTTPS?](https://www.cloudflare.com/learning/ssl/what-is-https/): the HTTPS explainer Quantic itself recommends, covering TLS and encryption in transit.
- [Cloudflare Learning: What is an SSL certificate?](https://www.cloudflare.com/learning/ssl/what-is-an-ssl-certificate/): how certificates prove a server's identity, the part of HTTPS the course skips.
- [Cloudflare Learning: What is a DDoS attack?](https://www.cloudflare.com/en-au/learning/ddos/what-is-a-ddos-attack/): botnets, attack categories, and mitigation, from the kind of provider Quantic says companies outsource to.
- [CISA: Avoiding Social Engineering and Phishing Attacks](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks): official US guidance on recognizing and resisting social engineering.
- [xkcd 327: Exploits of a Mom](https://xkcd.com/327/): the SQL injection comic Quantic recommends. The [explain xkcd page](https://www.explainxkcd.com/wiki/index.php/327:_Exploits_of_a_Mom) walks through the exact payload.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 6 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
