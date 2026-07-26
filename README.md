# Maitri Student App :)

Maitri is a simple student wellness and campus guidance app built with React for the client and Express/MongoDB for the server.

## What this app does

- Provides a student signup experience with name, email, date of birth, and password.
- Saves the signed-in student profile in browser memory (localStorage).
- Shows a friendly dashboard greeting the student and describing a campus horoscope/vibe.
- Includes backend routes for registration and daily wellness tips.

## Why this helps

- Helps students create a personal campus wellness profile quickly.
- Uses a warm, approachable interface to make registration feel like a safe space.
- Offers a framework for later improvements such as mood-based wellness tips, horoscope-style advice, and a referral system.

## How to use

### 1. Install dependencies

Open two terminals and install packages for both the client and server.

From the project root:
```powershell
cd server
npm install
```

Then:
```powershell
cd ..\client
npm install
```

### 2. Configure the backend

In `server`, create a `.env` file with at least:
```env
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

If you do not yet need MongoDB, the app will still use local browser storage for the current signup flow.

### 3. Start the backend

From `server`:
```powershell
npm run dev
```

This starts the server on `http://localhost:5000` by default.

### 4. Start the frontend

From `client`:
```powershell
npm run dev
```

The React app will launch on a Vite development URL such as `http://localhost:5173`.

### 5. Use the app

- Open the client URL in your browser.
- Fill out the signup form with your name, email, date of birth, and password.
- After submitting, the app stores your profile locally and shows a greeting dashboard.
- Use the `Reset Profile` button to clear the saved user and return to signup.

## Notes for developers

- Frontend entry is `client/src/App.jsx`.
- Signup UI is in `client/src/pages/Signup.jsx`.
- Server entry is `server/index.js`.
- Auth route is `server/routes/auth.js`.
- Wellness route is `server/routes/wellness.js`.

## Recommended next steps

- Connect the signup form to the backend registration endpoint.
- Add real authentication and password encryption.
- Expand the dashboard with mood-based wellness suggestions and campus resources.
- Add deployment instructions for Vercel/Heroku when ready.
