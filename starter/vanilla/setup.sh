#!/usr/bin/env bash
# Initialize the vanilla Chaprola starter. Idempotent.
set -eu

cd "$(dirname "$0")"

if [ -f .env ]; then
    echo "⚠️  .env already exists — not overwriting."
    echo "   If you want a fresh start, delete .env and re-run this script."
else
    cp .env.example .env
    echo "✅ Copied .env.example → .env"
    echo "   Open .env and fill in CHAPROLA_USERNAME and CHAPROLA_API_KEY."
fi

# Defensive check — if someone removed .env from .gitignore, fail loudly.
if ! grep -qE '^\s*\.env\s*$' .gitignore; then
    echo "🛑 .gitignore no longer ignores .env. Refusing to continue."
    echo "   Add the line '.env' (no leading whitespace) back to .gitignore."
    exit 1
fi

echo ""
echo "Next steps:"
echo "  1. Edit .env and paste your Chaprola credentials."
echo "  2. Register the HELLO.CS program on Chaprola:"
echo "       curl -X POST https://api.chaprola.org/compile \\"
echo "         -H \"Authorization: Bearer \$CHAPROLA_API_KEY\" \\"
echo "         -H \"Content-Type: application/json\" \\"
echo "         -d @<(jq -n --arg src \"\$(cat HELLO.CS)\" \\"
echo "                '{userid:env.CHAPROLA_USERNAME,project:\"hello\",name:\"HELLO\",source:\$src}')"
echo "  3. Open frontend/index.html locally (or serve it) and log in."
echo ""
echo "Docs: https://chaprola.org/docs"
