# Sourced by validate-edit.sh and review-diff.sh. Sets CREDENTIALS_PATTERN, an
# ERE matching personal data that must never be hardcoded in a spec: email
# addresses and Armenian phone numbers, plus USER_PASSWORD if one is ever set.

credentials_password=${USER_PASSWORD:-}
if [ -z "$credentials_password" ] && [ -f "$ROOT/.env" ]; then
  credentials_password=$(sed -n 's/^[[:space:]]*USER_PASSWORD[[:space:]]*=[[:space:]]*["'"'"']\{0,1\}\([^"'"'"']*\)["'"'"']\{0,1\}[[:space:]]*$/\1/p' "$ROOT/.env" | tail -1)
fi

CREDENTIALS_PATTERN='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\+?374[[:space:]-]?[0-9]{2}[[:space:]-]?[0-9]{2}[[:space:]-]?[0-9]{2}[[:space:]-]?[0-9]{2}'
if [ -n "$credentials_password" ]; then
  CREDENTIALS_PATTERN="$CREDENTIALS_PATTERN|$(printf '%s' "$credentials_password" | sed 's/[][\.*^$+?(){}|/]/\\&/g')"
fi
unset credentials_password
