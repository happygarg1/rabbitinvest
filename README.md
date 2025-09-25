# Calendar & Reminders (React + Vite + Tailwind)

A minimalist, mobile-friendly calendar and reminders app. Local login (email only), per-user event/reminder storage in localStorage, monthly/weekly calendar, standalone reminders with in-app and email notifications (EmailJS optional). Deployed easily on Vercel.

## Features
- **Login (no backend):** Email + password form stores session locally. Navbar shows email and **Logout** clears session only.
- **Per-user persistence:** `events_<email>` and `reminders_<email>` in localStorage.
- **Calendar:** Month/Week via `react-big-calendar` + `date-fns` localizer.
- **Events:** Create/Edit/Delete with modal; instant updates; persisted to localStorage.
- **Reminders:** Create/Edit/Delete; triggers in-app popup, Web Notification (if allowed), optional Email via EmailJS.
- **Navbar:** Shows email, theme toggle (dark/light), logout.
- **Responsive & accessible:** TailwindCSS, keyboard-friendly.
- **Optional integrations:** Google Calendar sync (one-way, documented), EmailJS, Twilio (docs only).

## Tech Stack
- React (Vite)
- TailwindCSS
- React Router
- date-fns
- react-big-calendar
- localStorage for persistence

## LocalStorage Keys
- `events_<email>`: Array of Event objects
- `reminders_<email>`: Array of Reminder objects
- `theme_<email>`: 'light' | 'dark'

Event example:
```json
{
  "id": "uuid",
  "title": "Meeting",
  "date": "2025-09-24",
  "startTime": "09:00",
  "endTime": "10:00",
  "description": "",
  "createdAt": "ISO",
  "updatedAt": "ISO",
  "googleEventId": "optional"
}
```

Reminder example:
```json
{
  "id": "uuid",
  "title": "Take meds",
  "date": "2025-09-24",
  "time": "07:30",
  "notified": false,
  "createdAt": "ISO",
  "updatedAt": "ISO"
}
```

## Getting Started (Local)
1. Install Node 20.19+ (recommended for Vite 7).
2. Install deps:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Open the printed URL (typically http://localhost:5173).

## EmailJS (Optional, for email reminders)
1. Create an account: https://www.emailjs.com/
2. Create a service and an email template.
3. Copy `.env.example` to `.env` and fill:
   ```env
   VITE_EMAILJS_SERVICE_ID=...
   VITE_EMAILJS_TEMPLATE_ID=...
   VITE_EMAILJS_PUBLIC_KEY=...
   ```
4. In Vercel: Project Settings → Environment Variables → add the same keys.

## Google Calendar Sync (Optional)
MVP is one-way sync (Local → Google). Two-way sync can be added later.
- Create OAuth credentials (Web app) and enable Google Calendar API: https://console.cloud.google.com/
- Add authorized JavaScript origins and redirect URI (your Vercel domain).
- Add to `.env`:
  ```env
  VITE_GOOGLE_CLIENT_ID=...
  VITE_GOOGLE_API_KEY=...
  ```
- Implementation note: When enabled, new/updated/deleted local events can be mirrored to Google via the Google API client. This project scaffolds local events with an optional `googleEventId` field.

## Twilio SMS (Optional)
Twilio requires server-side credentials. For a pure-frontend app, we document the steps but do not ship keys to the client:
- Create Twilio account: https://www.twilio.com/try-twilio
- Provision Messaging Service SID
- Create a tiny serverless function (e.g., Vercel/Netlify) to send SMS using Twilio SDK, reading env vars: `VITE_TWILIO_ACCOUNT_SID`, `VITE_TWILIO_AUTH_TOKEN`, `VITE_TWILIO_MESSAGING_SERVICE_SID`.
- Call that function from the frontend when a reminder triggers.

## Deployment (Vercel)
1. Push to GitHub.
2. Import project into Vercel.
3. Set environment variables from `.env.example` as needed.
4. Build settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output: `dist`
5. Deploy.

## Acceptance Test Checklist
- [ ] Login with email+password → redirected to Calendar; navbar shows email.
- [ ] Logout → returns to Login; events/reminders remain stored.
- [ ] Create/Edit/Delete an event → immediately visible; persists on reload.
- [ ] Switch Month/Week views; navigate dates; events visible with title/time.
- [ ] Create/Edit/Delete reminders; when time reached → in-app popup, Web Notification; Email sent (if EmailJS configured).
- [ ] Toggle theme; preference persists per user.
- [ ] (Optional) Provide Google OAuth keys and verify local → Google sync (documented).

## Notes
- This app keeps data on the client only. Clearing browser storage removes data.
- If anything feels ambiguous, we chose the simpler UX by default and documented alternatives in this README.
