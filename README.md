# CodeBuilders

React + Vite learning and coding practice website.

## Run locally (Windows PowerShell)
1. Extract this folder.
2. Open PowerShell in the `CodeBuilders` folder.
3. Run:
   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```
4. Open the localhost URL shown by Vite (usually http://localhost:5173).

## New Practice Arena
Visit `/practice` for challenge filtering, starter templates, hint toggles, a code-entry editor, submission feedback, and saved completion progress.

**Important:** The arena currently provides a frontend prototype. It does not compile or execute submitted code. Real execution requires connecting a secure sandbox/compiler service such as Judge0 through a backend/API; do not execute arbitrary submitted code directly on your server.

## Real compiler (Judge0)
Practice Arena's Run Code button sends code to a Node/Express proxy, which submits it to Judge0. The app does not execute arbitrary source code locally.

Windows PowerShell from the folder containing package.json:
```powershell
.\\start-all.ps1
```
Or run `npm.cmd install` then `npm.cmd run dev:all`.
Website: http://localhost:5173 | API health: http://localhost:5000/api/health

Default endpoint is https://ce.judge0.com, which may be rate-limited or unavailable depending on service policy. If using a provider, set its endpoint and credentials in PowerShell:
```powershell
$env:JUDGE0_URL = "https://your-provider-endpoint"
$env:JUDGE0_API_KEY = "YOUR_API_KEY"
npm.cmd run dev:all
```
Do not commit API keys to GitHub. Supported language options: C, C++, Java, JavaScript, Python. Verify language IDs against your selected Judge0 provider.

## Accounts, progress and leaderboard
New account pages: `/register`, `/login`, `/profile`, and `/leaderboard`. Node server stores user records in `server/data.json`, hashes passwords using Node scrypt, signs short-lived sessions, and awards 10 points per unique completed challenge. This starter uses a local JSON datastore; use a production database, HTTPS, a strong `CODEBUILDERS_SECRET`, rate limiting, email verification, and provider-specific security review before public deployment. Never commit real credentials.

## User accounts, saved progress, and leaderboard (new)
- Register at `/register`, sign in at `/login`, open `/profile`, and view `/leaderboard`.
- Node server hashes passwords with built-in scrypt and signs 7-day session tokens.
- Completing a challenge while signed in saves it and awards 10 points once per challenge.
- Local development user data is written to `server/data.json` (ignored by Git).

### Important deployment hardening
This demo stores account records in a local JSON file, suitable only for local learning/testing. Before public deployment, migrate to a managed database, set a strong random `CODEBUILDERS_SECRET`, use HTTPS, add rate limits/email verification/password reset, and review authentication/session protections. Never commit secrets or `server/data.json`.

### Start
```powershell
npm.cmd install
npm.cmd run dev:all
```
Then visit `http://localhost:5173/register` to create a test account. The API runs at `http://localhost:5000`.

## Stage: project submissions, admin review and certificate eligibility
- Signed-in users can submit projects with title, description, GitHub and demo URLs: `POST /api/projects`.
- Users can view their own submissions: `GET /api/projects/mine`.
- Admin overview: `GET /api/admin/overview` using header `X-Admin-Key`.
- Admin can update project status: `PATCH /api/admin/projects/:id` with `{ "status": "approved" | "rejected" | "pending" }`.
- Certificate eligibility API: `GET /api/certificates/eligibility`; this demo unlocks eligibility after 5 completed challenges. It reports eligibility only; it does not issue a verified certificate PDF.
- Local project records are stored in `server/extras.json` for this prototype.
- MySQL starter schema is in `database/schema.sql`. Current API still uses local JSON storage; schema is a migration starting point, not a live MySQL connection.

PowerShell admin key setup (use a private value; never commit it):
```powershell
$env:CODEBUILDERS_ADMIN_KEY = "replace-with-a-long-private-admin-key"
npm.cmd run dev:all
```
