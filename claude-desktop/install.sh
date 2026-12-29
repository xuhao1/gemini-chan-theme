#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET_DIR="${HOME}/.claude/skills/hajimi-ai-theme"

mkdir -p "${HOME}/.claude/skills"

# Clean up any prior symlink or install under old/new name
rm -rf "${HOME}/.claude/skills/hajimi-claude-theme" "${TARGET_DIR}"
ln -s "${SCRIPT_DIR}" "${TARGET_DIR}"

echo "Installed Hajimi AI-Chan Trio Theme Mod for Claude Desktop & Claude Code:"
echo "  ${TARGET_DIR} -> ${SCRIPT_DIR}"
echo ""
echo "Restart or open a new session in Claude Desktop / Claude Code to auto-load."
echo "Commands: /hajimi claude | /hajimi gemini | /hajimi gpt | /hajimi deepseek | /hajimi panel | /hajimi sound | /hajimi band | /hajimi off"
