# FitWork in production (free tiers, always on)

| Part | Service | Address / notes |
|---|---|---|
| Website | **Firebase Hosting** (Spark, free) | **https://fitwork-zain2026.web.app** |
| Backend (API, AI model, scheduler) | **Render** free web service (Docker image, Frankfurt) | https://fitwork-api-zain2026.onrender.com (API docs: `/api/docs`) |
| Database | **Supabase** Postgres 17 + pgvector (free, Frankfurt, session pooler port 5432) | real Freelancer.com jobs |
| Container image | **GitHub Container Registry** (private) | `ghcr.io/zainatif90/fitwork:latest`, built by GitHub Actions on every push |
| Cache / rate limits | built-in in-memory store (`REDIS_URL=memory`) | the free plan runs exactly one instance |

## How it stays online 24/7 at $0
- Render's free plan sleeps after 15 minutes without visitors. The app visits its own `/api/health`
  every 10 minutes (`KEEPALIVE_URL`), so it never sleeps. One always-on service uses ≤ 744 of the
  750 free instance hours per month.
- New Freelancer.com jobs are fetched every 30 minutes by the app's scheduler; live jobs older than 72 h are hidden.
- Memory fits the free 512 MB: embeddings run in small batches with one ONNX thread and memory is returned
  to the OS after each run (worst case measured: 329 MB peak under a 512 MB limit).
- The Render workspace has a card on file only because Render requires one to create services.
  Only free resources exist (checked with the Render API: 1 web service, plan `free`; no paid database or Redis).

## Website ↔ API on different domains
The website (Firebase) calls the API (Render) directly (`VITE_API_BASE`). The API allows exactly the Firebase
origins (CORS with credentials). The refresh cookie is `HttpOnly; Secure; SameSite=None; Partitioned` so the
browser keeps it only for the FitWork website (`COOKIE_SAMESITE=none`, `COOKIE_PARTITIONED=true`).
The website's Content-Security-Policy only allows connections to its own API (`firebase.json`).

## Deploying changes
1. `git push` → GitHub Actions builds `ghcr.io/zainatif90/fitwork:latest` (workflow `Build image`).
2. Trigger a Render deploy (dashboard → Manual Deploy, or `POST /v1/services/<id>/deploys` with the Render API key).
3. Website changes: build with the API address, publish the built files to the CDN folder, then deploy to Firebase.
   Firebase Hosting was measured at about 1 KB/s from a Pakistani connection (a cold page load took over a minute),
   so the page `index.html` comes from Firebase but all its JS/CSS (and the narrator voices) load from the jsDelivr
   CDN, which mirrors the `site/` folder of our public GitHub repo (`VITE_ASSET_BASE`). The CSP in `firebase.json`
   allows `https://cdn.jsdelivr.net`. Order matters: the files must be on GitHub and on the CDN BEFORE Firebase serves
   the new `index.html`.
   ```powershell
   cd frontend
   $env:VITE_API_BASE="https://fitwork-api-zain2026.onrender.com/api"
   $env:VITE_ASSET_BASE="https://cdn.jsdelivr.net/gh/zainatif90/fitwork@main/site/"
   npm run build; cd ..
   Remove-Item -Recurse -Force site; New-Item -ItemType Directory site | Out-Null
   Copy-Item frontend\dist\assets site\assets -Recurse; Copy-Item frontend\dist\favicon.svg site\favicon.svg
   git add -A; git commit -m "Website build"; git push
   # wait until every file answers 200 on https://cdn.jsdelivr.net/gh/zainatif90/fitwork@main/site/assets/<file>
   # (if one is 404, purge it: https://purge.jsdelivr.net/gh/zainatif90/fitwork@main/site/assets/<file>)
   $env:GOOGLE_CLOUD_QUOTA_PROJECT="fitwork-zain2026"; firebase deploy --only hosting --project fitwork-zain2026
   ```
   Rollback to Firebase-only hosting: build WITHOUT `VITE_ASSET_BASE` and deploy.
Migrations run automatically on every backend start (`alembic upgrade head`).

## Production settings (Render environment; secrets are never in git)
`ENV=production`, `DATABASE_URL` (Supabase session pooler), `JWT_SECRET`, `CRON_SECRET`, `REDIS_URL=memory`, `SCHEDULER_ENABLED=true`,
`KEEPALIVE_URL`, `BOOTSTRAP_DATA=true`, `FRONTEND_URL=https://fitwork-zain2026.web.app`, `CORS_ORIGINS`,
`COOKIE_SAMESITE=none`, `COOKIE_PARTITIONED=true`, `LLM_PROVIDER=gemini`, `LLM_MODEL`, `LLM_API_KEY`
(`none` until a Gemini key is added), optional `SMTP_*` for real emails.

## Optional upgrades (free)
- **Real AI proposals: DONE.** Gemini API key from Google AI Studio (free tier, no billing) in `LLM_API_KEY`;
  `LLM_MODEL=gemini-3.5-flash`, `LLM_THINKING_LEVEL=minimal`. Verified live on 30 Oct 2026.
- **Real emails: DONE.** Render's free plan blocks SMTP ports (25/465/587), so emails go over HTTPS to a Google
  Apps Script web app in the owner's Google account ("FitWork Mailer", code in `deploy/fitwork_mailer.gs`), which
  sends them from zainatif90@gmail.com (free, 100 emails/day). Render settings: `EMAIL_WEBHOOK_URL` (the web app's
  `/exec` URL) and `EMAIL_WEBHOOK_SECRET` (must equal `SECRET` in the script). Verified live on 30 Oct 2026.

## Local production test
```powershell
docker build -f backend/Dockerfile -t fitwork:prod .
docker run -m 512m -p 8001:8000 -e ENV=production -e JWT_SECRET=<random> -e DATABASE_URL=postgresql://... -e REDIS_URL=memory fitwork:prod
```

## Incident 20 Nov 2026: database moved from Neon to Supabase
- Symptom: the API froze; Render emailed "HTTP health check failed (timed out after 5 seconds)"; redeploys failed with
  "Your account or project has exceeded the quota" (Neon free plan: monthly compute hours used up, because Render's
  frequent health checks queried the database and kept it awake 24/7).
- Fix: free Supabase project `fitwork` (Frankfurt, organization FitWork on the free plan, no compute-hour limit).
  `DATABASE_URL` uses the **session pooler** (`aws-0-eu-central-1.pooler.supabase.com:5432`); the transaction pooler
  (6543) is not used because psycopg uses prepared statements. Password and URL are only in
  `C:\Users\PSBA\FitWork\` (never in git). The tables were created by the migrations on start and the seed jobs were
  loaded by `BOOTSTRAP_DATA`; user accounts from Neon were not copied (Neon is locked until its quota resets).
- Code changes so it cannot happen again: `/api/health` no longer touches the database and answers 503 "busy" when
  worker threads are stuck (Render then restarts the server); database connections have connect/keepalive/pool
  timeouts and at most 10 connections. See TEST_RESULTS bug #20.
