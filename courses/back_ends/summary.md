# Back Ends

This guide covers Quantic's **Back Ends** course. The course teaches you to "use Python and Flask to implement the back-end code needed to power a fully functional website." All of it follows one running case study: **Wholly Roasters**, a specialty coffee roastery. Its website starts as a small Flask app that renders HTML templates. Over the course it grows into a decoupled system with a RESTful JSON API, a React front end, and a cloud deployment plan.

The course's stated outcomes:

- Set up and configure a local Flask development environment.
- Use Jinja2 to create blocks and variables in your templates.
- Write code to manage user input errors effectively.
- Implement RESTful principles in the back end of a web app.

The seven lessons, in order:

| Lesson | Topic                         | Main ideas                                                                                |
| ------ | ----------------------------- | ----------------------------------------------------------------------------------------- |
| 1.1    | Introduction to Flask         | Front end vs. back end, frameworks, virtual environments, the HTTP request/response cycle |
| 1.2    | Dynamic Templating With Flask | Templates and static assets, Jinja2 blocks and variables, template inheritance, MVC       |
| 1.3    | Forms and Error Handling      | The request object, input validation, CSRF, WTForms                                       |
| 1.4    | Connecting to a Database      | Designing tables for a web app, object-relational mapping (ORM)                           |
| 1.5    | REST API                      | The REST principles, CRUD, JSON, `get_json()`/`jsonify()`, testing with Postman           |
| 1.6    | Integrating ReactJS           | `axios`, React hooks (`useState`, `useEffect`), promises and handlers                     |
| 1.7    | Deployment                    | On-premises vs. cloud, IaaS/PaaS/SaaS/FaaS, VMs, web servers, containers, CDNs            |

A note on sources: the captured slides for Lessons 1.1–1.4 hold mostly images and headings. For those lessons, Quantic's material in this guide comes from the course summary PDF, the Lesson 2 coding challenge handout, slide images, lesson goals, and tutor review prompts. The review prompts show which topics were taught, such as why virtual environments matter, how template inheritance works, and how to define a table with SQLAlchemy. Where the slide text is missing, the "Beyond the course" blocks fill in the standard explanation.

---

## Lesson 1.1: Introduction to Flask

Lesson goals:

- Review the roles of the front end and back end of a web application.
- Describe the benefits of Flask as a back-end microframework.
- Install and configure a local Flask development environment.
- Recognize how a web application follows the HTTP request and response cycle.

### Front end and back end

Quantic's opening diagram splits a web application in two:

```text
 front end            back end
+----------------+   +---------+   +-----------+
| user interface | ⇄ | servers | ⇄ | databases |
+----------------+   +---------+   +-----------+
```

- The **front end** is the user interface.
- The **back end** is the servers and databases.
- Data flows both ways between the user interface and the servers, and between the servers and the databases.

### Key definitions

- **Frameworks**: "Packaged tools and techniques that aid in the creation of web apps."
- **Flask**: "A Python-based microframework that's relatively simple and lightweight."
- **Virtual environment**: "A simulated environment that runs in isolation from the rest of a machine."
- **Application server**: "A server that handles HTTP requests and responses, and also provides business logic to the client."

> **Beyond the course:** "Micro" in microframework means Flask's core is small. Flask gives you routing, a request/response abstraction, Jinja2 templating, and a development server. It doesn't decide your database layer, form handling, authentication, or project layout, so you add extensions (Flask-SQLAlchemy, Flask-WTF, and so on). Django is the "batteries-included" contrast: it ships its own ORM, admin site, forms, and auth. Flask's flexibility is why the course can add pieces one lesson at a time.

### Setting up a local Flask environment

The lesson walks through installing Flask inside a virtual environment. A tutor review prompt asks you to explain _why_ Flask projects use virtual environments. The setup commands appear in Lesson 1.6:

```bash
# macOS
python3 -m venv env
. env/bin/activate

# Windows
py -m pip install --upgrade pip
py -m pip install virtualenv
py -3.11 -m venv env
env\Scripts\activate
```

When the environment is active, the prompt shows `(env)`.

> **Beyond the course:** Why a virtual environment? Each project gets its own interpreter and `site-packages` directory, which gives you three things:
>
> 1. **Isolation.** Project A can use Flask 2.x while project B uses Flask 3.x.
> 2. **Reproducibility.** `pip freeze > requirements.txt` records exact versions, and `pip install -r requirements.txt` rebuilds them on another machine. Lesson 1.6 uses this.
> 3. **Safety.** You never `pip install` into the system Python that your OS tools depend on.
>
> The `env/` folder is disposable: don't commit it, just recreate it.

### The first Flask app

This is Quantic's minimal app for Wholly Roasters (slide 10):

```python
from flask import Flask

app = Flask(__name__)

@app.route("/", methods=["GET"])
def welcome():
    return "Welcome to Wholly Roasters!"
```

Line by line:

- `Flask(__name__)` creates the application object. `__name__` tells Flask where to look for the `templates` and `static` folders.
- `@app.route("/", methods=["GET"])` maps the root URL to the function below it and accepts only `GET`.
- The function's return value becomes the HTTP response body.

You start the development server with:

```bash
flask run
```

> **Beyond the course:** By default, `flask run` looks for `app.py` or `wsgi.py`. Otherwise, set `--app yourmodule`. It serves on `http://127.0.0.1:5000`, the address used with Postman in Lesson 1.5. `flask run --debug` turns on auto-reload and the interactive debugger. Never enable debug mode in production: the debugger can execute arbitrary code.
>
> The slide image renders the quotes as typographic “curly” quotes. In real Python they must be straight `"` quotes, or you get a `SyntaxError`. Watch for this when copying code from slides or PDFs.

### The HTTP request and response cycle

The lesson shows how a web app follows the HTTP request/response cycle: the client sends a request, the application server runs the matching route function, and the result goes back as a response.

> **Beyond the course:** Here is one full cycle for `GET /`:
>
> 1. The browser opens a TCP connection to `127.0.0.1:5000` and sends `GET / HTTP/1.1` with headers (`Host`, `Accept`, cookies).
> 2. The WSGI server (Werkzeug in development, Gunicorn in production; see Lesson 1.7) parses the request and hands it to the Flask app.
> 3. Flask matches the URL and method against its routing table and calls `welcome()`. If the path matches but the method doesn't, Flask returns **405 Method Not Allowed**, which you'll see in Lesson 1.5. If nothing matches, it returns **404**.
> 4. The return value becomes a `Response` object: status `200 OK`, a `Content-Type` header, and the body.
> 5. The browser renders the body.
>
> Each request is independent: HTTP itself is stateless. This is why REST's "stateless" principle (Lesson 1.5) fits HTTP so naturally.

### What the practice questions checked

- Why virtual environments are used when setting up Flask projects (tutor review).
- The roles of the front end (user interface) and back end (servers and databases).

---

## Lesson 1.2: Dynamic Templating With Flask

Lesson goals:

- Connect the front end to the Flask app.
- Describe how template inheritance works.
- Identify the code needed to create blocks and variables with Jinja2.
- Apply the Model-View-Controller architecture to the Wholly Roasters web app.

### Project structure: templates and static assets

Quantic's convention: "In Flask, HTML files are considered **templates**. CSS files, JS files, and images are considered **static assets**." Flask expects them in specific folders:

```text
__pycache__/
app.py
env/
static/
    styles.css
templates/
    home.html
    layout.html
```

- `templates/` holds HTML files. In the coding challenge handout's words, `shop.html` "should be saved in the 'templates' folder. That's where Flask will go to look for it!"
- `static/` holds CSS, JavaScript, and images.
- `env/` is the virtual environment. `__pycache__/` is Python's bytecode cache; ignore it.

> **Beyond the course:** In a template, link static files with `url_for` rather than hard-coded paths. Flask then generates the correct URL even if the app is mounted under a prefix:
>
> ```html
> <link rel="stylesheet" href="{{ url_for('static', filename='styles.css') }}" />
> ```

### Returning an HTML file

Use `render_template` to return an HTML file instead of plain text:

```python
from flask import Flask, render_template

app = Flask(__name__)

@app.route("/", methods=["GET"])
def welcome():
    return render_template("home.html")
```

The course summary's version of this snippet has a stray extra parenthesis (`methods=['GET']))`), which is a syntax error. The version above is correct.

### Jinja2: variables and blocks

**Jinja2**: "Software that Flask applications use to customize certain parts of their HTML templates."

**Passing data to a template.** Keyword arguments to `render_template` become variables in the template:

```python
def inventory():
    return render_template("inv.html", beans=5)
```

```html
<p>{{beans}} bags of beans left!</p>
```

`{{ ... }}` outputs a value. The page renders as "5 bags of beans left!"

### Template inheritance

A **base template** (here `layout.html`) holds the shared page shell: head, navigation, footer. It marks customizable regions as **blocks**. A **child template** links to the base and fills in those blocks.

Slide 12 quizzes the syntax with fill-in-the-blank cards. Here are the cards with the blanks filled:

| Task                                                      | Code                                            |
| --------------------------------------------------------- | ----------------------------------------------- |
| Return an HTML file instead of plain text                 | `return render_template("file.html")`           |
| Create a customizable block inside the base template file | `{% block block_name %}` … `{% endblock %}`     |
| Link a child template to a base template                  | `{% extends "layout.html" %}`                   |
| Add a variable named `var` in an HTML file                | `<tag>This is {{var}}.</tag>`                   |
| Pass a value to the `var` variable in the Python file     | `return render_template("a.html", var="latte")` |

The delimiters mean different things:

- `{% ... %}` is a **statement**: `extends`, `block`, `for`, `if`.
- `{{ ... }}` is an **expression** whose value is output.

> **Beyond the course:** A matching base template might look like this:
>
> ```html
> <!-- templates/layout.html -->
> <!DOCTYPE html>
> <html>
>   <head>
>     <title>Wholly Roasters</title>
>     <link rel="stylesheet" href="{{ url_for('static', filename='styles.css') }}" />
>   </head>
>   <body>
>     <nav>Home | About | Shop | Register | Admin</nav>
>     <div class="container">{% block container %}{% endblock %}</div>
>   </body>
> </html>
> ```
>
> When Flask renders a child template, Jinja loads the parent named in `extends`. It then replaces each parent block with the child's block of the same name. Anything a child doesn't override keeps the parent's default content. Inside a child block, `{{ super() }}` includes the parent's content as well. `{% extends %}` must be the first tag in the child template. Content outside blocks in a child template is ignored.

### Coding challenge: the `/shop` page

The challenge: create a `/shop` page that uses the `layout.html` template and shows an unordered list of cart items (12oz Medium Roast, 24oz French Roast, 96oz Whole Beans). The list must be passed to the HTML file through `app.py`.

Quantic's sample answer, `templates/shop.html`:

```html
{% extends "layout.html" %} {% block container %}
<h2>These items are in your shopping cart:</h2>
<ul>
  {% for item in cart %}
  <li>{{item}}</li>
  {% endfor %}
</ul>
{% endblock %}
```

And in `app.py`:

```python
@app.route("/shop", methods=["GET"])
def shop():
    cart = ["12oz Medium Roast", "24oz French Roast",
            "96oz Whole Beans"]
    return render_template("shop.html", cart=cart)
```

Things to notice:

- `{% for %}` … `{% endfor %}` loops in Jinja. Every block statement needs its matching `end` tag.
- The handout points out that the variable is defined and then passed in two steps, "but you could do it in one!", for example `render_template("shop.html", cart=["12oz Medium Roast", ...])`.
- The handout's code shows the third item in curly quotes; use straight quotes in real code.

> **Beyond the course:** Jinja **autoescapes** `{{ }}` output in `.html` templates. If `item` contained `<script>`, it would render as harmless text. This is a key defense against cross-site scripting (XSS). Only use the `|safe` filter on content you fully trust.

### Architecture and MVC

- **Architecture**: "The structure that defines how a web app's code and components should interact."
- **Model-View-Controller (MVC)**: "A common architecture pattern that separates a web app's user interface from its business logic."
  - "The **Model** communicates with the database."
  - "The **View** builds the user interface."
  - "The **Controller** handles HTTP requests, which includes returning HTTP responses, and it acts as a broker between the Model and the View."

Quantic's MVC diagram:

```text
 front end          back end
+----------------+     +------------+
| user interface | --> | Controller |
|                |     +------------+
|                |       ⇅        ⇅
|                | <-- +------+ +-------+   +----------+
|                |     | View | | Model | ⇄ | database |
+----------------+     +------+ +-------+   +----------+
```

Requests go from the user interface to the Controller. The Controller talks to both the View and the Model. The Model talks to the database. The View's output goes back to the user interface.

> **Beyond the course:** Mapped onto Flask:
>
> - **Controller** = route functions (`@app.route`)
> - **View** = Jinja templates
> - **Model** = database classes (SQLAlchemy models, Lesson 1.4)
>
> Beware the naming clash: Flask's own docs call route functions "**view functions**," even though in MVC terms they act as controllers. Answer exams in Quantic's MVC terms.

### What the practice questions checked

- How to connect the front end to the Flask app: `templates/` and `static/` folders, `render_template`.
- The Jinja2 syntax for blocks (`{% block %}`), inheritance (`{% extends %}`), and variables (`{{ }}`), plus passing values from Python with `render_template(..., var=value)`.
- How template inheritance works (tutor review).
- The roles of the Model, View, and Controller and how data flows between them.

---

## Lesson 1.3: Forms and Error Handling

Lesson goals:

- Describe how a Flask app integrates user input and back-end code.
- Design code to handle user input errors.
- Build a more secure version of the app with WTForms.

### Scenario

Wholly Roasters adds user accounts (example users `@cafeallday` and `@brujabrews`). The registration form has fields for username, password, and confirm password, plus a Submit button. When the user submits, the **client** sends the form data over **HTTP** to the **server**.

### The request object

**Request object**: "A format for storing code from a client request that can be accessed on the back end via attributes."

> **Beyond the course:** In Flask, `from flask import request` gives you a proxy to the current request. Its common attributes:
>
> - `request.method`: `"GET"` or `"POST"`
> - `request.form`: submitted form fields, a dict-like object
> - `request.args`: URL query-string parameters
> - `request.get_json()`: the parsed JSON body (Lesson 1.5)
>
> One route can both show a form and process it:
>
> ```python
> from flask import Flask, render_template, request
>
> @app.route("/register", methods=["GET", "POST"])
> def register():
>     if request.method == "POST":
>         uname = request.form["uname"]
>         pword = request.form["pword"]
>         # ... validate and save ...
>     return render_template("register.html")
> ```
>
> Each `<input>` needs a `name` attribute matching the key you read (`name="uname"`). The `<form>` needs `method="post"`.

### Error handling

**Error handling**: "Checks that data inputs meet certain requirements and notifies the user when any of those requirements aren't met."

> **Beyond the course:** A hand-rolled version for the registration form:
>
> ```python
> @app.route("/register", methods=["GET", "POST"])
> def register():
>     error = None
>     if request.method == "POST":
>         uname = request.form.get("uname", "").strip()
>         pword = request.form.get("pword", "")
>         confirm = request.form.get("confirm", "")
>         if not uname:
>             error = "Username is required."
>         elif len(pword) < 8:
>             error = "Password must be at least 8 characters."
>         elif pword != confirm:
>             error = "Passwords do not match."
>         else:
>             # save user, then redirect
>             return redirect(url_for("welcome"))
>     return render_template("register.html", error=error)
> ```
>
> ```html
> {% if error %}
> <p class="error">{{ error }}</p>
> {% endif %}
> ```
>
> Always validate on the **server**. Client-side checks (HTML `required`, JavaScript) improve the user experience, but an attacker can bypass them by sending requests directly, as Postman does in Lesson 1.5. Redirecting after a successful POST (Post/Redirect/Get) stops a browser refresh from resubmitting the form.

### CSRF and CSRF tokens

- **Cross-Site Request Forgery (CSRF)**: "A common attack in which a fake form mimics a `POST` request and tricks the server into giving the attacker access to private data."
- **CSRF token**: "A long string of random characters generated by a server and attached to a form. If a `POST` request contains the token, the server can validate the request."

A tutor review prompt asks: _What is the purpose of a CSRF token in a form?_ Answer: it proves the POST came from a form the server itself generated. A forged form on another site can't know the token, so its request fails validation.

> **Beyond the course:** The mechanics:
>
> 1. You're logged in to `wholly-roasters.com`, so your browser holds its session cookie.
> 2. You visit `evil.example`, which contains a hidden auto-submitting `<form action="https://wholly-roasters.com/change-email" method="post">`.
> 3. Your browser sends the request **with your cookie attached**, and the server can't tell it apart from a real submission.
>
> The token fixes this. The server puts an unpredictable value in its own forms, ties it to the session, and rejects any POST without a matching value. The attacker's page can't read your pages (the browser's same-origin policy), so it can't learn the token. Modern browsers' `SameSite` cookie defaults add another layer of protection.

### WTForms

**WTForms**: "A library that provides tools for building and maintaining secure web forms." The lesson rebuilds the registration form with WTForms to make the app more secure.

> **Beyond the course:** In Flask you usually use WTForms through the **Flask-WTF** extension. It adds automatic CSRF tokens using the app's `SECRET_KEY`:
>
> ```python
> from flask_wtf import FlaskForm
> from wtforms import StringField, PasswordField, SubmitField
> from wtforms.validators import DataRequired, Length, EqualTo
>
> app.config["SECRET_KEY"] = "change-me"  # load from an env var in real apps
>
> class RegisterForm(FlaskForm):
>     uname = StringField("Username", validators=[DataRequired()])
>     pword = PasswordField("Password", validators=[DataRequired(), Length(min=8)])
>     confirm = PasswordField("Confirm", validators=[EqualTo("pword")])
>     submit = SubmitField("Submit")
>
> @app.route("/register", methods=["GET", "POST"])
> def register():
>     form = RegisterForm()
>     if form.validate_on_submit():      # POST + CSRF check + validators
>         uname = form.data["uname"]
>         # ... save user ...
>     return render_template("register.html", form=form)
> ```
>
> ```html
> <form method="post">
>   {{ form.hidden_tag() }} {# renders the CSRF token #} {{ form.uname.label }} {{ form.uname() }}
>   {% for e in form.uname.errors %}<span>{{ e }}</span>{% endfor %} ...
> </form>
> ```
>
> Lesson 1.5 refers back to this code: `form.data['uname']` becomes `json_data['uname']` when the app moves to JSON.

### What the practice questions checked

- Where Flask expects HTML templates and static files (tutor warm-up).
- How form input travels from client to server over HTTP and is read from the request object.
- The purpose of a CSRF token (tutor review).

---

## Lesson 1.4: Connecting to a Database

Lesson goals:

- Design a database that integrates with a web application.
- Describe object relational mapping.

### Designing the tables

The lesson's first table stores users:

```text
User
id | username   | password
1  | brujabrews | ***
2  | cafeallday | ***
3  | darkroast  | ***
```

Later lessons show that the app also has a `ShippingInfo` table with the attributes `ship_id`, `full_name`, `address`, and `user_id`. The `user_id` column links each shipping record to a user. Lesson 1.5's warm-up asks how **foreign keys** help manage relationships between tables, so this relationship was part of the lesson. Lesson 1.5 also says the app uses a **SQLite** database.

### Object-relational mapping

- **Object-relational mapping (ORM)**: "Provides an object-based framework on top of the database."
- "ORM enables devs to call methods on database tables and records."

A tutor review prompt asks how to define a table using **SQLAlchemy**, the ORM the course uses.

> **Beyond the course:** With Flask-SQLAlchemy, the two tables might look like this (classic `db.Column` style):
>
> ```python
> from flask_sqlalchemy import SQLAlchemy
>
> app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///wholly.db"
> db = SQLAlchemy(app)
>
> class User(db.Model):
>     id = db.Column(db.Integer, primary_key=True)
>     username = db.Column(db.String(80), unique=True, nullable=False)
>     password = db.Column(db.String(200), nullable=False)
>     shipping = db.relationship("ShippingInfo", backref="user")
>
> class ShippingInfo(db.Model):
>     ship_id = db.Column(db.Integer, primary_key=True)
>     full_name = db.Column(db.String(120))
>     address = db.Column(db.String(250))
>     user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
>
> with app.app_context():
>     db.create_all()
> ```
>
> Each class is a table, each class attribute is a column, and each instance is a row. Typical operations:
>
> ```python
> # Create
> u = User(username="JavaStar", password=hashed)
> db.session.add(u)
> db.session.commit()
>
> # Read
> User.query.all()
> User.query.filter_by(username="JavaStar").first()
>
> # Update
> u.username = "JavaStar2"
> db.session.commit()
>
> # Delete
> db.session.delete(u)
> db.session.commit()
> ```
>
> A **foreign key** (`ShippingInfo.user_id → User.id`) makes the database reject shipping rows that point to users who don't exist. It also lets you join the tables. The `relationship` lets you write `user.shipping` instead of doing that join yourself.
>
> **Why use an ORM?** You work with Python objects instead of SQL strings. Queries are parameterized, which guards against SQL injection. You can switch databases (SQLite in development, PostgreSQL in production) by changing the URI. **The cost:** the generated SQL can be inefficient, for example "N+1" query patterns, so you still need to know SQL.
>
> **Passwords:** the course's sample data stores passwords as given (Lesson 1.5's JSON shows `"password": "latte123"`). Real apps must store only a slow, salted hash, such as `werkzeug.security.generate_password_hash` or bcrypt/argon2. Check passwords with `check_password_hash`.

### What the practice questions checked

- How a Flask app reads data submitted from an HTML form (tutor warm-up).
- How to define a table using SQLAlchemy (tutor review).

---

## Lesson 1.5: REST API

Lesson goals:

- Identify the six principles of REST.
- Analyze the code required to decouple the back end from the front end.
- Apply RESTful principles to a web app's back end.

### Why decouple the front end and back end

Sales are booming, and Wholly Roasters needs to grow both the app and the dev team. At this point the app has no clear split: `app.py` handles incoming requests, queries the database, _and_ delivers the front-end templates. "As apps and teams grow, it's common to decouple the back end from the front end." Here that means delivering the back end as an **API** for the front end to consume.

The course summary says decoupling lets dev teams:

- **Hire specialized engineers.** "It's easier to find a front-end developer or a back-end developer than it is to find a developer who's skilled at both."
- **Split into two smaller teams.** This "makes for more efficient meetings and smaller, leaner teams. It's also the industry standard."
- **Optimize the front and back ends separately.** "If the back end exposes an API to the front end, as long as the data being passed between them doesn't change, either end can be changed or scaled without risk."
- **Mix and match frameworks and libraries.**

Wrong answers in the practice: requiring full-stack hires, keeping one large team, scaling both ends together "to avoid dependency errors," and requiring compatible frameworks on both sides.

### REST and its principles

**Representational State Transfer (REST)**: "A set of six key principles that standardize how servers should make data available and how that data should be transferred to a client."

The lesson text calls them "five key principles," and the lesson goal says "six." The sixth appears only in one slide image, marked optional. Learn all six:

1. **Client-server architecture**: "The front end and back end are separate."
2. **Uniform interface**: "A logical and standard way of fetching back-end resources that's the same no matter how the front end is configured."
3. **Stateless**: "The server shouldn't store data or remember client sessions." The lesson adds: "Each request leaves the server unchanged."
4. **Cacheable / Caching**: "A process that allows a web browser to temporarily store files on the user's hard drive to reduce the number of interactions between the client and the server."
5. **Layered system**: "It should be possible to deploy the back end across several layers of servers without impacting the front end."
6. **Executable code (optional)**

#### Uniform interface: REST is flexible

The principle "doesn't specify a technology or pattern for the interface." Quantic's explanation: "REST isn't particularly prescriptive and these five principles can be interpreted in many ways. Its relative flexibility makes REST one of the most popular API architectures." By contrast, "other API architectures like SOAP are more rigidly prescriptive."

In the Wholly Roasters app, the uniform interface is **JSON objects**. It is not Python dictionaries, HTML templates, or JS scripts.

#### Stateless: benefits and challenges

| Statement                                                                                                  | Benefit or challenge | Quantic's reasoning                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The server doesn't have to allocate storage for tracking client sessions.                                  | Benefit              | "The client is in charge of maintaining its own session data, including user input, preferences, and movement on the website." This saves memory and eliminates session-expiration issues. |
| Each client request must contain information related to its session.                                       | Challenge            | "This extra information can inflate the size of a request and require more time for the server to process."                                                                                |
| Because requests leave server data unchanged, the back end can be scaled across multiple server instances. | Benefit              | Decoupling plus statelessness improves scalability.                                                                                                                                        |

#### Caching

Browsers typically cache HTML files, JavaScript files, and images. Because the files are stored locally, caching **speeds up performance on the client side**. Because it results in fewer requests, caching **improves server scalability**: "The fewer requests a server receives, the more clients it can handle."

Two wrong answers to avoid:

- Caching does _not_ slow the client down. The stored data is tiny, and having files close by more than makes up for it.
- Caching does _not_ increase server load. It does the opposite.

How are files cached? "The web browser stores them locally," not "the web server stores them in the database."

#### Layered system

"Layering allows devs to add **proxies** for extra security and add **load balancers** to distribute requests among multiple servers." To make a back end layered, "put other servers or devices in front of the web server." Reworking your file structure doesn't do it. Quantic notes that adding load balancers or proxies "is part of the deployment phase."

> **Beyond the course:** REST comes from Roy Fielding's 2000 doctoral dissertation (Chapter 5). There, the principles are architectural **constraints**:
>
> - **Uniform interface** has four parts: resources identified by URIs, manipulation of resources through representations, self-descriptive messages, and hypermedia as the engine of application state (HATEOAS). The JSON format is just the representation. The URL scheme (`/users/35`) and consistent use of HTTP methods and status codes matter just as much.
> - **Stateless** in Fielding's sense means the server keeps no _session/conversation_ state between requests. Every request carries everything needed to understand it, such as an auth token. The server still stores _resource_ state: the database changes when you `POST` a new user. "Each request leaves the server unchanged" really means each request leaves the server with no memory of _the client's session_.
> - **Cacheable** means responses must label themselves as cacheable or not (in HTTP: `Cache-Control`, `ETag`). Caches can sit in the browser, a proxy, or a CDN, not only on the user's disk.
> - The sixth constraint, which Quantic calls "Executable code," is Fielding's **code on demand**: the server can send code (such as JavaScript) for the client to run. It's the only optional constraint.

### CRUD

**CRUD** "stands for Create, Read, Update, and Delete: four basic operations that roughly describe HTTP communication between the front end and back end."

Quantic's mapping (with the quiz blanks filled):

| CRUD   | HTTP                   |
| ------ | ---------------------- |
| Create | `PUT`, `POST`          |
| Read   | `GET`                  |
| Update | `PUT`, `POST`, `PATCH` |
| Delete | `DELETE`               |

Common mistakes from the feedback:

- `GET` doesn't map to Create. "`GET` doesn't create new resources; it just returns resources that already exist."
- Delete maps only to `DELETE`. "Did the comma fake you out? `DELETE` is the only HTTP method that maps to 'Delete.'"
- "Not all HTTP methods fit perfectly in this model."

> **Beyond the course:** The conventional REST mapping is: `POST /users` creates, `GET /users` or `/users/35` reads, `PUT /users/35` replaces, `PATCH /users/35` partially updates, and `DELETE /users/35` deletes. `PUT` counts as Create when the _client_ chooses the resource's URL. Two related properties:
>
> - **Safe** methods (`GET`, `HEAD`) don't change server state.
> - **Idempotent** methods (`GET`, `PUT`, `DELETE`) have the same effect whether you send them once or many times. `POST` is neither safe nor idempotent, which is why browsers warn before resubmitting a form.

### JSON as the uniform interface

Decoupling means "we should no longer return HTML templates from the server." Instead, `app.py` returns data in a standard format the front end can interpret. That standard format is the uniform interface.

**JavaScript Object Notation (JSON)**: "A lightweight and easy-to-implement format for storing and transporting data. Like a Python dictionary, a JSON object stores data in key-value pairs."

```json
{
  "id": 35,
  "username": "CoffeeMyHeart",
  "password": "latte123"
}
```

The slide's original example has a typo, `"password:` with a missing closing quote. The version above is fixed. The app still follows HTTP, but request and response _contents_ are now solely JSON:

- A `GET` request for a page gets back a JSON object containing all the information needed to populate that page.
- A `POST` request carries a JSON object for the server to put in the database.

### `get_json()` and `jsonify()`

- "`get_json()` is a Flask method that extracts the JSON from a request object." Use it to handle _incoming_ data: it "will turn the client request into code you can use."
- "`jsonify()` is a Flask function that can turn Python code into a JSON response object." Use it for _outgoing_ data.

Common mistake: using `jsonify()` on an incoming request. The incoming HTTP body isn't Python. It's JSON that needs parsing.

### Refactoring `/register`

Comparing the new `/register` code with the old version shows four changes:

- **The new route only handles `POST` requests.** "Since we're not returning HTML from the back end, we no longer need to handle the `GET` request by returning the template."
- **All `form`-related statements are replaced with JSON**, for example `form.data['uname']` → `json_data['uname']`.
- **It returns a JSON object instead of `render_template()`.** Part of decoupling is removing front-end code like HTML templates from the back end.
- **The `import` statement adds `jsonify`.** You don't import `get_json` because "it's a built-in method of the request object."

The duplicate-username check is still there, in the line starting with `user_match`.

> **Beyond the course:** A route consistent with what the lesson describes. This is a reconstruction, not Quantic's file:
>
> ```python
> from flask import Flask, request, jsonify
>
> @app.route("/register", methods=["POST"])
> def register():
>     json_data = request.get_json()
>     uname = json_data["uname"]
>     pword = json_data["pword"]
>
>     user_match = User.query.filter_by(username=uname).first()
>     if user_match:
>         return jsonify({"Message": "That username is taken."}), 409
>
>     db.session.add(User(username=uname, password=generate_password_hash(pword)))
>     db.session.commit()
>     return jsonify({"Message": "A new user was created!"}), 201
> ```
>
> Returning a tuple `(body, status)` sets the HTTP status code. `201 Created` and `409 Conflict` are more expressive than always returning `200`. Since Flask 1.1, a route can also return a plain `dict`, which Flask converts to JSON automatically. `jsonify` is still needed for lists and other top-level values in older code.

Now navigate to `/register` in a browser. You'll see **a "Method Not Allowed" error** because **the `GET` method was deleted from the `/register` route**. A browser address bar always sends `GET`. The cause isn't a deleted `POST` method, a switch from `form` to JSON, or the `jsonify` import. `POST` still works, but you need a way to test it without a front end.

### Testing with Postman

**Postman**: "A popular online tool that simulates front-end HTTP requests to aid back-end testing." The course uses the desktop app; you can skip creating an account.

Testing `POST /register`:

1. Run the app and enter `http://127.0.0.1:5000/register` in Postman's address bar.
2. Change the method from `GET` to `POST`.
3. Open **Body**, select **raw**, and change the format dropdown from Text to **JSON**.
4. Enter the body:

   ```json
   {
     "uname": "JavaStar",
     "pword": "roasted"
   }
   ```

5. Send. The expected response is `{"Message": "A new user was created!"}`. Confirm in the database that the user was added.

What other outcomes mean:

- **Echoed input:** check the logic that returns a message.
- **An HTML file:** the code is still delivering HTML.
- **An error:** probably a syntax issue.

> **Beyond the course:** The same test with `curl`:
>
> ```bash
> curl -X POST http://127.0.0.1:5000/register \
>      -H "Content-Type: application/json" \
>      -d '{"uname": "JavaStar", "pword": "roasted"}'
> ```
>
> The `Content-Type: application/json` header matters. Without it, `request.get_json()` fails (by default Flask returns `415 Unsupported Media Type` in recent versions). Postman sets this header for you when you choose raw → JSON.

### Refactoring `/admin`

`/admin` returns one JSON object containing two lists of database records, one per table. Each record is a dictionary keyed by database attribute:

```python
@app.route("/admin", methods=["GET"])
def admin():
    db_users = User.query.all()
    db_shippers = ShippingInfo.query.all()

    users = []
    for db_user in db_users:
        users.append({
            "username": db_user.username,
            "id": db_user.id
        })

    shippers = []
    for db_shipper in db_shippers:
        shippers.append({
            "full_name": db_shipper.full_name,
            "address": db_shipper.address,
            "user_id": db_shipper.user_id
        })

    return jsonify({
        "users": users,
        "shippers": shippers
    })
```

Mistakes the feedback flags:

- `users.append([` builds a list of lists. You want a list of **dictionaries**.
- Use `"username": db_user.username`, not the whole object (`db_user`).
- Keys come first: `"id": db_user.id`, not `db_user.id: "id"`.
- `full_name` belongs to `db_shipper`, not `db_user`. Check which table the loop iterates over.
- Use attribute access, `db_shipper.address`, not `db_shipper[address]`.
- Include `user_id`, not `ship_id`: `user_id` is what lets the front end link usernames to full names and addresses.
- Use `jsonify`, not `get_json`, because Python is being turned _into_ JSON.

The result is "a dictionary of lists of dictionaries." To test it in Postman, rerun the app, set the method to `GET`, set the URL to `http://127.0.0.1:5000/admin`, and leave the body blank.

> **Beyond the course:** Leaving the password hash out of `/admin` output is deliberate and good practice. API responses should expose only the fields clients need. Real admin endpoints also need authentication and authorization; as written, anyone can read every user's address.

### How the app now meets REST

- **Client-server:** "The back end is isolated from the front end," rather than the back end rendering the front end.
- **Uniform interface:** JSON objects.
- **Separation:** the front end should _not_ be able to affect the code in `app.py`.
- **Caching:** the web browser stores files locally.
- **Layered system:** you'd put other servers or devices (load balancers, proxies) in front of the web server.

### What the practice questions checked

- The staffing, team, optimization, and tech-stack effects of decoupling.
- That the uniform interface doesn't specify a technology, in contrast with SOAP.
- Classifying statelessness effects as benefits or challenges.
- Caching's effects on client performance and server scalability.
- The CRUD → HTTP mapping, especially `POST` for Create, `GET` for Read, and `DELETE` alone for Delete.
- Choosing `get_json()` for incoming data and `jsonify()` for outgoing data.
- Spotting the differences in the refactored `/register` route, and why the browser shows "Method Not Allowed."
- The Postman workflow for `POST` with a raw JSON body, and the expected success message.
- Building the `/admin` JSON response correctly.
- Mapping each REST principle onto the finished back end.
- What a stateless REST API means (tutor review).

---

## Lesson 1.6: Integrating ReactJS

Lesson goals:

- Examine the front-end code that integrates with the API.
- Explain how to send GET and POST requests in React.
- Define hooks, promises, and handlers.

### What the front end needs from the API

The back end is a RESTful API that returns JSON:

- `GET /admin` returns "a JSON dictionary with data from the database."
- `POST /register` updates the database with new user information and returns a success message.

The front end, built by Hazel, has to make those requests and use the response data.

### Running the decoupled app

The downloaded project has two folders, _Flask-backend_ and _reactjs-client_. The cleaned-up back end now handles **CORS**, which "is important in a decoupled client-server architecture." The course says it covers CORS in a later course.

```bash
# In Flask-backend, after creating and activating the venv:
pip install -r requirements.txt
flask run

# In a second terminal, in reactjs-client:
npm install
npm run start
```

`npm run start` opens a browser window at `localhost:3000`, showing the Wholly Roasters site with Home, About, Shop, Register, and Admin links.

> **Beyond the course:** Why CORS comes up here: the React dev server runs at `http://localhost:3000` and the API at `http://127.0.0.1:5000`. Different ports mean different **origins**. Browsers block JavaScript from reading cross-origin responses unless the server opts in with headers such as `Access-Control-Allow-Origin: http://localhost:3000`. In Flask this is usually done with the `flask-cors` extension (`CORS(app)`), likely one of the packages in `requirements.txt`. CORS is enforced by browsers only, which is why Postman never ran into it.

**ReactJS**: "A commonly-used, open-source JavaScript library." Here it's used to make API calls from the front end.

### Sending `GET` requests with `axios`

React is component-based, so the request logic lives in its own file, `src/services/api-service.js`. Requests use the **`axios`** library, "a library for making HTTP requests." The standard `GET` syntax is:

```javascript
axios.get("<URL>");
```

In the app, the root URL is stored in a variable called `API_URL`, and `/admin` is appended to it.

Distractors in the practice:

- `get.axios()`: backwards. `get()` is an `axios` method.
- `getAdmin()`: the app's _own_ wrapper function, not the standard syntax.
- `axios.post(...)`: that's the `POST` request.

To use `getAdmin()` in `Admin.js`, two lines are needed:

- `export default ApiService` in `api-service.js`. The `export` keyword makes the file's contents available outside it.
- `import ApiService from "../services/api-service"` in `Admin.js`.

`import React, { useState, useEffect } from "react";` doesn't do this; it imports two functions from the `react` package.

> **Beyond the course:** A service module consistent with the lesson's description. This is a reconstruction:
>
> ```javascript
> // src/services/api-service.js
> import axios from "axios";
>
> const API_URL = "http://127.0.0.1:5000";
>
> const getAdmin = () => axios.get(API_URL + "/admin");
>
> const register = (uname, pword) => axios.post(API_URL + "/register", { uname, pword });
>
> const ApiService = { getAdmin, register };
> export default ApiService;
> ```

### React hooks

**React hooks**: "Functions that provide state and other features without requiring the creation of a class." The slides also describe them as hooks that "let us add state and other features to our component functions." Two common hooks:

- **`useState`** "prepares a state to store API data."
- **`useEffect`** "manages the request for data from the API."

So when you request data, you must also prepare a **state** (not a database) to store it in when it arrives.

#### `useState`

From the React docs, as the lesson presents them:

- `useState` returns **the current value of the state** and **a function that lets you update the state**.
- Its argument is **the initial state**.
- Between component re-renders, the state is **preserved**, but it resets if the page is reloaded. "We can think of the state as being a variable that stores data."

In `Admin.js`:

```javascript
const [data, setData] = useState({ shippers: [], users: [] });
```

The initial value matches the shape of the `/admin` JSON. To update it, call `setData`, not `data.setData`.

#### `useEffect`

"`useEffect` manages operations that can't be performed during the rendering of the web page, such as fetching data." Here it manages the call to `getAdmin()`. The syntax uses arrow functions (`() => { ... }`).

### Promises and handlers

Because the server may take time to respond, the values aren't available right away. Instead, the call returns an object called a **promise**.

- **Promise**: "A JavaScript object which stands in for pending values."
- An asynchronous method returns "a promise to provide a value in the future."
- A promise is in one of three states:
  - **pending**: nothing has been returned from the server yet;
  - **fulfilled**: data has been retrieved successfully;
  - **rejected**: the HTTP request returned an error.
  - "Cancelled" isn't a promise state.
- When a promise is fulfilled or rejected, "the corresponding handler is called."

**Handlers**: "Methods of a promise object that execute code when the promise's status changes from pending to fulfilled or rejected."

The complete effect in `Admin.js`:

```javascript
useEffect(() => {
  ApiService.getAdmin()
    .then((response) => {
      setData(response.data);
    })
    .catch((error) => console.error(error));
}, []);
```

The slide writes `UserService.getAdmin()`, but the imported module is `ApiService`.

- **`.then()`** handles the fulfilled case. It names the API result `response` and calls `setData(response.data)` to assign the response data to the `data` state. This is why `useState()` must come before `useEffect()`: the data needs somewhere to go.
- **`.catch()`** handles the rejected case by logging the error to the console.
- **`.finally()`** is for code that should run either way.
- `.then()` _can_ handle both cases. It optionally takes two callbacks, the first for fulfillment and the second for rejection, as an alternative to `.then()` + `.catch()`.

`Admin.js` defines an `Admin()` function for export. `App.js` calls it when users navigate to `/admin`. It makes the API call, stores the data, and returns the HTML for the browser to display.

> **Beyond the course:** A few details the lesson leaves out:
>
> - **The empty dependency array `[]`** tells React to run the effect only once, after the first render. Without it, the effect runs after every render, and since `setData` triggers a re-render, you'd get an infinite fetch loop.
> - **`response.data`**: axios wraps the HTTP response in an object. The parsed JSON body is in `.data`, alongside `.status`, `.headers`, and so on.
> - **async/await** is equivalent syntax for promises:
>
>   ```javascript
>   useEffect(() => {
>     const load = async () => {
>       try {
>         const response = await ApiService.getAdmin();
>         setData(response.data);
>       } catch (error) {
>         console.error(error);
>       }
>     };
>     load();
>   }, []);
>   ```
>
>   The effect callback itself can't be `async`, because React expects it to return nothing or a cleanup function, not a promise.
>
> - **Rendering the data:** use `data.users.map(u => <li key={u.id}>{u.username}</li>)`. Join shippers to users through `user_id`, which is why `/admin` included it.

### Sending `POST` requests

`register()` in `api-service.js` sends "a `POST` request with a username and password in dictionary form," which is exactly what the API expects. "`axios` takes care of turning the JavaScript code into a JSON object that the API can consume."

In `Register.js`:

- `useState` creates places to store values (form inputs, message, message color). It doesn't manage the data fetch.
- There's no `useEffect`. The function that calls the server is **`register()`**, imported from `api-service.js`. "You typically use `useEffect` if you want to call code every time the page renders." Registration should call the API only when the Submit button is clicked.
- On success, the API returns a success message. Quantic's answer calls it "a JSON string."
- The message becomes a usable value with `setMessage(response.data.Message)`. That value goes into the HTML that renders when `App.js` calls `Register()`. `setMessageColor("error")` only controls the message's color.
- `.then()` here handles both the success and error cases through its two callbacks.

> **Beyond the course:** A sketch of the submit handler:
>
> ```javascript
> const handleSubmit = (e) => {
>   e.preventDefault(); // stop the browser's default form POST
>   ApiService.register(uname, pword).then(
>     (response) => {
>       setMessage(response.data.Message);
>       setMessageColor("success");
>     },
>     (error) => {
>       setMessage("Registration failed.");
>       setMessageColor("error");
>     },
>   );
> };
> ```

### Review points from the lesson's final check

- "In React, code for rendering and API calls is always written in the same file": **false**. React splits code into multiple files called components.
- "`axios` can create and send HTTP requests": **true**.
- "Hooks can only be used in React components": **false** per Quantic ("Hooks let us manipulate state without writing classes"). See "Where Quantic differs" below.
- "`useEffect` requests data from the API; `useState` creates a state to store API data": **true**. But requesting data doesn't _require_ `useEffect`, as `Register.js` shows.

Matching definitions from the lesson:

| Term        | Definition                                                       |
| ----------- | ---------------------------------------------------------------- |
| `axios`     | a library for making HTTP requests                               |
| React hooks | functions that add state and side effects to component functions |
| `useState`  | creates a piece of state and a function to update it             |
| `useEffect` | runs code after render, like fetching data or updating the DOM   |
| promise     | an object that stands in for a pending value                     |
| handlers    | methods that execute code depending on certain conditions        |

### What the practice questions checked

- What `GET /admin` and `POST /register` return.
- Standard `axios.get()` syntax and how `export`/`import` share `ApiService`.
- `useState`'s return values, argument, and persistence; the initial value `{shippers: [], users: []}`; using `setData`.
- Promise states, and that settling a promise calls the matching handler.
- `.then()` vs. `.catch()` vs. `.finally()`.
- Why `Register.js` uses `register()` on submit instead of `useEffect`, and how `setMessage(response.data.Message)` stores the result.
- How `Admin.js` fetches data and updates state (tutor review).

---

## Lesson 1.7: Deployment

Lesson goals:

- Evaluate the deployment options for a modern web app.
- Examine the role of content delivery networks in web infrastructure.

### Scenario

Jakob maintains Wholly Roasters' machines, including its in-house data center. The servers are old and failing as demand surges, so the company needs a more flexible deployment solution.

### On-premises vs. cloud

Industry has moved from on-premises servers to cloud hosting for three reasons:

- **On-premises hosting requires in-house expertise.** At least one employee must build and maintain servers, and someone must set up network devices, configure networks, and ensure security.
- **On-premises servers are less scalable.** "You can't just buy a portion of a server if that's all you need."
- **Maintaining servers and facilities is expensive.** This includes redundancy for failing components, cooling, and planning for emergency outages.

Cloud deployment does **not** give you more control. You're "still running your services on someone else's infrastructure." Avoiding reliance on vendor systems and security is a reason to _stay_ on-premises.

### The four cloud service models

In each model, the cloud service provider (CSP) takes on a different share of the work:

| Model    | CSP provides                                        | Customer provides                                                                  | Fit for Wholly Roasters                                           |
| -------- | --------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **IaaS** | Maintains the hardware and handles some security    | Provisions VMs and configures them with an OS, supporting software, and their apps | Most like what Jakob already does on-premises; most hands-on      |
| **PaaS** | Maintains the hardware, OS, and supporting software | The code specific to their app                                                     | Feasible: just configure the app code on the CSP's platform       |
| **SaaS** | Runs the entire app                                 | Just data and configuration                                                        | Poor fit: the app has custom behaviors, so off-the-shelf won't do |
| **FaaS** | Maintains the hardware, OS, and supporting software | App code split into discrete functions that run on demand                          | Technically possible, but would mean rewriting all the code       |

### IaaS: one VM or several?

| Priority                                                 | Choice       | Why                                                                                    |
| -------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------- |
| Keep costs low                                           | Single VM    | Usually cheaper than the same capacity split across several VMs                        |
| Demand doubling in two months, quadrupling within a year | Multiple VMs | Front end, back end, and database on separate servers can each be optimized and scaled |
| Reliability; no single point of failure                  | Multiple VMs | One VM _is_ a single point of failure                                                  |
| Keep everything simple                                   | Single VM    | Fewer moving parts                                                                     |

A single VM's benefits are **low cost** and **simplicity**. Scalability isn't one of them, and "offers a single point of failure" is true but isn't a benefit.

### Choosing web server software

**For the back end**, the framework often suggests a web server. For example, an ASP.NET app is best served by Microsoft's IIS. For a Flask app on Linux, where Jakob values simplicity and easy configuration, the answer is **Gunicorn**:

- Unless you have a specific need that another option meets, Gunicorn is the best choice.
- **mod_wsgi** is more complex to manage and set up, and it's limited to Apache, so it's less flexible.
- **uWSGI** is more complex than Jakob needs.

**For the front end**, which is now completely static, the web server choice is decoupled from the framework that built it. It just needs to support **HTTPS**. Open-source options:

| Server     | Key feature                                                |
| ---------- | ---------------------------------------------------------- |
| **Apache** | The most popular web server; offers many add-on modules    |
| **Nginx**  | Performs well with heavy traffic; used by many large sites |
| **Tomcat** | Usually used for Java apps in large-scale enterprises      |

> **Beyond the course:** **WSGI** (Web Server Gateway Interface, PEP 3333) is the standard interface between Python web apps and servers. Flask's `flask run` server (Werkzeug) is for development only. In production, you run something like `gunicorn -w 4 app:app`: four worker processes, each importing `app` from `app.py`. Usually Nginx sits in front as a reverse proxy. It terminates HTTPS, serves static files, and forwards API requests to Gunicorn. That's REST's **layered system** in practice.

### PaaS: convenience, then lock-in

Configuring IaaS turns out to be more than Jakob can handle, so PaaS looks better despite costing more. Besides providing and maintaining the web server, "PaaS offerings usually include automated scaling and built-in security (HTTPS included)."

The catch: "Once you're locked into a vendor, it can be hard to change down the line, so it's important to carefully research all the options before selecting one." Hard switching is the reason to research carefully. It's _not_ that PaaS options often lack built-in security or autoscaling.

Research questions from the lesson:

- Does Google App Engine's Python runtime support Flask? **Yes.**
- Is "AWS's MongoDB" a good choice for a SQLite database? **No.** MongoDB is a NoSQL database, so Jakob would have to rearchitect his database.
- Which Azure service fits containers with automatic scaling? **Azure Kubernetes Service (AKS)**, not Azure Container Instances.

### Containers

"Containers are isolated environments that hold **the program code**." They don't hold the OS. Because they're small and include all the packages and libraries they need, containers **are quick to start up** and **easy to move**: "So no vendor lock-in!" You can move them to any server or VM with a compatible OS.

Their challenges:

- Many containers working together can be hard to keep **in sync**. CSPs offer automated management systems for starting, stopping, and maintaining them.
- You still have to select and configure the **supporting software**.

The biggest container challenge is **syncing them**, not slow startup or portability.

Should each part of the app go in containers?

| Component               | Verdict        | Reason                                                                                                                                                                   |
| ----------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Static front end        | Use containers | No risk of containers falling out of sync. A CDN is another option.                                                                                                      |
| Stateless REST back end | Use containers | "Having a stateless back end makes it easier to scale to multiple instances." Still consider whether splitting the back end into several containers complicates syncing. |
| Relational database     | Think twice    | Relational databases are "notoriously tricky to scale horizontally." Database scaling is usually handled by the database engine, managing clusters of machines.          |

> **Beyond the course:** A container shares the host's OS **kernel** but packages its own user-space files, libraries, and app. That's why it starts in seconds while a VM boots a full OS. A container _image_ does include a base OS user-space layer (for example `python:3.11-slim`), which is a nuance behind Quantic's "program code, not the OS" answer. A minimal Dockerfile for the Flask API:
>
> ```dockerfile
> FROM python:3.11-slim
> WORKDIR /app
> COPY requirements.txt .
> RUN pip install -r requirements.txt
> COPY . .
> CMD ["gunicorn", "-b", "0.0.0.0:8000", "app:app"]
> ```
>
> Kubernetes (AKS, EKS, GKE) is the "automated management system" the lesson mentions. It restarts failed containers, scales replicas, and routes traffic. Note also that SQLite is a file embedded in the app process, not a database server. Moving to cloud hosting with several back-end instances usually means migrating to a server database such as PostgreSQL or MySQL, often a managed one like Amazon RDS or Cloud SQL.

### Content delivery networks

**Content delivery network (CDN)**: "A PaaS solution for deploying a static front end, which replicates content across a geographically distributed network using caching."

How it works:

1. You put your content on an **origin server**.
2. When a user requests the content, the CDN checks for a cached copy close to them. If there is one, that's the copy they get.
3. If not, the CDN caches a copy close to the user for future requests.

Benefits:

- **Reduced latency**, because data is close to the user.
- **Improved fault tolerance**, because there are multiple copies.
- _Not_ better back-end performance: "CDNs only traffic in static content."

CDNs are best suited to **serving static content**, not hosting dynamic content.

### The hybrid plan

"A hybrid approach is usually best." Wholly Roasters' final plan:

| Component | Requirement                                                                              | Hosting        |
| --------- | ---------------------------------------------------------------------------------------- | -------------- |
| Back end  | A REST API with a stateless server; needs to be scalable and portable                    | **Containers** |
| Front end | Static; should load as quickly as possible for every user, regardless of location        | **CDN**        |
| Database  | Jakob wants as much control as possible over the data engine and database infrastructure | **VM**         |

> **Beyond the course:** The decoupled React front end is a natural CDN fit because `npm run build` turns it into plain HTML, JS, and CSS files. Typical setups put those files in object storage (S3, Azure Blob, Google Cloud Storage) behind a CDN (CloudFront, Azure Front Door, Cloud CDN, Cloudflare), or use a static-hosting platform. Give built assets content-hashed filenames (for example `main.3f9a.js`) so they can be cached indefinitely. Once the front end and API are on different domains, the CORS configuration from Lesson 1.6 must name the production front-end origin.

### What the practice questions checked

- Why industry moved away from on-premises hosting.
- Telling IaaS, PaaS, SaaS, and FaaS apart from descriptions of who maintains what.
- Choosing a single VM vs. multiple VMs from stated priorities.
- Gunicorn for a Flask back end on Linux; Apache vs. Nginx vs. Tomcat.
- Vendor lock-in as the reason to research PaaS options carefully; App Engine/Flask, MongoDB vs. SQLite, AKS vs. ACI.
- What containers hold, their benefits, and their main challenge (syncing).
- Containers for the front end and back end, and caution for the database.
- How a CDN works and its benefits (latency, fault tolerance); CDNs are for static content.
- Mapping back end → containers, front end → CDN, database → VM.
- The role of a CDN (tutor review).

---

## Glossary

- **Application server**: A server that handles HTTP requests and responses, and also provides business logic to the client.
- **Architecture**: The structure that defines how a web app's code and components should interact.
- **axios**: A library for making HTTP requests from the front end (`axios.get()`, `axios.post()`).
- **Caching**: A process that allows a web browser to temporarily store files on the user's hard drive to reduce the number of interactions between the client and the server. REST principle 4, "Cacheable."
- **Client-server architecture**: REST principle 1. The front end and back end are separate.
- **Containers**: Isolated environments that hold the program code with all the packages and libraries it needs. They start quickly and move easily, but many containers are hard to keep in sync.
- **Content delivery network (CDN)**: A PaaS solution for deploying a static front end, which replicates content across a geographically distributed network using caching.
- **Controller**: In MVC, handles HTTP requests (including returning HTTP responses) and acts as a broker between the Model and the View.
- **Cross-Site Request Forgery (CSRF)**: A common attack in which a fake form mimics a `POST` request and tricks the server into giving the attacker access to private data.
- **CRUD**: Create, Read, Update, and Delete: four basic operations that roughly describe HTTP communication between the front end and back end.
- **CSRF token**: A long string of random characters generated by a server and attached to a form. If a `POST` request contains the token, the server can validate the request.
- **Error handling**: Checks that data inputs meet certain requirements and notifies the user when any of those requirements aren't met.
- **FaaS**: Cloud model in which the CSP maintains the hardware, OS, and supporting software, and the customer's app code is broken into discrete functions that run on demand.
- **Flask**: A Python-based microframework that's relatively simple and lightweight.
- **Frameworks**: Packaged tools and techniques that aid in the creation of web apps.
- **`get_json()`**: A Flask method that extracts the JSON from a request object.
- **Handlers**: Methods of a promise object that execute code when the promise's status changes from pending to fulfilled or rejected (`.then()`, `.catch()`, `.finally()`).
- **IaaS**: Cloud model in which the CSP maintains the hardware and handles some security, and the customer provisions VMs and configures them with an OS, supporting software, and apps.
- **JavaScript Object Notation (JSON)**: A lightweight and easy-to-implement format for storing and transporting data. Like a Python dictionary, it stores data in key-value pairs.
- **Jinja2**: Software that Flask applications use to customize certain parts of their HTML templates.
- **`jsonify()`**: A Flask function that can turn Python code into a JSON response object.
- **Layered system**: REST principle 5. It should be possible to deploy the back end across several layers of servers (such as proxies and load balancers) without impacting the front end.
- **Model**: In MVC, the component that communicates with the database.
- **Model-View-Controller (MVC)**: A common architecture pattern that separates a web app's user interface from its business logic.
- **Object-relational mapping (ORM)**: Provides an object-based framework on top of the database. It lets developers call methods on database tables and records.
- **PaaS**: Cloud model in which the CSP maintains the hardware, OS, and supporting software, and the customer provides the code specific to their app. Usually includes automated scaling and built-in security, including HTTPS.
- **Postman**: A popular online tool that simulates front-end HTTP requests to aid back-end testing.
- **Promise**: A JavaScript object which stands in for pending values. Its states are pending, fulfilled, and rejected.
- **React hooks**: Functions that provide state and other features without requiring the creation of a class.
- **ReactJS**: A commonly-used, open-source JavaScript library.
- **Representational State Transfer (REST)**: A set of six key principles that standardize how servers should make data available and how that data should be transferred to a client. The six are client-server architecture, uniform interface, stateless, cacheable, layered system, and executable code (optional).
- **Request object**: A format for storing code from a client request that can be accessed on the back end via attributes.
- **SaaS**: Cloud model in which the CSP runs the entire app and the customer just provides data and configuration.
- **Stateless**: REST principle 3. The server doesn't store data or remember client sessions; each request leaves the server unchanged.
- **Static assets**: In Flask, CSS files, JS files, and images, stored in the `static` folder.
- **Templates**: In Flask, HTML files, stored in the `templates` folder.
- **Uniform interface**: REST principle 2. A logical and standard way of fetching back-end resources that's the same no matter how the front end is configured. In the course app, it's JSON objects.
- **`useEffect`**: The hook that manages the request for data from the API. It runs code after render, such as fetching data or updating the DOM.
- **`useState`**: The hook that prepares a state to store API data. It returns the current state and a function to update it, and takes the initial state as its argument.
- **View**: In MVC, the component that builds the user interface.
- **Virtual environment**: A simulated environment that runs in isolation from the rest of a machine.
- **WTForms**: A library that provides tools for building and maintaining secure web forms.

---

## Where Quantic differs from other sources

- **How many REST principles.** The course summary and lesson goals say "six," the lesson text says "five," and one slide lists six with "6. Executable code (optional)." Fielding's dissertation defines six constraints, the sixth being the optional **code on demand**. For the exam, know Quantic's five main principles and that a sixth, optional "executable code" principle exists.
- **"Stateless" means no session state, not no data.** Quantic says the server "shouldn't store data" and that "each request leaves the server unchanged." In standard REST, statelessness means the server keeps no _client session context_ between requests. The server still stores and changes _resource_ state; the course's own `POST /register` adds rows to the database.
- **Uniform interface means more than "JSON."** Quantic identifies the uniform interface with returning JSON objects. Fielding's uniform interface covers resource identification by URI, manipulation through representations, self-descriptive messages, and hypermedia (HATEOAS). JSON is only the representation format.
- **Caching is wider than the browser.** Quantic defines caching as the browser storing files on the user's hard drive. REST's "cacheable" constraint means responses must declare whether they can be cached. Caches can be browsers, proxies, gateways, or CDNs, as Lesson 1.7 itself shows.
- **CSRF mechanics.** Quantic says the fake form "tricks the server into giving the attacker access to private data." In the standard account (OWASP), the attacker gets a logged-in victim's browser to send a state-changing request with the victim's cookies. The attacker usually _can't_ read the response. The harm is the action performed (changing an email address, placing an order), not direct data theft.
- **CRUD mapping.** Quantic maps Create to `PUT, POST` and Update to `PUT, POST, PATCH`. The more common convention is `POST` = Create, `PUT`/`PATCH` = Update. `PUT` creates only when the client chooses the resource URL.
- **"Hooks can only be used in React components" is marked false.** React's Rules of Hooks say hooks may only be called from React function components or custom hooks. The fact Quantic is after is that hooks don't require _class_ components.
- **What returns a promise.** Slide 10 says that when we call `useEffect`, "it returns an object called a promise." In fact, `ApiService.getAdmin()` (that is, `axios.get`) returns the promise. `useEffect` returns nothing, and its callback may return only a cleanup function.
- **"MVC View" vs. Flask "view function."** Quantic's View is the part that builds the UI (templates). Flask's docs call route functions "view functions," and those play the Controller role in Quantic's MVC.
- **The register response: JSON string or JSON object?** Quantic's Lesson 1.6 answer says a successful registration returns "a JSON string." The response shown in Lesson 1.5 is the JSON object `{"Message": "A new user was created!"}`, and the front end reads `response.data.Message`. The _message_ is a string inside a JSON object.
- **Request object wording.** Quantic calls it a format for storing "code" from a client request. It stores the request's _data_: method, headers, form fields, query args, and body.
- **Postman as "online tool."** The course uses Postman's desktop app against a local server. Postman also has a web version, but requests to `localhost` need the desktop app or agent.
- **Containers "hold the program code," not the OS.** Containers share the host kernel, but container images usually include a minimal OS user-space layer (base image) along with the code and dependencies.
- **"AWS's MongoDB."** AWS's MongoDB-compatible managed service is Amazon DocumentDB; MongoDB Atlas also runs on AWS. Separately, SQLite is an embedded file database, not something you host on a managed database service. A move to the cloud usually means migrating to PostgreSQL or MySQL.
- **Code typos in course material.** The summary's Flask snippet has an extra `)`. Two code samples use curly quotes. Lesson 1.5's JSON example is missing a quote, and Lesson 1.6 names `UserService` where the module is `ApiService`. Use the corrected versions in this guide.
- **Plaintext passwords in examples.** The sample data stores passwords such as `"latte123"` directly. Production practice is to store only salted, slow hashes.

---

## Further reading

### Flask and Python

- [Python `venv` documentation](https://docs.python.org/3/library/venv.html): the official reference for creating and activating virtual environments.
- [Flask: Deploying to Production](https://flask.palletsprojects.com/en/stable/deploying/): Flask's own guide to why the dev server isn't for production, and the alternatives.
- [Flask: Gunicorn](https://flask.palletsprojects.com/en/stable/deploying/gunicorn/): how to run a Flask app under Gunicorn, the server Lesson 1.7 recommends.
- [Gunicorn](https://gunicorn.org/): the WSGI server's home page and documentation.

### Templating

- [Jinja Template Designer Documentation](https://jinja.palletsprojects.com/en/latest/templates/): the complete reference for `{% block %}`, `{% extends %}`, loops, filters, and autoescaping.

### Forms and security

- [WTForms Crash Course](https://wtforms.readthedocs.io/en/3.0.x/crash_course/): a quick tour of forms, fields, and validators.
- [Flask-WTF CSRF Protection](https://flask-wtf.readthedocs.io/en/latest/csrf/): how Flask-WTF generates and checks CSRF tokens, including for AJAX/JSON requests.
- [OWASP Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html): the industry reference on how CSRF works and every standard defense.
- [OWASP: Cross Site Request Forgery](https://owasp.org/www-community/attacks/csrf): OWASP's description of the attack itself, with examples.

### Databases and ORM

- [Flask-SQLAlchemy Quick Start](https://flask-sqlalchemy.readthedocs.io/en/stable/quickstart/): defining models, creating tables, and querying from Flask.
- [Flask: SQLAlchemy in Flask](https://flask.palletsprojects.com/en/stable/patterns/sqlalchemy/): Flask's pattern guide for different ways to integrate SQLAlchemy.

### REST and HTTP

- [Fielding, Chapter 5: Representational State Transfer](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm): the original definition of REST's constraints. Read it to see what the course simplifies.
- [htmx: REST Explained for Beginners](https://htmx.org/essays/rest-explained/): an accessible essay on what REST originally meant, especially hypermedia.
- [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods): definitions of `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`, including safety and idempotence.
- [MDN: Cache-Control header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control): how servers tell browsers and CDNs what they may cache, and for how long.
- [MDN: Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS): why the decoupled React and Flask app needs CORS headers.

### JavaScript and React

- [MDN: Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise): the reference Lesson 1.6 points to; covers states, `.then`, `.catch`, and `.finally`.
- [React: useState](https://react.dev/reference/react/useState): the official reference for state, updater functions, and common pitfalls.
- [React: useEffect](https://react.dev/reference/react/useEffect): the official reference, including dependency arrays and data fetching.
- [React: State: A Component's Memory](https://react.dev/learn/state-a-components-memory): a conceptual introduction to why components need state.
- [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect): when to avoid `useEffect`, and why event-driven calls like `register()` belong in handlers.
- [axios on npm](https://www.npmjs.com/package/axios): the package page with the full request/response API and examples.

---

_Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 7 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not._
