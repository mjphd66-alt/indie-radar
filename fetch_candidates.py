# -*- coding: utf-8 -*-
"""
候选原料抓取器：从公开可访问的数据源抓当天候选，输出 JSON 供 agent 提炼。
只用 Python 标准库 + curl（走系统代理，跳过 Windows 证书吊销校验）。
运行：python fetch_candidates.py > candidates.json
"""
import json, subprocess, sys, re, html, datetime

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"


def curl(url, timeout=30):
    cmd = ["curl", "-sk", "--ssl-no-revoke", "-L", "-m", str(timeout), "-A", UA, url]
    try:
        p = subprocess.run(cmd, capture_output=True, timeout=timeout + 5)
        return p.stdout.decode("utf-8", "ignore")
    except Exception as e:
        sys.stderr.write("curl failed %s: %s\n" % (url, e))
        return ""


def hn_show(count=12):
    url = "https://hn.algolia.com/api/v1/search_by_date?query=Show%20HN&tags=story&hitsPerPage=" + str(count)
    raw = curl(url)
    out = []
    try:
        for h in json.loads(raw).get("hits", []):
            title = h.get("title") or ""
            if not title.lower().startswith("show hn"):
                continue
            out.append({
                "source": "Hacker News / Show HN",
                "title": re.sub(r"^Show HN:\s*", "", title, flags=re.I),
                "url": h.get("url") or ("https://news.ycombinator.com/item?id=" + str(h.get("objectID"))),
                "hn_url": "https://news.ycombinator.com/item?id=" + str(h.get("objectID")),
                "author": h.get("author"),
                "points": h.get("points"),
                "created_at": h.get("created_at"),
            })
    except Exception as e:
        sys.stderr.write("HN parse failed: %s\n" % e)
    return out


def hn_makers(count=10):
    """搜独立开发/收入相关话题的 HN 讨论。"""
    url = "https://hn.algolia.com/api/v1/search_by_date?query=indie%20hacker%20revenue&tags=story&hitsPerPage=" + str(count)
    raw = curl(url)
    out = []
    try:
        for h in json.loads(raw).get("hits", []):
            out.append({
                "source": "Hacker News / 讨论",
                "title": h.get("title") or "",
                "url": h.get("url") or ("https://news.ycombinator.com/item?id=" + str(h.get("objectID"))),
                "hn_url": "https://news.ycombinator.com/item?id=" + str(h.get("objectID")),
                "author": h.get("author"), "points": h.get("points"),
                "created_at": h.get("created_at"),
            })
    except Exception:
        pass
    return out


def producthunt(count=10):
    raw = curl("https://www.producthunt.com/feed")
    out = []
    # Atom feed: <entry><title>...<link href="...">
    for entry in re.findall(r"<entry>(.*?)</entry>", raw, re.S)[:count]:
        title = re.search(r"<title[^>]*>(.*?)</title>", entry, re.S)
        link = re.search(r'<link[^>]*href="([^"]+)"', entry)
        if not title:
            continue
        out.append({
            "source": "Product Hunt / 当日热门",
            "title": html.unescape(re.sub(r"<[^>]+>", "", title.group(1)).strip()),
            "url": link.group(1) if link else "https://www.producthunt.com/",
        })
    return out


def main():
    result = {
        "fetched_at": datetime.datetime.now().isoformat(timespec="seconds"),
        "note": "以下为机器抓取的候选原料，需由 agent 核实出处、提炼成观点卡/项目动态后再写入。",
        "show_hn": hn_show(),
        "hn_discussions": hn_makers(),
        "product_hunt": producthunt(),
    }
    json.dump(result, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
