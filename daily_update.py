# -*- coding: utf-8 -*-
"""
Indie Radar 每日数据合并器
------------------------------------------------
用法：
  python daily_update.py --in today.json [--date 2026-12-14]

输入 today.json 结构：
{
  "date": "2026-12-14",
  "quotes": [ {id,who,initials,color,topic,quote,take,src,srcurl}, ... ],
  "daily":  [ {id,name,initials,color,maker,handle,xurl,url,revenue,revSub,
               evidence,when,grp,what,tags,quote,why,learn,src,srcurl}, ... ]
}

行为：
- 按 id 去重：已存在的 id 一律跳过，绝不覆盖历史。
- 只增不减：新条目插到数组最前面，历史条目原样保留。
- 校验必填字段，字段不全的条目跳过并打印原因，避免破坏页面渲染。
- 更新 window.QUOTES_DATE / window.DAILY_DATE。
- 幂等：同一份 today.json 跑多少次结果都一样。
"""
import argparse, io, json, os, re, sys

REPO = os.path.dirname(os.path.abspath(__file__))
QF = os.path.join(REPO, "quotes-data.js")
DF = os.path.join(REPO, "daily-data.js")
FF = os.path.join(REPO, "feed-data.js")

QUOTE_REQUIRED = ["id", "who", "quote", "take", "src", "srcurl"]
DAILY_REQUIRED = ["id", "name", "what", "why", "learn", "src", "srcurl"]
FEED_REQUIRED = ["id", "who", "platform", "when", "text", "url"]

FEED_DEFAULT = {"handle": "", "tag": "动态", "cn": "", "color": "#4f46e5"}

QUOTE_DEFAULT = {"initials": "IR", "color": "#4f46e5", "topic": "观点"}
DAILY_DEFAULT = {
    "initials": "IR", "color": "linear-gradient(135deg,#6366f1,#4338ca)",
    "maker": "", "handle": "", "xurl": "", "url": "", "revenue": "", "revSub": "",
    "evidence": "C", "when": "", "grp": "每日新增", "tags": [], "quote": "",
}


def read(path):
    return io.open(path, encoding="utf-8").read()


def write(path, text):
    io.open(path, "w", encoding="utf-8", newline="\n").write(text)


def find_array(s, var):
    """返回 (数组起始'['下标, 结束']'后一位, 已有id集合)。"""
    m = re.search(r"window\." + var + r"\s*=\s*\[", s)
    if not m:
        raise RuntimeError("找不到 window.%s 数组" % var)
    start = m.end() - 1
    depth, i, in_str, esc = 0, start, False, False
    while i < len(s):
        c = s[i]
        if in_str:
            if esc:
                esc = False
            elif c == "\\":
                esc = True
            elif c == '"':
                in_str = False
        else:
            if c == '"':
                in_str = True
            elif c == "[":
                depth += 1
            elif c == "]":
                depth -= 1
                if depth == 0:
                    end = i + 1
                    break
        i += 1
    else:
        raise RuntimeError("window.%s 数组括号不匹配" % var)
    body = s[start:end]
    # 同时兼容 id:"x"（旧数据）与 "id": "x"（本脚本写入的 JSON 格式）
    ids = set(re.findall(r'["\']?\bid["\']?\s*:\s*["\']([^"\']+)["\']', body))
    return start, end, ids


def validate(item, required, defaults, label):
    for k in required:
        if k not in item or not str(item[k]).strip():
            return "缺字段 %s" % k
    if not isinstance(item["id"], str) or not re.match(r"^[a-zA-Z0-9_-]+$", item["id"]):
        return "id 非法（只许英文数字-_）"
    out = dict(defaults)
    out.update(item)
    if not isinstance(out.get("tags", []), list):
        out["tags"] = []
    return None


def js_dump(obj):
    """JSON 是 JS 合法子集；用紧凑但可读的格式输出对象字面量。"""
    return json.dumps(obj, ensure_ascii=False, indent=2)


def merge(path, var, items, required, defaults, label):
    s = read(path)
    start, end, existing = find_array(s, var)
    add, skipped = [], []
    for it in items:
        err = validate(it, required, defaults, label)
        if err:
            skipped.append("%s: %s" % (it.get("id", "?"), err)); continue
        if it["id"] in existing:
            skipped.append("%s: 已存在，跳过" % it["id"]); continue
        existing.add(it["id"])
        add.append(it)
    if add:
        # 逐个正规对象字面量，形如 "  {...}"，用逗号连接
        block = ",\n".join("  " + js_dump(o).replace("\n", "\n  ") for o in add)
        tail = s[start + 1:end]              # 现有数组内容（'[' 与 ']' 之间）
        if tail.strip():
            # 现有内容非空：块在前，用逗号接旧内容（旧内容自带正确缩进与结尾）
            insert = "\n" + block + ",\n" + tail.strip("\n") + "\n"
        else:
            insert = "\n" + block + "\n"
        s = s[:start + 1] + insert + s[end:]
        write(path, s)
    return add, skipped


def set_date(path, var, date):
    s = read(path)
    if re.search(r"window\." + var + r"\s*=\s*[\"']", s):
        s = re.sub(r"(window\." + var + r"\s*=\s*[\"'])[^\"']*([\"'])",
                   lambda m: m.group(1) + date + m.group(2), s, count=1)
    else:
        s = 'window.%s = "%s";\n' % (var, date) + s
    write(path, s)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--in", dest="inp", required=True, help="今日条目 JSON 文件")
    ap.add_argument("--date", help="覆盖日期 YYYY-MM-DD（默认取 JSON 里的 date 或今天）")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--no-follow-builders", action="store_true", help="跳过 Follow Builders 中央 feed 自动同步")
    args = ap.parse_args()

    import datetime
    data = json.load(io.open(args.inp, encoding="utf-8"))
    date = args.date or data.get("date") or datetime.date.today().isoformat()

    quotes = data.get("quotes", []) or []
    daily = data.get("daily", []) or []
    feed = data.get("feed", []) or []

    if args.dry_run:
        print("[DRY-RUN] date=%s quotes=%d daily=%d feed=%d" % (date, len(quotes), len(daily), len(feed)))
        return

    aq, sq = merge(QF, "QUOTES", quotes, QUOTE_REQUIRED, QUOTE_DEFAULT, "观点")
    ad, sd = merge(DF, "DAILY", daily, DAILY_REQUIRED, DAILY_DEFAULT, "动态")
    af, sf = merge(FF, "FEED", feed, FEED_REQUIRED, FEED_DEFAULT, "动态流")
    set_date(QF, "QUOTES_DATE", date)
    set_date(DF, "DAILY_DATE", date)
    set_date(FF, "FEED_DATE", date)

    # 自动接通 follow-builders 中央 feed（X 上的 AI Builder 原帖 + 播客 + 官方博客）
    # 失败只告警，不影响当天独立抓取的合并结果
    if not args.dry_run and not args.no_follow_builders:
        try:
            import fb_bridge
            fb_bridge.main(date)
        except Exception as exc:
            print("[Follow Builders] 同步失败（不影响本次合并）：%s" % exc)

    print("== 合并完成 %s ==" % date)
    print("观点卡 新增 %d / 跳过 %d" % (len(aq), len(sq)))
    for x in sq: print("   跳过:", x)
    print("项目动态 新增 %d / 跳过 %d" % (len(ad), len(sd)))
    for x in sd: print("   跳过:", x)
    print("动态流 新增 %d / 跳过 %d" % (len(af), len(sf)))
    for x in sf: print("   跳过:", x)


if __name__ == "__main__":
    main()
