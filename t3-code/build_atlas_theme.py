#!/usr/bin/env python3
"""Pack 9 portrait 1024x1536 scenes (optionally with *_f2 alternate keyframes) into a
T3 Code 3x3 (3072x4608) static or 2-frame animated WebP atlas using cwebp -sharp_yuv + webpmux.

Expected filenames inside <scenes_dir>:
  1. 01_idle_tea.png          (+ optional 01_idle_tea_f2.png)
  2. 02_coding_keyboard.png   (+ optional 02_coding_keyboard_f2.png)
  3. 03_tool_hologram.png     (+ optional 03_tool_hologram_f2.png)
  4. 04_streaming_present.png (+ optional 04_streaming_present_f2.png)
  5. 05_listening_notes.png   (+ optional 05_listening_notes_f2.png)
  6. 06_waiting_cheek.png     (+ optional 06_waiting_cheek_f2.png)
  7. 07_plan_architect.png    (+ optional 07_plan_architect_f2.png)
  8. 08_error_debugger.png    (+ optional 08_error_debugger_f2.png)
  9. 09_welcome_wave.png      (+ optional 09_welcome_wave_f2.png)
"""
import argparse
import shutil
import subprocess
import sys
import tempfile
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


def find_scene(src_dir: Path, stem: str) -> Path | None:
    for ext in (".png", ".webp", ".jpg", ".jpeg"):
        p = src_dir / f"{stem}{ext}"
        if p.exists():
            return p
    return None


def encode_webp_frame(im: Image.Image, out_webp: Path, quality: int) -> None:
    if shutil.which("cwebp"):
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tf:
            tmp_png = Path(tf.name)
        try:
            im.save(tmp_png, format="PNG", compress_level=1)
            subprocess.check_call([
                "cwebp", "-quiet", "-q", str(quality), "-m", "6",
                "-sharp_yuv", "-sns", "30", "-f", "10",
                str(tmp_png), "-o", str(out_webp),
            ])
        finally:
            tmp_png.unlink(missing_ok=True)
    else:
        im.save(out_webp, format="WEBP", quality=quality, method=6)


def pack_atlas(mode: str, src_dir: Path, out_webp: Path, preview_jpg: Path | None, quality: int, dur_ms: tuple[int, int]) -> None:
    bg = (14, 16, 32) if mode == "dark" else (241, 245, 252)
    f0_canvas = Image.new("RGB", (CELL_W * 3, CELL_H * 3), bg)
    has_alt = any(find_scene(src_dir, f"{k}_f2") is not None for k in SCENE_ORDER)
    f1_canvas = Image.new("RGB", (CELL_W * 3, CELL_H * 3), bg) if has_alt else None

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
        src = find_scene(src_dir, key)
        if src is None:
            raise FileNotFoundError(f"Missing scene {key}.{{png,webp,jpg}} in {src_dir}")
        im0 = Image.open(src).convert("RGB")
        if im0.size != (CELL_W, CELL_H):
            im0 = im0.resize((CELL_W, CELL_H), Image.Resampling.LANCZOS)
        col, row = idx % 3, idx // 3
        f0_canvas.paste(im0, (col * CELL_W, row * CELL_H))

        if f1_canvas is not None:
            alt = find_scene(src_dir, f"{key}_f2")
            im1 = Image.open(alt).convert("RGB") if alt else im0
            if im1.size != (CELL_W, CELL_H):
                im1 = im1.resize((CELL_W, CELL_H), Image.Resampling.LANCZOS)
            f1_canvas.paste(im1, (col * CELL_W, row * CELL_H))

        if preview is not None and draw is not None:
            th = im0.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            px = 6 + col * (thumb_w + 6)
            py = 6 + row * (thumb_h + 6)
            preview.paste(th, (px, py))
            draw.rectangle((px + 8, py + 8, px + 220, py + 32), fill=(14, 16, 32))
            draw.text((px + 14, py + 14), f"{idx + 1}. {key}", fill=(235, 240, 255))

    out_webp.parent.mkdir(parents=True, exist_ok=True)
    if f1_canvas is not None and shutil.which("webpmux"):
        with tempfile.TemporaryDirectory(prefix="atlas_mux_") as td:
            w0, w1 = Path(td) / "f0.webp", Path(td) / "f1.webp"
            encode_webp_frame(f0_canvas, w0, quality)
            encode_webp_frame(f1_canvas, w1, quality)
            subprocess.check_call([
                "webpmux",
                "-frame", str(w0), f"+{dur_ms[0]}+0+0+0-b",
                "-frame", str(w1), f"+{dur_ms[1]}+0+0+0-b",
                "-loop", "0",
                "-o", str(out_webp),
            ], stdout=subprocess.DEVNULL)
        frames_note = "2f animated"
    elif f1_canvas is not None:
        f0_canvas.save(out_webp, format="WEBP", save_all=True, append_images=[f1_canvas], duration=list(dur_ms), loop=0, quality=quality, method=6)
        frames_note = "2f animated"
    else:
        encode_webp_frame(f0_canvas, out_webp, quality)
        frames_note = "1f static"

    if out_webp.stat().st_size >= 16 * 1024 * 1024:
        raise ValueError("Packed atlas exceeds T3 Code's 16 MB background image limit")
    print(f"Packed {out_webp} ({CELL_W*3}x{CELL_H*3} {frames_note}, {out_webp.stat().st_size // 1024} KB, q={quality})")

    if preview is not None and preview_jpg is not None:
        preview_jpg.parent.mkdir(parents=True, exist_ok=True)
        preview.save(preview_jpg, format="JPEG", quality=92, optimize=True)
        print(f"Saved preview {preview_jpg} ({preview_jpg.stat().st_size // 1024} KB)")


def main() -> int:
    ap = argparse.ArgumentParser(description="Pack 9 Gemini-chan 1024x1536 scenes into a T3 Code 3x3 WebP atlas.")
    ap.add_argument("mode", choices=["dark", "light"], help="Target theme appearance")
    ap.add_argument("scenes_dir", help="Directory containing 01_idle_tea..09_welcome_wave (and optional *_f2) images")
    ap.add_argument("--quality", type=int, default=90, help="WebP quality (default: 90)")
    ap.add_argument("--d0", type=int, default=520, help="Frame 0 duration ms (default: 520)")
    ap.add_argument("--d1", type=int, default=480, help="Frame 1 duration ms (default: 480)")
    ap.add_argument("--preview", action="store_true", help="Also regenerate docs/t3-scenes-<mode>.jpg")
    ap.add_argument("--install", action="store_true", help="Run t3-code/install.sh after packing")
    args = ap.parse_args()

    out_webp = SCRIPT_DIR / "assets" / f"hajimi-gemini-{args.mode}-atlas.webp"
    preview_jpg = (REPO_ROOT / "docs" / f"t3-scenes-{args.mode}.jpg") if args.preview else None
    pack_atlas(args.mode, Path(args.scenes_dir), out_webp, preview_jpg, args.quality, (args.d0, args.d1))

    if args.install:
        subprocess.check_call(["sh", str(SCRIPT_DIR / "install.sh"), f"--{args.mode}"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
