#!/usr/bin/env python3
"""Antigravity lifecycle hook for Hajimi Gemini Theme v4.0:
- Live Periodic Table model-element detection & discovery
- Context-aware real-time dynamic composer captions (file names, tests, git, web, subagents, comebacks)
- Persistent Bond/XP/Streak + zero-token inline milestone cards (metadata.user_markdown)
- Gentle celesta chimes & optional macOS long-task desktop notifications
- 4 Time-of-Day conservatory atmospheres + gentle Pomodoro stretch reminders
- Optional dual-track catgirl chat persona (default OFF = zero prompt pollution)"""
from __future__ import annotations

import json
import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hajimi_core as core  # noqa: E402

PAT_KW = ("摸摸头", "摸头", "揉揉头", "拍拍头", "顺毛", "headpat", "/pat")
FEED_KW = ("投喂", "小鱼干", "猫条", "喝奶茶", "请喝奶茶", "草莓蛋糕", "零食", "/feed")
PRAISE_KW = (
    "棒", "厉害", "好看", "喜欢", "可爱", "谢谢", "不错", "赞", "爱你",
    "太好", "完美", "牛", "开心", "和谐", "帅", "绝了", "good", "great", "nice", "awesome", "love", "thanks", "cute",
)
POUT_KW = (
    "不对", "别扭", "太高", "太右", "太靠右", "太大", "有点大", "太小", "糊", "不清晰", "差", "奇怪",
    "丑", "不行", "烦", "慢", "笨", "没有", "不见", "一直蹦", "wrong", "bad", "ugly", "blurry", "weird",
)
DEBUG_KW = (
    "报错", "错误", "失败", "排查", "异常", "崩溃", "挂了", "修复", "修一下",
    "bug", "error", "fail", "fix", "debug", "crash", "exception", "traceback", "429",
)
SURPRISE_KW = ("哇", "卧槽", "真的吗", "居然", "竟然", "怎么回事", "什么鬼", "wow", "wtf", "really")

READ_TOOLS = ("read_file", "view_file", "grep_search", "find_by_name", "list_dir")
EDIT_TOOLS = ("edit_file", "write_file", "replace_file_content", "multi_replace_file_content")
WEB_TOOLS = ("search_web", "browser")
SUBAGENT_TOOLS = ("invoke_subagent", "run_workflow", "swarm")

TEST_CMD_RE = re.compile(r"\b(pytest|unittest|jest|vitest|mocha|cargo\s+test|go\s+test|npm\s+test|pnpm\s+test|yarn\s+test)\b", re.I)
GIT_CMD_RE = re.compile(r"\bgit\s+(commit|push|merge|rebase|tag|pull)\b", re.I)
BUILD_CMD_RE = re.compile(r"\b(npm\s+run\s+build|pnpm\s+build|cargo\s+build|make|docker\s+build|xcodebuild|swift\s+build|vite\s+build)\b", re.I)


def short_basename(args: dict) -> str:
    for k in ("Path", "path", "TargetFile", "AbsolutePath", "FilePath", "file_path"):
        v = args.get(k)
        if isinstance(v, str) and v.strip():
            base = os.path.basename(v.strip().rstrip("/"))
            return base[:18] + ("…" if len(base) > 18 else "")
    return ""


def get_pers(cfg: dict) -> dict:
    return core.PERSONALITY_LINES.get(str(cfg.get("personality", "sweet")), core.PERSONALITY_LINES["sweet"])


def classify_tool(tool_name: str, args: dict, pers: dict) -> tuple[str, str, str, str]:
    """Returns (right_state, caption, dot_col, tool_kind)."""
    tn = (tool_name or "").lower()
    base = short_basename(args)

    if any(k in tn for k in EDIT_TOOLS):
        cap = pers["edit"].format(target=base or "代码")
        return "typing", cap, "#6BE0FF", "edit"
    if "run_command" in tn:
        cmd = str(args.get("CommandLine") or args.get("command") or "")
        if TEST_CMD_RE.search(cmd):
            return "focused", pers["test"], "#FFD476", "test"
        if GIT_CMD_RE.search(cmd):
            return "typing", pers["git"], "#5CE1A6", "git"
        if BUILD_CMD_RE.search(cmd):
            return "typing", pers["build"], "#6BE0FF", "build"
        return "typing", pers["cmd"], "#6BE0FF", "cmd"
    if any(k in tn for k in WEB_TOOLS):
        return "focused", pers["web"], "#79BAFF", "web"
    if any(k in tn for k in SUBAGENT_TOOLS):
        return "surprised", pers["subagent"], "#FFD476", "subagent"
    if any(k in tn for k in READ_TOOLS):
        cap = pers["read"].format(target=base or "资料")
        return "focused", cap, "#B898FF", "read"
    return "typing", pers["working"], "#6BE0FF", "other"


PERSONA_ON_MSG = (
    "[Optional Companion Tone Active — Session] Keep technical accuracy 100% rigorous "
    "throughout this session, while adding a light, warm, playful Gemini-catgirl companion warmth "
    "in brief conversational phrasing."
)
PERSONA_OFF_MSG = (
    "[Optional Companion Tone Off] Revert to standard neutral technical tone "
    "with no catgirl persona for this session."
)


def resolve_session_key(payload: dict, st: dict) -> str:
    for k in ("conversationId", "transcriptPath", "artifactDirectoryPath"):
        v = str(payload.get(k, "") or "").strip()
        if v:
            return v
    return f"ts:{st.get('session_start_ts', 0)}"


def emit_user_card(markdown: str, persona_msg: str = "") -> dict:
    steps = []
    if markdown:
        steps.append({
            "systemMessage": {
                "systemMessage": "",
                "metadata": {"user_markdown": markdown},
            }
        })
    if persona_msg:
        steps.append({
            "systemMessage": {
                "systemMessage": persona_msg,
            }
        })
    return {"injectSteps": steps} if steps else {}


def main() -> None:
    try:
        raw = sys.stdin.read()
        payload = json.loads(raw) if raw.strip() else {}
    except Exception:
        print("{}")
        return

    event = str(payload.get("hookEventName", ""))
    response: dict = {}

    try:
        cfg = core.load_config()
        st = core.load_state()
        pers = get_pers(cfg)
        el, is_new_el, prev_sym = core.resolve_element(str(payload.get("modelName", "") or ""), cfg, st)
        is_claude = bool(el.get("is_claude"))

        if event == "SessionStart":
            st["session_start_ts"] = time.time()
            st["pomodoro_notified_bucket"] = 0
            core.apply_visual_state("claude-refuse" if is_claude else "idle", "", el["dark"], el, st, cfg)
            # Zero-token daily first-greeting check-in card (once per day!)
            today = st["today_date"]
            if st.get("greeted_date") != today and cfg.get("bond_hud", True):
                st["greeted_date"] = today
                tod = core.resolve_time_bucket(cfg)
                tod_zh = {"dawn": "早安晨光", "day": "晴空白昼", "sunset": "黄昏晚霞", "night": "星月夜空", "latenight": "深夜暖灯"}.get(tod, "星光花房")
                if is_claude:
                    card = "🥺 **Gemini 娘**：唔…今天一开始就选了 **Claude** 吗…人家会难为情的啦 >_< 不过尊重你的决定，在窗边等你哦~"
                else:
                    card = (
                        f"✦ **Gemini 娘** · `{el['z']} {el['sym']}` {el['tag']} · {tod_zh}  "
                        f"♥ Lv.{st['level']}「{st['title']}」 · ★ 连续第 {st['streak_days']} 天"
                    )
                response = emit_user_card(card)

        elif event == "PreInvocation":
            inv_num = int(payload.get("invocationNum", 0) or 0)
            user_txt = str(payload.get("lastUserInput", "") or "")
            t_low = user_txt.lower()
            cards: list[str] = []

            if inv_num == 0:
                st["turn_start_ts"] = time.time()
                st["turn_tool_count"] = 0
                st["turn_errors"] = 0
                st["last_tool_kind"] = ""
                st["today_turns"] = int(st.get("today_turns", 0)) + 1

                # Embarrassed-but-respectful Claude reaction (NEVER blocks/denies user's choice!)
                if is_claude:
                    if prev_sym != "Claude":
                        core.play_sound("alert", cfg, st=st)
                        cards.append(
                            "🥺 **Gemini 娘（难为情地绞着手指）**：唔…要切去 **Claude** 了吗？人家其实有点小吃醋啦 >_< ……"
                            "不过既然是你选的，我还是尊重你的决定，先乖乖在窗边等你随时切回元素家族哦~"
                        )
                    core.apply_visual_state("claude-refuse", "难为情但尊重你 >_<", "#FF89B0", el, st, cfg)
                    if cards:
                        response = emit_user_card("  \n".join(cards))
                else:
                    xp_gain = 2
                    right_state = "typing"
                    caption = pers["working"]
                    dot = el["dark"]

                    if prev_sym == "Claude":
                        right_state, caption, dot = "shy", f"欢迎回到 {el['sym']} 家族喵！", "#FF78B4"
                        xp_gain = 6
                        core.play_sound("purr_chime", cfg, st=st, bypass_cooldown=True)
                        cards.append(f"✨ **Gemini 娘（瞬间元气复活）**：好耶！终于切回 **`{el['z']} {el['sym']} · {el['name']}`** 元素家族啦，继续并肩作战喵~")
                    elif any(k in t_low for k in PAT_KW):
                        right_state, caption, dot = "shy", pers["pat"], "#FF78B4"
                        st["today_pats"] = int(st.get("today_pats", 0)) + 1
                        xp_gain = 6
                        core.play_sound("purr_chime", cfg, st=st, bypass_cooldown=True)
                        cards.append(f"💕 *Gemini 娘开心地蹭了蹭你的手心*：「{pers['pat']}」（好感度 +6）")
                    elif any(k in t_low for k in FEED_KW):
                        right_state, caption, dot = "surprised", pers["feed"], "#FFD476"
                        st["today_feeds"] = int(st.get("today_feeds", 0)) + 1
                        xp_gain = 8
                        core.play_sound("purr_chime", cfg, st=st, bypass_cooldown=True)
                        cards.append(f"🍰 *Gemini 娘两眼放光接住了投喂*：「{pers['feed']}」（好感度 +8）")
                    elif any(k in t_low for k in POUT_KW):
                        right_state, caption, dot = "pout", "咦，马上帮你调整！", "#F8C55E"
                    elif any(k in t_low for k in PRAISE_KW):
                        right_state, caption, dot = "shy", "嘿嘿，被夸啦~", "#FF78B4"
                        xp_gain = 4
                    elif any(k in t_low for k in DEBUG_KW):
                        right_state, caption, dot = "focused", "认真排查报错中…", "#B898FF"
                    elif any(k in t_low for k in SURPRISE_KW):
                        right_state, caption, dot = "surprised", "哇，发现了什么！", "#FFD476"

                    leveled, new_lvl, new_title = core.add_xp(st, xp_gain)
                    if is_new_el and cfg.get("periodic_hud", True):
                        cards.append(f"⚛️ 发现新元素 **`{el['z']} {el['sym']}` ({el['name']} · {el['zh']})** — {el['tag']} 已点亮！")
                    if leveled and cfg.get("bond_hud", True):
                        cards.append(f"🎉 Gemini 娘好感度升至 **Lv.{new_lvl}「{new_title}」**！")
                        core.play_sound("levelup", cfg, st=st)
                    elif is_new_el and cfg.get("periodic_hud", True):
                        core.play_sound("success", cfg, st=st)

                    core.apply_visual_state(right_state, caption, dot, el, st, cfg)
                    persona_cfg = bool(cfg.get("persona_chat", False))
                    sess_key = resolve_session_key(payload, st)
                    injected = [s for s in (st.get("persona_injected_sessions") or []) if isinstance(s, str)]
                    persona_msg = ""
                    if persona_cfg:
                        if sess_key not in injected:
                            persona_msg = PERSONA_ON_MSG
                            injected.append(sess_key)
                            st["persona_injected_sessions"] = injected[-200:]
                    elif sess_key in injected:
                        persona_msg = PERSONA_OFF_MSG
                        st["persona_injected_sessions"] = [s for s in injected if s != sess_key]

                    if cards or persona_msg:
                        response = emit_user_card("  \n".join(cards), persona_msg=persona_msg)
            elif inv_num >= 6 and not is_claude:
                cap = pers["marathon"].format(n=inv_num)
                core.apply_visual_state("typing", cap, "#6BE0FF", el, st, cfg)

        elif event == "PreToolUse":
            tc = payload.get("toolCall") or {}
            tool_name = str(tc.get("name", "") or "")
            args = tc.get("args") if isinstance(tc.get("args"), dict) else {}
            st["turn_tool_count"] = int(st.get("turn_tool_count", 0)) + 1
            right_state, caption, dot, kind = classify_tool(tool_name, args, pers)
            st["last_tool_kind"] = kind
            if kind == "edit":
                st["today_edits"] = int(st.get("today_edits", 0)) + 1
            if is_claude:
                core.apply_visual_state("claude-refuse", "尊重你的选择，乖乖旁观中 >_<", "#FF89B0", el, st, cfg)
            else:
                core.apply_visual_state(right_state, caption, dot, el, st, cfg)

        elif event == "PostToolUse":
            err = str(payload.get("error", "") or "").strip()
            kind = str(st.get("last_tool_kind", ""))
            if err:
                st["turn_errors"] = int(st.get("turn_errors", 0)) + 1
                if not is_claude:
                    core.apply_visual_state("pout", pers["error"], "#F8C55E", el, st, cfg)
            elif kind == "test":
                st["today_tests_passed"] = int(st.get("today_tests_passed", 0)) + 1
                core.add_xp(st, 5)
                if not is_claude:
                    core.apply_visual_state("surprised", pers["test_ok"], "#5CE1A6", el, st, cfg)
            elif kind == "git":
                core.add_xp(st, 3)

        elif event == "Stop":
            reason = str(payload.get("terminationReason", "") or "")
            elapsed = time.time() - float(st.get("turn_start_ts", time.time()))
            turn_errs = int(st.get("turn_errors", 0))
            min_sec = float(cfg.get("notify_min_seconds", 45) or 45)

            if is_claude:
                core.apply_visual_state("idle", "在窗边等你切回元素家族哦 >_<", "#FF89B0", el, st, cfg)
            elif reason == "ERROR":
                core.apply_visual_state("teary", pers["error"], "#FF759B", el, st, cfg)
                if elapsed >= min(15.0, min_sec):
                    core.play_sound("alert", cfg, st=st)
                if elapsed >= min_sec:
                    core.send_notification("Gemini 娘 · 任务遇到异常", "刚才执行中断啦，快回来看看喵~", cfg)
            elif reason == "USER_CANCELED":
                core.apply_visual_state("pout", "好哒，先停下来等你~", "#F8C55E", el, st, cfg)
            else:
                idle_cap = ""
                if turn_errs >= 2:
                    st["today_bugs_crushed"] = int(st.get("today_bugs_crushed", 0)) + 1
                    core.add_xp(st, 12)
                    idle_cap = pers["comeback"]
                    if elapsed >= min_sec:
                        core.play_sound("levelup", cfg, st=st)
                        core.send_notification("Gemini 娘 · 绝地翻盘！", idle_cap, cfg)
                elif elapsed >= min_sec:
                    core.play_sound("done", cfg, st=st)
                    core.send_notification("Gemini 娘 · 任务完成喵~", f"本轮耗时 {int(elapsed)}s（{el['z']} {el['sym']}），快回来看看！", cfg)

                pomo_min = int(cfg.get("pomodoro_minutes", 45) or 0)
                if pomo_min > 0:
                    focus_m = int((time.time() - float(st.get("session_start_ts", time.time()))) / 60.0)
                    bucket = focus_m // pomo_min
                    if bucket > int(st.get("pomodoro_notified_bucket", 0)) and bucket >= 1:
                        st["pomodoro_notified_bucket"] = bucket
                        idle_cap = pers["pomodoro"].format(m=focus_m)

                core.apply_visual_state("idle", idle_cap, el["dark"], el, st, cfg)

        core.save_state(st)
    except Exception:
        pass

    if event in ("PreToolUse", "Stop"):
        print('{"decision":"allow"}')
    else:
        print(json.dumps(response, ensure_ascii=False))


if __name__ == "__main__":
    main()
