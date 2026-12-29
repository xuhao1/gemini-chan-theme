#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
CODEX_HOME_DIR="${CODEX_HOME:-${HOME}/.codex}"
PETS_DIR="${CODEX_HOME_DIR}/pets"
CONFIG_TOML="${CODEX_HOME_DIR}/config.toml"

CHARACTER="gpt"
PET_SIZE="160"
SKIP_THEME="0"

while [ $# -gt 0 ]; do
  case "$1" in
    --character|-c)
      CHARACTER="${2:-gpt}"
      shift 2
      ;;
    --size|-s)
      PET_SIZE="${2:-160}"
      shift 2
      ;;
    --pets-only)
      SKIP_THEME="1"
      shift
      ;;
    -h|--help)
      echo "Usage: $0 [--character gpt|gemini|claude|deepseek] [--size 80..224] [--pets-only]"
      echo "Installs all 4 animated floating pets into ~/.codex/pets/ and applies the matching"
      echo "Light & Dark Codex Desktop Chrome/Code themes in ~/.codex/config.toml."
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
done

case "${CHARACTER}" in
  gpt|gemini|claude|deepseek) ;;
  *)
    echo "Unsupported --character '${CHARACTER}'. Choose: gpt, gemini, claude, or deepseek." >&2
    exit 1
    ;;
esac

mkdir -p "${PETS_DIR}"

for id in gpt gemini claude deepseek; do
  slug=$(python3 -c 'import json, sys; print(json.load(open(sys.argv[1]))["pet"]["slugs"][sys.argv[2]])' \
    "$SCRIPT_DIR/../assets/atlas/layout.json" "$id")
  mkdir -p "$PETS_DIR/$slug"
  cp "$SCRIPT_DIR/pets/$slug/pet.json" "$PETS_DIR/$slug/pet.json"
  cp "$SCRIPT_DIR/../assets/atlas/$id.webp" "$PETS_DIR/$slug/spritesheet.webp"
  echo "Installed Codex Desktop pet: ${PETS_DIR}/${slug}"
done

# Export ready-to-paste codex-theme-v1 strings & safely update ~/.codex/config.toml [desktop]
python3 - "${SCRIPT_DIR}/themes.json" "${CONFIG_TOML}" "${CHARACTER}" "${PET_SIZE}" "${SKIP_THEME}" <<'PY'
import json
import re
import sys
from pathlib import Path

themes_path, config_path, character, pet_size_str, skip_theme = sys.argv[1:6]
data = json.loads(Path(themes_path).read_text(encoding="utf-8"))
entry = data["themes"][character]
pet_id = entry["petId"]
pet_size = max(80, min(224, int(pet_size_str)))

dark_share = "codex-theme-v1:" + json.dumps(entry["dark"], separators=(",", ":"))
light_share = "codex-theme-v1:" + json.dumps(entry["light"], separators=(",", ":"))

cfg_file = Path(config_path)
cfg_file.parent.mkdir(parents=True, exist_ok=True)
text = cfg_file.read_text(encoding="utf-8") if cfg_file.exists() else ""

def toml_val(v):
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, int):
        return str(v)
    if isinstance(v, str):
        return json.dumps(v)
    if isinstance(v, dict):
        items = [f"{k} = {toml_val(val)}" for k, val in v.items() if val is not None]
        return "{ " + ", ".join(items) + " }"
    raise TypeError(type(v))

def chrome_toml(theme_obj):
    # Codex Desktop stores non-null font/color fields cleanly in TOML inline table
    t = {
        "accent": theme_obj["accent"],
        "accentSource": theme_obj["accentSource"],
        "contrast": theme_obj["contrast"],
        "ink": theme_obj["ink"],
        "opaqueWindows": theme_obj["opaqueWindows"],
        "semanticColors": theme_obj["semanticColors"],
        "surface": theme_obj["surface"],
    }
    return toml_val(t)

updates = [
    ("selected-avatar-id", toml_val(pet_id)),
    ("avatar-overlay-mascot-width-px", toml_val(pet_size)),
]
if skip_theme != "1":
    updates.extend([
        ("appearanceDarkCodeThemeId", toml_val(entry["dark"]["codeThemeId"])),
        ("appearanceLightCodeThemeId", toml_val(entry["light"]["codeThemeId"])),
        ("appearanceDarkChromeTheme", chrome_toml(entry["dark"]["theme"])),
        ("appearanceLightChromeTheme", chrome_toml(entry["light"]["theme"])),
    ])

lines = text.splitlines()
# Locate [desktop] section (top-level only, ending before next [section])
start_idx = None
end_idx = len(lines)
for i, line in enumerate(lines):
    s = line.strip()
    if s == "[desktop]":
        start_idx = i
        continue
    if start_idx is not None and s.startswith("[") and s.endswith("]"):
        end_idx = i
        break

if start_idx is None:
    if lines and lines[-1].strip() != "":
        lines.append("")
    lines.append("[desktop]")
    for k, v in updates:
        lines.append(f"{k} = {v}")
else:
    sec = lines[start_idx + 1 : end_idx]
    for k, v in updates:
        pat = re.compile(rf"^\s*{re.escape(k)}\s*=")
        replaced = False
        for j, l in enumerate(sec):
            if pat.match(l):
                sec[j] = f"{k} = {v}"
                replaced = True
                break
        if not replaced:
            sec.append(f"{k} = {v}")
    lines = lines[: start_idx + 1] + sec + lines[end_idx:]

cfg_file.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")

print(f"\nConfigured Codex Desktop in {cfg_file}:")
print(f"  Active pet:  {entry['displayName']} ({pet_id}, width={pet_size}px)")
if skip_theme != "1":
    print(f"  Dark theme:  {entry['dark']['codeThemeId']} + {entry['dark']['theme']['surface']} / {entry['dark']['theme']['accent']}")
    print(f"  Light theme: {entry['light']['codeThemeId']} + {entry['light']['theme']['surface']} / {entry['light']['theme']['accent']}")
print("\nManual Import Strings (Settings -> Appearance -> Import Theme):")
print("  Dark: ", dark_share)
print("  Light:", light_share)
PY

echo ""
echo "Restart Codex Desktop (or switch character in Settings -> Pets) to enjoy all 4 companions!"
