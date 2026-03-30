# X Automate Dashboard

A Node.js + Express + React dashboard for automating your X (Twitter) account.

## Features

- 📝 **Compose & Post** immediately or schedule for later
- 📅 **Scheduled Tweets** queue with edit/delete
- 🤖 **Engagement Rules** auto-like/retweet/follow by keywords
- 📊 **Analytics** overview and activity log
- 🔄 Real-time updates

## Setup

1. Install dependencies:

```bash
npm install
```

2. Get X API credentials:
   - Go to https://developer.x.com
   - Create a project and app
   - Generate: API Key, API Secret, Access Token, Access Token Secret, Bearer Token

3. Create `.env`:

```env
XURL_API_KEY=...
XURL_API_SECRET=...
XURL_ACCESS_TOKEN=...
XURL_ACCESS_SECRET=...
XURL_BEARER_TOKEN=...
PORT=4000
```

4. Build frontend:

```bash
npm run build
```

5. Start server:

```bash
npm start
```

Open browser: http://localhost:4000

## Deploy to Vercel

```bash
npm run build
# Then deploy the `dist` folder via Vercel CLI or Git
```

The backend is included in the build (server.ts compiles to dist/server.js and is set as output).

## Notes

- Scheduled tweets are stored in memory; for production, add a database (Supabase, Postgres, MongoDB).
- xurl library handles all API calls with OAuth 1.0a.
- Engagement automation runs in rules but needs a background worker to scan X feed and act on matching tweets.
