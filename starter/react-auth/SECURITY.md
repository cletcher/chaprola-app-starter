# Security (react-auth starter)

See the [root SECURITY.md](../../SECURITY.md) for the full policy.

Quick reminders specific to this React variant:

- `.env` is gitignored. **Never commit it.**
- **Only `VITE_`-prefixed env vars reach the browser bundle.** `VITE_CHAPROLA_USERID` and `VITE_CHAPROLA_PROJECT` are fine — they're not secrets. **Never put `CHAPROLA_API_KEY` (the owner `chp_` key) behind a `VITE_` prefix.** If you do, it lands in your production JS bundle and is public forever.
- The `chaprolaAuth` library (loaded from `https://chaprola.org/chaprola-auth.js`) issues `chp_user_` tokens. Those are scoped to the user's own records by R4 and safe to hold client-side.
- Server-side scripts (compile, import, publish) read `CHAPROLA_API_KEY` from `.env` via Node/process.env — those never ship to the browser.

## Why the Vite prefix matters

Vite's default leaks every `VITE_`-prefixed variable into `import.meta.env`. That's a deliberate public-variable channel. The most common way a React app leaks secrets is someone typing `VITE_CHAPROLA_API_KEY=…` thinking Vite's prefix is a security feature. It is the opposite.

If your build fails with `CHAPROLA_API_KEY is undefined` in a component, **do not add the `VITE_` prefix to fix it.** That means you're trying to call the owner-key API from the browser. Either:

1. Use `chaprolaAuth.fetch` + a user's `chp_user_` token for the call (R4 scopes it), or
2. Move the call server-side (a separate script you run locally, or a serverless function that holds the secret).

## Incident response

Same as the [root policy](../../SECURITY.md): rotate the key via `/auth/login` first, then scrub git history.
