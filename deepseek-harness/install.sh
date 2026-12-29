#!/usr/bin/env sh
# Install or remove the Hajimi theme in a DeepSeek Harness profile.
set -eu

HERE=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)
PROFILE="desktop"
ACTION="add"

usage() {
  cat <<'EOF'
Usage: sh deepseek-harness/install.sh [--profile <name>] [--uninstall]

Links this folder into a DeepSeek Harness profile with Harness's own plugin command.
  --profile <name>  desktop (default, the Mac app), web, or any profile of yours
  --uninstall       remove the theme from that profile
Set DSH to the command line binary if it is not found automatically.
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --profile)
      [ $# -gt 1 ] || { echo "Error: --profile needs a name" >&2; exit 2; }
      PROFILE="$2"
      shift
      ;;
    --uninstall) ACTION="remove" ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
  shift
done

BUNDLED="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
if [ -z "${DSH:-}" ]; then
  if command -v dsh >/dev/null 2>&1; then DSH=$(command -v dsh)
  elif [ -x "$BUNDLED" ]; then DSH=$BUNDLED
  else echo "DeepSeek Harness was not found. Install it first, or set DSH=/path/to/dsh." >&2; exit 1
  fi
fi

if [ "$ACTION" = "remove" ]; then
  "$DSH" plugin --profile "$PROFILE" remove dsh-hajimi-theme
  echo "Removed. Restart DeepSeek Harness."
  exit 0
fi

"$DSH" plugin --profile "$PROFILE" add "link:$HERE"

MANIFEST="${DSH_HOME:-$HOME/.dsh}/profiles/$PROFILE/package.json"
if grep -q '"dsh-deepseek-chan-theme"' "$MANIFEST" 2>/dev/null; then
  echo
  echo "Note: the older dsh-deepseek-chan-theme is still enabled in this profile. Both draw a character."
  echo "To keep only this one: \"$DSH\" plugin --profile $PROFILE remove dsh-deepseek-chan-theme"
fi
echo "Installed into the $PROFILE profile. Restart DeepSeek Harness."
