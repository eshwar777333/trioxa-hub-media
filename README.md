<div align="center">
  <h1>Trioxa Hub Media</h1>
  <p>AI-powered agency site with chatbot, enquiry capture, and admin bookings dashboard.</p>
</div>

## What’s inside
- React + Vite + TypeScript frontend
- Express server (single entry `server.ts`)
- AI chatbot (Gemini via API key, with safe fallback)
- Enquiry storage in `enquiries.json` (auto-created)
- Admin bookings dashboard with JSON/CSV export and clear-all control

## Quick start
```bash
npm install
npm run dev
```
Then open http://localhost:5173 (frontend) and http://localhost:3000 for the server API if you run it separately.

## Running the server + client together
`npm run dev` starts Vite on port 5173 and the Express server on port 3000. The frontend proxies API calls, so you only need that one command during development.

## Environment variables
Create `.env.local` (or `.env`) in the project root:

```
GEMINI_API_KEY=your_google_gemini_api_key
PORT=3000                # optional, defaults to 3000
```

If `GEMINI_API_KEY` is omitted, the chatbot uses a simple safe fallback response.

## Admin bookings dashboard
- Route: `/admin/bookings`
- Default password: `admin123` (change in `src/pages/AdminBookings.tsx` for production)
- Actions: refresh bookings, download JSON/CSV, clear all bookings

## API overview (server)
- `POST /api/enquiry` — body: `{ name, email, message }`; saves to `enquiries.json`
- `GET /api/bookings` — returns all stored enquiries/bookings
- `POST /api/bookings/clear` — empties `enquiries.json`
- `POST /api/chat` — body: `{ messages: [...], prompt? }`; returns AI/fallback response

## Build for production
```bash
npm run build
npm run preview
```

## Deployment notes
- The server serves the built assets; ensure `npm run build` is executed before running `node server.js` (or `ts-node server.ts`).
- Keep `enquiries.json` writable on the host if you want to persist bookings.

## Troubleshooting
- Port in use: stop other dev servers or change `PORT`.
- Chatbot failing: verify `GEMINI_API_KEY` and network access; otherwise a fallback reply is used.
- Admin password rejected: ensure you’re on `/admin/bookings` and using the configured password.
