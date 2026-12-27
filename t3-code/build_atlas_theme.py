#!/usr/bin/env python3
"""Pack a folder of 9 portrait 1024x1536 scenes into a T3 Code 3x3 (3072x4608) WebP atlas.

Expected filenames inside <scenes_dir>:
  1. 01_idle_tea.png          (0%,   0%)   Default idle
  2. 02_coding_keyboard.png   (50%,  0%)   AI working / coding fever
  3. 03_tool_hologram.png     (100%, 0%)   Terminal / live tool console
  4. 04_streaming_present.png (0%,   50%)  AI streaming reply
  5. 05_listening_notes.png   (50%,  50%)  User typing / dictating
  6. 06_waiting_cheek.png     (100%, 50%)  Composer focused empty / idle caret
  7. 07_plan_architect.png    (0%,   100%) Plan / approval / pending user input
  8. 08_error_debugger.png    (50%,  100%) Error / validation / disconnect alert
  9. 09_welcome_wave.png      (100%, 100%) Fresh empty thread / drop / queued
"""
import argparse
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent

SCENE_ORDER = [
    "01_idle_tea",
    "02_coding_keyboard",
    "03_tool_hologram",
    "04_streaming_present",
    "05_listening_notes",
    "06_waiting_cheek",
    "07_plan_architect",
    "08_error_debugger",
    "09_welcome_wave",
]

CELL_W, CELL_H = 1024, 1536


def pack_atlas(mode: str, src_dir: Path, out_webp: Path, preview_jpg: Path | None, quality: int) -> None:
    bg = (14, 16, 32) if mode == "dark" else (241, 245, 252)
    atlas = Image.new("RGB", (CELL_W * 3, CELL_H * 3), bg)

    thumb_w, thumb_h = 340, 510
    preview = None
    draw = None
    if preview_jpg is not None:
        preview = Image.new(
            "RGB",
            (thumb_w * 3 + 24, thumb_h * 3 + 24),
            (10, 12, 24) if mode == "dark" else (230, 236, 248),
        )
        draw = ImageDraw.Draw(preview)

    for idx, key in enumerate(SCENE_ORDER):
        matches = [src_dir / f"{key}{ext}" for ext in (".png", ".webp", ".jpg", ".jpeg")]
        src = next((p for p in matches if p.exists()), None)
        if src is None:
            raise FileNotFoundError(f"Missing scene {key}.{{png,webp,jpg}} in {src_dir}")
        im = Image.open(src).convert("RGB")
        if im.size != (CELL_W, CELL_H):
            im = im.resize((CELL_W, CELL_H), Image.Resampling.LANCZOS)
        col, row = idx % 3, idx // 3
        atlas.paste(im, (col * CELL_W, row * CELL_H))

        if preview is not None and draw is not None:
            th = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            px = 6 + col * (thumb_w + 6)
            py = 6 + row * (thumb_h + 6)
            preview.paste(th, (px, py))
            draw.rectangle((px + 8, py + 8, px + 220, py + 32), fill=(14, 16, 32))
            draw.text((px + 14, py + 14), f"{idx + 1}. {key}", fill=(235, 240, 255))

    out_webp.parent.mkdir(parents=True, exist_ok=True)
    atlas.save(out_webp, format="WEBP", quality=quality, method=6)
    if out_webp.stat().st_size >= 16 * 1024 * 1024:
        raise ValueError("Packed atlas exceeds T3 Code's 16 MB background image limit")
    print(f"Packed {out_webp} ({atlas.size[0]}x{atlas.size[1]}, {out_webp.stat().st_size // 1024} KB, q={quality})")

    if preview is not None and preview_jpg is not None:
        preview_jpg.parent.mkdir(parents=True, exist_ok=True)
        preview.save(preview_jpg, format="JPEG", quality=92, optimize=True)
        print(f"Saved preview {preview_jpg} ({preview_jpg.stat().st_size // 1024} KB)")


def main() -> int:
    ap = argparse.ArgumentParser(description="Pack 9 Gemini-chan 1024x1536 scenes into a T3 Code 3x3 WebP atlas.")
    ap.add_argument("mode", choices=["dark", "light"], help="Target theme appearance")
    ap.add_argument("scenes_dir", help="Directory containing 01_idle_tea..09_welcome_wave images")
    ap.add_argument("--quality", type=int, default=88, help="WebP quality (default: 88)")
    ap.add_argument("--preview", action="store_true", help="Also regenerate docs/t3-scenes-<mode>.jpg")
    ap.add_argument("--install", action="store_true", help="Run t3-code/install.sh after packing")
    args = ap.parse_args()

    out_webp = SCRIPT_DIR / "assets" / f"hajimi-gemini-{args.mode}-atlas.webp"
    preview_jpg = (REPO_ROOT / "docs" / f"t3-scenes-{args.mode}.jpg") if args.preview else None
    pack_atlas(args.mode, Path(args.scenes_dir), out_webp, preview_jpg, args.quality)

    if args.install:
        subprocess.check_call(["sh", str(SCRIPT_DIR / "install.sh"), f"--{args.mode}"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
