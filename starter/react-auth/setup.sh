#!/usr/bin/env bash
# Initialize the react-auth Chaprola starter. Idempotent.
set -eu

cd "$(dirname "$0")"

if [ -f .env ]; then
    echo "⚠️  .env already exists — not overwriting."
else
    cp .env.example .env
    echo "✅ Copied .env.example → .env"
fi

# Defensive check — if someone removed .env from .gitignore, fail loudly.
if ! grep -qE '^\s*\.env\s*$' .gitignore; then
    echo "🛑 .gitignore no longer ignores .env. Refusing to continue."
    exit 1
fi

if [ -d node_modules ]; then
    echo "✅ node_modules already present — skipping install."
else
    if command -v pnpm >/dev/null 2>&1; then
        echo "→ Installing dependencies with pnpm…"
        pnpm install
    elif command -v npm >/dev/null 2>&1; then
        echo "→ Installing dependencies with npm…"
        npm install
    else
        echo "⚠️  Neither pnpm nor npm found. Install Node.js + a package manager first."
        exit 1
    fi
fi

echo ""
echo "Next steps:"
echo "  1. Edit .env and paste your Chaprola credentials."
echo "  2. npm run dev   (or pnpm dev) — opens http://localhost:5173"
echo "  3. Sign up or sign in to see the authenticated home screen."
echo ""
echo "Docs: https://chaprola.org/docs"
