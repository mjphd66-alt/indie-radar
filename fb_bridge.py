# -*- coding: utf-8 -*-
"""
Follow Builders -> 独立雷达 桥接器
------------------------------------------------
把 zarazhangrui/follow-builders 的中央 feed（X 上的 AI builder 原帖、
YouTube 播客、官方博客）转换成雷达 feed-data.js 的一手动态条目。

用法：
  python fb_bridge.py

规则（与 daily_update.py 完全一致）：
- 按 id 去重，已存在的 id 一律跳过，绝不覆盖历史。
- 只增不减，新条目插到数组最前面。
- 英文原话原样保留；字符串内 ASCII 双引号改为中文引号「」，避免截断 JS。
- 中文提要优先取 fb_cn_map.json，缺失时回退到结构化事实描述（不编造）。
"""

import io
import json
import os
import re
import sys
import urllib.request
import datetime
import hashlib

import daily_update as du

REPO = os.path.dirname(os.path.abspath(__file__))
RAW = "https://raw.githubusercontent.com/zarazhangrui/follow-builders/main/"
CN_MAP_PATH = os.path.join(REPO, "fb_cn_map.json")
STATE_PATH = os.path.join(REPO, "fb-sync-state.json")

PALETTE = [
    "#4f46e5", "#0ea5e9", "#059669", "#d97706", "#dc2626",
    "#7c3aed", "#db2777", "#0891b2", "#65a30d", "#ea580c",
    "#2563eb", "#9333ea", "#0d9488", "#e11d48", "#475569",
]


def color_of(name):
    h = hashlib.md5((name or "").encode("utf-8")).hexdigest()
    return PALETTE[int(h[:8], 16) % len(PALETTE)]


def cn_quotes(s):
    """把字符串里成对的 ASCII 双引号换成中文引号「」，防止 JS 被截断。"""
    if not s:
        return ""
    return re.sub(r'"([^"]*)"', lambda m: "「" + m.group(1) + "」", s)


def tidy(s):
    """压缩多余空行，保留原话文字不变。"""
    return cn_quotes(re.sub(r"\n{3,}", "\n\n", (s or "").strip()))


def load_cn_map():
    if os.path.exists(CN_MAP_PATH):
        try:
            return json.load(io.open(CN_MAP_PATH, encoding="utf-8"))
        except Exception:
            pass
    return {}


def fetch(name):
    url = RAW + name
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.load(io.open(r, encoding="utf-8")) if False else json.loads(r.read().decode("utf-8"))


def fallback_cn(item_id, who, bio, meta):
    first = (bio or "").replace("\n", " ").strip().split("  ")[0][:70]
    who_desc = (who + "（" + first + "）") if first else who
    return "%s 在 X 发帖 · %s · 由 Follow Builders 追踪，原文见上。" % (who_desc, meta)


def main(date=None):
    cn_map = load_cn_map()
    feed_x = fetch("feed-x.json")
    feed_pods = fetch("feed-podcasts.json")
    feed_blogs = fetch("feed-blogs.json")

    items = []
    for b in feed_x.get("x", []):
        name = b.get("name", "")
        handle = b.get("handle", "")
        bio = b.get("bio", "")
        color = color_of(name)
        for t in b.get("tweets", []):
            tid = str(t.get("id", ""))
            if not tid:
                continue
            item_id = "f-fb-" + tid
            likes = t.get("likes", 0)
            replies = t.get("replies", 0)
            retweets = t.get("retweets", 0)
            meta = "%s 赞 / %s 转发 / %s 回复" % (likes, retweets, replies)
            cn = cn_map.get(tid) or fallback_cn(item_id, name, bio, meta)
            items.append({
                "id": item_id,
                "who": name,
                "handle": "@" + handle if handle else "",
                "platform": "X · Follow Builders",
                "when": (t.get("createdAt") or "")[:10],
                "tag": "AI Builder",
                "text": tidy(t.get("text")),
                "cn": cn_quotes(cn + "（" + meta + "）" if cn_map.get(tid) else cn),
                "url": t.get("url", ""),
                "color": color,
            })

    for p in feed_pods.get("podcasts", []):
        guid = p.get("guid") or ""
        key = "pod-" + (str(guid).replace("-", "")[:8] if guid else hashlib.md5((p.get("title") or "").encode("utf-8")).hexdigest()[:8])
        item_id = "f-fb-" + key
        title = tidy(p.get("title"))
        transcript = (p.get("transcript") or "").strip()
        excerpt = transcript[:650]
        if len(transcript) > 650:
            cut = max(excerpt.rfind(". "), excerpt.rfind("。"))
            if cut > 200:
                excerpt = excerpt[:cut + 1]
        text = title + "\n\n" + tidy(excerpt)
        cn = cn_map.get(key) or (p.get("name", "") + " 新一期播客：" + title + "（由 Follow Builders 追踪，原文节选见上。）")
        items.append({
            "id": item_id,
            "who": (p.get("name") or "AI 播客") + " · 播客",
            "handle": "YouTube",
            "platform": "YouTube · Follow Builders",
            "when": (p.get("publishedAt") or "")[:10],
            "tag": "AI 播客",
            "text": text,
            "cn": cn_quotes(cn),
            "url": p.get("url", ""),
            "color": "#dc2626",
        })

    for b in feed_blogs.get("blogs", []):
        key = "blog-" + hashlib.md5((b.get("url") or b.get("title") or "").encode("utf-8")).hexdigest()[:8]
        title = tidy(b.get("title"))
        body = tidy(b.get("content") or b.get("excerpt") or "")[:650]
        items.append({
            "id": "f-fb-" + key,
            "who": (b.get("name") or "官方博客") + " · 博客",
            "handle": "",
            "platform": "官方博客 · Follow Builders",
            "when": (b.get("publishedAt") or b.get("date") or "")[:10],
            "tag": "AI 官方博客",
            "text": (title + "\n\n" + body).strip(),
            "cn": cn_quotes((b.get("name") or "官方博客") + " 新文章：" + title + "（由 Follow Builders 追踪，原文见上。）"),
            "url": b.get("url", ""),
            "color": "#0f766e",
        })

    # 按原帖时间倒序插入，保证最新在前
    items.sort(key=lambda x: str(x.get("when", "")), reverse=True)
    added, skipped = du.merge(
        du.FF, "FEED", items, du.FEED_REQUIRED, du.FEED_DEFAULT, "Follow Builders 动态流"
    )
    today = date or datetime.datetime.now().strftime("%Y-%m-%d")
    du.set_date(du.FF, "FEED_DATE", today)

    state = {
        "lastSync": datetime.datetime.now().isoformat(timespec="seconds"),
        "sourceGeneratedAt": {
            "x": feed_x.get("generatedAt"),
            "podcasts": feed_pods.get("generatedAt"),
            "blogs": feed_blogs.get("generatedAt"),
        },
        "sourceCounts": {"xBuilders": len(feed_x.get("x", [])), "tweets": len(items) - len(feed_pods.get("podcasts", [])) - len(feed_blogs.get("blogs", [])),
                         "podcasts": len(feed_pods.get("podcasts", [])), "blogs": len(feed_blogs.get("blogs", []))},
        "added": len(added),
        "skipped": len(skipped),
    }
    io.open(STATE_PATH, "w", encoding="utf-8", newline="\n").write(json.dumps(state, ensure_ascii=False, indent=2))
    print("== Follow Builders 桥接完成 ==")
    print("源：X %d 位 builder / %d 条内容，播客 %d 期，博客 %d 篇" % (
        len(feed_x.get("x", [])), state["sourceCounts"]["tweets"],
        len(feed_pods.get("podcasts", [])), len(feed_blogs.get("blogs", []))
    ))
    print("雷达动态流：新增 %d / 跳过 %d（去重幂等）" % (len(added), len(skipped)))
    for x in added[:5]:
        print("   +", x["id"], x["who"], x["when"])
    if skipped:
        print("   跳过的 id 数：", len(skipped))


if __name__ == "__main__":
    main()
