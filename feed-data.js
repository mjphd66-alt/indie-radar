/* ============================================================
   开发者动态流 · 一手信息（谁/在哪/何时/发了什么）
   由每日定时任务自动增量更新；主文件 index.html 通过 <script src="feed-data.js"> 读取
   每条 = 一个开发者在社交平台/博客/社区的真实发帖，按 when 时间倒序展示
   字段：id / who / handle / platform / when / text(原文) / cn(中文) / url / color / tag
   只增不减，按 id 去重。text 尽量保留原帖原话，cn 是中文提要。
   ============================================================ */
window.FEED_DATE = "2026-12-13";
window.FEED = [
  {
    "id": "f-showhn-tuck",
    "who": "usetell",
    "handle": "@usetell",
    "platform": "Hacker News / Show HN",
    "when": "2026-12-13 09:44",
    "tag": "新品",
    "text": "Show HN: Tuck – a 600-line menu bar icon hider for macOS (MIT)",
    "cn": "今天 9:44 发的 Show HN：600 行代码做的 macOS 菜单栏图标隐藏工具，MIT 开源。小而美的单点工具。",
    "url": "https://news.ycombinator.com/item?id=50874430",
    "color": "#ea580c"
  },
  {
    "id": "f-showhn-aicouncil",
    "who": "DmitriLunevski",
    "handle": "@DmitriLunevski",
    "platform": "Hacker News / Show HN",
    "when": "2026-12-13 09:37",
    "tag": "新品",
    "text": "Show HN: AI Council – Code graph and file-anchored knowledge for coding agents",
    "cn": "今天 9:37 发的 Show HN：给编程 agent 用的代码图谱 + 文件锚定知识库。AI 编程工具方向。",
    "url": "https://news.ycombinator.com/item?id=50874379",
    "color": "#ea580c"
  },
  {
    "id": "f-showhn-sleepsound",
    "who": "sharednight",
    "handle": "@sharednight",
    "platform": "Hacker News / Show HN",
    "when": "2026-12-13 09:28",
    "tag": "新品",
    "text": "Show HN: A sleep-sound player where the noise colours are generated",
    "cn": "今天 9:28 发的 Show HN：能实时生成「彩色噪声」的助眠音效播放器。",
    "url": "https://news.ycombinator.com/item?id=50874331",
    "color": "#ea580c"
  },
  {
    "id": "f-showhn-leetvari",
    "who": "Mujii",
    "handle": "@Mujii",
    "platform": "Hacker News / Show HN",
    "when": "2026-12-13 09:25",
    "tag": "新品",
    "text": "Show HN: LeetVari – Open-source Verilog online judge with Go and YAML",
    "cn": "今天 9:25 发的 Show HN：开源 Verilog 在线判题系统，用 Go + YAML 搭建。开发者工具方向。",
    "url": "https://news.ycombinator.com/item?id=50874301",
    "color": "#ea580c"
  },
  {
    "id": "f-showhn-strudel",
    "who": "lynx97",
    "handle": "@lynx97",
    "platform": "Hacker News / Show HN",
    "when": "2026-12-13 09:24",
    "tag": "新品",
    "text": "Show HN: A TUI for live-coding music with Strudel",
    "cn": "今天 9:24 发的 Show HN：用 Strudel 现场写代码的终端音乐 TUI。",
    "url": "https://news.ycombinator.com/item?id=50874292",
    "color": "#ea580c"
  },
  {
    "id": "f-showhn-cornell",
    "who": "cristyg0101",
    "handle": "@cristyg0101",
    "platform": "Hacker News / Show HN",
    "when": "2026-12-13 09:20",
    "tag": "新品",
    "text": "Show HN: Cornell Notes from YouTube Videos",
    "cn": "今天 9:20 发的 Show HN：把 YouTube 视频自动整理成康奈尔笔记。内容工具方向。",
    "url": "https://news.ycombinator.com/item?id=50874266",
    "color": "#ea580c"
  },
  {
    id:"f-levels-whoop", who:"Pieter Levels", handle:"@levelsio", platform:"博客 levels.io",
    when:"2026-12-11", tag:"新产品",
    text:"I cancelled my $359/year WHOOP subscription and now use NOOP for free",
    cn:"取消了自己 359 美元/年的 WHOOP 订阅，改用免费的 NOOP（他自己的开源健康手环替代品）。Levels 一贯的「自己做一个免费的来替代昂贵订阅」打法。",
    url:"https://levels.io/cancelled-whoop-subscription-for-noop/", color:"#4f46e5"
  },
  {
    id:"f-levels-million", who:"Pieter Levels", handle:"@levelsio", platform:"博客 levels.io",
    when:"2026-12-10", tag:"复盘",
    text:"It took me 13 years and 184,494 tweets to get 1 million followers on X.",
    cn:"发了 13 年、184,494 条推才到 100 万粉丝——直接反驳「一夜涨粉」神话：分发资产是十年攒出来的，不可速成。",
    url:"https://levels.io/one-million-followers-on-x/", color:"#4f46e5"
  },
  {
    id:"f-levels-google", who:"Pieter Levels", handle:"@levelsio", platform:"博客 levels.io",
    when:"2026-12-10", tag:"观点",
    text:"Google keeps coming out with great new models that mog existing startups out of existence.",
    cn:"Google 不断推出强模型，把现有创业公司「秒掉」。回应 AI 套壳产品的生存焦虑：靠模型差生的护城河不成立。",
    url:"https://levels.io/google-models-mog-startups/", color:"#4f46e5"
  },
  {
    id:"f-marc-hackathon", who:"Marc Lou", handle:"@marc_lou", platform:"X / Indie Hackers",
    when:"2026-12-09", tag:"进展",
    text:"The $100K Hackathon crossed $322,000 in combined revenue for its top 100. The leader Joshua had $103,000; 6 builders above $10K, 33 above $1K, 100th place $90. Revenue, NOT profit.",
    cn:"他办的 10 万美元黑客松：前 100 名合计收入 32.2 万美元，榜首 10.3 万，但第 100 名只有 90 美元；反复强调榜单是收入不是利润。",
    url:"https://theaireceipts.com/blog/how-much-are-100k-hackathon-builders-making", color:"#7c3aed"
  },
  {
    id:"f-marc-trustmrr", who:"Marc Lou", handle:"@marc_lou", platform:"X / MakerGain",
    when:"2026-12-09", tag:"动态",
    text:"A founder sold their startup because of a little button I added five days earlier. TrustMRR's MRR still comes entirely from ad placements.",
    cn:"有创始人因为我五天前加的一个小按钮卖掉了公司；TrustMRR 的月经常性收入至今全部来自广告位。",
    url:"https://makergain.com/en/makers/marc-lou", color:"#7c3aed"
  },
  {
    id:"f-pixelcore", who:"xikhar（fal 生态）", handle:"@xikhar", platform:"X / 什么值得做",
    when:"2026-12-06", tag:"爆款",
    text:"some peaceful pixelcore scenes drawn entirely by code in the browser — 104K views, 3.2K likes, 2.4K bookmarks",
    cn:"用浏览器代码画像素风场景的 pixelcore 视频再爆（10.4 万浏览），三天涨 1000 星；先有病毒视频才有人找工具。",
    url:"https://stringers.io/github/gh_xikhar__pixelcore.html", color:"#0891b2"
  },
  {
    id:"f-showhn-hiveit", who:"sidd_sarkar", handle:"@sidd_sarkar", platform:"Hacker News / Show HN",
    when:"2026-12-13 08:25", tag:"新品",
    text:"Show HN: Hiveit – Self-hosted product analytics (Docker, pg and ClickHouse)",
    cn:"今天早上 8:25 发的 Show HN：可自托管的产品分析工具，Docker + Postgres + ClickHouse。当天开发者本人发的新品。",
    url:"https://news.ycombinator.com/item?id=50873946", color:"#ea580c"
  },
  {
    id:"f-showhn-monoleaf", who:"oldnewthing", handle:"@oldnewthing", platform:"Hacker News / Show HN",
    when:"2026-12-13 09:02", tag:"新品",
    text:"Show HN: Monoleaf – Yet Another Markdown Viewer",
    cn:"今天 9:02 发的 Show HN：又一个 Markdown 阅读器。Show HN 是独立开发者当天发新品最集中的一手来源。",
    url:"https://news.ycombinator.com/item?id=50874144", color:"#ea580c"
  },
  {
    id:"f-ph-medgemma", who:"Google / Product Hunt", handle:"", platform:"Product Hunt",
    when:"2026-12-13", tag:"热门",
    text:"Google MedGemma 2 — medical AI model release",
    cn:"今天 Product Hunt 热门之一：Google 发布医疗 AI 模型 MedGemma 2。",
    url:"https://www.producthunt.com/feed", color:"#0ea5e9"
  }
]
;
