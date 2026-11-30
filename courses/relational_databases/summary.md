# Relational Databases

## Course overview

Quantic's *Relational Databases* course teaches you to design a relational database, then build, modify, and query it in PostgreSQL. The course lists three learning outcomes:

- Explain the critical role databases play in securing web applications.
- Design, build, and modify a PostgreSQL database.
- Query a relational database using PostgreSQL.

One story runs through the whole course. Three roommates (the "roomies") are building a smart-fridge web app. Asmir writes the front end in HTML, CSS, and JavaScript. Samira writes the server and app logic in Python. Karolin, who is "pretty confident at SQL queries and structuring table relationships," owns the database. Their beagle, Rowdy, also turns up. Every lesson works on the same **Fridge_Database**, which has five tables: `person`, `food`, `inventory`, `recipe`, and `ingredient`.

The course has eight lessons:

| Lesson | Topic | Main skills |
| --- | --- | --- |
| 1.1 | Intro to Databases | Vocabulary, ACID, relational vs. non-relational |
| 1.2 | Designing a Relational Database, Part 1 | Design steps 1–3: mission, data requirements, ER Diagram |
| 1.3 | Designing a Relational Database, Part 2 | Design steps 4–6: relational schema, keys, normalization, checking |
| 1.4 | Building a Database | PostgreSQL/pgAdmin setup, `CREATE TABLE`, constraints, import, primary keys |
| 1.5 | Modifying a Database | Foreign keys, "triggers" (`ON DELETE`/`ON UPDATE`/`ON CONFLICT`), `UPDATE` |
| 1.6 | Queries | `SELECT`, aliases, `WHERE`, operators, `LIKE`, aggregates, `GROUP BY`, `HAVING` |
| 1.7 | Joins and CTEs | Inner/left/right/outer joins, subqueries, common table expressions |
| 1.8 | Formatting Result Sets and Writing Efficient Queries | `ORDER BY`, `LIMIT`, stored procedures, database context, CSV export, record locking |

The material captured for Lessons 1.1, 1.4, and 1.8 is mostly slide images without slide text. For those lessons, this guide relies on Quantic's course summary PDF and handouts (the data dictionary, setup guide, and ER diagrams), and it says so where that matters.

---

## Lesson 1.1: Intro to Databases

Lesson goals:

- Identify the key parts of a relational database.
- Distinguish between relational and non-relational databases and their respective benefits.
- Describe how the ACID properties contribute to database reliability.

### Core vocabulary

- **Database:** "An organized collection of electronic information that's accessed via computing devices."
- **Relational database:** "A database model made up of interconnected tables" with these parts:
  - **Attribute:** a column in a table.
  - **Record:** a row in a table.
  - **Primary key:** a unique ID for each record.
  - **Data value:** a single piece of data, meaning one cell.
- **Structured Query Language (SQL):** "A programming language used to create, manage, and manipulate a database."
- **Query:** "A request for information from a database."
- **View:** "A filtered set of data formatted for display."
- **Stored procedure:** "A pre-compiled SQL statement that helps automate routine tasks."
- **Index:** "A data structure that labels data to speed up queries."
- **Transaction:** "A set of database operations that work together as a unit."

Quantic illustrates the parts of a table with a `Courses` table:

```text
Courses
id | name
1  | Software Design Principles
2  | Cybersecurity
3  | HTML & CSS
4  | Intro to Machine Learning
5  | Database Fundamentals
```

The whole box is the table. `name` is an attribute (column). The row `1 | Software Design Principles` is a record. A single cell such as `Database Fundamentals` is a data value. `id` is the primary key.

### How tables interconnect

The "interconnected" part of a relational database comes from keys. Quantic's second example links students to courses through a third table:

```text
Students            StudentCourses            Courses
id | name           StudentId | CourseId      id | name
1  | Leon           1 | 2                     1  | Software Design Principles
2  | Asil           1 | 3                     2  | Cybersecurity
3  | Islande        1 | 4                     3  | HTML & CSS
                    2 | 5                     4  | Intro to Machine Learning
                    3 | 4                     5  | Database Fundamentals
                    3 | 5
```

Arrows in the slide run from `Students.id` to `StudentCourses.StudentId` and from `Courses.id` to `StudentCourses.CourseId`. Leon (1) takes Cybersecurity, HTML & CSS, and Intro to ML. Islande (3) takes Intro to ML and Database Fundamentals. This is a preview of the **junction table** and **foreign keys**, which Lesson 1.3 covers in detail.

The lesson's tutor prompt asks you to explain the difference between a primary key and a foreign key:

- A **primary key** uniquely identifies each record in its own table.
- A **foreign key** is a column that references the primary key of *another* table.

### ACID

Quantic: "To maintain the data's quality and reliability, a database must be ACID compliant."

- **Atomicity:** Multi-part transactions don't succeed unless all parts succeed.
- **Consistency:** The database is correct before and after every transaction.
- **Isolation:** Concurrent transactions are kept separate to prevent errors.
- **Durability:** Once data is written, it becomes permanent to prevent loss.

> **Beyond the course:** Here is a fridge-flavored transaction. When someone cooks a recipe, the app might reduce three `inventory` quantities and set `last_recipe_code` on each row. In PostgreSQL you wrap those statements in a transaction:
>
> ```sql
> BEGIN;
> UPDATE inventory SET food_quantity = food_quantity - 1, last_recipe_code = 'THAI_CHKN_WRAP' WHERE inventory_id = 7;
> UPDATE inventory SET food_quantity = food_quantity - 1, last_recipe_code = 'THAI_CHKN_WRAP' WHERE inventory_id = 12;
> UPDATE inventory SET food_quantity = food_quantity - 1, last_recipe_code = 'THAI_CHKN_WRAP' WHERE inventory_id = 43;
> COMMIT;   -- or ROLLBACK; to undo everything since BEGIN
> ```
>
> - **Atomicity:** If the second update fails, none of the three changes is kept.
> - **Consistency:** Constraints (types, `NOT NULL`, foreign keys, `CHECK`) are checked, so a transaction can't leave the database in a state that breaks them.
> - **Isolation:** Another session running at the same time won't see a half-cooked state. PostgreSQL's default isolation level is *Read Committed*, and stricter levels exist.
> - **Durability:** After `COMMIT` returns, the change survives a crash. PostgreSQL guarantees this with its write-ahead log.
>
> Durability applies once a transaction *commits*, not just once data is "written."

### Relational vs. non-relational

- **Non-relational database:** "A database model with greater flexibility to handle unstructured data, change the database schema, deal with incomplete data, and scale in size."
- Non-relational databases "are also called Not Only SQL or NoSQL databases because they don't necessarily use SQL as their primary query language."

The trade-off the lesson draws: relational databases give you structure, enforced relationships, and ACID reliability. Non-relational databases give you flexibility (unstructured data, schema changes, missing data) and easier scaling.

> **Beyond the course:** The common NoSQL families are:
>
> - **Document stores** (MongoDB): JSON-like documents.
> - **Key-value stores** (Redis, DynamoDB).
> - **Wide-column stores** (Cassandra).
> - **Graph databases** (Neo4j).
>
> Many NoSQL systems relax strict ACID guarantees in exchange for availability and horizontal scale, often describing their consistency as "eventual." The line has blurred in practice. PostgreSQL stores and indexes JSON with `jsonb`, and some document stores now offer multi-document transactions. For AI engineering work, PostgreSQL with the `pgvector` extension is a common way to keep relational data and embeddings in one ACID system.

> **Beyond the course:** You will meet SQL's sublanguages in documentation:
>
> - **DDL** (Data Definition Language): `CREATE`, `ALTER`, `DROP`. It defines structure.
> - **DML** (Data Manipulation Language): `INSERT`, `UPDATE`, `DELETE`. It changes data.
> - **DQL**: `SELECT`, which queries data.
> - **TCL**: `BEGIN`, `COMMIT`, `ROLLBACK`, which control transactions.
>
> Lessons 1.4 and 1.5 are mostly DDL and DML. Lessons 1.6–1.8 are mostly queries.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor review prompt asked you to explain the difference between a primary key and a foreign key.

---

## Lesson 1.2: Designing a Relational Database, Part 1

Lesson goals:

- Align the database to the mission and objectives of an organization.
- Define entities and attributes.
- Model table relationships.

### The six-step design process

Quantic's database design process has six steps, shown as a chain of numbered hexagons:

1. Define mission & objectives
2. Analyze data requirements
3. Create an ER Diagram
4. Create a relational schema
5. Normalize the schema
6. Check your work

This lesson covers steps 1–3. Lesson 1.3 covers steps 4–6.

### Step 1: Define mission and objectives

The mission and objectives should be based on **end user needs**. They should not contain implementation details. The roomies each stated a need:

- **Asmir:** "I want it to tell me what I can cook that's healthy!" (He keeps taking his nephew to McDonald's.) The database therefore needs recipes and nutrition data.
- **Samira:** "Money is tight this month. I want it to tell me the cost of recipes to help me choose what to make." The database needs prices, and recipes linked to foods.
- **Karolin:** "I want to know who keeps buying duplicates of the food we already have! We must waste so much money on expired food." The database needs inventory, who purchased each item, and expiration dates.

### Step 2: Analyze data requirements

Two points come from the review questions:

- "Most of the time, a new database is replacing an existing information system."
- End users *cannot* identify every data requirement. "User interviews are an important tool, but they can't replace a thorough check of all existing documents and information systems."

### Step 3: Create an ER Diagram

- **Entity-Relationship Diagram (ER Diagram):** "A detailed roadmap showing the data being collected and the relationships between data."
- **Entities:** "Objects and events from the real-world context, which will become tables in the database."
- **Attributes:** "Characteristics of entities, which will become columns in the tables."

#### Defining entities and attributes

The first drafts of the entities looked like this:

```text
food            inventory         recipe          person
food_name       type_of_food      recipe_name     name
calorie_count   food_quantity     calories        birth_date
category        expiration_date   time            age
unit_price      purchased_by      serving_size
                                  link
```

The refined entities, which became the "preliminary ER Diagram" handout, added identifiers and tracking fields:

```text
inventory                person          food            recipe
inventory_id             person_code     food_code       recipe_code
food                     name            food_name       recipe_name
food_quantity            birth_date      calorie_count   total_time
inventory_status         age             category        serving_size
expiration_date                          unit_price      link
purchased_by                                             ingredients
purchased_date
last_updated_date
last_updated_by
last_updated_reason
last_recipe
```

Things to notice:

- Each entity gained a unique identifier: `inventory_id`, `person_code`, `food_code`, `recipe_code`.
- `inventory` now references a `food` instead of storing `type_of_food`.
- `recipe` dropped `calories`.
- `recipe` gained a multi-valued `ingredients` attribute. Lesson 1.3 replaces it with a junction table.

#### Relationships

- **One-to-many relationship:** "One object of type A is related to many objects of type B."
- **Many-to-many relationship:** "An object of type A is related to many objects of type B, and an object of type B is also related to many objects of type A."
- **One-to-one relationship:** "An object of type A relates to just one object of type B."

In Quantic's ER Diagram style, entities are boxes (name, then attributes) and relationships are **diamonds** labeled with a verb phrase. The preliminary diagram has four relationships: `inventory` *updates* `person`, `inventory` *describes* `food`, `inventory` *was last used in* `recipe`, and `food` *is listed in* `recipe`.

#### Cardinality: (min, max) notation

"In an ER Diagram, ordered pairs denote the minimum and maximum of each object involved in a relationship." The pair is written on the line next to an entity. It says how many times *that entity's* instances take part in the relationship. Here is the final Fridge ER Diagram:

| Relationship | Pair next to entity A | Pair next to entity B | Reading |
| --- | --- | --- | --- |
| inventory — *updates* — person | inventory (1,1) | person (0,n) | Each inventory item was last updated by exactly one person. A person may have updated zero or many items. |
| inventory — *was last used in* — recipe | inventory (0,1) | recipe (0,n) | Each inventory item was last used in at most one recipe. A recipe may be linked to zero or many inventory items. |
| inventory — *describes* — food | inventory (1,1) | food (0,n) | Each inventory item is described by exactly one food. A food may describe zero or many inventory items. |
| food — *is used in* — recipe | food (0,n) | recipe (1,n) | A food may be used in zero or many recipes. A recipe must use at least one food. |

Classified by type, the first three relationships are **one-to-many**. Food ↔ recipe is **many-to-many**. The Fridge design has no one-to-one relationship.

An ER Diagram "should show how many of one entity could be connected to another entity." Relationships are not an add-on for later; they belong in step 3.

> **Beyond the course:** Two notations are in common use, and they read their numbers in opposite directions.
>
> - **(min,max) participation**, the style Quantic uses with Chen-style diamonds, puts a pair beside each entity describing that entity's participation. That is why a "many" relationship shows `(1,1)` beside the entity on the *many* side: each inventory row participates once.
> - **UML multiplicities and "look-across" crow's-foot notation** put the multiplicity at the *far* end. "Many" is drawn next to the many side.
>
> When you read a diagram from another source, check which convention it uses. A quick sanity check: whichever side holds the foreign key is the "many" side of a one-to-many.

> **Beyond the course:** A worked way to find cardinalities is to ask two questions per relationship, one from each side.
>
> - "For one recipe, what is the fewest and most foods it can use?" The answer is at least 1 and possibly many, so (1,n) beside recipe.
> - "For one food, what is the fewest and most recipes it can be used in?" The answer is 0 to many, so (0,n) beside food.
>
> If both maxima are n, the relationship is many-to-many and will need a junction table.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor prompts asked:

- What is a primary key, and why is it important?
- What does *cardinality* mean in an ER Diagram? (How many instances of one entity can relate to instances of another, written as minimum and maximum.)

---

## Lesson 1.3: Designing a Relational Database, Part 2

Lesson goals:

- Create a relational schema.
- Select primary and foreign keys.
- Describe the criteria for normalizing a database.

### Business rules and the data dictionary

**Business rules** are "organization-specific rules for data," usually defined while the ER Diagram is being created. They can apply to:

- **a single attribute**, for example, "`calories` should be an integer value";
- **a relationship between entities**, for example, "each `recipe` must be linked to at least one `ingredient_id`."

Constraints (Lesson 1.4) are how business rules get enforced.

A **data dictionary** is "a compilation of a database's business rules, entities, attributes, relationships, data types, constraints, and other specifications." Quantic calls compiling one a best practice. It can also include:

- access and security information;
- physical storage information;
- which database views different users can see.

"Before investing time and money into setting up a database, a database admin writes out the data types, constraints, and other specifications in a dictionary and gets feedback from stakeholders."

#### The Fridge data dictionary (course handout)

Later lessons rely on this handout. You need it to answer questions such as whether to write `'4'` or `4`.

| Table | Column | Type (size) | Null? | Key | Description | Examples |
| --- | --- | --- | --- | --- | --- | --- |
| food | food_code | varchar(20) | Not Null | PK | Short name uniquely describing a food across all known foods | FIG, COCO, GRPF |
| food | food_name | varchar(80) | Not Null | | Longer description fully describing the food | Blueberries, Grapefruit, Coconut |
| food | calorie_count | integer | Null | | Calories in a single serving | 57, 354, 74 |
| food | category | varchar(80) | Not Null | | Classification, similar to basic food groups | Fruit; Veggie, Grain, Legumes; Meat, Poultry, Dairy |
| food | unit_price | decimal(5,2) | Null | | Average price for a unit (or package) | 5.00, 10.00, 4.00 |
| ingredient | ingredient_id | integer | Not Null | PK | Uniquely identifies an ingredient needed for a specific recipe | 1, 2, 110 |
| ingredient | recipe_code | varchar(20) | Not Null | FK | Uniquely identifies a recipe | THAI_CHKN_WRAP, TOSTADAS_N_SLAW, CHKN_CILANTRO |
| ingredient | food_code | varchar(20) | Not Null | FK | Food item code | CHIC, EGG, OOIL |
| ingredient | unit_quantity | varchar(80) | Not Null | | General amount needed in the recipe | a pinch, a lot, a bit |
| inventory | inventory_id | integer | Not Null | PK | Uniquely identifies a specific instance of food in the fridge/apartment | 1, 7, 43 |
| inventory | food_code | varchar(20) | Not Null | FK | Food item code | RABB, EGG, BLAC |
| inventory | food_quantity | integer | Not Null | | General quantity of that instance of food | 4, 1, 8 |
| inventory | inventory_status | varchar(20) | Not Null | | Current state of the item | added, opened, finished |
| inventory | purchased_by | varchar(20) | Null | FK | Person who bought the item | AYOUNG, KSMITH, SJOSEPH |
| inventory | purchased_date | date | Not Null | | Day bought | 2022-01-24 |
| inventory | expiration_date | date | Not Null | | Day the item is good until | 2022-02-01 |
| inventory | last_updated_date | date | Not Null | | Day of last interaction | 2022-01-15 |
| inventory | last_updated_by_code | varchar(20) | Null | FK | Person who last interacted with the item | KSMITH |
| inventory | last_updated_reason | varchar(20) | Null | | Short description of last interaction | eating, shopping, cleaning |
| inventory | last_recipe_code | varchar(20) | Null | FK | Last recipe the item was used in, if applicable | TOSTADAS_N_SLAW |
| person | person_code | varchar(20) | Not Null | PK | Uniquely describes a person | KSMITH, AYOUNG, SJOSEPH |
| person | first_name | varchar(80) | Not Null | | Legal first name | Karolin, Hema, Julian |
| person | last_name | varchar(80) | Not Null | | Legal last name | Connolly, Smith, Blais |
| person | birth_date | date | Null | | Date of birth | 1998-06-21 |
| person | age | integer | Null | | Current age in full years, no rounding | 36, 32, 21 |
| recipe | recipe_code | varchar(20) | Not Null | PK | Uniquely describes a recipe | MAC_N_CHEESE, PANELLE, HERB_POTATOES |
| recipe | recipe_name | varchar(80) | Not Null | | Longer description of the recipe | Shallot Yogurt, Sweet-and-Sour Eggplant |
| recipe | total_time | decimal(5,2) | Null | | Hours it generally takes | 1.50, 4.00, 0.75 |
| recipe | serving_size | varchar(5) | Null | | Number (or range) of people it feeds | 6, 10, 4 |
| recipe | link | varchar(150) | Null | | URL for more information, if available | (epicurious / foodnetwork URLs) |

Details that later lessons depend on:

- `serving_size` is **varchar**, so filters compare against the string `'4'`.
- `total_time` is **decimal**, so `'1.5 hours'` is rejected (Lesson 1.5).
- `calorie_count` is **integer**, so compare it against `100`, not `'100'` (Lesson 1.6).
- `recipe_name` is **Not Null** (Lesson 1.5).

> **Beyond the course:**
>
> - `varchar(n)` is a variable-length string of at most *n* characters.
> - `decimal(p,s)` (also called `numeric`) stores exact numbers with *p* total digits, *s* of them after the decimal point. `decimal(5,2)` holds values up to 999.99. Exact decimals are the right type for money, because floating-point types introduce rounding errors.
> - `date` stores a calendar date. PostgreSQL writes dates in ISO format, `YYYY-MM-DD`, which is why every example in the dictionary uses it.

### Step 4: Create a relational schema

A **relational schema** is "a model that shows how tables will be built and connected in the database." Once you reach the schema, switch vocabulary: say "table" and "column" instead of "entity" and "attribute," because the focus is now on implementation.

#### Selecting primary keys

Quantic's primary key criteria:

- Unique
- Not null
- Not reliant on sensitive personal info
- Not modified often (especially not by end users)

A **composite primary key** is a primary key made up of two or more attributes.

Example: for `person`, `bank_account_number` **wouldn't be** a good primary key ("That's very sensitive personal information!"). A unique `person_code` **would be**.

**Codes vs. IDs.** "It's common practice to generate ID numbers or codes to serve as primary keys." Quantic explains why a unique `food_code` such as `APPL`, `APRI`, `AVOC`, `BANA`, `BLAC` is preferable to a randomly generated `food_id`:

- "A code is more meaningful to database admins than an ID."
- "IDs might be allocated differently in test environments, making it harder to debug issues."
- The claim that a code never needs to change but an ID might is **wrong**: "It's equally unlikely that a code or ID would need to change."

#### Schema notation

In a relational schema, table names are listed first, columns are listed inside parentheses, and primary keys are underlined. Underlining isn't available in Markdown, so this guide marks primary keys with **bold**. The preliminary schema:

```text
person    (person_code, first_name, last_name, birth_date, age)
food      (food_code, food_name, calorie_count, category, unit_price)
inventory (inventory_id, food_code, food_quantity, inventory_status, expiration_date,
           purchased_by, purchased_date, last_updated_date, last_updated_by_code,
           last_updated_reason, last_recipe_code)
recipe    (recipe_code, recipe_name, total_time, serving_size, link)
```

Primary keys: **person_code**, **food_code**, **inventory_id**, **recipe_code**.

Notice that `person.name` was split into `first_name` and `last_name`. Normalization (below) explains why.

#### Junction tables for many-to-many relationships

"Many-to-many relationships aren't ideal in relational databases." Suppose each recipe had six ingredients, and each ingredient had to refer to a separate `food_code` with its own quantity. You would end up with a lot of redundant data.

A **junction table** is "a solution to redundant data found in many-to-many relationships. It adds an additional table to create multiple one-to-many relationships." For the fridge, that table is `ingredient`:

- recipe (0,n) — *is listed in* — (1,1) ingredient
- food (0,n) — *is a type of* — (1,1) ingredient

Quantic notes that `ingredient` is drawn as an entity only to help you picture it. You wouldn't actually add the new table to the ER Diagram; you would add it to the relational schema.

#### Foreign keys

**Foreign keys:** "Attributes that reference the primary key of another table." They carry the relationship information from the ER Diagram into the schema. Where to put each one:

| ER relationship | Correct choice | Why the alternative fails |
| --- | --- | --- |
| person (0,n) *updates* inventory (1,1) | `last_updated_by_code` FK in `inventory` | Putting it in `person` would let you track updates to only one inventory item per person. |
| inventory (0,1) *was last used in* recipe (0,n) | `last_recipe_code` FK in `inventory` | A name like `food_code` wouldn't describe the key it links to. "The name of the foreign key should make sense and describe the primary key it's linking to in some way." |
| food (0,n) *describes* inventory (1,1) | `food_code` FK in `inventory` | `food` is like a dictionary of foods. Each inventory item should point to the dictionary entry that describes it, not the other way around. |
| ingredient (1,1) *is a type of* food (0,n) | `food_code` FK in `ingredient` | `food_code` is already the primary key in `food`. |
| ingredient (1,1) *is listed in* recipe (0,n) | `recipe_code` FK in `ingredient` | An `ingredient_code` in `recipe` would allow only one ingredient per recipe ("is it even a recipe?"). |

Rule of thumb: **the foreign key goes in the table on the "many" side.**

Sample `ingredient` rows:

```text
ingredient_id | food_code | recipe_code | quantity
242           | CELR      | tuna_sand   | 2 stalks
243           | MAYO      | tuna_sand   | 1 Tbs
244           | TUNA      | tuna_sand   | 1 can
245           | BRD       | tuna_sand   | 2 slices
```

The final relational schema (Quantic's sample) uses bold for primary keys and *italics* for foreign keys:

```text
person     (person_code, first_name, last_name, birth_date, age)
food       (food_code, food_name, calorie_count, category, unit_price)
inventory  (inventory_id, food_code, food_quantity, inventory_status, expiration_date,
            purchased_by, purchased_date, last_updated_date, last_updated_by_code,
            last_updated_reason, last_recipe_code)
recipe     (recipe_code, recipe_name, total_time, serving_size, link)
ingredient (ingredient_id, recipe_code, food_code, unit_quantity)
```

- Primary keys: **person_code**, **food_code**, **inventory_id**, **recipe_code**, **ingredient_id**.
- Foreign-key arrows:
  - `inventory.purchased_by` → `person.person_code`
  - `inventory.last_updated_by_code` → `person.person_code`
  - `inventory.food_code` → `food.food_code`
  - `ingredient.food_code` → `food.food_code`
  - `inventory.last_recipe_code` → `recipe.recipe_code`
  - `ingredient.recipe_code` → `recipe.recipe_code`

**Arrows flow from foreign keys to the primary keys they reference.** This lets whoever sets up the database connect each foreign key to the correct primary key.

#### Quantic's ER-to-relational mapping rules

1. Map each entity in the ER Diagram to **a table**. The unique identifier attribute becomes **a primary key**.
2. For a one-to-many relationship, the primary key of one table becomes a **foreign key** in the other table.
3. For a many-to-many relationship, create a **junction table** whose foreign keys are the primary keys of both tables. Quantic flags "new entity" as the wrong word here: "We're not working with entities anymore at the relational schema stage."

Quantic links to an article describing the standard seven rules for ER-to-relational mapping, which also cover weak entities, one-to-one relationships, multivalued attributes, and n-ary relationships.

#### The final Fridge ER Diagram (crow's-foot version, Lesson 7 handout)

Later lessons use a crow's-foot diagram of the implemented tables. Primary keys are marked with a gold key icon and foreign keys with a silver one. The lines read:

- `food` ‖——o< `inventory`: one food, zero or many inventory rows.
- `inventory` >o——o| `person`: many inventory rows, zero or one person. The person reference is nullable.
- `inventory` >o——o| `recipe`: zero or one last recipe.
- `food` ‖——o< `ingredient`
- `ingredient` >o——‖ `recipe`

> **Beyond the course:** Crow's-foot symbols at a line end, read at the entity they touch:
>
> | Symbol | Meaning |
> | --- | --- |
> | `‖` | exactly one |
> | `o | ` | zero or one |
> | ` | <` | one or many |
> | `o<` | zero or many |
>
> The circle is the minimum (zero), the bar is "one," and the crow's foot is "many." Crow's foot is a *look-across* notation: the symbol next to `inventory` tells you how many inventory rows relate to one `food`.

#### Additional worked example: the Hotel ER Diagram (Lesson 9 handout)

Quantic also provides a hotel model:

```text
guest         (guest_code, first_name, last_name, passport_number, email_address,
               credit_card_number, country_of_residence)
room          (room_number, room_type, floor_number, num_queen_beds, num_king_beds)
booking       (booking_code, start_date, end_date, total_cost, room_number)
guest_booking (guest_booking_id, guest_code, booking_code)
```

Primary keys: **guest_code**, **room_number**, **booking_code**, **guest_booking_id**.

It shows the same ideas:

- `room`–`booking` is one-to-many, with `room_number` as a foreign key in `booking`.
- Guests and bookings are many-to-many: a booking can include several guests, and a guest can make many bookings. The junction table `guest_booking` resolves this, holding `guest_code` and `booking_code` as foreign keys.
- `guest` holds sensitive data (passport and credit card numbers). That is exactly why the primary key is a generated `guest_code` and not one of those columns.

> **Beyond the course:** In the Hotel handout, the crow's foot on the `guest_booking`–`booking` line is drawn at the `booking` end. Because `booking_code` is stored *in* `guest_booking`, each `guest_booking` row points to exactly one booking, and a booking can have many `guest_booking` rows. That suggests the symbols on that line are reversed. When a diagram and its keys disagree, trust the keys.

> **Beyond the course:** Quantic gives `ingredient` its own surrogate key (`ingredient_id`). Another common design makes the pair of foreign keys the composite primary key, `PRIMARY KEY (recipe_code, food_code)`, which also stops the same food being listed twice in one recipe. With a surrogate key, you would add `UNIQUE (recipe_code, food_code)` to get the same protection. Both designs are legitimate.

### Step 5: Normalize the schema

**Data integrity:** "The accuracy, completeness, and consistency of the information in a database." Inaccurate information can mess up reports, impede operations, and hurt the bottom line ("or, in the case of the roomies, the bottom shelf").

**Normalization:** "The process of ensuring data integrity." It has three goals:

1. **Maintain consistency.**
2. **Prevent data redundancy**, "or multiple occurrences of the same piece of data." Store data **only once** and create references with **foreign keys** where needed.
3. **Ensure proper data dependencies**, "or relationships between pieces of data." Avoid false dependencies by storing **unrelated data in a separate table**.

Normal forms form a staircase:

```text
unnormalized form (UNF)  ->  1NF  ->  2NF  ->  3NF
```

Data in UNF "may be redundant" and meets none of the criteria. Each higher form requires all the lower ones, so **a database in 3NF is also in 1NF and 2NF**.

#### First normal form (1NF)

Data in 1NF "is accessible and accurate" and follows three rules:

1. Each column name is unique.
2. Each data value only contains one piece of data.
3. Each column contains data in one format.

Record order doesn't matter, "because you can always use a primary key to retrieve whatever data you need."

Spot the violations in this table:

```text
person
person_code | name         | name     | birth_date  | age
101         | Meng         | Li       | 02-09-90    | 33
29          | Nate, Nathan | Robinson | 11-14-55    | 68
36          | Jenny        | Robinson | May 4, 1971 | 52
98          | Darya        | Behdad   | 08-25-07    | 16
```

- The two `name` columns break the unique-column-name rule. Rename them `first_name` and `last_name`.
- `Nate, Nathan` puts two pieces of data in one value. The roomies could add a `nickname` column if they want to keep it.
- `May 4, 1971` doesn't match the other date formats.
- Not a violation: two people sharing the last name Robinson. "It's fine for people to have the same last name. It's just the column names that need to be unique."

#### Second normal form (2NF)

2NF "eliminates partial dependencies, which is when a table with a composite primary key has a column that only depends on part of that primary key."

Example: give `inventory` a composite key (`inventory_id`, `supermarket_id`) and a `supermarket_address` column.

- `supermarket_address` only relates to `supermarket_id`, and the other columns only relate to `inventory_id`.
- Fix: create a separate `supermarket` table and reference it from `inventory`.
- Renaming `supermarket_address` doesn't help, because the other columns would still depend only on `inventory_id`.

"The process of normalization often leads to more tables with fewer columns."

#### Third normal form (3NF)

3NF "requires tables to avoid transitive dependencies, in which one column depends on another column more than it depends on the primary key."

Example: `food(food_code, food_name, calorie_count, category, unit_price, unit_price_currency)`. The column with a transitive dependency is `unit_price_currency`, because it "depends on and describes the `unit_price` column much more than it describes `food`." Quantic suggests two fixes:

- Standardize the currency in a shared data dictionary and drop the column.
- Put the currency in the column name, for example `unit_price_USD`.

Summary matching:

| Form | Requirement |
| --- | --- |
| Unnormalized | Data that may be redundant |
| 1NF | Unique attribute names, one piece of data per entry, one data format per column |
| 2NF | Avoid partial dependencies (attributes relying on only part of a composite key) |
| 3NF | Avoid transitive dependencies (attributes relying more on each other than on the primary key) |

> **Beyond the course:** The formal definitions use *functional dependencies*. X → Y means "knowing X determines Y."
>
> - **2NF:** no non-key column is functionally dependent on a *proper subset* of a candidate key. A table whose primary key is a single column is automatically in 2NF once it is in 1NF.
> - **3NF:** no non-key column depends on the key *through* another non-key column. A classic example is `employee(emp_id, dept_id, dept_name)`. Here `emp_id → dept_id → dept_name`, so `dept_name` belongs in a `department` table. The textbook mnemonic: every non-key attribute must depend on "the key, the whole key, and nothing but the key."
> - **BCNF** (Boyce–Codd), 4NF, and 5NF go further. Most practical designs aim for 3NF or BCNF.

> **Beyond the course:** A good self-test on the Fridge schema is `person.age`. Age is fully determined by `birth_date` (and today's date), so storing both is redundant and the two can drift apart. Lesson 1.5 shows that drift happening. Many designers would drop `age` and compute it in a query or view. Normalization's practical payoff is avoiding *update anomalies*: when the same fact is stored twice, an update to one copy leaves the other wrong.

### Step 6: Check your work

The last step is "check your work," but you should check your work **throughout** the process, not only at the end. Real development is often Agile and iterative, so you may repeat the steps or perform them in parallel. Checking data integrity is especially valuable before new additions or migrations. Questions to ask:

- Is each table dedicated to one entity? Do any tables need to be split or combined?
- Do any columns store duplicate information (besides foreign keys)?
- Do the relationships between tables make sense?
- Do the constraints on our data work for our organization?

### What the practice questions checked

- Recognizing business rules that apply to one attribute vs. to relationships between entities.
- Using "table/column" vocabulary once at the schema stage.
- Primary key criteria: `bank_account_number` is bad, `person_code` is good. Codes are more meaningful than IDs, and IDs can differ across test environments.
- Reading schema notation: table name first, columns in parentheses, primary key underlined.
- Placing each foreign key on the "many" side, with a descriptive name.
- Arrows point from foreign key to primary key.
- The mapping rules: entity → table, identifier → primary key, one-to-many → foreign key, many-to-many → junction table.
- Normalization goals: store data only once, reference it with foreign keys, separate unrelated data.
- A 3NF database is also in 1NF and 2NF.
- Spotting 1NF violations, the 2NF fix (separate `supermarket` table), and the 3NF culprit (`unit_price_currency`).
- Step-by-step review:
  - Objectives come from user needs.
  - New databases usually replace existing systems.
  - ER Diagrams show cardinality.
  - Many-to-many needs a junction table.
  - A foreign key refers to a *primary* key, not another foreign key.
  - Unnormalized data is not 1NF.
  - Check your work throughout.

---

## Lesson 1.4: Building a Database

Lesson goals:

- Set up and configure a PostgreSQL development environment.
- Build a database and create tables.
- Add columns with data types and constraints.
- Create primary keys.
- Import data into the database.

The text of this lesson's slides was not captured. The content below comes from Quantic's course summary, setup guide, data dictionary, and slide images.

### Environment setup (brief)

Quantic's setup guide:

1. Install PostgreSQL using the EDB installer from postgresql.org and accept the **default port, 5432**.
2. Install **pgAdmin 4**, the graphical client. The PostgreSQL installer may offer to install it for you.
3. Open pgAdmin and set a **master password**. Remember it.
4. Right-click **Servers → Create → Server Group…** and name it `Fridge_Server_Group`.
5. Right-click the group → **Register → Server**. Name it `Fridge_Server` on the General tab. On the Connection tab, set the host to `localhost` and supply the password.
6. Under `Fridge_Server`, right-click **Databases → Create → Database**, name it `Fridge_Database`, and save. pgAdmin generates this SQL:

```sql
CREATE DATABASE "Fridge_Database"
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    CONNECTION LIMIT = -1
    IS_TEMPLATE = False;
```

A `LOCALE_PROVIDER` line may also appear, and the code still works. The object tree then shows `Fridge_Server_Group → Fridge_Server → Databases → Fridge_Database` (alongside the default `postgres` database).

**Client tools for importing.** A separate handout explains how to install PostgreSQL client tools (`psql`, `pg_dump`, `pg_restore`), on macOS via `brew install postgresql` or on Windows via the EDB installer with "Command Line Tools" selected. It then has you point pgAdmin at them under **File → Preferences → Paths → Binary Paths**:

- `/usr/local/bin` on Intel Macs
- `/opt/homebrew/bin` on Apple Silicon
- `C:\Program Files\PostgreSQL\15\bin` on Windows

Click **Validate Binary Path** to confirm. You need this when PostgreSQL runs in a Docker container and pgAdmin can't find the binaries on its own.

> **Beyond the course:** pgAdmin's Import/Export dialog runs the `psql` client behind the scenes, using its `\copy` command. If the binary path isn't set, import fails even though queries work. The equivalent SQL is `COPY` (server-side file) or `\copy` (client-side file in `psql`):
>
> ```sql
> COPY food (food_code, food_name, calorie_count, category, unit_price)
> FROM '/path/to/food.csv' WITH (FORMAT csv, HEADER true);
> ```

### Creating tables and constraints

**Constraints** "specify rules for data in a column, which help enforce an organization's business rules." Basic syntax:

```sql
CREATE TABLE tablename (
    column1 DATATYPE CONSTRAINT,
    column2 DATATYPE CONSTRAINT
);
```

Quantic's summary shows a trailing comma after the last column. PostgreSQL rejects that, so leave the comma off the final column.

Types of constraints:

- **`CHECK`** evaluates each value with a Boolean expression.
- **`UNIQUE`** ensures that there are no repeating values in a column.
- **`NOT NULL`** ensures that a record can't point to a NULL value.
- **`PRIMARY KEY`**
- **`FOREIGN KEY`**

The data dictionary supplies the data types and Not Null rules for each column.

### Query window and database context

Queries run in pgAdmin's **Query Tool**. The bar at the top of the window shows the connection, for example `Fridge_Database/postgres@Fridge_Server`, in the form database/user@server. Lesson 1.8 names this the *database context*.

### Inserting and importing data

```sql
INSERT INTO table_name (column1, column2)
VALUES (value1, value2);
```

"Remember: you can also import data from a CSV file!" In pgAdmin, open the table in the object tree (`Schemas → public → Tables → food → Columns`), right-click it, and choose **Import/Export Data…**.

### Adding primary keys after the fact

The course adds primary keys to existing tables with `ALTER TABLE`:

```sql
ALTER TABLE table_name
ADD PRIMARY KEY (column_name);
```

Applied to the Fridge tables:

```sql
ALTER TABLE inventory ADD PRIMARY KEY (inventory_id);
ALTER TABLE recipe    ADD PRIMARY KEY (recipe_code);
ALTER TABLE person    ADD PRIMARY KEY (person_code);
```

Foreign keys were deliberately skipped in this lesson and added in Lesson 1.5.

> **Beyond the course:** Here is the `food` and `inventory` DDL as the data dictionary implies it, written in the more common style that declares keys inline. This is a reconstruction, not Quantic's code:
>
> ```sql
> CREATE TABLE food (
>     food_code     VARCHAR(20)  PRIMARY KEY,           -- PK implies UNIQUE + NOT NULL
>     food_name     VARCHAR(80)  NOT NULL,
>     calorie_count INTEGER      CHECK (calorie_count >= 0),
>     category      VARCHAR(80)  NOT NULL,
>     unit_price    DECIMAL(5,2) CHECK (unit_price >= 0)
> );
>
> CREATE TABLE inventory (
>     inventory_id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
>     food_code            VARCHAR(20) NOT NULL REFERENCES food (food_code),
>     food_quantity        INTEGER     NOT NULL,
>     inventory_status     VARCHAR(20) NOT NULL
>                          CHECK (inventory_status IN ('added', 'opened', 'finished', 'expired')),
>     expiration_date      DATE        NOT NULL,
>     purchased_by         VARCHAR(20),
>     purchased_date       DATE        NOT NULL,
>     last_updated_date    DATE        NOT NULL,
>     last_updated_by_code VARCHAR(20),
>     last_updated_reason  VARCHAR(20),
>     last_recipe_code     VARCHAR(20)
> );
> ```
>
> - A primary key already implies `UNIQUE` and `NOT NULL`.
> - `CHECK` turns a business rule ("status is one of these values") into something the database enforces.
> - `GENERATED ALWAYS AS IDENTITY` is the modern PostgreSQL way to auto-number a surrogate key; it replaces `SERIAL`.
> - When data comes from a messy CSV, it is reasonable to load first and add keys afterward, which is what the course does. `ALTER TABLE … ADD PRIMARY KEY` fails if the loaded data has duplicates or NULLs in the column, which is a handy integrity check.

> **Beyond the course:** PostgreSQL automatically builds a unique B-tree **index** for every `PRIMARY KEY` and `UNIQUE` constraint. It does *not* automatically index the referencing side of a foreign key, such as `inventory.food_code`. Indexing frequently joined foreign-key columns is a common performance step:
>
> ```sql
> CREATE INDEX idx_inventory_food_code ON inventory (food_code);
> ```

### What the practice questions checked

No practice questions were captured for this lesson. The tutor prompts asked:

- the purpose of a data dictionary (to specify types, constraints, and rules before building, and to get stakeholder feedback);
- why we use primary keys (to uniquely identify each record so it can be retrieved and referenced).

---

## Lesson 1.5: Modifying a Database

Lesson goals:

- Design foreign keys with appropriate triggers.
- Practice updating values.

### Creating foreign keys

The syntax breaks into four pieces:

```sql
ALTER TABLE <source_table>                         -- makes a change to the table that has the foreign key in it
ADD CONSTRAINT "<constraint_name>"                 -- creates and names a constraint
FOREIGN KEY (<source_attribute>)                   -- identifies the attribute that will be a foreign key
REFERENCES <target_table> (<target_attribute>);    -- identifies the table and attribute the FK refers to
```

Worked example: link each `inventory` item to the person who purchased it.

```sql
ALTER TABLE inventory
ADD CONSTRAINT "foreign_key_inventory_purchased_by"
FOREIGN KEY (purchased_by)
REFERENCES person (person_code)
...
```

Common mistakes from the feedback:

- Constraint naming: "It's a good idea to have a descriptive name like this, which references the type of constraint, table, and attribute." Quantic also says, "Don't forget quotes around the name!"
- `FOREIGN KEY (person_code)` is wrong. This slot takes the attribute that *will be* the foreign key, not the attribute it refers to.
- `REFERENCES person_code` is wrong. "The name of the table comes first."
- `REFERENCES person (first_name)` is wrong. "A foreign key always refers to the primary key in another table."
- Swapping source and target is wrong. `ALTER TABLE` always names the table that *contains* the foreign key.

### Triggers: what happens when the referenced key changes

You also need to tell the database what to do if the primary key a foreign key refers to is changed or deleted. Consider Asmir:

- If Asmir's `person_code` changes, the roommates want it **updated everywhere else it appears**.
- If Asmir moves out and his `person` record is deleted, they want his code **set to NULL everywhere else it appears**.

A **trigger** is "an action or stored procedure that runs when a particular condition occurs."

Conditions include:

- `ON DELETE`: when a record is deleted.
- `ON UPDATE`: when a record is updated.
- `ON CONFLICT (<conflict_target>)`: when there's a conflict with a particular column.

Actions include:

- `SET NULL`: makes every reference to the record NULL.
- `CASCADE`: applies a change to every associated record.
- `DO NOTHING`: won't make any changes.
- `DO UPDATE SET`: updates the existing data.

For Asmir's case:

```sql
ON UPDATE CASCADE
ON DELETE SET NULL
```

A complete foreign key from the course's foreign-key script:

```sql
ALTER TABLE ingredient
ADD CONSTRAINT "foreign_key_ingredient_recipe_code"
FOREIGN KEY (recipe_code)
REFERENCES recipe (recipe_code)
ON DELETE SET NULL
ON UPDATE CASCADE;
```

If a `recipe_code` is deleted, every `ingredient` record that referred to it gets `recipe_code` set to NULL. The records are **not** deleted; that would be `ON DELETE CASCADE`.

Other constraints from the same script:

```sql
ALTER TABLE inventory
ADD CONSTRAINT "foreign_key_inventory_food_code"
FOREIGN KEY (food_code)                -- the FK is food_code in inventory
REFERENCES food (food_code);

ALTER TABLE inventory
ADD CONSTRAINT "foreign_key_inventory_last_recipe_code"
FOREIGN KEY (last_recipe_code)         -- the FK; it references recipe.recipe_code
REFERENCES recipe (recipe_code)
ON DELETE SET NULL
ON UPDATE CASCADE;
```

In the last example, `inventory` is the source table, `recipe` is the target table, `last_recipe_code` is the foreign key, and `recipe_code` is the referenced attribute.

> **Beyond the course:** Look at the `ingredient` constraint again. The data dictionary declares `ingredient.recipe_code` as **Not Null**, so `ON DELETE SET NULL` would make deleting a recipe *fail* with a NOT NULL violation rather than null out the references. For a junction table, `ON DELETE CASCADE` (delete the recipe's ingredient rows) is usually the coherent choice. Always check that the referential action agrees with the column's nullability.

> **Beyond the course:** PostgreSQL has five referential actions for `ON DELETE` and `ON UPDATE`:
>
> - `NO ACTION` (the default): raise an error if references remain, checked at the end of the statement.
> - `RESTRICT`: raise an error, checked immediately.
> - `CASCADE`
> - `SET NULL`
> - `SET DEFAULT`
>
> `SET NULL` suits optional relationships such as "last recipe used in." `CASCADE` on delete suits dependent child rows.

### Dropping a column

If you accidentally ran part of the foreign key code, you can remove a column:

```sql
ALTER TABLE <table_name>
DROP COLUMN <column_name>;

-- example
ALTER TABLE inventory
DROP COLUMN purchased_by;
```

The common mistake is reversing the names (`ALTER TABLE purchased_by DROP COLUMN inventory;`).

### Updating values

```sql
UPDATE <table_name>
SET <column_name> = <expression>;
```

Samira had a birthday, so someone runs:

```sql
UPDATE person
SET age = 36;
```

Samira's age becomes 36, but **so do Karolin's and Asmir's**. The statement doesn't throw an error; without a filter, `UPDATE` changes **every row**. View the result with:

```sql
SELECT * FROM person;
```

```text
person_code | first_name | last_name | birth_date | age
KSMITH      | Karolin    | Smith     | 1998-06-21 | 36
SJOSEPH     | Samira     | Joseph    | 1986-04-02 | 36
AYOUNG      | Asmir      | Young     | 1990-03-15 | 36
```

Quantic also asks, "do you want to have to update the database every time someone has a birthday?" The fix is to calculate ages from birth dates:

```sql
UPDATE person
SET age = DATE_PART('year', CURRENT_TIMESTAMP) - DATE_PART('year', birth_date);
```

`DATE_PART('year', x)` extracts the year from a date or timestamp. `CURRENT_TIMESTAMP` is the current date and time. A common mistake is `DATE_PART('year', age)`: you need the attribute that holds the birth year, which is `birth_date`.

> **Beyond the course:** Three refinements to the age calculation.
>
> 1. **Filter with `WHERE`.** To change one row, write `UPDATE person SET age = 36 WHERE person_code = 'SJOSEPH';`. `WHERE` is covered in Lesson 1.6. Before any unfiltered `UPDATE` or `DELETE`, run the same `WHERE` in a `SELECT` first. In production, wrap the change in `BEGIN … COMMIT` so you can `ROLLBACK`.
> 2. **Year subtraction overstates age** for anyone whose birthday hasn't happened yet this year. PostgreSQL's `AGE()` gives an exact result: `EXTRACT(YEAR FROM AGE(birth_date))`.
> 3. **The value goes stale.** A stored age is out of date the day after it's computed. Computing it when you read it avoids the redundancy discussed under 3NF:
>
> ```sql
> CREATE VIEW person_with_age AS
> SELECT person_code, first_name, last_name, birth_date,
>        EXTRACT(YEAR FROM AGE(birth_date))::int AS age
> FROM person;
> ```

### Upserts with ON CONFLICT

Asmir wants to `INSERT` a batch of recipes. Some are new; others update existing recipes. A plain `INSERT` fails on the existing ones because **"you can't insert a duplicate recipe because primary keys must be unique."** It is not true that only one `INSERT` can run per execution.

The fix is a conflict "trigger":

```sql
INSERT INTO recipe (recipe_code, recipe_name, total_time, serving_size)
VALUES ('GOAT_CHEESE_THYME', 'Goat Cheese Toasts', 0.25, 1)
ON CONFLICT (<conflict_target>)
DO <conflict_action>;
```

- The **conflict target** is the attribute you expect to throw the error, here `recipe_code`, the primary key. It is not `total_time` or `serving_size`.
- The **conflict action** is `NOTHING` or `UPDATE SET`. Asmir wants to update existing recipes, so he uses `DO UPDATE SET`.
- The **`EXCLUDED`** keyword "provides a reference to the values that were not inserted because of the conflict."

```sql
INSERT INTO recipe (recipe_code, recipe_name, total_time, serving_size)
VALUES ('GOAT_CHEESE_THYME', 'Goat Cheese Toasts', 0.25, 1)
ON CONFLICT (recipe_code)
DO UPDATE
SET recipe_name = EXCLUDED.recipe_name,
    total_time = EXCLUDED.total_time,
    serving_size = EXCLUDED.serving_size;
```

A more compact form, suggested on Stack Overflow and endorsed by Quantic as "still a little clunky," but perhaps easier to organize:

```sql
SET (recipe_name, total_time, serving_size)
  = (EXCLUDED.recipe_name, EXCLUDED.total_time, EXCLUDED.serving_size);
```

`SET VALUES (recipe_name, …)` is wrong: "You can do something like this with other relational database offerings, but unfortunately PostGreSQL doesn't have the functionality."

**Error-spotting drill.** For each snippet, does it run?

| Snippet | Result | Reason |
| --- | --- | --- |
| `… VALUES ('SJOSEPH','Samira','Lim') ON CONFLICT (person_code) DO UPDATE SET (person_code, first_name, last_name) = (person_code, first_name, last_name);` | **Error** | "Don't forget to use the keyword `EXCLUDED`!" |
| `… VALUES ('LRANA','Lakshmi','Rana') ON CONFLICT (person_code) DO UPDATE SET (…) = (EXCLUDED.person_code, EXCLUDED.first_name, EXCLUDED.last_name);` | **Runs** | Adds a new roommate. Columns you omit default to NULL. |
| `INSERT INTO recipe (recipe_code, total_time, serving_size) VALUES ('CORN_GALETTE', 1.25, 6) …` | **Error** | The `NOT NULL` constraint on `recipe_name`. |
| `INSERT INTO recipe (recipe_code, recipe_name, total_time) VALUES ('CORN_GALETTE', 'Corn Galette with Yogurt Sauce', '1.5 hours') …` | **Error** | Wrong data type for `total_time` (decimal). "Letting that value into the database would wreak havoc on our data integrity." Check the data dictionary. |
| `INSERT INTO person … VALUES ('KSMITH','Karolin','Smith') ON CONFLICT (person_code) DO NOTHING;` | **Runs** | The conflicting row is silently skipped. |

> **Beyond the course:** "Insert, or update if it already exists" is called an **upsert**. PostgreSQL requires the conflict target to match a unique index or constraint; that is why the primary keys had to exist first. `DO UPDATE` is atomic, so two sessions upserting the same key won't both insert. You can add a `WHERE` to `DO UPDATE` to update only when something actually changed.

### Formatting tip

"Tabs, extra spaces, and line breaks have no syntactical meaning. That is, they're only used to make code more readable." One clause per line is far easier to read than a single long line.

### What the practice questions checked

- Matching each line of the foreign-key syntax to its purpose, and filling it in for `inventory.purchased_by → person.person_code`.
- Choosing `ON UPDATE CASCADE` for changed codes and `ON DELETE SET NULL` for deleted people.
- `ALTER TABLE … DROP COLUMN` with the table and column in the right order.
- Identifying the foreign key, source table, target table, and referenced attribute in the course's FK script. `ON DELETE SET NULL` nulls references; it does not delete rows.
- An `UPDATE` without a filter changes every row and does not throw an error.
- `DATE_PART('year', CURRENT_TIMESTAMP) - DATE_PART('year', birth_date)`.
- Duplicate inserts fail because primary keys must be unique.
- `ON CONFLICT (recipe_code) DO UPDATE SET …`, the `EXCLUDED` keyword, and the row-style `SET (…) = (…)`.
- Spotting errors: missing `EXCLUDED`, `NOT NULL` violations, wrong data types.
- Syntax review: `SELECT * FROM <table>` (not `@`); `ON CONFLICT … DO …` (not `SET`); `UPDATE … SET`.

---

## Lesson 1.6: Queries

Lesson goals:

- Apply SQL commands to a query in order to return information from a database.
- Explain how to filter grouped and ungrouped data.
- Identify use cases for various operators and aggregate functions.

Samira is building a shopping list and needs to know what's in the fridge, which recipes are possible, and how the roommates buy food.

### SELECT … FROM

```sql
SELECT * FROM person;                      -- * means "all": every column from person
SELECT <column_name> FROM <table_name>;    -- the words after SELECT are columns; the word after FROM is the table
```

You don't name the database in the query, because the query window already runs in `Fridge_Database`. To return several columns, separate them with **commas**:

```sql
SELECT food_name FROM food;
SELECT food_code, unit_price FROM food;
SELECT food_code, purchased_by FROM inventory;
```

Common mistakes:

- `SELECT food FROM food_name;` swaps the column and table.
- `SELECT food_code; unit_price FROM food;` uses a semicolon instead of a comma.
- `SELECT food_code, purchased_by, inventory;` is missing `FROM`.

### Aliases and result sets

**Aliases** use `AS` "to temporarily translate names in the database into something more business friendly when the output, or **result set**, is presented on the screen."

```sql
SELECT <column_name> AS <alias_name>
FROM <table_name>;
```

The rules:

- If the alias contains a space, surround it with double quotes, or square brackets in some systems.
- `AS` is optional and "you'll often see it dropped in the real world." SQL often offers several correct ways to do the same thing.

Which of these rename `last_recipe_code`?

| Code | Works in PostgreSQL? |
| --- | --- |
| `SELECT last_recipe_code AS "Last Recipe Used In"` | Yes |
| `SELECT last_recipe_code Last_Recipe_Used_In` | Yes. There is no space, so no quotes are needed. |
| `SELECT last_recipe_code [Last Recipe Used In]` | No. This works only in Microsoft SQL Server. |
| `SELECT last_recipe_code AS Last Recipe Used In` | No. The alias has spaces but no quotes. |

### Concatenation

Aliases are often used to name the result of an operation. You can concatenate two ways:

```sql
CONCAT(item1, item2)
item1 || item2
```

The two are "very similar … but not identical." They differ in how they handle NULL: Quantic says "the double pipes break when confronted with a NULL value, but `CONCAT` handles NULL values gracefully."

Full names, both ways:

```sql
SELECT CONCAT(first_name, ' ', last_name) AS full_name
FROM person;

SELECT first_name || ' ' || last_name full_name
FROM person;
```

Common mistakes:

- forgetting the `' '` space;
- `first_name CONCAT last_name`;
- single pipes `|`;
- missing a `||` between items;
- inaccurate aliases (`AS first_name`).

> **Beyond the course:** In PostgreSQL, "break" means the whole `||` expression returns **NULL**; it does not raise an error. `CONCAT` simply skips NULL arguments. So for someone with no last name, `'Lakshmi' || ' ' || NULL` yields NULL, while `CONCAT('Lakshmi', ' ', NULL)` yields `'Lakshmi '`. `CONCAT_WS(' ', first_name, last_name)` (concatenate with separator) avoids the trailing space.

### Filtering with WHERE

"`WHERE` specifies which records to return and which to exclude."

```sql
SELECT * FROM recipe
WHERE serving_size = '4';          -- serving_size is varchar, so compare to a string
```

Comparison operators: `=`, `>`, `<`, `>=`, `<=`, `!=`.

```sql
SELECT * FROM recipe    WHERE total_time < 0.5;          -- decimal; "less than", not <=
SELECT * FROM inventory WHERE status != 'expired';       -- as written on the slide; see note below
SELECT * FROM inventory WHERE purchased_by = 'KSMITH';   -- purchased by Karolin
SELECT * FROM food      WHERE calorie_count <= 100;      -- integer: no quotes
```

Lessons from the feedback:

- **Check the data dictionary for types.** Comparing `calorie_count <= '100'` treats the value as text, and `<=` on `VARCHAR` "will be based on alphabetical order."
- `status > 'expired'` excludes expired records, but it also returns only statuses that sort *later in the alphabet* than "expired."

> **Beyond the course:** The data dictionary names the status column `inventory_status`, so the runnable version is `WHERE inventory_status != 'expired'` (or the standard SQL spelling, `<>`). Watch NULLs too. `WHERE x != 'expired'` does **not** return rows where `x` is NULL, because any comparison with NULL is "unknown." Use `IS NULL`, `IS NOT NULL`, or `IS DISTINCT FROM` when NULLs matter.

### Logical operators

Quantic points to the "SQL Logical Operators" section of w3schools' operators page.

| Condition | Returns |
| --- | --- |
| `WHERE exp1 OR exp2` | records where *either* is true |
| `WHERE exp1 AND exp2` | records where *both* are true |
| `WHERE NOT exp1` | records where `exp1` is not true |
| `WHERE <attr_name> IN (exp1, exp2)` | records where the attribute's value equals either value |

"Each of these operators has different performance impacts and could have unintended consequences when it comes to things like blank and empty fields. It's important to read the docs."

`IN` filters data. It returns records whose values match the listed set; it does **not** return True or False for whether a record is in a table.

### Patterns: LIKE and wildcard characters

`LIKE` "returns records that follow a particular pattern." **Wildcard characters** are "stand-ins for other characters," represented by `%` and `_`:

- `%` matches **zero or more** characters.
- `_` matches **exactly one** character.

```sql
SELECT food_name FROM food WHERE food_name LIKE 'c%';          -- starts with c
SELECT food_name FROM food WHERE food_name LIKE 's____';       -- s + exactly 4 more: returns 'sugar'
SELECT food_name FROM food WHERE food_name LIKE '%cheese%';    -- contains "cheese"
SELECT food_name, category FROM food
WHERE food_name LIKE 'a%' OR category = 'fruit';               -- LIKE for patterns, = for equality
SELECT food_code FROM food WHERE food_code LIKE '____';        -- exactly four characters
SELECT calorie_count, unit_price FROM food
WHERE calorie_count < 50 AND unit_price <= 2;
SELECT * FROM food WHERE food_name IN ('Lemon', 'Pear', 'Tomato');
```

Common mistakes:

- `LIKE '_cheese_'` matches only one character on each side, so `'cheddar cheese'` is filtered out.
- `food_name = 'a%'` treats `%` literally, because `=` doesn't do patterns.
- `IN '____'` mixes up `IN` and `LIKE`.
- `LIKE ('Lemon','Pear','Tomato')`: `LIKE` takes a pattern, not a list.

> **Beyond the course:** `LIKE` is **case-sensitive** in PostgreSQL. `'c%'` won't match `'Coconut'`, and `category = 'fruit'` won't match `'Fruit'`. Use `ILIKE` (a PostgreSQL extension) or compare `LOWER(food_name) LIKE 'c%'`. A pattern with a leading `%` (`'%cheese%'`) can't use an ordinary B-tree index and scans the whole table. That's fine for a fridge, but it matters at scale.

### Aggregate functions

**Aggregate functions** "take many values and return just one." Aggregation helps people understand data at a glance.

| Task | Function |
| --- | --- |
| Food with the fewest calories | `MIN` |
| Number of ingredients in the Thai Chicken Wrap | `COUNT` |
| Date of the most recent purchase (the *largest* date) | `MAX` |
| Mean price of fruits | `AVG` |
| Total number of items in the fridge | `SUM` |

Aggregate functions work on many data types. `COUNT` counts records, or distinct string values. "Unlike `COUNT`, which counts the number of rows, `SUM` actually adds up individual values."

```sql
SELECT MIN(calorie_count) FROM food;               -- returns only the number, not the food's name

SELECT COUNT(ingredient_id)
FROM ingredient
WHERE recipe_code = 'THAI_CHKN_WRAP';               -- filter on recipe_code, not ingredient_id

SELECT MAX(purchased_date) FROM inventory;

SELECT AVG(unit_price)
FROM food
WHERE category = 'fruit';

SELECT SUM(food_quantity)
FROM inventory
WHERE inventory_status != 'finished';               -- exclude items that used to be in the fridge
```

Common mistakes:

- `FROM MIN(food)`: the aggregate applies to an attribute.
- `WHERE purchased_date = MAX(purchased_date)`: "aggregate functions are not allowed in `WHERE`."
- `IN category = 'fruit'` in place of `WHERE`.
- Forgetting to filter out `finished` items.

> **Beyond the course:** To get the *name* of the lowest-calorie food, either sort and take the first row, or compare against a subquery (Lesson 1.7):
>
> ```sql
> SELECT food_name, calorie_count FROM food
> ORDER BY calorie_count ASC NULLS LAST LIMIT 1;           -- one row, even if there are ties
>
> SELECT food_name, calorie_count FROM food
> WHERE calorie_count = (SELECT MIN(calorie_count) FROM food);  -- every tied row
> ```
>
> Aggregates other than `COUNT(*)` ignore NULLs. `COUNT(column)` counts non-NULL values, while `COUNT(*)` counts rows.

### GROUP BY and HAVING

`GROUP BY` "groups result sets according to the attribute specified in the query."

```sql
SELECT COUNT(inventory_id) AS Item_Count, inventory_status
FROM inventory
GROUP BY inventory_status;
```

This returns **the number of items in each status category**. It does not return the overall total or a sorted list.

Here is how many items each roommate purchased:

```sql
SELECT purchased_by, SUM(food_quantity)
FROM inventory
GROUP BY purchased_by;
```

Common mistakes:

- Selecting `last_updated_by_code` answers a different question (who updated, not who bought).
- `COUNT(food_quantity)` counts rows, so five cartons of milk in one row count as one.
- `GROUP BY food_quantity` groups by the wrong thing.

Running the correct query shows that one roommate does most of the buying.

**`HAVING` filters grouped data.** Here is a broken query:

```sql
SELECT category, AVG(unit_price)
FROM food
GROUP BY category
WHERE AVG(unit_price) <= 6;      -- ERROR: syntax error at or near "WHERE"
```

"`WHERE` doesn't work with aggregated data," and `HAVING` can use aggregate functions where `WHERE` can't. `HAVING` always comes *after* `GROUP BY`:

```sql
SELECT category, AVG(unit_price)
FROM food
GROUP BY category
HAVING AVG(unit_price) <= 6;
```

Use `WHERE` for ungrouped data and `HAVING` for grouped data.

### SQL's order of operations

"Although a query must be written in a certain order, SQL won't process its clauses from top to bottom":

1. `FROM`, `JOIN`
2. `WHERE`
3. `GROUP BY`
4. `HAVING`
5. `SELECT`
6. `ORDER BY`, `LIMIT`

"This means you can't refer to an alias in `HAVING` or `WHERE` clauses because SQL will run them before `SELECT`."

> **Beyond the course:** The same order explains several other rules:
>
> - `WHERE` can't use aggregates, because groups don't exist yet at step 2.
> - Every non-aggregated column in `SELECT` must appear in `GROUP BY`. Otherwise PostgreSQL raises "column must appear in the GROUP BY clause or be used in an aggregate function."
> - `ORDER BY` *can* use `SELECT` aliases, because it runs after `SELECT`.
> - PostgreSQL folds unquoted identifiers to lowercase, so `AS Item_Count` appears as `item_count` in the result. Quote it (`AS "Item_Count"`) to keep the capitals.
> - The full logical order also places `DISTINCT` and window functions between `SELECT` and `ORDER BY`.

### What the practice questions checked

- `*` returns all columns; `SELECT` lists columns; `FROM` names the table; the database is implied by the query window.
- Comma-separated column lists and correct clause order.
- Valid alias forms in PostgreSQL: double quotes for spaces, optional `AS`; brackets are SQL Server only.
- `CONCAT(first_name,' ',last_name) AS full_name` and `first_name || ' ' || last_name full_name`.
- `WHERE` with the correct operators and types: `< 0.5`, `!=`, `= 'KSMITH'`, `<= 100` with no quotes.
- Matching `OR`, `AND`, `NOT`, and `IN`.
- `LIKE` with `%` and `_` (`'s____'` returns sugar).
- Choosing `MIN`, `MAX`, `COUNT`, `AVG`, or `SUM`, and writing each query.
- `GROUP BY` results; `SUM` vs. `COUNT` for quantities.
- `WHERE` after `GROUP BY` is a syntax error; `HAVING` goes after `GROUP BY`.
- True/false:
  - `HAVING` is not for ungrouped data.
  - `SELECT *` returns all columns.
  - `AS` is optional.
  - `||` concatenates.
  - `LIKE` uses wildcards.
  - `IN` filters; it doesn't return True or False.

---

## Lesson 1.7: Joins and CTEs

Lesson goals:

- Describe the syntax for a query with a join.
- Write common table expressions for later use.
- Solve word problems by translating them into queries and running them in pgAdmin.

### Join types

- **Inner join:** "Only returns records that appear in both tables." It is the first and most common way to combine two tables.
- **Left join:** "Returns all records in the first table and any in both tables."
- **Right join:** "Returns all records in the second table and any in both tables."
- **Outer join:** "Returns all records in the first table, all in the second, and any in both tables."

In Venn diagram terms:

- inner join = the overlap only;
- left join = the left circle plus the overlap;
- right join = the right circle plus the overlap;
- outer join = both circles entirely.

"A left join on tables B and A is the same as a right join on tables A and B. For that reason, right joins are rarely used."

**Inner join example.** Join these on `food_code`:

```text
ingredient (abridged)                    inventory (abridged)
ingredient_id | recipe_code    | food    food_code | food_quantity | inventory_status
1             | THAI_CHKN_WRAP | CHIC    CHIC      | 6             | opened
2             | THAI_CHKN_WRAP | BASI    RADSH     | 1             | added
3             | THAI_CHKN_WRAP | MINT    BASI      | 1             | opened
```

Only `CHIC` and `BASI` are returned. `RADSH` is only in `inventory`, and `MINT` is only in `ingredient`. The result has columns from both tables. A query like this shows which of a recipe's ingredients are already in the fridge.

**Identify-the-join example.** Here are two tables:

```text
food (abridged)                              inventory (abridged)
food_code | food_name          | calories    food_code | food_quantity | inventory_status
CHER      | Cherimoya          | 75          ONIO      | 5             | added
CRAN      | Cranberries        | 46          CRAN      | 2             | added
PORK      | Pork belly, cooked | 518         PORK      | 1             | opened
```

Joining `food` to `inventory`:

| Rows in result | Join type |
| --- | --- |
| CRAN, PORK | inner |
| CHER (inventory columns blank), CRAN, PORK | left |
| CRAN, PORK, ONIO (food columns blank) | right |
| CHER, CRAN, PORK, ONIO | outer |

A cherimoya, also called a custard apple, is a fruit native to Ecuador and Peru. The slide's result images show PORK with quantity 5, while the source table shows 1. The rows present are what identify the join type.

### Join syntax

Before writing joins, keep the ER Diagram open. You must specify **matching columns**: columns that refer to the same thing in multiple tables. These are **foreign keys**: "A foreign key in one table is a primary key in another, so they refer to the same thing and, thus, match."

```sql
SELECT table1.column1, table1.column2, table2.column1
FROM table1
JOIN table2
ON table1.matching_column = table2.matching_column;
```

- `SELECT` should refer to at least one column per table. Prefix each column with its table name. "It's possible to have attributes that are named the same thing across tables. Including the table name is required because it reduces ambiguity."
- `FROM` and `JOIN` designate the tables. `ON` establishes the matching columns, which don't need to appear in `SELECT`.
- "By default, SQL assumes that `JOIN` means `INNER JOIN`." For the others, use `LEFT JOIN`, `RIGHT JOIN`, or `FULL OUTER JOIN`.
- It is false that you must set the *primary keys* of each table equal in `ON`. You connect **matching columns**.

### Worked word problems

**1. Names, calorie counts, and quantities of foods in the fridge.** Names and calories come from `food`, quantities from `inventory`. Use an inner join to leave out foods that aren't in both tables. Matching column: `food_code`, which is the primary key in `food` and a foreign key in `inventory`. The names happen to match here, but they won't always.

```sql
SELECT food.food_name, food.calorie_count, inventory.food_quantity
FROM food
INNER JOIN inventory
ON food.food_code = inventory.food_code;
```

Result: 44 rows, 3 columns. For an inner join, table order doesn't matter. A common mistake is matching `food.food_code = inventory.inventory_id`.

**2. Money wasted on expired food.** Multiply the unit price from `food` by the quantity from `inventory`, then sum:

```sql
SELECT SUM(food.unit_price * inventory.food_quantity) AS Expired_Food_Cost
FROM inventory
JOIN food
ON inventory.food_code = food.food_code
WHERE inventory.inventory_status IN ('expired');     -- = 'expired' also works
```

For summing, an inner join or a left join both work. Rows with missing values contribute nothing to a `SUM`. `FULL OUTER JOIN` adds nothing useful, because a food with no price or quantity can't be included in the calculation.

**3. Is there juice?**

```sql
SELECT inventory.inventory_status, food.food_name
FROM inventory
JOIN food
ON inventory.food_code = food.food_code
WHERE inventory.inventory_status NOT IN ('finished') AND food_name LIKE '%juice%';
```

The answer is **yes**. Changing the pattern to `'%milk%'` returns **no** rows.

> **Beyond the course:** Practical details for joins:
>
> - **Table aliases** keep joins short: `FROM food f JOIN inventory i ON f.food_code = i.food_code`.
> - **`USING (food_code)`** is shorthand when the matching columns share a name, and it outputs a single merged `food_code` column. In a `FULL OUTER JOIN` written with `ON`, `SELECT food.food_code` is NULL for rows that exist only in `inventory`, such as ONIO. Use `COALESCE(food.food_code, inventory.food_code)` or `USING` to show a code for every row.
> - The SQL standard calls left, right, and full joins all **outer** joins (`LEFT OUTER JOIN`, and so on). Quantic's "outer join" is the **full** outer join.
> - A left join followed by a `WHERE` condition on the right table quietly turns it back into an inner join, because NULLs fail the condition. Put such conditions in the `ON` clause instead.

### Subqueries and CTEs

To break a complex query into parts:

- A **subquery** is "a query surrounded by parentheses and nested inside another query."
- A **common table expression (CTE)** is "a query that names a result set, which can then be called inside another query."

They operate similarly. Quantic teaches CTEs because they're more readable and reusable, and links a Towards Data Science comparison of the two.

```sql
WITH <CTE_name> AS (<query>)
```

**Cost of each recipe, then the average recipe cost:**

```sql
WITH T1 AS (
    SELECT recipe.recipe_name, SUM(food.unit_price) AS Cost
    FROM recipe
    JOIN ingredient ON recipe.recipe_code = ingredient.recipe_code
    JOIN food ON ingredient.food_code = food.food_code
    GROUP BY recipe_name)

SELECT AVG(Cost)
FROM T1;
```

`T1` returns the summed cost of foods, grouped by recipe. The main query averages it. This example also shows a three-table join, chaining `recipe → ingredient → food` through the junction table.

**Multiple CTEs:** "Multiple CTEs are separated by commas, and the second CTE only needs the `AS` keyword." Writing `WITH` again is a syntax error.

```sql
WITH T1 AS (
    SELECT recipe.recipe_name, SUM(food.unit_price) AS Cost
    FROM recipe
    JOIN ingredient ON recipe.recipe_code = ingredient.recipe_code
    JOIN food ON ingredient.food_code = food.food_code
    GROUP BY recipe_name),

T2 AS (
    SELECT MIN(Cost) AS Cheapest_Recipe_Cost
    FROM T1)

SELECT T1.recipe_name, T2.Cheapest_Recipe_Cost
FROM T1
JOIN T2
ON T1.Cost = T2.Cheapest_Recipe_Cost;
```

Notes from the exercise:

- `FROM T1` in the second CTE is correct, because "`FROM` always references a table." Here that table is the result set created by `T1`, which is why the alias `Cost` is available.
- CTEs on their own aren't a complete statement. Running them without a final query is a syntax error. To inspect each one, append `SELECT * FROM T1;` or `SELECT * FROM T2;` and run it.
- `T2.recipe_name` doesn't exist, since `T2` has only `Cheapest_Recipe_Cost`.
- A `LEFT JOIN` here would return every recipe name, with a cost only for the cheapest.
- `T1.recipe_name = T2.Cheapest_Recipe_Cost` is wrong: matching columns go in `ON`, and these aren't even the same data type.

**Recipes that cost more than average.** This version filters instead of joining:

```sql
WITH T1 AS (
    SELECT recipe.recipe_name, SUM(food.unit_price) AS Cost
    FROM recipe
    INNER JOIN ingredient ON recipe.recipe_code = ingredient.recipe_code
    INNER JOIN food ON ingredient.food_code = food.food_code
    GROUP BY recipe_name),

T2 AS (
    SELECT AVG(Cost) AS Average_Recipe_Cost
    FROM T1)

SELECT T1.recipe_name, T1.Cost
FROM T1, T2
WHERE Cost > Average_Recipe_Cost;
```

The main query returns information only from `T1`. "`T2` simply helps us filter the recipes."

> **Beyond the course:** Notes on these examples:
>
> - `FROM T1, T2` is an implicit **cross join**: every row of `T1` paired with every row of `T2`. It's safe here only because `T2` has exactly one row.
> - The same filter as a subquery is `SELECT recipe_name, Cost FROM T1 WHERE Cost > (SELECT AVG(Cost) FROM T1);`.
> - The cost model sums one `unit_price` per ingredient and ignores `unit_quantity`, which is free text ("a pinch"). A real cost would need a numeric quantity column.
> - Grouping by `recipe_name` would merge two recipes that share a name. Grouping by `recipe.recipe_code, recipe.recipe_name` is safer.
> - Since PostgreSQL 12, simple CTEs can be inlined by the planner, so CTEs no longer carry the automatic performance penalty they once did.
> - `WITH RECURSIVE` handles hierarchical data such as trees and graphs.

### What the practice questions checked

- Which records an inner join returns (CHIC and BASI), and why RADSH and MINT drop out.
- Matching Venn diagrams to the four join types; why right joins are rare.
- Identifying outer, inner, right, and left joins from result sets.
- Foreign keys are the matching columns.
- Choosing the tables and join type for a word problem; prefixing columns with table names; writing the full join with the correct `ON`.
- Filling in the expired-food cost query; inner or left join both work when summing.
- Composing the juice query with `SELECT`, `FROM`, `JOIN`, `ON`, `WHERE`, `NOT IN`, `LIKE`.
- Reading a CTE (cost per recipe, then the average).
- Chaining CTEs with a comma and no second `WITH`; `MIN(Cost)`; `FROM T1`.
- Joining CTEs on `T1.Cost = T2.Cheapest_Recipe_Cost`.
- Above-average recipes with `WHERE Cost > Average_Recipe_Cost`.
- True/false:
  - Joins combine tables.
  - `ON` connects matching columns, not necessarily primary keys.
  - An outer join is not "only shared records."
  - CTEs and subqueries nest queries.
  - The CTE syntax is `WITH <CTE_name> AS (<query>)`.
  - Multiple CTEs can be referenced in one query.

---

## Lesson 1.8: Formatting Result Sets and Writing Efficient Queries

Lesson goals:

- Apply new syntax to sort and limit result sets.
- Implement a query as a stored procedure.
- Identify the database context.
- Export result sets as CSV files.
- Explain record locking.

This lesson's slide text was not captured. The content below comes from Quantic's course summary and the lesson's images.

### Sorting and limiting

- **`ORDER BY`** "determines the order that results are presented in."
- **`LIMIT`** "determines how many records are returned in the result set."

In the order of operations, both run **last** (step 6), after `SELECT`.

> **Beyond the course:** Usage examples:
>
> ```sql
> -- five most expensive foods
> SELECT food_name, unit_price
> FROM food
> ORDER BY unit_price DESC NULLS LAST, food_name ASC   -- ASC is the default; ties broken by name
> LIMIT 5;
>
> -- items expiring soonest that aren't finished
> SELECT i.inventory_id, f.food_name, i.expiration_date
> FROM inventory i JOIN food f ON f.food_code = i.food_code
> WHERE i.inventory_status <> 'finished'
> ORDER BY i.expiration_date
> LIMIT 10;
> ```
>
> - Without `ORDER BY`, row order is **not guaranteed**. That is why 1NF can say record order doesn't matter, and why `LIMIT` without `ORDER BY` returns an arbitrary subset.
> - `OFFSET n` skips rows for pagination. The SQL-standard spelling of `LIMIT` is `FETCH FIRST n ROWS ONLY`.
> - Because `ORDER BY` runs after `SELECT`, it may use column aliases.

### Stored procedures

A **stored procedure** is "a pre-compiled SQL statement that helps automate routine tasks," and "queries can be saved as stored procedures."

> **Beyond the course:** PostgreSQL offers several ways to save logic, and the right one depends on what you need back:
>
> - **View:** a saved `SELECT` you query like a table. Best for saving a query whose results you want to read.
>
>   ```sql
>   CREATE VIEW expired_food_cost AS
>   SELECT SUM(f.unit_price * i.food_quantity) AS expired_food_cost
>   FROM inventory i JOIN food f ON f.food_code = i.food_code
>   WHERE i.inventory_status = 'expired';
>
>   SELECT * FROM expired_food_cost;
>   ```
>
> - **Function:** can take parameters and return a value or a table.
>
>   ```sql
>   CREATE FUNCTION items_bought_by(p_person VARCHAR)
>   RETURNS TABLE (food_name VARCHAR, food_quantity INT)
>   LANGUAGE sql AS $$
>       SELECT f.food_name, i.food_quantity
>       FROM inventory i JOIN food f ON f.food_code = i.food_code
>       WHERE i.purchased_by = p_person;
>   $$;
>
>   SELECT * FROM items_bought_by('KSMITH');
>   ```
>
> - **Procedure** (`CREATE PROCEDURE`, PostgreSQL 11+, run with `CALL`): suited to actions such as maintenance or batch updates, and it can commit transactions inside itself.
>
>   ```sql
>   CREATE PROCEDURE mark_expired()
>   LANGUAGE sql AS $$
>       UPDATE inventory SET inventory_status = 'expired'
>       WHERE expiration_date < CURRENT_DATE AND inventory_status <> 'finished';
>   $$;
>
>   CALL mark_expired();
>   ```
>
> "Pre-compiled" is a loose description in PostgreSQL. Plans for statements inside PL/pgSQL code are cached per session, but nothing is compiled ahead of time. The real benefits are reuse, encapsulation, and fewer round trips between app and database.

### Database context

**Database context:** "The connection at the top of a query window specifying the database." The lesson shows three examples:

```text
Fridge_Database/postgres@Fridge_Server   -- database Fridge_Database, user postgres, server Fridge_Server
postgres/postgres@PostgreSQL 14          -- the default "postgres" database on another server
Fridge_Database
```

If the context points at the wrong database, queries against `food` or `inventory` fail because those tables don't exist there. Always check the context before running code. This is also why queries never need to name the database.

### Exporting result sets

"Result sets can be exported as CSV files to present to stakeholders." pgAdmin can do this from the query results, or with the table's **Import/Export Data…** dialog.

> **Beyond the course:** You can also export from SQL. Server-side: `COPY (SELECT …) TO '/path/out.csv' WITH (FORMAT csv, HEADER true);`. Client-side in `psql`: `\copy (SELECT …) TO 'out.csv' WITH (FORMAT csv, HEADER true)`. The client-side form writes to your own machine instead of the database server's filesystem.

### Record locking

"**Record locking** tools prevent two transactions from modifying or deleting the same record." Locking supports the *isolation* property of ACID.

> **Beyond the course:** PostgreSQL locks rows automatically. An `UPDATE` or `DELETE` locks the rows it touches until the transaction ends, and a second writer to the same row waits. You can also lock explicitly while you read, so nobody changes a row between your read and your write:
>
> ```sql
> BEGIN;
> SELECT food_quantity FROM inventory WHERE inventory_id = 7 FOR UPDATE;  -- lock this row
> UPDATE inventory SET food_quantity = food_quantity - 1 WHERE inventory_id = 7;
> COMMIT;                                                                  -- lock released
> ```
>
> - Without the lock, two roommates' apps could both read quantity 1 and both write 0. This is a "lost update."
> - Readers aren't blocked by writers, thanks to PostgreSQL's MVCC (multi-version concurrency control).
> - Two transactions that each wait for the other's lock cause a *deadlock*. PostgreSQL detects it and aborts one of them.
> - `FOR UPDATE SKIP LOCKED` is a common pattern for job queues.

### Writing efficient queries

The course summary pairs this lesson's formatting topics with efficiency. It also lists **indexes**, "a data structure that labels data to speed up queries," among the core vocabulary in Lesson 1.1.

> **Beyond the course:** Habits that matter at scale:
>
> - Select only the columns you need rather than `*`.
> - Filter early with `WHERE`, so less data reaches `GROUP BY` and the joins.
> - Index the columns you filter and join on, especially foreign keys.
> - Avoid leading-wildcard `LIKE` on large tables.
> - Use `LIMIT` when you need only a sample.
> - Read the query plan. `EXPLAIN` shows the plan; `EXPLAIN ANALYZE` runs the query and shows real timings, so you can see whether an index is being used.

### What the practice questions checked

No practice questions were captured for this lesson. The tutor prompts asked:

- what `ON` does in a join (it specifies the matching columns that link the tables);
- what record locking does (it prevents two transactions from modifying or deleting the same record at the same time).

---

## Glossary

- **ACID:** The four properties a database must have to keep its data's quality and reliability: Atomicity, Consistency, Isolation, Durability.
- **Aggregate functions:** Functions that take many values and return just one, such as `MIN`, `MAX`, `COUNT`, `AVG`, `SUM`.
- **Aliases:** Temporary, more business-friendly names, created with `AS` (which is optional), used when the result set is presented on screen.
- **Atomicity:** Multi-part transactions don't succeed unless all parts succeed.
- **Attribute:** A column in a table. In ER design, a characteristic of an entity that will become a column.
- **Business rules:** Organization-specific rules for data. They can apply to a single attribute or to relationships between entities.
- **Common table expression (CTE):** A query that names a result set, which can then be called inside another query. Syntax: `WITH <CTE_name> AS (<query>)`.
- **Composite primary key:** A primary key made up of two or more attributes.
- **Consistency:** The database is correct before and after every transaction.
- **Constraints:** Rules for data in a column that help enforce an organization's business rules: `CHECK`, `UNIQUE`, `NOT NULL`, `PRIMARY KEY`, `FOREIGN KEY`.
- **Data dictionary:** A compilation of a database's business rules, entities, attributes, relationships, data types, constraints, and other specifications.
- **Data integrity:** The accuracy, completeness, and consistency of the information in a database.
- **Data redundancy:** Multiple occurrences of the same piece of data.
- **Data value:** A single piece of data.
- **Database:** An organized collection of electronic information that's accessed via computing devices.
- **Database context:** The connection at the top of a query window specifying the database.
- **Durability:** Once data is written, it becomes permanent to prevent loss.
- **Entities:** Objects and events from the real-world context, which will become tables in the database.
- **Entity-Relationship Diagram (ER Diagram):** A detailed roadmap showing the data being collected and the relationships between data.
- **EXCLUDED:** In `ON CONFLICT … DO UPDATE`, a reference to the values that were not inserted because of the conflict.
- **First normal form (1NF):** Each column name is unique, each data value contains only one piece of data, and each column contains data in one format.
- **Foreign keys:** Attributes that reference the primary key of another table.
- **Index:** A data structure that labels data to speed up queries.
- **Inner join:** Returns only records that appear in both tables. It is the default meaning of `JOIN`.
- **Isolation:** Concurrent transactions are kept separate to prevent errors.
- **Junction table:** A solution to redundant data in many-to-many relationships. It adds a table to create multiple one-to-many relationships.
- **Left join:** Returns all records in the first table and any in both tables.
- **Many-to-many relationship:** An object of type A is related to many objects of type B, and an object of type B is also related to many objects of type A.
- **Matching columns:** Columns that refer to the same thing in multiple tables (foreign keys and the primary keys they reference). They are set equal in a join's `ON` clause.
- **Non-relational database:** A database model with greater flexibility to handle unstructured data, change the schema, deal with incomplete data, and scale in size. Also called Not Only SQL or NoSQL.
- **Normalization:** The process of ensuring data integrity. Its goals are to maintain consistency, prevent data redundancy, and ensure proper data dependencies.
- **One-to-many relationship:** One object of type A is related to many objects of type B.
- **One-to-one relationship:** An object of type A relates to just one object of type B.
- **Outer join:** Returns all records in the first table, all in the second, and any in both tables. In SQL, `FULL OUTER JOIN`.
- **Partial dependency:** A column in a table with a composite primary key that depends on only part of that key. 2NF eliminates these.
- **Primary key:** A unique ID for each record. It should be unique, not null, not reliant on sensitive personal info, and not modified often (especially not by end users).
- **Query:** A request for information from a database.
- **Record:** A row in a table.
- **Record locking:** Tools that prevent two transactions from modifying or deleting the same record.
- **Relational database:** A database model made up of interconnected tables, built from attributes, records, primary keys, and data values.
- **Relational schema:** A model that shows how tables will be built and connected in the database. Table name first, columns in parentheses, primary key underlined.
- **Result set:** The output of a query as presented on screen.
- **Right join:** Returns all records in the second table and any in both tables.
- **Second normal form (2NF):** Eliminates partial dependencies.
- **Stored procedure:** A pre-compiled SQL statement that helps automate routine tasks. Queries can be saved as stored procedures.
- **Structured Query Language (SQL):** A programming language used to create, manage, and manipulate a database.
- **Subquery:** A query surrounded by parentheses and nested inside another query.
- **Third normal form (3NF):** Requires tables to avoid transitive dependencies.
- **Transaction:** A set of database operations that work together as a unit.
- **Transitive dependency:** When one column depends on another column more than it depends on the primary key.
- **Trigger:** An action or stored procedure that runs when a particular condition occurs. Conditions: `ON DELETE`, `ON UPDATE`, `ON CONFLICT`. Actions: `SET NULL`, `CASCADE`, `DO NOTHING`, `DO UPDATE SET`.
- **Unnormalized form (UNF):** Data that hasn't been normalized. It may be redundant and meets none of the normal-form criteria.
- **View:** A filtered set of data formatted for display.
- **Wildcard characters:** Stand-ins for other characters, used with `LIKE`. `%` matches zero or more characters; `_` matches exactly one.

---

## Where Quantic differs from other sources

- **"Trigger."** Quantic groups `ON DELETE`/`ON UPDATE` with `SET NULL`/`CASCADE`, and also `ON CONFLICT … DO NOTHING/DO UPDATE SET`, under the name *trigger*. In PostgreSQL and standard SQL, these are two different features. The first are **referential actions**, part of a foreign key constraint. The second is the **upsert clause** of `INSERT`. A *trigger* is a separate object (`CREATE TRIGGER`) that runs a function before or after row events. For the course, use Quantic's term. Elsewhere, expect "trigger" to mean `CREATE TRIGGER`. Quantic's list of actions also leaves out `NO ACTION` (the default), `RESTRICT`, and `SET DEFAULT`.
- **"Outer join."** Quantic uses "outer join" to mean the **full** outer join only. Standard terminology counts left and right joins as outer joins too (`LEFT OUTER JOIN`, `RIGHT OUTER JOIN`, `FULL OUTER JOIN`).
- **Normal-form definitions.** Quantic's 1NF rules (unique column names, one value per cell, one format per column) are a practical paraphrase. Formal 1NF is about atomic values and no repeating groups, and unique column names and consistent types are already part of the relational model. Quantic's 3NF wording ("depends on another column *more than* it depends on the primary key") is informal. The formal definition is a functional dependency chain key → non-key → non-key. Quantic's `unit_price_currency` example is better read as "this column describes another column rather than the entity." A price value doesn't strictly determine its currency.
- **Normalization vs. integrity.** Quantic defines normalization as "the process of ensuring data integrity." Most texts define it more narrowly: restructuring tables to reduce redundancy and update anomalies. Integrity is also enforced by constraints, types, and transactions.
- **View, index, stored procedure.**
  - Quantic: a view is a "filtered set of data formatted for display." Elsewhere: a named, stored query that acts as a virtual table, with no formatting involved.
  - Quantic: an index "labels data." Elsewhere: usually a B-tree that maps key values to row locations.
  - Quantic: a stored procedure is "pre-compiled." In PostgreSQL that's loose. And for *saving a query whose results you want back*, a view or a function is the usual tool, not `CREATE PROCEDURE`.
- **NOT NULL.** "A record can't point to a NULL value" means the column can't contain NULL.
- **Durability.** Quantic says "once data is written." Precisely, the guarantee applies once a transaction is **committed**.
- **`||` with NULL.** Quantic says double pipes "break." In PostgreSQL, the result becomes NULL; no error is raised.
- **Alias brackets.** Slide 5's explanation says aliases with spaces can use double quotes *or* square brackets. Its own feedback then clarifies that brackets work only in Microsoft SQL Server. In PostgreSQL, use double quotes.
- **Quoting constraint names.** Quantic's feedback says "Don't forget quotes around the name!" PostgreSQL doesn't require quotes. Unquoted identifiers are folded to lowercase, so an all-lowercase name like `foreign_key_inventory_purchased_by` works either way. Quotes matter only for mixed case or special characters, and once a name is created with quotes it must always be referenced with matching quotes.
- **(min,max) cardinality placement.** Quantic writes each pair beside the entity whose participation it describes, so `(1,1)` appears on the "many" side's entity. UML and look-across notations place multiplicities the opposite way.
- **Codes vs. surrogate IDs.** Quantic prefers meaningful codes (`APPL`, `KSMITH`) as primary keys. Many practitioners prefer meaningless surrogate keys (identity integers or UUIDs) because meaningful values sometimes do need to change, for example when a person's name changes. Both approaches are common. Quantic's own `inventory` and `ingredient` tables use integer IDs.
- **Age calculation.** Quantic's `DATE_PART('year', …)` subtraction is approximate: it is a year too high before each person's birthday. Storing `age` at all duplicates information already in `birth_date`. `AGE()` and computing at query time avoid both problems.
- **Sample-code slips.**
  - The summary's `CREATE TABLE` shows a trailing comma after the last column, which PostgreSQL rejects.
  - One Lesson 1.6 answer filters on `status`, but the column is `inventory_status`.
  - The `ingredient.recipe_code` foreign key pairs `ON DELETE SET NULL` with a column the data dictionary marks Not Null.
  - The Lesson 9 Hotel diagram appears to reverse the crow's-foot ends on the `guest_booking`–`booking` line.

---

## Further reading

### PostgreSQL official documentation

- [Joins Between Tables (tutorial)](https://www.postgresql.org/docs/current/tutorial-join.html): the official introduction to inner, outer, and self joins, with small examples.
- [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html): `CHECK`, `NOT NULL`, `UNIQUE`, primary and foreign keys, and the full list of referential actions (`NO ACTION`, `RESTRICT`, `CASCADE`, `SET NULL`, `SET DEFAULT`).
- [INSERT](https://www.postgresql.org/docs/current/sql-insert.html): the authoritative reference for `ON CONFLICT`, conflict targets, `DO NOTHING`/`DO UPDATE`, and `EXCLUDED`.
- [SELECT](https://www.postgresql.org/docs/current/sql-select.html): the complete grammar for `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`/`OFFSET`, and the locking clauses (`FOR UPDATE`).
- [WITH Queries (Common Table Expressions)](https://www.postgresql.org/docs/current/queries-with.html): CTEs, including recursive CTEs and data-modifying CTEs.
- [Aggregate Functions](https://www.postgresql.org/docs/16/functions-aggregate.html): every built-in aggregate, with NULL-handling notes.
- [Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html): `LIKE`, `ILIKE`, `SIMILAR TO`, and regular expressions.
- [Date/Time Functions and Operators](https://www.postgresql.org/docs/current/functions-datetime.html): `date_part`, `EXTRACT`, `AGE`, `CURRENT_TIMESTAMP`, and date arithmetic.
- [COPY](https://www.postgresql.org/docs/current/sql-copy.html): bulk import and export between tables and files (CSV options, headers).
- [CREATE VIEW](https://www.postgresql.org/docs/12/sql-createview.html): saving a query as a virtual table.
- [CREATE PROCEDURE](https://www.postgresql.org/docs/current/sql-createprocedure.html): PostgreSQL's procedures, and how they differ from functions.
- [Indexes: Introduction](https://www.postgresql.org/docs/current/indexes-intro.html): what indexes are, how they speed up queries, and what they cost.
- [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html): the isolation levels behind the "I" in ACID, and the anomalies each one prevents.
- [Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html): table and row-level locks, `FOR UPDATE`/`FOR SHARE`, and deadlocks. This is the depth behind "record locking."

### Tools

- [pgAdmin 4: Import/Export Data Dialog](https://www.pgadmin.org/docs/pgadmin4/latest/import_export_data.html): the dialog used in the course to load and export CSV files.

### Design, ER modeling, and normalization

- [Peter Chen, "The Entity-Relationship Model: Toward a Unified View of Data"](https://www.csc.lsu.edu/~chen/pdf/erd-5-pages.pdf): the 1976 paper that introduced ER modeling, the origin of the diamond-and-box diagrams.
- [William Kent, "A Simple Guide to Five Normal Forms in Relational Database Theory"](https://www.bkent.net/Doc/simple5.htm): a short, classic, plain-language explanation of 1NF through 5NF.
- [Database normalization (Wikipedia)](https://en.wikipedia.org/wiki/Database_normalization): an overview of all normal forms, with a worked example carried through each step.
- [Third normal form (Wikipedia)](https://en.wikipedia.org/wiki/Third_normal_form): the formal definition of transitive dependency, for comparison with Quantic's informal one.

### Transactions and performance

- [Database transaction (Wikipedia)](https://en.wikipedia.org/wiki/Database_transaction): what transactions are and how they relate to ACID and concurrency control.
- [Use The Index, Luke](https://use-the-index-luke.com/): a free, developer-focused book on SQL indexing and query performance, with PostgreSQL coverage. The best next step for the "writing efficient queries" half of Lesson 1.8.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 8 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
