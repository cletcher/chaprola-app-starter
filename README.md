# chaprola-app-starter

Safe-by-default templates for building apps on [Chaprola](https://chaprola.org).

> **⚠️ Do not weaken the security contract.** `.env` is on the first line of every `.gitignore` in this repo. Your Chaprola API key is owner-level — a leaked key gives anyone full CRUD to your data. If you change the template, preserve that invariant.

## Pick a variant

| | When to use |
|---|---|
| [`starter/vanilla/`](starter/vanilla/) | One page, no build step. HTML + JS + one CS program. Fastest path to a working Chaprola app. |
| [`starter/react-auth/`](starter/react-auth/) | Multi-page app with Chaprola login wired in. Vite + React + TypeScript. `chaprolaAuth` hook + `AuthGate` component pre-installed. |

Both variants:

- Have `.env` gitignored **as the first line** — before anything else.
- Ship `.env.example` as the credentials template. Copy to `.env` and fill in.
- Never put a `chp_` key in committed code. The only credential surface is `.env`.
- Include `SECURITY.md` pointing at a key-rotation path in case of a leak.

## Quick start

```bash
# Clone the template you want
git clone https://github.com/cletcher/chaprola-app-starter.git my-app
cd my-app/starter/vanilla   # or starter/react-auth

# Initialize safely — copies .env.example to .env and reminds you to fill it in
./setup.sh

# Follow the setup output for variant-specific next steps.
```

## Safety CI

Every push and pull request on this repo runs a GitHub Action that:

1. Runs [`gitleaks`](https://github.com/gitleaks/gitleaks) over the full history.
2. Greps every tracked file for `chp_[0-9a-f]{10,}` (Chaprola API-key pattern).
3. Fails the build if either hits.

The workflow is in [`.github/workflows/secrets.yml`](.github/workflows/secrets.yml). **Do not remove it.**

## Incident response

If you leak a key:

1. **Rotate first.** `POST /auth/login` with the account's credentials — that invalidates the leaked `chp_` key server-side. The old key stops working. This step matters more than scrubbing the repo.
2. Scrub the commit: `git filter-repo --path .env --invert-paths && git push --force`.
3. Update `.gitignore` to include whatever pattern let the leak through.
4. Audit sibling apps that use the same credential layout.

See [`SECURITY.md`](SECURITY.md) for the full policy.

## Related

- Chaprola platform docs: https://chaprola.org/docs
- `chaprola init` CLI (wraps this template): see Chaprola platform releases
- Agent-side scaffold rules: [`syl`'s `scaffold-app` skill](https://github.com/cletcher/syl) defines the order-of-operations that agents must follow when scaffolding new Chaprola apps

— Chaprola team
