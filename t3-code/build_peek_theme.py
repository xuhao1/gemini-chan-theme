#!/usr/bin/env python3
"""Rebuild T3 Code Dark & Light Gemini-chan themes from a 2x2 RGBA peeking sprite sheet.

Packs the 4 poses into a crisp 2x Retina 1x4 WebP strip embedded as a data URI
inside the T3 Code theme CSS, with zero infinite @keyframes (100% event-driven
typing & AI-generation reactions anchored on the left composer rim).
"""
import argparse
import base64
import io
import json
import os
import shutil
import subprocess
import sys
from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
DEFAULT_SRC = SCRIPT_DIR / "assets" / "gemini-chan-peek-2x2.webp"
DEFAULT_PREVIEW = REPO_ROOT / "docs" / "t3-peek-preview.png"


def ensure_transparent(im: Image.Image) -> Image.Image:
    rgba = im.convert("RGBA")
    px = rgba.load()
    w, h = rgba.size
    corners = [px[0, 0][3], px[w - 1, 0][3], px[0, h - 1][3], px[w - 1, h - 1][3]]
    if all(a < 10 for a in corners):
        return rgba

    # Fallback border flood-fill cutout if input has a solid backdrop
    bg = px[0, 0][:3]
    visited = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))
    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or visited[y][x]:
            continue
        r, g, b, _ = px[x, y]
        if max(abs(r - bg[0]), abs(g - bg[1]), abs(b - bg[2])) <= 24:
            visited[y][x] = True
            px[x, y] = (r, g, b, 0)
            q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])
    return rgba


def slice_quadrants(rgba: Image.Image, cell_w: int, cell_h: int) -> list[Image.Image]:
    w, h = rgba.size
    mx, my = w // 2, h // 2
    quads = [
        rgba.crop((0, 0, mx, my)),      # Pose 1: Calm curious peek
        rgba.crop((mx, 0, w, my)),      # Pose 2: Peeking down-left
        rgba.crop((0, my, mx, h)),      # Pose 3: Peeking down-right
        rgba.crop((mx, my, w, h)),      # Pose 4: Starry-eyed attentive watch
    ]
    cells = []
    for idx, q in enumerate(quads, 1):
        alpha = q.getchannel("A")
        mask = alpha.point(lambda a: 255 if a >= 18 else 0)
        bb = mask.getbbox()
        if not bb:
            raise ValueError(f"Empty quadrant {idx}")
        crop = q.crop(bb)
        cw, ch = crop.size
        scale = min((cell_w - 8) / cw, (cell_h - 4) / ch)
        nw, nh = max(1, int(round(cw * scale))), max(1, int(round(ch * scale)))
        resized = crop.resize((nw, nh), Image.Resampling.LANCZOS)
        cell = Image.new("RGBA", (cell_w, cell_h), (0, 0, 0, 0))
        ox = (cell_w - nw) // 2
        oy = cell_h - nh  # Flush paws resting on the composer rim
        cell.alpha_composite(resized, (ox, oy))
        cells.append(cell)
    return cells


def build_sheet(src_path: Path, css_w: int, css_h: int, preview_path: Path | None) -> str:
    cell_w, cell_h = css_w * 2, css_h * 2
    im = Image.open(src_path)
    rgba = ensure_transparent(im)
    cells = slice_quadrants(rgba, cell_w, cell_h)

    sheet = Image.new("RGBA", (cell_w * 4, cell_h), (0, 0, 0, 0))
    for i, c in enumerate(cells):
        sheet.paste(c, (i * cell_w, 0))

    if preview_path is not None:
        prev = Image.new("RGBA", (cell_w * 4, (cell_h + 36) * 2), (14, 16, 32, 255))
        dr = ImageDraw.Draw(prev)
        dr.rectangle(
            (0, cell_h - 4, cell_w * 4, cell_h + 36),
            fill=(21, 25, 48, 255),
            outline=(165, 146, 255, 120),
            width=2,
        )
        prev.alpha_composite(sheet, (0, 0))
        y2 = cell_h + 36
        dr.rectangle((0, y2, cell_w * 4, y2 + cell_h + 36), fill=(241, 245, 252, 255))
        dr.rectangle(
            (0, y2 + cell_h - 4, cell_w * 4, y2 + cell_h + 36),
            fill=(255, 255, 255, 255),
            outline=(78, 90, 224, 90),
            width=2,
        )
        prev.alpha_composite(sheet, (0, y2))
        preview_path.parent.mkdir(parents=True, exist_ok=True)
        prev.save(preview_path, format="PNG", optimize=True)

    for q in (88, 84, 80, 75):
        buf = io.BytesIO()
        sheet.save(buf, format="WEBP", quality=q, method=6)
        b64 = base64.b64encode(buf.getvalue()).decode("ascii")
        if len(b64) <= 78000:
            print(f"Encoded 4-pose sheet ({cell_w * 4}x{cell_h}) q={q}: {len(buf.getvalue()) // 1024} KB raw, {len(b64)} b64 chars")
            return b64
    raise RuntimeError("Encoded WebP sprite strip exceeds 78,000 base64 character budget")


def build_peek_css(b64_sheet: str, css_w: int, css_h: int, left_px: int) -> str:
    p1 = 0
    p2 = -css_w
    p3 = -css_w * 2
    p4 = -css_w * 3

    return f"""
/* Bespoke Typing-Aware Peeking Gemini-chan perched on composer rim (ZERO infinite @keyframes, 100% event-driven!) */
[data-chat-composer-form="true"] {{
  position: relative !important;
}}

/* 1. Idle (unfocused): calm curious peek resting on LEFT rim (away from right-side 3.2K wallpaper & queue/send controls) */
[data-chat-composer-form="true"]::before {{
  content: "";
  position: absolute;
  left: {left_px}px;
  bottom: calc(100% - 2px);
  width: {css_w}px;
  height: {css_h}px;
  pointer-events: none;
  z-index: 30;
  contain: strict;
  background-image: url("data:image/webp;base64,{b64_sheet}");
  background-repeat: no-repeat;
  background-size: {css_w * 4}px {css_h}px;
  background-position: {p1}px 0px;
  transform: translate3d(0px, 1px, 0);
  transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}}

/* 2. Focused on empty box: leans forward right over text start peering down-left waiting for your first word */
[data-chat-composer-form="true"]:where(:focus-within:has(.composer-tiptap .is-editor-empty))::before {{
  background-position: {p2}px 0px;
  transform: translate3d(8px, 0px, 0);
}}

/* 3. Typing paragraph 1: peeks down-right along the opening line from the left rim */
[data-chat-composer-form="true"]:where(:focus-within:not(:has(.composer-tiptap .is-editor-empty)))::before {{
  background-position: {p3}px 0px;
  transform: translate3d(32px, 0px, 0);
}}

/* 4. Multi-line progression: glides gently along the LEFT half only (max +155px, never reaches right-side send/queue!) */
[data-chat-composer-form="true"]:where(:focus-within:has(.composer-tiptap > p:nth-child(2)))::before {{
  background-position: {p2}px 0px;
  transform: translate3d(74px, 0px, 0);
}}
[data-chat-composer-form="true"]:where(:focus-within:has(.composer-tiptap > p:nth-child(3)))::before {{
  background-position: {p3}px 0px;
  transform: translate3d(116px, 0px, 0);
}}
[data-chat-composer-form="true"]:where(:focus-within:has(.composer-tiptap > p:nth-child(4)))::before {{
  background-position: {p2}px 0px;
  transform: translate3d(155px, 0px, 0);
}}

/* 5. Paused typing > 15s (thinking): relaxes into calm smile waiting for you */
[data-chat-composer-form="true"]:where(:focus-within:not(:has(.composer-tiptap .is-editor-empty)):has(.composer-tiptap[data-idle-caret]))::before {{
  background-position: {p1}px 0px;
}}

/* 6. AI generating response: stays neatly on LEFT rim with starry-eyed attentive watch (zero overlap with queue/send!) */
[data-chat-composer-form="true"]:where(:has(button[aria-label="Stop generation"], button[aria-label="Stopping"], button[aria-label*="停止"]))::before {{
  background-position: {p4}px 0px;
  transform: translate3d(10px, 0px, 0);
}}

@media (prefers-reduced-motion: reduce) {{
  [data-chat-composer-form="true"]::before {{
    transition: none !important;
  }}
}}
"""


def update_themes(b64_sheet: str, css_w: int, css_h: int, left_px: int) -> None:
    peek_css = build_peek_css(b64_sheet, css_w, css_h, left_px)
    for mode in ("light", "dark"):
        theme_path = SCRIPT_DIR / f"hajimi-gemini-{mode}.json"
        data = json.loads(theme_path.read_text(encoding="utf-8"))
        base_css = data["css"].split("/* Bespoke Typing-Aware Peeking")[0].rstrip() + "\n"
        full_css = base_css + peek_css
        if len(full_css) >= 100000:
            raise ValueError(f"{theme_path.name} CSS exceeds T3 Code 100,000 char cap ({len(full_css)})")
        data["css"] = full_css
        theme_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"Updated {theme_path.name}: {len(full_css)}/100000 CSS chars ({theme_path.stat().st_size // 1024} KB)")


def main() -> int:
    parser = argparse.ArgumentParser(description="Build T3 Code Gemini-chan themes from a 2x2 RGBA peeking sheet.")
    parser.add_argument("source", nargs="?", default=str(DEFAULT_SRC), help="2x2 RGBA PNG/WebP sprite sheet")
    parser.add_argument("--width", type=int, default=110, help="Displayed CSS width in px (default: 110)")
    parser.add_argument("--height", type=int, default=76, help="Displayed CSS height in px (default: 76)")
    parser.add_argument("--left", type=int, default=24, help="Left rim offset in px (default: 24)")
    parser.add_argument("--preview", action="store_true", help="Also regenerate docs/t3-peek-preview.png")
    parser.add_argument("--install", action="store_true", help="Run t3-code/install.sh after rebuilding")
    args = parser.parse_args()

    b64 = build_sheet(
        Path(args.source),
        args.width,
        args.height,
        DEFAULT_PREVIEW if args.preview else None,
    )
    update_themes(b64, args.width, args.height, args.left)

    if args.install:
        subprocess.check_call(["sh", str(SCRIPT_DIR / "install.sh")])
    return 0


if __name__ == "__main__":
    sys.exit(main())
