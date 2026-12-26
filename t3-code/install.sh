#!/usr/bin/env sh
# Install or uninstall Gemini-chan (哈基米猫娘) native themes for T3 Code.
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
THEMES_DIR="${T3_THEMES_DIR:-$HOME/.t3/userdata/themes}"
ACTIVE_MODE="dark"
STATIC_BG=0
ACTIVATE=1
UNINSTALL=0

usage() {
  cat <<'EOF'
Usage: sh t3-code/install.sh [options]

Install paired Dark (星夜) & Light (晴空) Gemini-chan themes for T3 Code,
complete with 3.2K Retina wallpapers and the left-rim typing-aware peeking chibi.

Options:
  --dark          Install both themes and activate Dark mode (default)
  --light         Install both themes and activate Light mode
  --static        Use 1-frame static 3.2K wallpapers instead of 2-frame blinking WebP
  --no-activate   Copy theme files only without running `t3 theme set`
  --dir <path>    Override T3 themes directory (default: ~/.t3/userdata/themes)
  --uninstall     Remove installed Gemini-chan themes and restore default `t3-code`
  -h, --help      Show this help message
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --dark) ACTIVE_MODE="dark" ;;
    --light) ACTIVE_MODE="light" ;;
    --static) STATIC_BG=1 ;;
    --no-activate) ACTIVATE=0 ;;
    --uninstall) UNINSTALL=1 ;;
    --dir)
      shift
      [ $# -gt 0 ] || { echo "Error: --dir requires a path" >&2; exit 2; }
      THEMES_DIR="$1"
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
  shift
done

find_t3_cli() {
  if command -v t3 >/dev/null 2>&1; then
    command -v t3
  elif [ -x "$HOME/.t3/bin/t3" ]; then
    printf '%s\n' "$HOME/.t3/bin/t3"
  else
    printf ''
  fi
}

T3_CLI=$(find_t3_cli)

if [ "$UNINSTALL" -eq 1 ]; then
  if [ "$ACTIVATE" -eq 1 ] && [ -n "$T3_CLI" ]; then
    "$T3_CLI" theme set t3-code || true
  fi
  for mode in dark light; do
    rm -f "$THEMES_DIR/hajimi-gemini-$mode.json" "$THEMES_DIR/hajimi-gemini-$mode.webp"
  done
  echo "Removed Gemini-chan themes from $THEMES_DIR"
  exit 0
fi

if [ "$STATIC_BG" -eq 1 ]; then
  BG_DARK="$REPO_ROOT/assets/states/chat-idle-static-dark.webp"
  BG_LIGHT="$REPO_ROOT/assets/states/chat-idle-static-light.webp"
else
  BG_DARK="$REPO_ROOT/assets/states/chat-idle-dark.webp"
  BG_LIGHT="$REPO_ROOT/assets/states/chat-idle-light.webp"
fi

for req in \
  "$SCRIPT_DIR/hajimi-gemini-dark.json" \
  "$SCRIPT_DIR/hajimi-gemini-light.json" \
  "$BG_DARK" \
  "$BG_LIGHT"; do
  if [ ! -f "$req" ]; then
    echo "Error: missing required file: $req" >&2
    exit 1
  fi
done

mkdir -p "$THEMES_DIR"
cp "$SCRIPT_DIR/hajimi-gemini-dark.json" "$THEMES_DIR/hajimi-gemini-dark.json"
cp "$SCRIPT_DIR/hajimi-gemini-light.json" "$THEMES_DIR/hajimi-gemini-light.json"
cp "$BG_DARK" "$THEMES_DIR/hajimi-gemini-dark.webp"
cp "$BG_LIGHT" "$THEMES_DIR/hajimi-gemini-light.webp"

echo "Installed Gemini-chan Dark & Light themes into $THEMES_DIR"

if [ "$ACTIVATE" -eq 1 ] && [ -n "$T3_CLI" ]; then
  if [ "$ACTIVE_MODE" = "light" ]; then
    FIRST="dark"
    SECOND="light"
  else
    FIRST="light"
    SECOND="dark"
  fi
  "$T3_CLI" theme set "$THEMES_DIR/hajimi-gemini-$FIRST.json" --id "hajimi-gemini-$FIRST"
  "$T3_CLI" theme set "$THEMES_DIR/hajimi-gemini-$SECOND.json" --id "hajimi-gemini-$SECOND"
  echo "Activated T3 Code theme: hajimi-gemini-$SECOND"
elif [ "$ACTIVATE" -eq 1 ]; then
  echo "Note: \`t3\` CLI not found on PATH or ~/.t3/bin/t3."
  echo "Select '哈基米猫娘 · 星夜' or '哈基米猫娘 · 晴空' inside T3 Code Settings > Appearance."
fi
