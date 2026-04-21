# React + Chaprola auth starter

A Vite + React + TypeScript scaffold with Chaprola user-auth pre-installed. Sign-in / sign-out / guest-login + an `<AuthGate>` wrapper + a `useChaprolaAuth()` hook.

## Run

```bash
./setup.sh            # copies .env.example → .env, installs deps
# edit .env — fill in VITE_CHAPROLA_USERID (and optionally your chp_ owner key for scripts)
npm run dev
# open http://localhost:5173
```

## Layout

```
starter/react-auth/
├── .gitignore               ← .env first line. Do not remove.
├── .env.example             ← VITE_ prefix only for PUBLIC vars; do NOT prefix chp_ key.
├── SECURITY.md              ← Vite env-var rules + incident response.
├── setup.sh                 ← Idempotent init + dependency install.
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx             ← Vite entry.
    ├── App.tsx              ← Wraps the app in <AuthGate>.
    ├── components/
    │   ├── LoginCard.tsx    ← Email + password + guest continue.
    │   └── AuthGate.tsx     ← Renders LoginCard if logged out; children if logged in.
    ├── hooks/
    │   └── useChaprolaAuth.ts  ← Hook returning {user, login, logout, guestLogin, isAuthenticated, loading}.
    └── lib/
        ├── chaprolaAuthGlobal.ts ← TypeScript window-global typing for the CDN script.
        └── chaprolaApi.ts        ← Thin client for /query /insert-record /update-record /delete-record /report /run.
```

## Auth contract (same as vanilla)

- Browser uses `chp_user_` tokens via `chaprolaAuth` (CDN helper). **Never embed a `chp_` owner key in browser code.**
- R4 auto-scopes data endpoints to the current user's `user_id`.
- Server-side tooling reads `CHAPROLA_API_KEY` from `.env` via Node — never under `src/`, never with a `VITE_` prefix.

## Guest login

`useChaprolaAuth().guestLogin()` takes an `{ email, password }` — the shared-guest credentials for your app's demo data. Put those credentials in a constant inside `src/lib/chaprolaApi.ts` if you want a "Continue as guest" button on your LoginCard. **Guest credentials are public by design** — the account should own only shareable sample data.

## Security

See [SECURITY.md](SECURITY.md). The Vite-specific gotcha: never put a `chp_` API key behind a `VITE_` prefix. Vite ships `VITE_*` to the browser bundle — any such variable is public forever once you deploy.
