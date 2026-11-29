# Presentation script

Target length is about 9 minutes (the limit is 5 to 10). Lines in `[brackets]` say what should
be on screen; everything else is spoken. Timings are cumulative.

## Before you record

Not read aloud. Do these in order; steps 3 and 4 set up the "fully booked" demonstration.

1. Pick a demo date: a Saturday one to three weeks out. Below, `<DATE>` is that date as
   `YYYY-MM-DD` and `<DAY>` is how it reads aloud, for example "Saturday, December 12".
2. Wake the API so the first request isn't slow: open
   <https://quantic-web-app-design-backend-8bc8c929c4b4.herokuapp.com/api/health>.
3. In a browser tab, open <https://cafe-fausse-cuisine.netlify.app/reservations> and choose
   `<DATE>`. Leave this tab open; it is "the reservations tab" below. 7:30 PM should show as
   available.
4. Only after that, fill every table at 7:30 PM from a terminal:
   `heroku run -a quantic-web-app-design-backend -- flask --app cafe_fausse.app fill-slot <DATE>T19:30`
   The open tab still shows 7:30 PM as free, as if another guest took the last table while you
   were filling in the form.
5. In a second terminal, run `heroku pg:psql -a quantic-web-app-design-backend` and keep the
   queries from the [appendix](#appendix-queries) ready to paste.
6. Open these files in VS Code, in this order:
   1. `submission/README.md`
   2. `frontend/package.json`
   3. `frontend/src/router.tsx`
   4. `frontend/src/pages/GalleryPage.module.css`
   5. `backend/cafe_fausse/models.py`
   6. `backend/cafe_fausse/reservations.py`
   7. `backend/tests/test_api.py`
   8. `submission/ai-tooling.md`
7. Use email addresses that aren't in the database yet: `ada.demo@example.com` for the
   newsletter and `alan.demo@example.com` for the booking. Change them if you record again.
8. Have Chrome DevTools' device toolbar ready, with your government ID in reach and the camera on.

## 1. Introduction (0:00 to 0:30)

[Camera; hold your ID up so your name and photo are legible]

Hi, I'm Neil Hendren, and this is my Web Application and Interface Design project: a full-stack
website for Café Fausse, a fine-dining Italian restaurant in Washington, DC. I'll walk through
all five pages, the newsletter sign-up and the reservation system, show their effect on the
database, and explain the main implementation decisions.

## 2. Architecture (0:30 to 1:15)

[submission/README.md]

The repository has two parts. The front end is a React 19 single-page app written in TypeScript
and built with Vite. The back end is a Flask API backed by PostgreSQL. The site is live: the front
end is on Netlify, and the API and its Postgres database are on Heroku.

[frontend/package.json]

I kept the front end's dependencies deliberately small: React, React Router for client-side
routing, and two self-hosted fonts. The dev dependencies are Vite, TypeScript and React's type
packages. The lightbox, the parallax effects and the form validation are all hand-built rather
than pulled in from libraries.

[frontend/src/router.tsx]

React Router defines the five required pages, plus a 404 page. They share one layout with the
header, navigation and footer. Both forms submit through router actions, so validation and API
calls live outside the page components.

## 3. Home page (1:15 to 2:00)

[https://cafe-fausse-cuisine.netlify.app/; scroll slowly]

The home page puts the restaurant's name front and center over the dining room. The photo
drifts slower than the page as you scroll, which is the parallax effect. Right below it are the
address, phone number and opening hours from the requirements. Further down are an
introduction, a scrolling band of awards and press quotes, the signature dishes with prices, a
private-events section, and links to every page. The whole site shares one earth-toned palette
of walnut, linen, terracotta, olive and brass, with a serif display font, so it feels like one
brand throughout.

## 4. Menu (2:00 to 2:25)

[Click "Menu" in the navigation; scroll, then click a category in the sticky bar]

The menu has every item, description and price from the requirements, grouped into starters,
main courses, desserts and beverages. The category bar stays pinned as you scroll, highlights
the section you're reading, and jumps to a category when you click it.

## 5. About Us (2:25 to 2:50)

[Click "About Us"; scroll]

About Us tells the restaurant's history and mission. It profiles the two founders, Chef Antonio
Rossi and Maria Lopez, and covers the commitment to excellent food and locally sourced
ingredients. It finishes with a timeline and the team.

## 6. Gallery (2:50 to 3:25)

[Click "Gallery"; click the "Cuisine" filter, then "All"; open a photo, press the arrow key,
then Escape]

The gallery shows the interior, dishes and special events, and can be filtered by category.
Clicking a photo opens the lightbox: arrow keys or a swipe move between images, and Escape
closes it. Below that are the three awards and the customer reviews from the requirements.

## 7. Responsive design (3:25 to 3:55)

[Turn on the DevTools device toolbar at phone width; open and close the menu button; scroll the
gallery]

The site is designed mobile first. On a phone the navigation collapses behind a menu button, and
the layouts reflow to a single column.

[frontend/src/pages/GalleryPage.module.css, the `.grid` rule]

Every layout uses CSS Grid, through CSS Modules scoped to each page. Base styles target phones,
and media queries add columns on wider screens. In the gallery, landscape photos span two
columns, and dense auto-placement fills the gaps.

[Turn the device toolbar off]

## 8. Newsletter sign-up and the database (3:55 to 4:45)

[Terminal with psql; run the customers query]

Before signing up, here are the newest customers in the production database.

[Footer of the site; type `ada.demo@` and press Subscribe]

The sign-up form validates the email format, and the server checks it again.

[Correct it to `ada.demo@example.com`; press Subscribe]

Now the sign-up succeeds.

[psql; run the customers query again]

The new email appears in the customers table with `newsletter_signup` set to true. A sign-up
only needs an email address, so the name is empty.

## 9. Reservations (4:45 to 6:30)

[The reservations tab prepared earlier, with `<DATE>` already chosen]

The reservation form asks for a time slot, the number of guests, a name, an email address and an
optional phone number. Picking a date loads live availability from the API. Seatings run every
30 minutes from 5 PM until an hour before closing, which is 10 PM on Saturdays. Slots close to
running out show how many tables are left.

[Choose 7:30 PM, 2 guests, name "Alan Turing", email `alan.demo@`, phone `202-555-0199`; click
Confirm]

Validation runs on every field and moves focus to the first problem.

[Fix the email to `alan.demo@example.com`; click Confirm]

This page loaded before the last table at 7:30 went, so it still showed that time as open.
When I submit, the server rechecks availability, finds all 30 tables taken, and tells me to pick
another time. The page refreshes its availability, and 7:30 now shows as fully booked.

[Choose 7:00 PM and 4 guests, tick the newsletter box, and click Confirm]

At 7:00 there's room, so the booking goes through. The confirmation shows the table the server
assigned at random from the free ones, along with a confirmation number.

[psql; run the reservations query, the per-slot count query and the customers query]

In the database there's a new reservation for Alan at 7 PM, at the same table the confirmation
showed. The 7:30 slot holds exactly 30 reservations, one per table. Alan appears once in
customers, with his phone number and the newsletter flag he ticked. The rejected 7:30 attempt
left nothing behind.

## 10. Back-end code (6:30 to 7:45)

[backend/cafe_fausse/models.py]

The two tables match the specification: Customers, with an ID, name, email, phone number and
newsletter flag, and Reservations, with an ID, customer ID, time slot and table number, plus
the party size. Two unique constraints let the database itself refuse a double-booked table or
a duplicate booking. Alembic manages the schema, and Heroku runs the migrations on every
release.

[backend/cafe_fausse/reservations.py, the `book` function]

A booking happens in one transaction:

- First, the server checks that the slot is a real seating, inside the 60-day window, with at
  least 30 minutes' notice, all measured in Washington time whatever the guest's time zone.
- Then it takes a PostgreSQL lock for that slot, so simultaneous bookings for it wait in line
  instead of racing each other.
- It inserts the customer, or updates them if the email already exists.
- It refuses if this customer already holds the slot or if all 30 tables are taken. Otherwise
  it picks a random free table.

Any refusal rolls back the whole transaction, including the customer row. Request bodies are
validated with pydantic, using the same messages as the front end.

[backend/tests/test_api.py, `test_concurrent_bookings_never_share_a_table`]

This test fires 36 simultaneous bookings at one 30-table slot. Exactly 30 succeed, each at a
different table. It's one of 48 back-end tests, and both halves pass strict type checking.

## 11. Decisions and AI tooling (7:45 to 8:40)

[submission/ai-tooling.md]

A few decisions shaped the project:

- React Router's actions keep form handling out of the pages.
- Hand-built components keep the dependency list short.
- CSS Grid is used for every layout.
- SQLAlchemy and Alembic give typed models and repeatable migrations.
- Hosting the two halves separately keeps each simple; CORS limits the API to the site's own
  origin.

I built the project with Claude Code as a pair programmer. I wrote project instructions it had
to follow, and made the design decisions and every commit myself. What worked best was the
verification loop: strict type checks and tests, screenshots in a real browser, and a separate
AI reviewer. That loop caught real bugs, such as "today" being calculated in the visitor's time
zone instead of the restaurant's. The file on screen covers what worked and what didn't.

## 12. Close (8:40 to 9:00)

[Camera, or the live home page]

The repository has all the source code, a README with setup and run instructions, the AI tooling
notes, and links to the live site. Thanks for watching.

## Appendix: queries

Paste these into `heroku pg:psql`. Replace `<DATE>` with the demo date.

```sql
-- Newest customers (section 8, and section 9 at the end)
SELECT customer_id, customer_name, email, phone_number, newsletter_signup
FROM customers ORDER BY created_at DESC LIMIT 3;

-- Newest reservations (section 9)
SELECT reservation_id, customer_id, time_slot, table_number, guests
FROM reservations ORDER BY created_at DESC LIMIT 3;

-- Tables booked per seating on the demo date (section 9)
SELECT time_slot, count(*) AS tables_booked
FROM reservations WHERE time_slot::date = '<DATE>'
GROUP BY time_slot ORDER BY time_slot;
```
