# Vanilla Chaprola starter

One page. No build step. HTML + JavaScript + one CS program.

## Layout

```
starter/vanilla/
├── .gitignore          ← .env is the first line. Do not remove.
├── .env.example        ← Copy to .env and fill in your Chaprola credentials.
├── SECURITY.md         ← Incident response + secrets contract.
├── setup.sh            ← Idempotent init: copies .env.example → .env.
├── HELLO.CS            ← One Chaprola server-side program.
├── manifest.json       ← Stub app manifest.
└── frontend/
    ├── index.html      ← Login gate + a single "save" input.
    └── api.js          ← Chaprola auth + R4-scoped data calls.
```

## Running

```bash
./setup.sh
# Edit .env
# Then serve the frontend (any static server works):
python3 -m http.server 8000 --directory frontend
```

Open `http://localhost:8000`.

## Authentication model

- **Browser** uses `chaprolaAuth` (from `https://chaprola.org/chaprola-auth.js`) to sign users in.
- Users get a `chp_user_` token. R4 auto-scopes the user's reads/writes to their own records.
- **Server-side tooling** (compile, import, publish) uses the `chp_` owner key from `.env`.
- The browser **never** sees the `chp_` key.

## Next steps

- Rename `hello` to your app's project name (update `manifest.json` + the project name used in `api.js`).
- Import your data schema via `/import` or `/import-download`.
- Replace `HELLO.CS` with whatever program your app needs.

## Security

See [SECURITY.md](SECURITY.md). TL;DR: `.env` is gitignored, `chp_` keys never touch browser code, if you leak a key rotate first then scrub.
