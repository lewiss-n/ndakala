# Ndakala Advisory: website & admin

The public website for **ndakalaadvisory.co.ke** and a small admin panel for the firm, in one Next.js application.

| Part | Technology |
|---|---|
| Website | Next.js 16 (App Router, React 19) |
| Admin panel | Custom, at `/admin`, one shared password |
| Database | PostgreSQL 16 (tables in their own `site` schema) |
| HTTPS & domain | Your Nginx Proxy Manager, forwarding to port 3000 |
| Backups | Nightly database + photos + CVs backup container |
| Fonts | DM Serif Display (headlines), Schibsted Grotesk (text), self-hosted |

---

## What the firm can do in the admin panel

The admin panel is deliberately small. The firm can't change how the website looks: only what's listed here.

- **Articles**: write a blog post (headings, bold, italic, lists, quotes, links and photos only), add a cover photo, pick a topic, publish or save as a draft. Pasted text from Word or websites is cleaned automatically. A future date publishes it on that day.
- **Trainings**: add a training, tax breakfast or forum with date, time, venue, fee, CPD points and number of places. People book on the website; bookings appear under the training, can be marked confirmed or cancelled, and downloaded as an Excel list. Booking closes by itself when the training is full or over.
- **Jobs**: post a vacancy with a closing date. People apply with their CV (PDF or Word). Applications appear under the job; CVs open only for someone signed in. Jobs leave the website by themselves after the closing date.
- **Messages**: contact form messages (reply by email, mark as replied) and newsletter sign-ups (download as Excel).
- **Password**: change the shared password.

Every new booking, application and message is also emailed to `NOTIFY_EMAIL`.

### Changing the rest of the website
Everything else (homepage text, numbers, services, sectors, people and photos, client and partner logos, FAQs, testimonials, offices, WhatsApp number) is in the code:

| What | Where |
|---|---|
| Text, people, services, sectors, FAQs, offices | `src/content/firm.ts` |
| People photos | `public/people/<slug>.webp` |
| Client and partner logos | `public/logos/` (listed at the bottom of `firm.ts`) |
| Look and feel | `src/app/(frontend)/globals.css` |

Edit, then redeploy (see *Updating the site*).

---

## Deploying to a VPS

Tested target: Ubuntu 22.04/24.04 with Docker installed (1 GB RAM is enough, because nothing is built on the server).

**How updates work:** every push to `main` makes GitHub build the website's Docker image (`.github/workflows/docker-image.yml`) and store it at `ghcr.io/<owner>/<repo>`. The VPS checks GitHub every 2 minutes; when there is a new commit and its image is ready, it downloads the image and restarts the website. A push is live about 5–7 minutes later with nothing to do on the server. The VPS only reaches out to GitHub; GitHub gets no access to the VPS.

### 1. Put the project on GitHub
Create a repository (private is fine), for example `lewiss-n/ndakala-web`, and push this folder to its `main` branch. `.env` is excluded, so passwords aren't uploaded. Open the **Actions** tab and wait for **Build Docker image** to go green (about 4 minutes the first time).

If the repository has another name or owner, set `WEB_IMAGE=ghcr.io/<owner>/<repo>:latest` in the server's `.env` (all lower case).

### 2. Let the VPS read the repository (deploy key)
On the VPS, as the user that will own the project folder:
```bash
ssh-keygen -t ed25519 -f ~/.ssh/ndakala_deploy -N "" -C "ndakala-vps"
cat ~/.ssh/ndakala_deploy.pub
```
In GitHub: repository **Settings → Deploy keys → Add deploy key**, paste the key, leave *Allow write access* off. Then tell SSH to use it:
```bash
cat >> ~/.ssh/config <<'CFG'
Host github-ndakala
  HostName github.com
  User git
  IdentityFile ~/.ssh/ndakala_deploy
  IdentitiesOnly yes
CFG
```

### 3. Put the code on the server
```bash
sudo mkdir -p /opt/ndakala && sudo chown $USER /opt/ndakala
git clone git@github-ndakala:lewiss-n/ndakala-web.git /opt/ndakala
cd /opt/ndakala
cp .env.example .env
nano .env        # set ADMIN_PASSWORD and POSTGRES_PASSWORD; generate with: openssl rand -hex 24
```
Your user must be able to run Docker without sudo: `sudo usermod -aG docker $USER`, then log out and back in.

### 4. Let the VPS download the image (private repositories only)
In GitHub: your profile **Settings → Developer settings → Personal access tokens → Tokens (classic)**, create a token with only the **read:packages** permission and no expiry. On the VPS:
```bash
docker login ghcr.io -u <your-github-username>     # paste the token as the password
```
(For a public repository, skip this, or make just the package public under the repository's **Packages**.)

### 5. Start everything
```bash
sh scripts/deploy.sh
```
It downloads the image GitHub built for the latest commit (waiting if GitHub is still building), starts the database, website and backups, and waits until `http://127.0.0.1:3000/health` answers. On first start the app creates its database tables, then copies every article (with its cover photo) and the forum photos from the old WordPress site, once. Watch it with `docker compose logs -f app`. If the old site can't be reached, it tries again on the next restart.

### 6. Turn on automatic updates
```bash
sudo sh scripts/install-auto-deploy.sh
```
From now on every push to `main` goes live by itself. Watch it with `journalctl -u ndakala-auto-deploy -f`; turn it off with `sudo sh scripts/install-auto-deploy.sh --remove`.

**Already running the older version (built on the server)?** Do steps 1, 2 and 4. Then rename the old folder and clone fresh into its place, keeping `.env` and the backups:
```bash
sudo mv /opt/ndakala /opt/ndakala-old && sudo mkdir /opt/ndakala && sudo chown $USER /opt/ndakala
git clone git@github-ndakala:lewiss-n/ndakala-web.git /opt/ndakala
cp /opt/ndakala-old/.env /opt/ndakala/ && cp -r /opt/ndakala-old/backups /opt/ndakala/
cd /opt/ndakala && sh scripts/deploy.sh
```
then step 6. The database, photos and CVs are kept, because they live in Docker volumes that belong to the `ndakala` project, not to the folder. Delete `/opt/ndakala-old` once the site is confirmed working.

### 7. Open it
- Website: `http://<VPS-IP>:3000`
- Admin: `http://<VPS-IP>:3000/admin` (password: `ADMIN_PASSWORD` from `.env`)

If the page doesn't load, allow the port in the firewall: `ufw allow 3000`.

### 8. Connect the domain with Nginx Proxy Manager
**Before you switch the domain**, check that the old articles were copied: `docker compose logs app | grep import` should say `[import] done: N articles copied`. The copy reads the old WordPress site at `ndakalaadvisory.co.ke`, so once the domain points here, there is nothing left to copy from. (If you've already switched, set `WORDPRESS_IMPORT_URL` in `.env` to the old host's own address, for example its cPanel temporary URL, and run `docker compose up -d app`.)

1. Point the domain's **A record** at the VPS IP.
2. In Nginx Proxy Manager → **Hosts → Proxy Hosts → Add Proxy Host**:
   - Domain names: `ndakalaadvisory.co.ke`, `www.ndakalaadvisory.co.ke`
   - Scheme `http`, Forward hostname/IP: the VPS IP (or `172.17.0.1`), Forward port `3000`
   - Turn on **Block common exploits**
   - SSL tab: request a Let's Encrypt certificate, turn on **Force SSL** and **HTTP/2**
   - Advanced tab, to allow CV and photo uploads:
     ```
     client_max_body_size 12m;
     ```
3. Optionally set `SERVER_URL=https://ndakalaadvisory.co.ke` in `.env` (used for the link in notification emails) and run `docker compose up -d app`.
4. Close the direct port: `ufw delete allow 3000`.

---

## Demo on Vercel

Vercel is a quick way to put a working demo online and share a link with the firm before (or alongside) the VPS. **Production stays on the VPS with Docker**; the same code runs in both places and picks the right storage by itself:

| | Demo on Vercel | Production on the VPS |
|---|---|---|
| Database | Neon PostgreSQL (from Vercel's Storage tab) | PostgreSQL container, nightly backups |
| Photos and CVs | Vercel Blob (private) | the `uploads` Docker volume |
| Copy of the old WordPress articles | Vercel Cron calls `/api/cron/import` | runs by itself at start-up |
| Largest CV | 4 MB (Vercel's request limit) | 8 MB |

### Set it up
1. **Put the project on GitHub** (step 1 under *Deploying to a VPS*).
2. **Import it into Vercel:** **Add New › Project**, pick the repository, click **Deploy**. The first deploy builds, but pages show an error until the database is connected.
3. **Add the database:** in the project, **Storage › Create Database › Neon**, pick a region (Frankfurt is closest to Kenya) and connect it to the project. This adds `DATABASE_URL`/`POSTGRES_URL` for you.
4. **Add file storage:** still in **Storage**, create a **Blob** store, choose **Private**, and connect it. This adds `BLOB_READ_WRITE_TOKEN`.
5. **Add settings** under **Settings › Environment Variables**:

   | Name | Value |
   |---|---|
   | `ADMIN_PASSWORD` | a password for the demo admin, at least 10 characters (not the real one) |
   | `DEMO_MODE` | `true` |
   | `CRON_SECRET` | a long random string (`openssl rand -hex 24`); Vercel uses it to call the article copy |
   | `SMTP_*`, `NOTIFY_EMAIL` | optional; leave out and nothing is emailed. If set, subjects start with *[Demo website]* |

6. **Redeploy:** **Deployments**, the menu on the latest one, **Redeploy**. On first start the tables are created and the two December 2026 job openings are added.
7. **Copy the old articles:** **Settings › Cron Jobs**, **Run** next to `/api/cron/import`. It reads the old WordPress site (so do this while it's still online) and does nothing after the first success. It also runs daily at 03:00 UTC and picks up where it left off if a run is cut short.

### What demo mode does (`DEMO_MODE=true`)
- A gold notice at the top of every page: *"Demo website. Messages, bookings and job applications sent here are for testing only."*
- Search engines are asked not to index it (`noindex` and a `robots.txt` that blocks everything), so it never competes with the real site.
- Everything else works as on the real site: forms save to the demo database and show in the demo admin.

### Good to know
- **Vercel plans.** The free Hobby plan is for personal, non-commercial use. For a client demo, check your use fits, or use a Pro plan (it has a free trial).
- **Going live** happens on the VPS, not here: start production fresh (it adds the job openings and copies the articles itself). Leave `DEMO_MODE` out there.
- Don't point the real domain at the Vercel demo. Use the `*.vercel.app` address it gives you.

## Email
Set `SMTP_*` in `.env`. For Microsoft 365, create a mailbox such as `website@ndakalaadvisory.co.ke` and enable **Authenticated SMTP** for it. Without SMTP everything still works; it just isn't emailed.

## Backups
The `backup` container runs nightly at 02:00 (Nairobi time) and writes to `./backups`:
- `db-<date>.dump`: the database
- `uploads-<date>.tar.gz`: photos and CVs

Backups older than `BACKUP_KEEP_DAYS` (default 14) are deleted. **Copy `./backups` off the server regularly.**

```bash
docker compose exec backup /bin/sh /backup.sh                    # take a backup now
docker compose exec backup /bin/sh /restore.sh 2026-12-09_0200   # restore one
docker compose restart app
```

## Updating the site
Push to `main`. GitHub builds the image and the VPS picks it up within a few minutes (see *Turn on automatic updates*). To update straight away, or without automatic updates:
```bash
cd /opt/ndakala && sh scripts/deploy.sh
```
To go back to an earlier version, set `WEB_IMAGE=ghcr.io/lewiss-n/ndakala-web:<commit id>` in `.env` and run `docker compose up -d app`; remove the line to follow `main` again. Note that automatic updates keep moving to the newest commit, so turn them off while pinned.

**No GitHub Actions?** Build on the server instead (needs about 2 GB of RAM or swap): `BUILD_ON_SERVER=yes sh scripts/deploy.sh`.

**Troubleshooting**

| Problem | Fix |
|---|---|
| `deploy.sh` says access denied | The image is private: do step 4 (`docker login ghcr.io` with a `read:packages` token), as the user who owns `/opt/ndakala`. |
| `deploy.sh` keeps waiting for GitHub | The build on GitHub failed or hasn't started. Open the **Actions** tab to see why. |
| The server freezes during an update | It's building instead of downloading. Make sure `.env` has `COMPOSE_FILE=docker-compose.yml` and use `sh scripts/deploy.sh`, not `docker compose up --build`. |
| Automatic updates do nothing | `journalctl -u ndakala-auto-deploy -n 50` shows why; usually the deploy key or the docker login is missing for that user. |

Database changes go in `src/lib/migrations.ts` as a new entry at the end; they run automatically on start-up.

## Local development
To run the whole stack from your local code: `docker compose up -d --build` (`docker-compose.override.yml` builds it; leave `COMPOSE_FILE` out of your local `.env`). For editing with live reload:
```bash
docker compose -f docker-compose.dev.yml up -d   # database only
cp .env.development.example .env
npm install
npm run dev                                      # http://localhost:3000 and /admin
```

## Old website addresses
Old WordPress addresses keep working: pages such as `/our-story`, `/tax-services`, `/blog`, `/contacts` and `/Events/…` redirect to their new places (see `next.config.ts`), and old article links such as `/validation-of-expenses-and-income/` redirect to `/insights/validation-of-expenses-and-income`.

## Useful commands
```bash
docker compose ps                 # what's running
docker compose logs -f app        # app logs
docker compose restart app        # restart the website
docker compose down               # stop everything (data is kept)
```

## Project layout
```
src/
  content/firm.ts        the firm's text, people, services, sectors, logos
  app/(frontend)/        website pages, forms, styles
  app/admin/             admin panel (sign-in, articles, trainings, jobs, messages)
  app/api/admin/         photo upload, CV download, Excel exports
  lib/                   database, sign-in, uploads, articles, trainings, jobs, messages
  lib/migrations.ts      database tables
  lib/wordpress.ts       one-time copy of articles from the old site
public/                  logos, people photos, brand files
deploy/                  backup and restore scripts
scripts/                 deploy.sh, auto-deploy.sh, install-auto-deploy.sh
vercel.json              Vercel demo settings (the article-copy schedule)
src/lib/storage.ts       file storage: the server's disk, or Vercel Blob on Vercel
.github/workflows/       builds the Docker image on GitHub
```

## In-depth content (services and people)

- **Service pages** (`/services/<line>` and `/services/<line>/<service>`) are written in `src/content/practice/` — one file per service line (`audit.ts`, `tax.ts`, `advisory.ts`, `consulting.ts`). Each service has an overview, why it matters, what we do, how we work, what you receive, standards and regulation, sectors served, typical engagements and FAQs.
- **Named client case studies** go in a service’s `cases` list. Leave it empty until the client has agreed to be named; the section only appears when it has entries.
- **People** (`/people` and `/people/<slug>`) are in `src/content/people.ts`, including the “at a glance” metric boxes, highlights, focus areas, sectors, education and memberships. The People section shows the Advisory Board, Partners, and Directors & Managers, up to 20 people.
- **Client logos** in `src/content/firm.ts` carry a `sector`, which decides where they appear on service pages.
- **The featured article** on the homepage is chosen in the admin panel: tick “Feature on the homepage” when editing an article.
