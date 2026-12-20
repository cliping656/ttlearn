# TikTok Editor App (Reels Lab) — Deploy Guide

Ye package TikTok editor app ko kisi bhi naye VPS/server par chalane ke liye hai.
Isme sab kuch hai: app, sale-notification watcher, design overlay, server settings.
Secret values isme NAHI hain — wo naye server par khud dalni hongi (env.example dekho).

## Package me kya hai
- `app/` — bani hui app (server + website files), Node se chalti hai
- `watcher/` — Larpfy sale par admin ko Telegram notification bhejne wala chhota program
- `deploy/` — server settings ke template + design script

## Chahiye kya
- Ek Linux VPS (Debian/Ubuntu), Node.js 22, Nginx
- Ek domain/subdomain jo VPS par point kare (jaise tiktok.example.com)
- HTTPS certificate (certbot se free milta hai)

## Steps
1. `app/` ki files server par `/opt/tiktok-editor/` me rakho.
2. User banao: `useradd --system --home /opt/tiktok-editor tiktok-editor`
   Data folder: `mkdir -p /var/lib/tiktok-editor && chown -R tiktok-editor:tiktok-editor /var/lib/tiktok-editor /opt/tiktok-editor`
3. Env file banao: `deploy/env.example` ko `/etc/tiktok-editor/app.env` par copy karke
   apni values bharo (bot token, Zyla key, BOT_INTERNAL_SECRET, admin chat ID).
   Permission: `chmod 640 /etc/tiktok-editor/app.env`
4. Design script rakho: `deploy/key-ui-08.js` ko `/var/www/tiktok-overlay/key-ui-08.js` par rakho (`chmod 644`).
5. Services lagao: `deploy/tiktok-editor.service` aur `deploy/key-notify-watcher.service`
   ko `/etc/systemd/system/` me rakho. Watcher ki files `watcher/` se `/opt/key-notify-watcher/` me rakho.
   Phir: `systemctl daemon-reload && systemctl enable --now tiktok-editor key-notify-watcher`
   Check: `curl -o /dev/null -w "%{http_code}" http://127.0.0.1:3100/key-login` → 200 aana chahiye.
6. Nginx: `deploy/nginx-tiktok.conf` ko `/etc/nginx/sites-enabled/` me rakho,
   usme apna domain likho, phir `nginx -t && systemctl reload nginx`.
   HTTPS ke liye: `certbot --nginx -d tumhara-domain`
7. Telegram bot webhook set karo:
   `https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://tumhara-domain/api/public/telegram/webhook`
8. Browser me domain kholo — key page red design ke saath aana chahiye.
   Key bot se `/gen naam din` bhej kar banti hai.

## Notes
- Database: `/var/lib/tiktok-editor/tiktok.db` (LOCAL_DB_PATH env se set hota hai).
  Purani keys laani hain to purane server se yehi db file copy kar do (service band karke).
- Larpfy bot connect: `POST /api/public/bot/tiktok-key`, header `x-bot-internal-secret`.
- Sale notification watcher bot_orders table dekh kar admin ko message bhejta hai.
