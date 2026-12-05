# District Clone – Frontend + Node/Express + MongoDB

```
district-clone/
├── frontend/            index.html, css/style.css, js/script.js   (served by the backend)
└── backend/
    ├── server.js        Express app (API + serves ../frontend)
    ├── seed.js          loads movies / events / cinemas into MongoDB
    ├── seed-data.json   generated from the constants that used to live in script.js
    ├── config/          db connection, seat rules & pricing
    ├── models/          Movie, Event, Cinema, Config, User, Booking
    ├── routes/          catalog.js, auth.js, bookings.js
    └── middleware/      auth.js (JWT), asyncHandler.js
```

## Run it

1. Install Node 18+ and MongoDB (local) **or** create a free MongoDB Atlas cluster.
2. Atlas only: put its connection string in `backend/.env` as `MONGODB_URI=mongodb+srv://...`
3. Then:

```bash
cd backend
npm install
npm start
```

Open **http://localhost:5000** – the site loads its movies/events from MongoDB.
The first start seeds the database automatically (`AUTO_SEED=true`).
Manual seeding: `npm run seed` (safe re-run) or `npm run seed:fresh` (resets catalogue only).

If the API is unreachable, the page falls back to the built-in demo data so it still renders,
but booking and login will show an error instead of pretending to succeed.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/bootstrap` | movies, events, cinemas, banner, seat pricing (one call on page load) |
| GET | `/api/movies`, `/api/movies/:key` | catalogue |
| GET | `/api/events`, `/api/events/:key` | catalogue |
| GET | `/api/bookings/seats?movieKey=&cinemaName=&time=` | occupied seats for a show |
| POST | `/api/bookings/movie` | `{movieKey, cinemaName, time, seats[]}` |
| POST | `/api/bookings/event` | `{eventKey, tickets:[{index, qty}]}` |
| GET | `/api/bookings/me` | logged-in user's bookings (Bearer token) |
| POST | `/api/auth/login` | `{countryCode, phone}` → `{token, user}` |
| GET | `/api/auth/me` | restore session |

## How it behaves

* **Prices are calculated on the server** from the database, never trusted from the browser.
* **No double-booking:** a unique MongoDB index on (show, seat) rejects a seat that was booked a
  moment earlier; the user sees "Seats unavailable" and the seat map refreshes.
* Booking works for guests and logged-in users; logged-in bookings appear under *My Bookings*.

## Before going to production

* **Login has no OTP yet** – it matches the current UI (phone number only), so anyone who types
  a number gets that account. Add an SMS provider (Twilio, MSG91, Firebase Auth), a
  verify-OTP step, and only then issue the token.
* Replace `JWT_SECRET` in `backend/.env` with your own long random value (`.env` is git-ignored).
* Set `CORS_ORIGIN` to your real site URL.
* Serve over HTTPS.
