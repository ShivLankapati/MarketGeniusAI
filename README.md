# MarketGenius AI

A polished AI marketing SaaS demo built with Next.js, TypeScript, Tailwind CSS and the Claude API.

## Run locally

1. Install Node.js LTS (Node 20.9+ recommended).
2. Open Terminal inside this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add `ANTHROPIC_API_KEY=your_key` to `.env.local` to enable live AI. Keep this key private and server-side.
6. Run `npm run dev`.
7. Open http://localhost:3000.

Without an API key, the app uses clearly labelled demo responses so you can explore the workflow. Demo content is saved in your browser's local storage. Login, registration and password-reset screens are demo-only and do not provide secure account authentication. Generated items are stored in browser local storage. Connect Supabase/Firebase before production use.

## Features

- Marketing landing page and SaaS-style dashboard
- AI content generator for Instagram, Facebook, LinkedIn, blogs and emails
- SEO title, meta description, keyword and content suggestions
- AI business strategy assistant
- Save, copy and delete generated content
- Browser-local demo history and usage metrics
- Claude API integration through a server route; API key is never sent to the browser

## Production checklist

Before using this for paying customers, add Supabase/Firebase authentication and database persistence, per-user authorization, server-side rate limiting, billing, monitoring, and a privacy policy. Review generated content before publishing. Never commit `.env.local`.
