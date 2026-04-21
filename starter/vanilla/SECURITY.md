# Security (vanilla starter)

See the [root SECURITY.md](../../SECURITY.md) for the full policy.

Quick reminder for this variant:

- `.env` holds your `chp_` API key. `.env` is gitignored — do not commit it.
- The frontend (`frontend/`) runs in a browser. **Never put a `chp_` key in browser-shipped JS.** Browser code ships to every visitor; any key that reaches it is public.
- End users of your app authenticate via `chaprolaAuth` (the hosted helper at `https://chaprola.org/chaprola-auth.js`) and get `chp_user_` tokens. Those are user-scoped and safe to rely on from the browser.
- Your server-side tooling (setup scripts, batch imports, CS compile/publish) uses the `chp_` key from `.env` locally — never in code that's served to users.

If you accidentally leaked a `chp_` key: rotate via `/auth/login`, then scrub git history. See the [root SECURITY.md](../../SECURITY.md).
