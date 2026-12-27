#!/usr/bin/env python3
"""Pack 27 portrait scenes (3 characters x 9 states, optionally with *_f2 alternate keyframes)
into a T3 Code 9x3 (8064x4032) 2-frame animated WebP atlas using cwebp -sharp_yuv + webpmux.

Cell size is 896x1344 so 2 decoded RGBA frames = 248.1 MiB, staying strictly inside
Chromium's 256 MiB GpuImageDecodeCache budget for smooth low-CPU playback.

Row layout (matched by `background-size: 900% 300%` in hajimi-gemini-{dark,light}.json):
  Row 0 (y =   0%): Gemini-chan     (gemini_dir)
  Row 1 (y =  50%): Claude-ojousama (claude_dir)
  Row 2 (y = 100%): GPT-chan        (gpt_dir)

Expected filenames inside each character directory:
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

PREVIEW_SCENES = [
    ("02_coding_keyboard", "Coding"),
    ("03_tool_hologram", "Tools"),
    ("07_plan_architect", "Plan"),
    ("06_waiting_cheek", "Wait"),
]

CELL_W, CELL_H = 896, 1344
COLS, ROWS = 9, 3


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


def pack_atlas(
    mode: str,
    char_dirs: list[tuple[str, Path]],
    out_webp: Path,
    preview_jpg: Path | None,
    quality: int,
    dur_ms: tuple[int, int],
) -> None:
    bg = (14, 16, 32) if mode == "dark" else (241, 245, 252)
    f0_canvas = Image.new("RGB", (CELL_W * COLS, CELL_H * ROWS), bg)
    has_alt = any(
        find_scene(cdir, f"{k}_f2") is not None
        for _, cdir in char_dirs
        for k in SCENE_ORDER
    )
    f1_canvas = Image.new("RGB", (CELL_W * COLS, CELL_H * ROWS), bg) if has_alt else None

    for row_idx, (_, cdir) in enumerate(char_dirs):
        for col_idx, key in enumerate(SCENE_ORDER):
            src = find_scene(cdir, key)
            if src is None:
                raise FileNotFoundError(f"Missing scene {key}.{{png,webp,jpg}} in {cdir}")
            im0 = Image.open(src).convert("RGB")
            if im0.size != (CELL_W, CELL_H):
                im0 = im0.resize((CELL_W, CELL_H), Image.Resampling.LANCZOS)
            f0_canvas.paste(im0, (col_idx * CELL_W, row_idx * CELL_H))

            if f1_canvas is not None:
                alt = find_scene(cdir, f"{key}_f2")
                im1 = Image.open(alt).convert("RGB") if alt else im0
                if im1.size != (CELL_W, CELL_H):
                    im1 = im1.resize((CELL_W, CELL_H), Image.Resampling.LANCZOS)
                f1_canvas.paste(im1, (col_idx * CELL_W, row_idx * CELL_H))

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
        f0_canvas.save(
            out_webp, format="WEBP", save_all=True, append_images=[f1_canvas],
            duration=list(dur_ms), loop=0, quality=quality, method=6,
        )
        frames_note = "2f animated"
    else:
        encode_webp_frame(f0_canvas, out_webp, quality)
        frames_note = "1f static"

    size_bytes = out_webp.stat().st_size
    if size_bytes >= 16 * 1024 * 1024:
        raise ValueError(f"Packed atlas ({size_bytes / 1048576:.2f} MB) exceeds T3 Code's 16 MB limit")
    decoded_mib = (CELL_W * COLS * CELL_H * ROWS * 4 * (2 if f1_canvas is not None else 1)) / 1048576
    print(
        f"Packed {out_webp} ({CELL_W * COLS}x{CELL_H * ROWS} {frames_note}, "
        f"{size_bytes / 1048576:.2f} MB, decoded {decoded_mib:.1f} MiB, q={quality})"
    )

    if preview_jpg is not None:
        tw, th = 360, 540
        pad = 10
        preview = Image.new(
            "RGB",
            (tw * len(PREVIEW_SCENES) + pad * (len(PREVIEW_SCENES) + 1), th * ROWS + pad * (ROWS + 1)),
            (12, 14, 28) if mode == "dark" else (232, 238, 248),
        )
        draw = ImageDraw.Draw(preview)
        for row_idx, (label, cdir) in enumerate(char_dirs):
            for col_idx, (key, title) in enumerate(PREVIEW_SCENES):
                src = find_scene(cdir, key)
                assert src is not None
                im = Image.open(src).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
                px = pad + col_idx * (tw + pad)
                py = pad + row_idx * (th + pad)
                preview.paste(im, (px, py))
                draw.rectangle((px + 8, py + 8, px + 215, py + 34), fill=(14, 16, 32))
                draw.text((px + 15, py + 15), f"{label} · {title}", fill=(240, 244, 255))
        preview_jpg.parent.mkdir(parents=True, exist_ok=True)
        preview.save(preview_jpg, format="JPEG", quality=92, optimize=True)
        print(f"Saved preview {preview_jpg} ({preview_jpg.stat().st_size // 1024} KB)")


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Pack 3 characters x 9 scenes into a T3 Code 9x3 (8064x4032) animated WebP atlas."
    )
    ap.add_argument("mode", choices=["dark", "light"], help="Target theme appearance")
    ap.add_argument("gemini_dir", help="Directory with Gemini-chan 01..09 (and optional *_f2) scenes")
    ap.add_argument("claude_dir", help="Directory with Claude-ojousama 01..09 (and optional *_f2) scenes")
    ap.add_argument("gpt_dir", help="Directory with GPT-chan 01..09 (and optional *_f2) scenes")
    ap.add_argument("--quality", type=int, default=86, help="WebP quality (default: 86)")
    ap.add_argument("--d0", type=int, default=520, help="Frame 0 duration ms (default: 520)")
    ap.add_argument("--d1", type=int, default=480, help="Frame 1 duration ms (default: 480)")
    ap.add_argument("--preview", action="store_true", help="Also regenerate docs/t3-3chars-<mode>.jpg")
    ap.add_argument("--install", action="store_true", help="Run t3-code/install.sh after packing")
    args = ap.parse_args()

    char_dirs = [
        ("Gemini", Path(args.gemini_dir)),
        ("Claude", Path(args.claude_dir)),
        ("GPT", Path(args.gpt_dir)),
    ]
    out_webp = SCRIPT_DIR / "assets" / f"hajimi-gemini-{args.mode}-atlas.webp"
    preview_jpg = (REPO_ROOT / "docs" / f"t3-3chars-{args.mode}.jpg") if args.preview else None
    pack_atlas(args.mode, char_dirs, out_webp, preview_jpg, args.quality, (args.d0, args.d1))

    if args.install:
        subprocess.check_call(["sh", str(SCRIPT_DIR / "install.sh"), f"--{args.mode}"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
