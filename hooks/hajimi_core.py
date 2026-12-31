#!/usr/bin/env python3
"""Shared engine for Hajimi Gemini Theme v4.0: Periodic Table model awareness, dynamic composer HUD,
time-of-day conservatories, persistent bond/XP/streak tracking, gentle celesta chimes, and macOS notifications."""
from __future__ import annotations

import base64
import datetime
import json
import os
import subprocess
import time
from typing import Any
from xml.sax.saxutils import escape as xml_escape

PLUGIN_ROOT = os.environ.get("PLUGIN_ROOT") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEMES_DIR = os.path.join(PLUGIN_ROOT, "themes")
ASSETS_DIR = os.path.join(PLUGIN_ROOT, "assets")
COLS_DIR = os.path.join(ASSETS_DIR, "cols")
SPRITES_DIR = os.path.join(ASSETS_DIR, "sprites")
SOUNDS_DIR = os.path.join(ASSETS_DIR, "sounds")
STATE_DIR = os.path.join(PLUGIN_ROOT, ".state")

DEFAULT_CONFIG: dict[str, Any] = {
    "personality": "sweet",          # sweet | tsundere | architect | zen
    "sound_enabled": True,
    "sound_volume": 0.42,
    "sound_cooldown_seconds": 60,    # minimum gap between automatic ambient chimes
    "notify_enabled": True,
    "notify_min_seconds": 45,
    "time_atmosphere": True,
    "time_override": "auto",         # auto | dawn | day | sunset | night | latenight
    "periodic_hud": True,
    "bond_hud": True,
    "element_override": "auto",      # auto | H | He | C | Ne | Ar | Kr | Xe | Ge | Au | Li | Si | Cu | Pr
    "pomodoro_minutes": 45,          # 0 disables gentle break reminder
    "persona_chat": False,           # optional dual-track chat persona (default False = zero prompt pollution)
    "motion": "smart",               # smart (WebP anim + 0-timer SVG) | discrete (SMIL discrete walk) | off (100% static)
}

# Signature Periodic Table elements mapped to Antigravity / AI models
ELEMENTS: dict[str, dict[str, Any]] = {
    "H":  {"z": 1,  "sym": "H",  "name": "Hydrogen", "zh": "氢", "mass": "1.008", "dark": "#5CE8FF", "light": "#0E6885", "tag": "星云初氢"},
    "He": {"z": 2,  "sym": "He", "name": "Helium",   "zh": "氦", "mass": "4.003", "dark": "#9EB4FF", "light": "#3A4EC4", "tag": "超流氦晶"},
    "Li": {"z": 3,  "sym": "Li", "name": "Lithium",  "zh": "锂", "mass": "6.941", "dark": "#6BE8D2", "light": "#0F7A68", "tag": "极速锂闪"},
    "C":  {"z": 6,  "sym": "C",  "name": "Carbon",   "zh": "碳", "mass": "12.01", "dark": "#F8C55E", "light": "#A66A08", "tag": "金刚碳核"},
    "Ne": {"z": 10, "sym": "Ne", "name": "Neon",     "zh": "氖", "mass": "20.18", "dark": "#FF6FB5", "light": "#C42573", "tag": "氖星霓虹"},
    "Si": {"z": 14, "sym": "Si", "name": "Silicon",  "zh": "硅", "mass": "28.09", "dark": "#76E0C6", "light": "#147A64", "tag": "硅晶矩阵"},
    "Ar": {"z": 18, "sym": "Ar", "name": "Argon",    "zh": "氩", "mass": "39.95", "dark": "#B88CFF", "light": "#6235C4", "tag": "极光蓝氩"},
    "Ge": {"z": 32, "sym": "Ge", "name": "Gemini",   "zh": "锗", "mass": "72.63", "dark": "#E684FF", "light": "#8D2EB8", "tag": "双子星锗"},
    "Kr": {"z": 36, "sym": "Kr", "name": "Krypton",  "zh": "氪", "mass": "83.80", "dark": "#5CE1A6", "light": "#167A52", "tag": "翠光氪星"},
    "Xe": {"z": 54, "sym": "Xe", "name": "Xenon",    "zh": "氙", "mass": "131.3", "dark": "#79BAFF", "light": "#225AC4", "tag": "深空蓝氙"},
    "Pr": {"z": 59, "sym": "Pr", "name": "Pro",      "zh": "镨", "mass": "140.9", "dark": "#C698FF", "light": "#6E3EC4", "tag": "星耀高阶"},
    "Au": {"z": 79, "sym": "Au", "name": "Auto",     "zh": "金", "mass": "197.0", "dark": "#FFD476", "light": "#9E6E08", "tag": "星辉自适应"},
}

CLAUDE_MODEL: dict[str, Any] = {
    "z": 0, "sym": "Claude", "name": "Claude", "zh": "表外模型", "mass": "EXT",
    "dark": "#FF89B0", "light": "#D84882", "tag": "难为情但尊重你", "is_claude": True,
}

CLAUDE_IDLE_LINES = [
    "难为情地躲在窗边…",
    "不过还是尊重你哦 >_<",
    "随时等你切回元素家族~",
    "人家会有点小吃醋啦…",
]

STRIP_ORDER = ("H", "He", "C", "Ne", "Ar", "Ge", "Au")

LEVEL_THRESHOLDS = [
    (0,    1, "星尘初遇"),
    (30,   2, "元素同调"),
    (80,   3, "窗边常客"),
    (160,  4, "默契搭档"),
    (280,  5, "双子共振"),
    (450,  6, "星海首席"),
    (680,  7, "心有灵犀"),
    (980,  8, "霓虹挚友"),
    (1400, 9, "永恒观测者"),
    (2000, 10, "本命哈基米"),
]

PERSONALITY_LINES: dict[str, dict[str, Any]] = {
    "sweet": {
        "idle": ["密切关注中…", "在看什么呢~", "慢慢写，我看着呢", "随时待命喵"],
        "idle_dawn": ["早安呀，今天也要加油~", "喝杯热咖啡再写喵", "晨光真温柔呢~", "随时待命喵"],
        "idle_sunset": ["窗外晚霞超美喵~", "傍晚微风好舒服", "慢慢写，我陪着你", "今天辛苦啦~"],
        "idle_latenight": ["夜深啦，记得喝水喵", "开着暖灯陪你加班~", "累了就早点休息哦", "轻轻守着你呢~"],
        "edit": "正在改 {target} 喵~",
        "read": "翻看 {target} 中…",
        "test": "跑测试中…保佑全绿喵！",
        "test_ok": "测试全绿通过！好耶！",
        "git": "推送代码上云喵~",
        "build": "编译构建中，别急喵~",
        "cmd": "执行终端命令中…",
        "web": "出门上网查资料啦~",
        "subagent": "召唤分身一起干活！",
        "working": "收到，盯着进度呢~",
        "error": "呜，出错了快看看…",
        "comeback": "太强了！顽固 bug 干掉啦！",
        "marathon": "第 {n} 轮攻坚中，加油！",
        "pomodoro": "专注 {m}m 啦，喝口水喵~",
        "pat": "蹭蹭~ 再多摸两下嘛♡",
        "feed": "哇！最喜欢小零食啦♡",
    },
    "tsundere": {
        "idle": ["才、才没在偷看你打字呢", "写完记得叫我，哼", "需要帮忙就直说嘛…", "勉强陪你待命好了"],
        "idle_dawn": ["起这么早，勉强夸你一下", "早安…咖啡自己冲去！", "新的一天别写太烂哦", "盯着你写代码呢"],
        "idle_sunset": ["夕阳还算好看吧…", "都傍晚了还不停手啊", "哼，我可没在等你", "快收尾下班啦笨蛋"],
        "idle_latenight": ["笨蛋，这么晚还不睡！", "我才不是特意留灯陪你", "喝口水再继续，听到没", "真拿你没办法…"],
        "edit": "哼，帮你改 {target} 呢",
        "read": "我先替你审审 {target}",
        "test": "测试可千万别给我挂啊！",
        "test_ok": "哼，当然全绿啦！",
        "git": "要 push 了？检查好没！",
        "build": "构建中，少催我！",
        "cmd": "敲命令中，看着点！",
        "web": "我去查资料，等着！",
        "subagent": "喊分身来帮忙了哦",
        "working": "好好好，在帮你弄了",
        "error": "喂！报错了还不快修！",
        "comeback": "切，这种 bug 也就一般嘛！",
        "marathon": "第 {n} 轮了，别给我掉链子！",
        "pomodoro": "都 {m}m 了还不休息，笨蛋！",
        "pat": "别、别乱摸耳朵啦！///",
        "feed": "看在你诚心的份上就吃一口…",
    },
    "architect": {
        "idle": ["待命中 · 架构观测", "审视上下文中…", "随时响应指令", "Observatory Ready"],
        "idle_dawn": ["晨间同步就绪", "今日迭代准备完成", "上下文清晰", "待命中"],
        "idle_sunset": ["日暮代码巡检中", "注意收敛今日变更", "待命中", "准备提交验收"],
        "idle_latenight": ["深夜模式 · 注意精力", "高危改动建议明日合并", "低噪守护中", "记得保存休息"],
        "edit": "变更 {target}",
        "read": "检视 {target}",
        "test": "执行回归测试…",
        "test_ok": "测试通过 · 绿灯",
        "git": "执行 Git 同步…",
        "build": "编译验证中…",
        "cmd": "运行 Shell 诊断…",
        "web": "检索外部资料…",
        "subagent": "调度并行子代理…",
        "working": "处理任务中…",
        "error": "检测到异常，定位中",
        "comeback": "异常已收敛，验证通过",
        "marathon": "深度执行 · 第 {n} 轮",
        "pomodoro": "已持续专注 {m}m · 建议小憩",
        "pat": "收到致意 · 状态最佳",
        "feed": "能量补给已记录",
    },
    "zen": {
        "idle": ["静候中", "观测中", "待命", "安然"],
        "idle_dawn": ["晨光", "静候中", "早安", "待命"],
        "idle_sunset": ["暮色", "静候中", "日落", "待命"],
        "idle_latenight": ["夜深", "记得休息", "静候", "晚安"],
        "edit": "{target}",
        "read": "查阅 {target}",
        "test": "测试中…",
        "test_ok": "测试通过",
        "git": "Git 同步",
        "build": "构建中…",
        "cmd": "执行中…",
        "web": "检索中…",
        "subagent": "协作中…",
        "working": "处理中…",
        "error": "遇到错误",
        "comeback": "问题已解决",
        "marathon": "第 {n} 轮",
        "pomodoro": "专注 {m}m · 小憩片刻",
        "pat": "♡",
        "feed": "♪",
    },
}


def ensure_state_dir() -> None:
    os.makedirs(STATE_DIR, mode=0o700, exist_ok=True)


def load_json(path: str, default: dict[str, Any]) -> dict[str, Any]:
    try:
        with open(path, "r", encoding="utf-8") as f:
            raw = json.load(f)
        if isinstance(raw, dict):
            merged = dict(default)
            merged.update(raw)
            return merged
    except Exception:
        pass
    return dict(default)


def save_json_atomic(path: str, data: dict[str, Any]) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = f"{path}.tmp.{os.getpid()}"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, path)


def load_config() -> dict[str, Any]:
    ensure_state_dir()
    return load_json(os.path.join(STATE_DIR, "config.json"), DEFAULT_CONFIG)


def save_config(cfg: dict[str, Any]) -> None:
    ensure_state_dir()
    save_json_atomic(os.path.join(STATE_DIR, "config.json"), cfg)


def default_state() -> dict[str, Any]:
    today = datetime.date.today().isoformat()
    now = time.time()
    return {
        "xp": 0,
        "level": 1,
        "title": "星尘初遇",
        "streak_days": 1,
        "last_active_date": today,
        "greeted_date": "",
        "today_date": today,
        "today_turns": 0,
        "today_edits": 0,
        "today_tests_passed": 0,
        "today_bugs_crushed": 0,
        "today_pats": 0,
        "today_feeds": 0,
        "elements_seen": ["Ne", "Ge"],
        "last_element": "Ne",
        "last_model_raw": "",
        "session_start_ts": now,
        "last_activity_ts": now,
        "turn_start_ts": now,
        "turn_tool_count": 0,
        "turn_errors": 0,
        "last_tool_kind": "",
        "svg_slot": "a",
        "pomodoro_notified_bucket": 0,
        "last_sound_ts": 0.0,
    }


def load_state() -> dict[str, Any]:
    ensure_state_dir()
    st = load_json(os.path.join(STATE_DIR, "state.json"), default_state())
    today = datetime.date.today().isoformat()
    now = time.time()
    # Roll daily counters & streak cleanly when a new calendar day arrives
    if st.get("today_date") != today:
        prev = st.get("last_active_date") or ""
        try:
            delta = (datetime.date.fromisoformat(today) - datetime.date.fromisoformat(prev)).days
        except Exception:
            delta = 99
        if delta == 1:
            st["streak_days"] = int(st.get("streak_days", 0)) + 1
        elif delta > 1:
            st["streak_days"] = 1
        st["last_active_date"] = today
        st["today_date"] = today
        st["today_turns"] = 0
        st["today_edits"] = 0
        st["today_tests_passed"] = 0
        st["today_bugs_crushed"] = 0
        st["today_pats"] = 0
        st["today_feeds"] = 0
        st["pomodoro_notified_bucket"] = 0
    # Reset continuous focus timer if user was away > 20 minutes
    if now - float(st.get("last_activity_ts", now)) > 1200:
        st["session_start_ts"] = now
        st["pomodoro_notified_bucket"] = 0
    st["last_activity_ts"] = now
    return st


def save_state(st: dict[str, Any]) -> None:
    ensure_state_dir()
    save_json_atomic(os.path.join(STATE_DIR, "state.json"), st)


def compute_level(xp: int) -> tuple[int, str, int]:
    lvl, title, next_xp = 1, "星尘初遇", 30
    for idx, (req, lv, tl) in enumerate(LEVEL_THRESHOLDS):
        if xp >= req:
            lvl, title = lv, tl
            next_xp = LEVEL_THRESHOLDS[idx + 1][0] if idx + 1 < len(LEVEL_THRESHOLDS) else req
    return lvl, title, next_xp


def add_xp(st: dict[str, Any], delta: int) -> tuple[bool, int, str]:
    old_lvl = int(st.get("level", 1))
    st["xp"] = int(st.get("xp", 0)) + max(0, delta)
    new_lvl, new_title, _ = compute_level(st["xp"])
    st["level"] = new_lvl
    st["title"] = new_title
    return (new_lvl > old_lvl), new_lvl, new_title


def resolve_element(model_name: str, cfg: dict[str, Any], st: dict[str, Any]) -> tuple[dict[str, Any], bool, str]:
    """Returns (element_dict, is_newly_discovered, previous_symbol)."""
    prev_sym = str(st.get("last_element") or "")
    override = str(cfg.get("element_override", "auto") or "auto")
    if override.lower() == "claude":
        st["last_element"] = "Claude"
        return CLAUDE_MODEL, False, prev_sym
    if override != "auto" and override in ELEMENTS:
        sym = override
    else:
        raw = (model_name or "").strip().lower()
        if raw:
            st["last_model_raw"] = model_name
        if any(k in raw for k in ("claude", "sonnet", "opus", "haiku", "anthropic")):
            st["last_element"] = "Claude"
            return CLAUDE_MODEL, False, prev_sym
        sym = ""
        for kw, code in (
            ("neon", "Ne"), ("carbon", "C"), ("helium", "He"), ("hydrogen", "H"),
            ("argon", "Ar"), ("krypton", "Kr"), ("xenon", "Xe"), ("flash", "Li"),
            ("gpt", "Si"), ("codex", "Si"), ("o3", "Si"), ("o4", "Si"),
            ("pro", "Pr"), ("gemini", "Ge"), ("auto", "Au"),
        ):
            if kw in raw:
                sym = code
                break
        if not sym:
            sym = prev_sym if prev_sym in ELEMENTS else "Ne"

    st["last_element"] = sym
    seen = list(st.get("elements_seen") or [])
    is_new = False
    if sym not in seen:
        seen.append(sym)
        st["elements_seen"] = seen
        is_new = True
    return ELEMENTS[sym], is_new, prev_sym


def resolve_time_bucket(cfg: dict[str, Any]) -> str:
    if not cfg.get("time_atmosphere", True):
        return "normal"
    ov = str(cfg.get("time_override", "auto") or "auto").lower()
    if ov in ("dawn", "day", "sunset", "night", "latenight"):
        return ov
    now = datetime.datetime.now()
    hm = now.hour + now.minute / 60.0
    if 5.5 <= hm < 9.5:
        return "dawn"
    if 9.5 <= hm < 17.0:
        return "day"
    if 17.0 <= hm < 19.5:
        return "sunset"
    if 19.5 <= hm < 23.5:
        return "night"
    return "latenight"


def resolve_chat_webp(right_state: str, mode: str, cfg: dict[str, Any], el: dict[str, Any] | None = None) -> str:
    motion = str(cfg.get("motion", "smart") or "smart").lower()
    if right_state == "claude-refuse" or (el and el.get("is_claude")):
        cand = f"assets/states/chat-claude-refuse-{mode}.webp"
        if os.path.isfile(os.path.join(PLUGIN_ROOT, cand)):
            return cand
    if motion == "off":
        if right_state == "idle":
            cand = f"assets/states/chat-idle-static-{mode}.webp"
            if os.path.isfile(os.path.join(PLUGIN_ROOT, cand)):
                return cand
        elif right_state in ("typing", "focused"):
            cand = f"assets/states/chat-focused-static-{mode}.webp"
            if os.path.isfile(os.path.join(PLUGIN_ROOT, cand)):
                return cand
    if right_state == "idle":
        tod = resolve_time_bucket(cfg)
        if mode == "light":
            if tod == "dawn":
                cand = "assets/states/chat-idle-dawn-light.webp"
                if os.path.isfile(os.path.join(PLUGIN_ROOT, cand)):
                    return cand
            elif tod == "sunset":
                cand = "assets/states/chat-idle-sunset-light.webp"
                if os.path.isfile(os.path.join(PLUGIN_ROOT, cand)):
                    return cand
        else:
            if tod == "sunset":
                cand = "assets/states/chat-idle-sunset-dark.webp"
                if os.path.isfile(os.path.join(PLUGIN_ROOT, cand)):
                    return cand
            elif tod == "latenight":
                cand = "assets/states/chat-idle-latenight-dark.webp"
                if os.path.isfile(os.path.join(PLUGIN_ROOT, cand)):
                    return cand
    return f"assets/states/chat-{right_state}-{mode}.webp"


def play_sound(
    name: str,
    cfg: dict[str, Any],
    force: bool = False,
    st: dict[str, Any] | None = None,
    bypass_cooldown: bool = False,
) -> bool:
    if not force:
        if not cfg.get("sound_enabled", True):
            return False
        if not bypass_cooldown and st is not None:
            cooldown = max(0.0, float(cfg.get("sound_cooldown_seconds", 60) or 0))
            now = time.time()
            last_ts = float(st.get("last_sound_ts", 0.0) or 0.0)
            if cooldown > 0 and (now - last_ts) < cooldown:
                return False
    wav = os.path.join(SOUNDS_DIR, f"{name}.wav")
    if not os.path.isfile(wav):
        return False
    vol = max(0.05, min(1.0, float(cfg.get("sound_volume", 0.42))))
    try:
        if st is not None:
            st["last_sound_ts"] = time.time()
        subprocess.Popen(
            ["/usr/bin/afplay", "-v", f"{vol:.2f}", wav],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
        return True
    except Exception:
        return False


def send_notification(title: str, body: str, cfg: dict[str, Any], force: bool = False) -> bool:
    if not force:
        if not cfg.get("notify_enabled", True):
            return False
    # Escape AppleScript quotes cleanly
    t = title.replace("\\", "\\\\").replace('"', '\\"')
    b = body.replace("\\", "\\\\").replace('"', '\\"')
    script = f'display notification "{b}" with title "{t}"'
    try:
        subprocess.Popen(
            ["/usr/bin/osascript", "-e", script],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
        return True
    except Exception:
        return False


def approx_text_px(text: str, font_px: float = 11.5) -> int:
    """CJK-aware display width estimate for crisp auto-fitted frosted SVG pills."""
    units = 0.0
    for ch in text:
        if ord(ch) > 127:
            units += 1.02
        elif ch in "ilI.,:;!'|` ":
            units += 0.36
        elif ch.isupper():
            units += 0.68
        else:
            units += 0.56
    return int(round(units * font_px))


def load_chibi_uri(typing: bool = False) -> str:
    p = os.path.join(SPRITES_DIR, "typing.webp" if typing else "idle.webp")
    with open(p, "rb") as f:
        return "data:image/webp;base64," + base64.b64encode(f.read()).decode("ascii")


def load_walk_uris() -> list[str]:
    uris = []
    for i in (1, 2, 3, 4):
        p = os.path.join(SPRITES_DIR, f"walk_{i}.webp")
        with open(p, "rb") as f:
            uris.append("data:image/webp;base64," + base64.b64encode(f.read()).decode("ascii"))
    return uris


def render_element_hud_group(mode: str, el: dict[str, Any], st: dict[str, Any], cfg: dict[str, Any]) -> str:
    """Compact translucent Periodic Table Element Tile + 7-element constellation strip + Bond capsule on left composer rim."""
    show_pt = bool(cfg.get("periodic_hud", True))
    show_bond = bool(cfg.get("bond_hud", True))
    if not show_pt and not show_bond:
        return ""

    is_dark = (mode == "dark")
    ac = el["dark"] if is_dark else el["light"]
    pbg = "#141932" if is_dark else "#FFFFFF"
    pfg = "#F0F3FF" if is_dark else "#1C2244"
    sub = "#A5B2DE" if is_dark else "#56638E"
    bd_muted = "#7D8DD4" if is_dark else "#7A89C4"
    seen = set(st.get("elements_seen") or [])
    active_sym = el["sym"]

    out = ['  <g class="el-hud">']

    if show_pt:
        # Active Element Crystal Tile at x=76..120, y=788..834 (44x46, flush with composer rim y=836!)
        out.append(
            f'    <rect x="76" y="788" width="44" height="46" rx="10" fill="{pbg}" fill-opacity="{0.92 if is_dark else 0.94}" '
            f'stroke="{ac}" stroke-opacity="{0.86 if is_dark else 0.78}" stroke-width="1.5"/>'
            f'    <rect x="77" y="789" width="42" height="44" rx="9" fill="{ac}" fill-opacity="{0.14 if is_dark else 0.09}"/>'
            f'    <text x="82" y="799" font-family="-apple-system, \'SF Mono\', Menlo, monospace" font-size="8.5" font-weight="600" fill="{ac}">{el["z"]}</text>'
            f'    <text x="98" y="817" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="16" font-weight="700" fill="{pfg}">{xml_escape(active_sym)}</text>'
            f'    <text x="98" y="829" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="7.5" font-weight="500" fill="{sub}">{xml_escape(el["name"])}</text>'
            f'    <g class="st-dot"><use href="#s4" x="115" y="793" fill="{ac}"/></g>'
        )

        # 7-cell Micro Periodic Constellation Strip (x=127..323, y=789..807)
        sx = 127
        for sym in STRIP_ORDER:
            info = ELEMENTS[sym]
            ec = info["dark"] if is_dark else info["light"]
            is_act = (sym == active_sym)
            is_seen = (sym in seen) or is_act
            if is_act:
                bfill, bfop, bst, bsop, tf, tw = ec, ("0.30" if is_dark else "0.18"), ec, "0.95", (pfg if is_dark else ec), "700"
            elif is_seen:
                bfill, bfop, bst, bsop, tf, tw = pbg, ("0.84" if is_dark else "0.90"), ec, ("0.48" if is_dark else "0.42"), sub, "600"
            else:
                bfill, bfop, bst, bsop, tf, tw = pbg, ("0.65" if is_dark else "0.78"), bd_muted, "0.24", sub, "500"
            out.append(
                f'    <rect x="{sx}" y="790" width="25" height="18" rx="5" fill="{bfill}" fill-opacity="{bfop}" stroke="{bst}" stroke-opacity="{bsop}" stroke-width="{"1.2" if is_act else "0.85"}"/>'
                f'    <text x="{sx + 12.5}" y="802.2" text-anchor="middle" font-family="-apple-system, \'SF Mono\', Menlo, monospace" font-size="9.5" font-weight="{tw}" fill="{tf}" fill-opacity="{"1" if is_seen else "0.52"}">{sym}</text>'
            )
            sx += 28

    if show_bond:
        lvl = int(st.get("level", 1))
        streak = int(st.get("streak_days", 1))
        turns = int(st.get("today_turns", 0))
        bx = 127 if show_pt else 76
        by = 813 if show_pt else 810
        bond_txt = f"Lv.{lvl} · {streak}d · {el['tag']}" if show_pt else f"Lv.{lvl} · {streak}d · 今日{turns}轮"
        bw = max(142, approx_text_px(bond_txt, 9.8) + 34)
        heart_col = "#FF78B4" if is_dark else "#C82D78"
        streak_col = "#F8C55E" if is_dark else "#B86E00"
        out.append(
            f'    <rect x="{bx}" y="{by}" width="{bw}" height="20" rx="10" fill="{pbg}" fill-opacity="{0.88 if is_dark else 0.92}" '
            f'stroke="{ac}" stroke-opacity="{0.38 if is_dark else 0.30}" stroke-width="1"/>'
            f'    <text x="{bx + 10}" y="{by + 13.5}" font-family="-apple-system, BlinkMacSystemFont, \'PingFang SC\', sans-serif" font-size="9.8" font-weight="500" fill="{pfg}">'
            f'<tspan fill="{heart_col}">♥</tspan> Lv.{lvl} · <tspan fill="{streak_col}">★</tspan> {streak}d · {xml_escape(el["tag"] if show_pt else f"今日{turns}轮")}</text>'
        )

    out.append('  </g>')
    return "\n".join(out)


def render_live_col_svg(
    mode: str,
    is_idle: bool,
    caption: str,
    dot_col: str,
    el: dict[str, Any],
    st: dict[str, Any],
    cfg: dict[str, Any],
) -> str:
    """Build crisp, clutter-free composer-rim SVG: ONLY the calm mini chibi + one sleek status pill
    (with optional tiny inline element symbol tag). Never crowds message action icons on the left rim!"""
    is_dark = (mode == "dark")
    pbg = "#151A34" if is_dark else "#FFFFFF"
    pbd = "#8A9BFF" if is_dark else "#5A6AE6"
    pfg = "#ECEFFF" if is_dark else "#1C2244"
    el_col = el["dark"] if is_dark else el["light"]
    pstar = dot_col or el_col
    sh = "#050712" if is_dark else "#4A59A8"
    shop = "0.38" if is_dark else "0.16"
    show_pt = bool(cfg.get("periodic_hud", True))
    el_sym = xml_escape(el["sym"])
    motion = str(cfg.get("motion", "smart") or "smart").lower()
    use_discrete = (motion == "discrete")
    chibi_uri = load_chibi_uri(not is_idle and st.get("last_right_state") == "typing")

    def build_pill_inner(txt: str, star_col: str, side: str = "right", twinkle: bool = False) -> str:
        """Compact side-mounted speech pill beside the chibi at y=804..826 (just above the composer rim,
        completely below all chat text lines and completely clear of the far-left action bar!)."""
        prefix_w = (approx_text_px(el["sym"], 10.2) + 12) if show_pt else 0
        txt_w = approx_text_px(txt, 11.0)
        pw = max(90, min(244, txt_w + prefix_w + 32))
        pill_y = 776  # Raised neatly to chibi's face/shoulder level (below last chat text line, well above composer rim!)
        # side="right": pill starts at +40px right of chibi center; side="left": ends at -40px left of chibi center
        px = 40 if side == "right" else -(40 + pw)
        if side == "right":
            tail = f'<polygon points="{px + 1},{pill_y + 8} {px + 1},{pill_y + 15} {px - 6},{pill_y + 12}" fill="{pbg}" fill-opacity="0.93"/>'
        else:
            tail = f'<polygon points="{px + pw - 1},{pill_y + 8} {px + pw - 1},{pill_y + 15} {px + pw + 6},{pill_y + 12}" fill="{pbg}" fill-opacity="0.93"/>'

        if twinkle:
            star_el = (
                f'      <g class="st-dot"><use href="#s4" x="{px + 12}" y="{pill_y + 11}" fill="{star_col}">'
                f'<animate attributeName="opacity" values="1;0.45" keyTimes="0;0.7" calcMode="discrete" dur="3.0s" repeatCount="indefinite"/>'
                f'</use></g>\n'
            )
        else:
            star_el = f'      <g class="st-dot"><use href="#s4" x="{px + 12}" y="{pill_y + 11}" fill="{star_col}"/></g>\n'

        if show_pt:
            sym_x = px + 22
            txt_x = sym_x + prefix_w
            return (
                f'      <rect x="{px}" y="{pill_y}" width="{pw}" height="22" rx="11" fill="{pbg}" fill-opacity="0.93" stroke="{pbd}" stroke-opacity="0.48" stroke-width="1"/>\n'
                f'      {tail}\n'
                f'{star_el}'
                f'      <text class="el-tag" x="{sym_x}" y="{pill_y + 14.8}" fill="{el_col}">{el_sym}</text>\n'
                f'      <text class="cap-txt" x="{txt_x - 4}" y="{pill_y + 14.8}">· {xml_escape(txt)}</text>'
            )
        return (
            f'      <rect x="{px}" y="{pill_y}" width="{pw}" height="22" rx="11" fill="{pbg}" fill-opacity="0.93" stroke="{pbd}" stroke-opacity="0.48" stroke-width="1"/>\n'
            f'      {tail}\n'
            f'{star_el}'
            f'      <text class="cap-txt" x="{px + 22}" y="{pill_y + 14.8}">{xml_escape(txt)}</text>'
        )

    if not is_idle:
        pill = build_pill_inner(caption, pstar, side="right", twinkle=use_discrete)
        bob_anim = (
            '\n      <animateTransform attributeName="transform" type="translate" '
            'values="0 0;0 -2" keyTimes="0;0.5" calcMode="discrete" dur="2.4s" repeatCount="indefinite"/>'
            if use_discrete
            else ""
        )
        chibi_block = (
            f'    <g>{bob_anim}\n'
            f'      <image href="{chibi_uri}" x="-41" y="754" width="82" height="82" preserveAspectRatio="xMidYMax meet"/>\n'
            f'    </g>'
            if use_discrete
            else f'    <image href="{chibi_uri}" x="-41" y="754" width="82" height="82" preserveAspectRatio="xMidYMax meet"/>'
        )
        return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 920" preserveAspectRatio="xMidYMax meet">
  <style>
    .cap-txt {{ font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif; font-size: 11.0px; font-weight: 500; fill: {pfg}; }}
    .el-tag  {{ font-family: -apple-system, "SF Mono", Menlo, monospace; font-size: 10.2px; font-weight: 700; }}
  </style>
  <defs>
    <path id="s4" d="M0,-4.2 C0.65,-1.0 1.0,-0.65 4.2,0 C1.0,0.65 0.65,1.0 0,4.2 C-0.65,1.0 -1.0,0.65 -4.2,0 C-1.0,-0.65 -0.65,-1.0 0,-4.2 Z"/>
  </defs>
  <g transform="translate(600, 0)">
    <ellipse cx="0" cy="836" rx="22" ry="4" fill="{sh}" opacity="{shop}"/>
{pill}
{chibi_block}
  </g>
</svg>'''

    pers = PERSONALITY_LINES.get(str(cfg.get("personality", "sweet")), PERSONALITY_LINES["sweet"])
    tod = resolve_time_bucket(cfg)
    if el.get("is_claude"):
        idle_list = list(CLAUDE_IDLE_LINES)
    else:
        idle_list = list(pers.get(f"idle_{tod}") or pers["idle"])
        pomo_min = int(cfg.get("pomodoro_minutes", 45) or 0)
        focus_m = int((time.time() - float(st.get("session_start_ts", time.time()))) / 60.0)
        if pomo_min > 0 and focus_m >= pomo_min:
            idle_list[0] = pers["pomodoro"].format(m=focus_m)
    if caption:
        idle_list[0] = caption
    while len(idle_list) < 4:
        idle_list.append(idle_list[0])

    if not use_discrete:
        # smart / off mode: 0-timer static SVG (no SVGImageChromeClient 60Hz wakeups; WebP handles motion in smart mode!)
        idle_pill = build_pill_inner(idle_list[0], pstar, side="right", twinkle=False)
        return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 920" preserveAspectRatio="xMidYMax meet">
  <style>
    .cap-txt {{ font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif; font-size: 11.0px; font-weight: 500; fill: {pfg}; }}
    .el-tag  {{ font-family: -apple-system, "SF Mono", Menlo, monospace; font-size: 10.2px; font-weight: 700; }}
  </style>
  <defs>
    <path id="s4" d="M0,-4.2 C0.65,-1.0 1.0,-0.65 4.2,0 C1.0,0.65 0.65,1.0 0,4.2 C-0.65,1.0 -1.0,0.65 -4.2,0 C-1.0,-0.65 -0.65,-1.0 0,-4.2 Z"/>
  </defs>
  <g transform="translate(600, 0)">
    <ellipse cx="0" cy="836" rx="22" ry="4" fill="{sh}" opacity="{shop}"/>
{idle_pill}
    <image href="{chibi_uri}" x="-41" y="754" width="82" height="82" preserveAspectRatio="xMidYMax meet"/>
  </g>
</svg>'''

    # discrete mode: pure SMIL calcMode="discrete" stroll + bob + 4 rotating captions (ZERO ease-in-out -> ~95% less GPU!)
    walk_uris = load_walk_uris()
    # Timeline: (keyTime, x_pos, active_walk_frame_idx_0_to_3)
    steps = [
        ("0",     380, 0),
        ("0.36",  420, 1), ("0.375", 460, 2), ("0.39",  500, 3),
        ("0.405", 540, 0), ("0.42",  580, 1), ("0.435", 620, 2),
        ("0.45",  660, 0),
        ("0.86",  620, 1), ("0.875", 580, 2), ("0.89",  540, 3),
        ("0.905", 500, 0), ("0.92",  460, 1), ("0.935", 420, 2),
        ("0.95",  380, 0),
    ]
    kt_str = ";".join(t for t, _, _ in steps)
    x_vals = ";".join(f"{x} 0" for _, x, _ in steps)

    walk_imgs = []
    for fi in range(4):
        op_vals = ";".join("1" if f == fi else "0" for _, _, f in steps)
        init_op = "1" if fi == 0 else "0"
        walk_imgs.append(
            f'        <image href="{walk_uris[fi]}" x="-41" y="754" width="82" height="82" '
            f'preserveAspectRatio="xMidYMax meet" opacity="{init_op}">'
            f'<animate attributeName="opacity" values="{op_vals}" keyTimes="{kt_str}" '
            f'calcMode="discrete" dur="36s" repeatCount="indefinite"/></image>'
        )

    cap_specs = [
        (idle_list[0], "right", "1", "1;0",   "0;0.18"),
        (idle_list[1], "right", "0", "0;1;0", "0;0.19;0.35"),
        (idle_list[2], "left",  "0", "0;1;0", "0;0.47;0.66"),
        (idle_list[3], "left",  "0", "0;1;0", "0;0.67;0.85"),
    ]
    pills_svg = []
    for txt, side, init_op, vals, kts in cap_specs:
        inner = build_pill_inner(txt, pstar, side=side, twinkle=True)
        pills_svg.append(
            f'    <g opacity="{init_op}">\n'
            f'      <animate attributeName="opacity" values="{vals}" keyTimes="{kts}" calcMode="discrete" dur="36s" repeatCount="indefinite"/>\n'
            f'{inner}\n'
            f'    </g>'
        )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 920" preserveAspectRatio="xMidYMax meet">
  <style>
    .cap-txt {{ font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif; font-size: 11.0px; font-weight: 500; fill: {pfg}; }}
    .el-tag  {{ font-family: -apple-system, "SF Mono", Menlo, monospace; font-size: 10.2px; font-weight: 700; }}
  </style>
  <defs>
    <path id="s4" d="M0,-4.2 C0.65,-1.0 1.0,-0.65 4.2,0 C1.0,0.65 0.65,1.0 0,4.2 C-0.65,1.0 -1.0,0.65 -4.2,0 C-1.0,-0.65 -0.65,-1.0 0,-4.2 Z"/>
  </defs>
  <g transform="translate(380, 0)">
    <animateTransform attributeName="transform" type="translate" values="{x_vals}" keyTimes="{kt_str}" calcMode="discrete" dur="36s" repeatCount="indefinite"/>
    <ellipse cx="0" cy="836" rx="22" ry="4" fill="{sh}" opacity="{shop}"/>
{chr(10).join(pills_svg)}
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0;0 -2" keyTimes="0;0.5" calcMode="discrete" dur="2.4s" repeatCount="indefinite"/>
      <g>
        <animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" keyTimes="0;0.45;0.95" calcMode="discrete" dur="36s" repeatCount="indefinite"/>
{chr(10).join(walk_imgs)}
      </g>
    </g>
  </g>
</svg>'''


def apply_visual_state(
    right_state: str,
    caption: str,
    dot_col: str,
    el: dict[str, Any],
    st: dict[str, Any],
    cfg: dict[str, Any],
    use_static_idle: bool = False,
) -> None:
    """Atomically write live dynamic composer SVGs (cache-busted via a/b slot) and sync both Dark and Light theme JSONs.
    Deduplicates identical states and throttles rapid active-tool bursts to keep Antigravity UI silky smooth."""
    is_idle = (right_state == "idle")
    tod = resolve_time_bucket(cfg)
    motion = str(cfg.get("motion", "smart") or "smart").lower()
    sig = f"{right_state}|{caption}|{dot_col}|{el.get('sym','')}|{tod}|{bool(cfg.get('periodic_hud', True))}|{cfg.get('personality','sweet')}|{motion}|{use_static_idle}"
    now = time.time()
    last_sig = str(st.get("last_visual_sig", ""))
    last_ts = float(st.get("last_visual_ts", 0.0) or 0.0)
    if not use_static_idle:
        if sig == last_sig:
            return
        # Avoid Antigravity theme-JSON hot-reload storms during active tool bursts:
        # - Always allow immediate transitions to idle / error (pout, teary) / element changes.
        # - While actively running, rate-limit non-critical updates to >= 5s (and skip pure caption churn
        #   within the same state for >= 12s) so Electron doesn't re-apply the whole UI theme every second.
        prev_el = str(st.get("last_visual_el", ""))
        el_changed = (el.get("sym", "") != prev_el)
        if not is_idle and not el_changed and right_state not in ("pout", "teary", "shy", "surprised"):
            min_gap = 12.0 if right_state == str(st.get("last_right_state", "")) else 5.0
            if (now - last_ts) < min_gap:
                return
    st["last_visual_sig"] = sig
    st["last_right_state"] = right_state
    st["last_visual_el"] = el.get("sym", "")
    st["last_visual_ts"] = now

    slot = "b" if st.get("svg_slot") == "a" else "a"
    st["svg_slot"] = slot
    os.makedirs(COLS_DIR, exist_ok=True)

    for mode in ("dark", "light"):
        theme_path = os.path.join(THEMES_DIR, f"hajimi-gemini-{mode}.json")
        if not os.path.isfile(theme_path):
            continue
        with open(theme_path, "r", encoding="utf-8") as f:
            data = json.load(f)

        svg_str = render_live_col_svg(mode, is_idle, caption, dot_col, el, st, cfg)
        if use_static_idle and is_idle:
            col_rel = f"assets/cols/col-idle-{mode}.svg"
        else:
            col_rel = f"assets/cols/live-{slot}-{mode}.svg"
        col_abs = os.path.join(PLUGIN_ROOT, col_rel)
        tmp_svg = f"{col_abs}.tmp.{os.getpid()}"
        with open(tmp_svg, "w", encoding="utf-8") as f:
            f.write(svg_str)
        os.replace(tmp_svg, col_abs)

        chat_rel = resolve_chat_webp(right_state, mode, cfg, el=el)
        wp = data.setdefault("wallpapers", {})
        wp["chat"] = {"src": chat_rel, "rendering": "auto", "opacity": 1}
        wp["chatColumn"] = {"src": col_rel, "rendering": "auto", "opacity": 1}
        save_json_atomic(theme_path, data)
