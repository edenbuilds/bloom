#!/usr/bin/env bash
# Invite GODMODE collaborators. Run as edenbuilds (needs admin on the target repo).
set -euo pipefail

REPO="${1:-edenbuilds/godmode}"
USERS=(aryaxtulip hearteden)
PERMISSION="${PERMISSION:-push}"

if ! command -v gh >/dev/null; then
  echo "gh CLI required" >&2
  exit 1
fi

# If godmode does not exist yet, fall back to bloom (current host of the GODMODE release)
if ! gh repo view "$REPO" >/dev/null 2>&1; then
  echo "Repo $REPO not found — using edenbuilds/bloom"
  REPO="edenbuilds/bloom"
fi

for user in "${USERS[@]}"; do
  echo "Inviting @$user → $REPO ($PERMISSION)"
  gh api -X PUT "repos/${REPO}/collaborators/${user}" \
    -f permission="$PERMISSION" \
    --silent
  echo "  ok (invite sent or already collaborator)"
done

echo
echo "Pending invitations:"
gh api "repos/${REPO}/invitations" --jq '.[] | "\(.invitee.login) \(.permissions)"' 2>/dev/null || true
echo "Collaborators:"
gh api "repos/${REPO}/collaborators" --jq '.[].login'
