# A-Level Chemistry Mastery — course sales & lessons platform

A small full-stack website for an A-Level Chemistry teacher: a public sales
site, student registration and login, paid course enrollment via **PayPal**
and **Orange Money**, and gated lesson content (pre-recorded video, live
sessions, and written worksheets) that only unlocks once a student has paid.

It ships pre-loaded with three real courses built from your own worksheets:

1. **Equilibrium Mastery** — from the Equilibrium Survival Kit & Visual Summary ($25)
2. **Hess's Law & Thermochemistry Workshop** — from the Hess's Law worksheet ($18)
3. **AS/A Level Chemistry Exam-Prep Live Group** — from the Top 10 Exam Mistakes
   flyer, with that lesson as a free preview and two weekly live classes ($99)

Each course's original PDF is linked for download under its free-preview
lesson, and gated/paywalled lessons render the full worksheet content inline
once a student has paid.

## Front end: one file

The whole front end (every page, all styling, all client logic) lives in a
single file: `public/index.html`. It's a small hash-routed single-page app
(`#/courses`, `#/course/<id>`, `#/login`, `#/dashboard`, `#/teacher`, etc.)
that talks to the Express API in `src/`. You can open and edit it as one
file, but it still needs the Node server running — it calls `/api/...`
endpoints for everything (courses, auth, payments, lesson content), it
doesn't work if you just double-click the HTML file with no server behind it.

## 1. Install and run locally

```bash
npm install
cp .env.example .env
# then edit .env — see section 2 below
npm start
```

Open http://localhost:3000. A teacher account is created automatically on
first run, using the `ADMIN_EMAIL` / `ADMIN_PASSWORD` from your `.env`.

## 2. Setting up PayPal (self-serve, do this first)

1. Create a free account at https://developer.paypal.com/dashboard/.
2. Under **Apps & Credentials**, create an app — this gives you a
   **Client ID** and **Secret** immediately, no approval wait.
3. Put those into `.env` as `PAYPAL_CLIENT_ID` / `PAYPAL_CLIENT_SECRET`,
   with `PAYPAL_MODE=sandbox`.
4. Test a full payment with a PayPal **sandbox buyer account** (the
   dashboard gives you one automatically under Sandbox → Accounts).
5. Once that works end to end, switch to your **live** app credentials and
   set `PAYPAL_MODE=live`.

PayPal supports a wide range of settlement currencies — the course price's
currency (set to USD here) is sent directly to PayPal with no conversion.

## 3. Setting up Orange Money (requires an in-person merchant registration)

Unlike PayPal, Orange Money is **not** a self-serve sign-up:

1. You must register in person as an **Orange Money merchant** at an Orange
   store in Botswana. Orange will run KYC/KYA checks on your business.
2. Once approved, Orange gives you:
   - a **merchant key**
   - a **client id/secret** (used to generate the `ORANGE_AUTH_HEADER` —
     base64 of `client_id:client_secret`, see the comment in `.env.example`
     for the exact command)
   - the production **country segment** to use in the API path, and the
     **currency** your account settles in (this is Orange's decision, not
     something you can freely pick — confirm it with them directly; it may
     not match the USD prices set on the courses here, in which case ask
     Orange how they'd like amounts submitted)
3. Until you have those, you can still build/test against Orange's shared
   `dev` sandbox segment (already the default in `.env.example`) — ask your
   Orange integration contact for sandbox test credentials and a test
   phone number/PIN.
4. Register your webhook/notification URL with Orange (or confirm it's
   already configured to call `https://yourdomain.com/api/payments/orange/notif`)
   — this is what reliably confirms a payment server-to-server. The
   redirect back to your site is also independently re-verified for safety.

This is genuinely a slower process than PayPal (expect it to take some
back-and-forth with Orange), so budget time for it before you plan a launch
date around it.

## 4. Managing content (as the teacher)

Log in with your teacher account → "Teacher dashboard":

- **Create/delete courses** — title, description, price, currency, level.
- **Add lessons** to any course, three types:
  - *Pre-recorded video* — paste a video embed URL.
  - *Live session* — a meeting link (Zoom/Google Meet/etc.) plus a schedule
    description students will see.
  - *Written lesson / worksheet* — type or paste HTML content directly; it
    renders formatted on the student's dashboard. You can also link a PDF
    (upload it into `public/materials/` and reference it as
    `/materials/yourfile.pdf`).
- **Free preview** — tick this on a lesson to let anyone see it before paying.
- **Registrations & payments** — see every student, what they've enrolled in,
  who's paid, and total revenue by currency.

One thing to check: the exam-prep course content mentions an "early-bird
until 26 November" deadline — that's already passed, so update that lesson's
text and the live session times/links from the teacher dashboard before
launching.

## 5. Deploying

This is a plain Node/Express app — it will run on Render, Railway, a basic
VPS, or similar. A few things to know:

- **Data storage**: student accounts, courses and payments are stored in
  `data/db.json` (a simple JSON file). Fine for one teacher with a modest
  number of students; back it up regularly. For real growth, swap
  `src/db.js` for a real database — every other file only calls the
  functions `db.js` exports, so that's a contained change.
- **HTTPS**: both PayPal and Orange Money require your return/webhook URLs
  to be reachable over HTTPS in production — most hosts (Render, Railway,
  etc.) provide this automatically. Note that neither provider can redirect
  back to `localhost`, so you'll need a real deployed URL (or a tunnel like
  ngrok) to test the full round-trip, not just `npm start` on your laptop.
- **Environment variables**: set the same variables from `.env` in your
  host's dashboard — don't commit your real `.env` file or secret keys to
  any public repository.

## 6. Security notes

- Passwords are hashed with bcrypt; never stored in plain text.
- PayPal payments are confirmed via an explicit server-side **capture**
  call (not just trusting the browser redirect), and Orange Money payments
  are independently re-checked against Orange's own `transactionstatus`
  endpoint rather than trusting the redirect or webhook body alone.
- Lesson content for paywalled lessons is withheld by the server itself
  (not just hidden in the browser), so a student can't see it by reading
  the page source before paying.
