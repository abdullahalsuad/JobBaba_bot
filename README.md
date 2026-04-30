# 🤖 JobBaba Bot

JobBaba is a powerful Telegram bot built with **Node.js** and **TypeScript** that automatically tracks and alerts you about remote jobs matching your specific tech stack.

## 🚀 How It Works

### 1. Job Fetching (`src/fetcher.ts`)

The bot simultaneously scrapes 4 major job boards:

- **RemoteOK** (API)
- **Remotive** (API)
- **Himalayas** (API)
- **We Work Remotely** (RSS Feed)

### 2. Strict Filtering (`src/filters.ts`)

The bot doesn't just show everything. It uses a **Strict Keyword Filter**:

- **Backend**: Node.js, NestJS, Express, PostgreSQL, TypeScript.
- **Frontend**: React, Next.js, TypeScript.
- **Fullstack**: Jobs that match keywords from _both_ lists.
- **Exclusion**: Any job mentioning Python, Java, PHP, Ruby, etc., is automatically skipped.

### 3. Duplicate Prevention (`src/store.ts`)

To avoid spamming you with the same job twice, the bot saves every job ID it finds in a `seen_jobs.json` file. Before sending a notification, it checks this file to ensure you only see **new** opportunities.

### 4. Telegram Integration (`src/bot.ts`)

We use the **Telegraf** library to communicate with Telegram's API:

- **Polling**: The bot "asks" Telegram for new messages every few seconds.
- **Commands**: When you type `/backend`, the bot triggers a function to fetch, filter, and format only backend jobs for you.
- **Rate Limiting**: Telegram allows a limited number of messages per second. We've added a **1.5s delay** between job cards to prevent the bot from being blocked.

### 5. Morning Digest (`src/scheduler.ts`)

Using `node-cron`, the bot is scheduled to wake up every morning at **9:00 AM (Bangladesh Time)**. It gathers all new jobs found in the last 24 hours and sends them in a grouped format:

1. 🔥 Backend
2. 🔥 Frontend
3. 🔥 Fullstack

---

## 🛠️ Tech Stack

- **Runtime**: Node.js (v18+)
- **Language**: TypeScript (Strict Mode)
- **Telegram Framework**: Telegraf
- **HTTP Client**: Axios
- **Scheduling**: Node-cron
- **Deployment**: Render.com

---

## 📖 Commands

- `/start` - Get a welcome message and command list.
- `/backend` - Shows today's Backend jobs.
- `/frontend` - Shows today's Frontend jobs.
- `/fullstack` - Shows today's Fullstack jobs.
- `/today` - Shows all filtered jobs posted today.
- `/help` - List all commands.

---

## ⚙️ Setup

1. Create a `.env` file with your `TELEGRAM_TOKEN` and `CHAT_ID`.
2. Run `npm install`.
3. Run `npm run build`.
4. Run `npm start`.

---
