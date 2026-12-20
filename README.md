# ttlearn — TikTok UI / Reels Lab (Educational Project)

> **Educational purpose only.** This project was built purely for learning —
> to study how a short-video-style interface, an analytics/insights screen,
> and a small self-hosted backend work. It is **not** affiliated with,
> endorsed by, or connected to TikTok or ByteDance in any way.

## What this is

A learning project that recreates a TikTok-like profile and video-insights
interface so the author can practice:

- Building a mobile-first web frontend (profile, video grid, insights)
- Designing an analytics editor screen for practice/demo data
- Writing a self-hosted Node.js backend with a local SQLite database
- Access-key based login, device limits, and admin notifications via a
  Telegram bot
- Deploying behind Nginx with HTTPS on a small VPS

All data shown in the app is sample/demo data entered by the user for
practice. The project does not collect anyone's TikTok password or
credentials, and it must not be used to impersonate any person or brand.

## Important disclaimer

- This is **not a phishing page** and must never be used as one.
- It does not ask for, store, or transmit TikTok/ByteDance login credentials.
- Do not use this code to deceive, impersonate, or defraud anyone.
- "TikTok" is a trademark of ByteDance Ltd. This project is an independent
  educational exercise and is not affiliated with ByteDance.

## Project structure

```
app/        Built web app + server (Node.js)
deploy/     Nginx/systemd templates and overlay scripts
DEPLOY.md   Step-by-step deployment notes
```

## Running it (for learning)

1. Read `DEPLOY.md` for the full setup.
2. Copy the example env file and fill in your own values — never commit
   real secrets.
3. Run the server with Node 22 behind any reverse proxy.

## License / use

For personal learning and experimentation only. No warranty. If you fork
this, keep the educational disclaimer and do not present it as an official
product.
