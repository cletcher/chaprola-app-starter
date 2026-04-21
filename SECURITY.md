# Security policy

## Reporting a vulnerability

Email **security@chaprola.org** with a description and reproduction steps. Do not open a public issue.

If you accidentally committed a `chp_` API key to a public repo:

1. **Do not** post the key anywhere. Even reporting it in a private channel is unnecessary once the first step is done.
2. **Rotate immediately.** `POST https://api.chaprola.org/auth/login` with the account's credentials — the old key dies server-side. The rotation matters more than any scrubbing.
3. **Then** clean the git history: `git filter-repo --path .env --invert-paths && git push --force`.
4. Update `.gitignore` to block whatever pattern let it through.

## Secrets hygiene contract for this template

The three invariants every fork of this template must preserve:

1. `.env` is always in `.gitignore`, always as the first non-comment line.
2. No `chp_` API key ever appears in committed code — scripts, docs, configs, anywhere. Only `.env` holds real credentials, and `.env` is not committed.
3. `SECURITY.md` is present and linked from the root `README.md`.

The `.github/workflows/secrets.yml` action enforces (1) and (2) on every push.

## Why Chaprola API keys are higher-risk than most

- `chp_` keys are account-scoped with **full CRUD** permissions. There's no read-only variant today.
- A leaked key lets anyone publish CS programs to your account — attacker code runs under your identity.
- The R4 scope model isolates user tokens (`chp_user_`) to their own records. **Owner/API keys bypass that.** Treat them accordingly.

## Why this template ships safe-by-default

This template was created after a production-grade Chaprola sample app leaked a working `chp_` key through a cleartext `.env` committed to a public GitHub. The standard mistake is "I'll `.gitignore` it later." The fix is to make "later" impossible.

Every subdirectory has `.gitignore` listing `.env` on the first line. Setup scripts refuse to run if `.env` already exists when cloning. The GitHub Action blocks the pattern from ever reaching `main`.
