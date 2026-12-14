/* ============================================================
   开发者常用网址导航 · 一键直达
   来源：刘小排推荐清单（主体）+ 本站每日抓取所用的一手信息源
   字段：id / cat / name / url / icon / desc / by / color
   ============================================================ */
window.LINK_DATE = "2026-12-14";
window.LINKS = [
  /* ---------- 找需求 / 找词 ---------- */
  {id:"l-trends",cat:"找需求找词",name:"Google Trends",url:"https://trends.google.com/",icon:"📈",desc:"看一个词是在起势还是已经衰退",by:"刘小排推荐",color:"#4f46e5"},
  {id:"l-semrush",cat:"找需求找词",name:"Semrush",url:"https://www.semrush.com/",icon:"🔍",desc:"同时看搜索量、难度、竞品靠什么词来流量",by:"刘小排推荐",color:"#4f46e5"},
  {id:"l-ahrefs",cat:"找需求找词",name:"Ahrefs",url:"https://ahrefs.com/",icon:"🔗",desc:"反链和关键词难度，免费版在 /keyword-difficulty",by:"刘小排推荐",color:"#4f46e5"},
  {id:"l-aitdk",cat:"找需求找词",name:"AITDK",url:"https://aitdk.com/",icon:"🧩",desc:"免费 Chrome 插件，一键看竞品流量词和标题结构",by:"刘小排推荐",color:"#4f46e5"},
  {id:"l-kwplanner",cat:"找需求找词",name:"Google Keyword Planner",url:"https://ads.google.com/home/tools/keyword-planner/",icon:"🔑",desc:"官方关键词数据，免费",by:"刘小排推荐",color:"#4f46e5"},
  {id:"l-gsc",cat:"找需求找词",name:"Google Search Console",url:"https://search.google.com/search-console",icon:"📊",desc:"你的站已经靠哪些词拿到曝光",by:"刘小排推荐",color:"#4f46e5"},
  {id:"l-similarweb",cat:"找需求找词",name:"Similarweb",url:"https://www.similarweb.com/",icon:"🌐",desc:"判断一个站到底有没有量",by:"刘小排推荐",color:"#4f46e5"},

  /* ---------- AI 编程 ---------- */
  {id:"l-cursor",cat:"AI编程",name:"Cursor",url:"https://cursor.com/",icon:"🖱️",desc:"现在的主力 AI IDE",by:"刘小排推荐",color:"#0f9d6e"},
  {id:"l-claude",cat:"AI编程",name:"Claude / Claude Code",url:"https://claude.com/",icon:"🧠",desc:"命令行里写整个项目",by:"刘小排推荐",color:"#0f9d6e"},
  {id:"l-copilot",cat:"AI编程",name:"GitHub Copilot",url:"https://github.com/features/copilot",icon:"🤖",desc:"代码补全和审查",by:"刘小排推荐",color:"#0f9d6e"},
  {id:"l-trae",cat:"AI编程",name:"TRAE",url:"https://www.trae.ai/",icon:"🛠️",desc:"自带 MCP 市场，新手配环境最省事",by:"刘小排推荐",color:"#0f9d6e"},
  {id:"l-v0",cat:"AI编程",name:"v0",url:"https://v0.app/",icon:"⚡",desc:"一句话生成界面，直接给 React 代码",by:"刘小排推荐",color:"#0f9d6e"},
  {id:"l-lovable",cat:"AI编程",name:"Lovable",url:"https://lovable.dev/",icon:"💜",desc:"从需求直出全栈应用",by:"刘小排推荐",color:"#0f9d6e"},
  {id:"l-bolt",cat:"AI编程",name:"Bolt",url:"https://bolt.new/",icon:"🔩",desc:"浏览器里开箱即用，一键部署",by:"刘小排推荐",color:"#0f9d6e"},

  /* ---------- 建站与部署 ---------- */
  {id:"l-vercel",cat:"建站部署",name:"Vercel",url:"https://vercel.com/",icon:"▲",desc:"推 GitHub 自动构建部署，Next.js 出品方",by:"刘小排推荐",color:"#111827"},
  {id:"l-netlify",cat:"建站部署",name:"Netlify",url:"https://www.netlify.com/",icon:"🌐",desc:"同类托管，免费额度够个人项目",by:"刘小排推荐",color:"#111827"},
  {id:"l-cfpages",cat:"建站部署",name:"Cloudflare Pages",url:"https://pages.cloudflare.com/",icon:"☁️",desc:"和 CDN、DNS 一起用最省心",by:"刘小排推荐",color:"#111827"},
  {id:"l-ghpages",cat:"建站部署",name:"GitHub Pages",url:"https://pages.github.com/",icon:"📄",desc:"纯静态页，零成本（本站在用的就是它）",by:"刘小排推荐",color:"#111827"},
  {id:"l-supabase",cat:"建站部署",name:"Supabase",url:"https://supabase.com/",icon:"🗄️",desc:"开源 Firebase：数据库 / 认证 / 存储一站式",by:"本站补充",color:"#111827"},

  /* ---------- 支付变现 ---------- */
  {id:"l-stripe",cat:"支付变现",name:"Stripe",url:"https://stripe.com/",icon:"💳",desc:"费率 2.9%+$0.30，税要自己报",by:"刘小排推荐",color:"#7c3aed"},
  {id:"l-lemonsqueezy",cat:"支付变现",name:"Lemon Squeezy",url:"https://www.lemonsqueezy.com/",icon:"🍋",desc:"5%+$0.50，代缴全球税，省心",by:"刘小排推荐",color:"#7c3aed"},
  {id:"l-paddle",cat:"支付变现",name:"Paddle",url:"https://www.paddle.com/",icon:"🛶",desc:"同为 MoR 模式，费率接近",by:"刘小排推荐",color:"#7c3aed"},
  {id:"l-gumroad",cat:"支付变现",name:"Gumroad",url:"https://gumroad.com/",icon:"🛒",desc:"卖数字产品最快开张",by:"刘小排推荐",color:"#7c3aed"},
  {id:"l-creem",cat:"支付变现",name:"Creem",url:"https://www.creem.io/",icon:"🧾",desc:"MoR 代缴税，中国开发者常用的收款方案",by:"本站补充",color:"#7c3aed"},

  /* ---------- 域名与主机 ---------- */
  {id:"l-namecheap",cat:"域名主机",name:"Namecheap",url:"https://www.namecheap.com/",icon:"🏷️",desc:"价格透明，免费送隐私保护",by:"刘小排推荐",color:"#0284c7"},
  {id:"l-cloudflare",cat:"域名主机",name:"Cloudflare",url:"https://www.cloudflare.com/",icon:"☁️",desc:"域名、DNS、CDN 一站式",by:"刘小排推荐",color:"#0284c7"},
  {id:"l-porkbun",cat:"域名主机",name:"Porkbun",url:"https://porkbun.com/",icon:"🐷",desc:"便宜，续费不宰人",by:"刘小排推荐",color:"#0284c7"},
  {id:"l-idsearch",cat:"域名主机",name:"Instant Domain Search",url:"https://instantdomainsearch.com/",icon:"🔎",desc:"边输入边看有哪些后缀可用",by:"刘小排推荐",color:"#0284c7"},
  {id:"l-querydomains",cat:"域名主机",name:"query.domains",url:"https://query.domains/",icon:"🔍",desc:"查相似域名和注册时间",by:"刘小排推荐",color:"#0284c7"},

  /* ---------- 数据分析 ---------- */
  {id:"l-ga",cat:"数据分析",name:"Google Analytics",url:"https://analytics.google.com/",icon:"📈",desc:"基础盘，免费",by:"刘小排推荐",color:"#d97706"},
  {id:"l-plausible",cat:"数据分析",name:"Plausible",url:"https://plausible.io/",icon:"🪶",desc:"轻量、不弹 cookie 提示",by:"刘小排推荐",color:"#d97706"},
  {id:"l-umami",cat:"数据分析",name:"Umami",url:"https://umami.is/",icon:"🍜",desc:"开源可自托管",by:"刘小排推荐",color:"#d97706"},
  {id:"l-posthog",cat:"数据分析",name:"PostHog",url:"https://posthog.com/",icon:"🦔",desc:"事件、漏斗、录屏都有",by:"刘小排推荐",color:"#d97706"},
  {id:"l-clarity",cat:"数据分析",name:"Microsoft Clarity",url:"https://clarity.microsoft.com/",icon:"🔥",desc:"免费录屏和热力图",by:"刘小排推荐",color:"#d97706"},

  /* ---------- 社区与信息源 ---------- */
  {id:"l-hn",cat:"社区信息源",name:"Hacker News",url:"https://news.ycombinator.com/",icon:"🟠",desc:"Show HN 发一次能带来一批技术用户",by:"刘小排推荐",color:"#ea580c"},
  {id:"l-ih",cat:"社区信息源",name:"Indie Hackers",url:"https://www.indiehackers.com/",icon:"🧑‍💻",desc:"独立开发者真实收入讨论",by:"刘小排推荐",color:"#ea580c"},
  {id:"l-ph",cat:"社区信息源",name:"Product Hunt",url:"https://www.producthunt.com/",icon:"🐱",desc:"新品首发，展示价值大于获客",by:"刘小排推荐",color:"#ea580c"},
  {id:"l-reddit",cat:"社区信息源",name:"Reddit",url:"https://www.reddit.com/",icon:"👽",desc:"找真实抱怨的地方",by:"刘小排推荐",color:"#ea580c"},
  {id:"l-builderpulse",cat:"社区信息源",name:"BuilderPulse",url:"https://github.com/BuilderPulse",icon:"📰",desc:"每天精选全网新产品，看别人在做什么",by:"刘小排推荐",color:"#ea580c"},
  {id:"l-levels",cat:"社区信息源",name:"Levels.io",url:"https://levels.io/",icon:"✈️",desc:"Pieter Levels 本人博客：数字游民 + build in public 一手",by:"本站补充",color:"#ea580c"},
  {id:"l-stringers",cat:"社区信息源",name:"什么值得做 stringers",url:"https://stringers.io/",icon:"💡",desc:"追踪 X 上的产品发布和爆款帖，带原文",by:"本站补充",color:"#ea580c"},
  {id:"l-aireceipts",cat:"社区信息源",name:"The AI Receipts",url:"https://theaireceipts.com/",icon:"🧾",desc:"AI 产品收入 / 黑客松榜单数据核验",by:"本站补充",color:"#ea580c"},
  {id:"l-makergain",cat:"社区信息源",name:"MakerGain",url:"https://makergain.com/",icon:"📈",desc:"追踪独立开发者动态和收入里程碑",by:"本站补充",color:"#ea580c"},
  {id:"l-doomers",cat:"社区信息源",name:"Doomers.ai Launches",url:"https://doomers.ai/launches",icon:"🚀",desc:"X 上产品发布镜像，带原文 / 日期 / 浏览量",by:"本站补充",color:"#ea580c"},
  {id:"l-geeknotes",cat:"社区信息源",name:"GeekNotes",url:"https://www.geeknotes.net/",icon:"📝",desc:"每日科技 / AI 推文速览",by:"本站补充",color:"#ea580c"},

  /* ---------- 设计素材 ---------- */
  {id:"l-figma",cat:"设计素材",name:"Figma",url:"https://www.figma.com/",icon:"🎨",desc:"界面设计和交付",by:"刘小排推荐",color:"#e11d48"},
  {id:"l-unsplash",cat:"设计素材",name:"Unsplash",url:"https://unsplash.com/",icon:"🖼️",desc:"免费高清图",by:"刘小排推荐",color:"#e11d48"},
  {id:"l-shadcn",cat:"设计素材",name:"shadcn/ui",url:"https://ui.shadcn.com/",icon:"🧱",desc:"复制即用的组件，AI 生成页面大多用这套",by:"刘小排推荐",color:"#e11d48"},
  {id:"l-alternativeto",cat:"设计素材",name:"AlternativeTo",url:"https://alternativeto.net/",icon:"🔄",desc:"找「XX 的替代品」，长尾流量入口",by:"刘小排推荐",color:"#e11d48"},

  /* ---------- 发布与增长 ---------- */
  {id:"l-betalist",cat:"发布增长",name:"BetaList",url:"https://betalist.com/",icon:"🧪",desc:"早期产品曝光目录",by:"本站补充",color:"#0891b2"},
  {id:"l-saashub",cat:"发布增长",name:"SaaSHub",url:"https://www.saashub.com/",icon:"🧰",desc:"SaaS 产品目录和对比页",by:"本站补充",color:"#0891b2"},
  {id:"l-indiehackers-tools",cat:"发布增长",name:"Open Startup List",url:"https://openstartup.dev/",icon:"💹",desc:"公开收入的创业公司列表，看真实增长曲线",by:"本站补充",color:"#0891b2"},

  /* ---------- 海外社交 / 内容 ---------- */
  {id:"l-yt",cat:"海外社交",name:"YouTube",url:"https://www.youtube.com/",icon:"▶️",desc:"全球最大视频平台，教程 / 演示 / 找灵感",by:"国外常用",color:"#ff0000"},
  {id:"l-x",cat:"海外社交",name:"X (Twitter)",url:"https://x.com/",icon:"𝕏",desc:"独立开发者动态第一现场，关注 levelsio、Marc Lou 都在这",by:"国外常用",color:"#111827"},
  {id:"l-ig",cat:"海外社交",name:"Instagram",url:"https://www.instagram.com/",icon:"📷",desc:"图片 / 短视频社交，产品展示和引流",by:"国外常用",color:"#e1306c"},
  {id:"l-fb",cat:"海外社交",name:"Facebook",url:"https://www.facebook.com/",icon:"👥",desc:"全球综合社交，社群运营",by:"国外常用",color:"#1877f2"},
  {id:"l-tiktok",cat:"海外社交",name:"TikTok",url:"https://www.tiktok.com/",icon:"🎵",desc:"短视频平台，产品病毒式传播",by:"国外常用",color:"#000000"},
  {id:"l-linkedin",cat:"海外社交",name:"LinkedIn",url:"https://www.linkedin.com/",icon:"💼",desc:"职场社交，B2B / 个人品牌",by:"国外常用",color:"#0a66c2"},
  {id:"l-threads",cat:"海外社交",name:"Threads",url:"https://www.threads.net/",icon:"🧵",desc:"Meta 出的类推特社区",by:"国外常用",color:"#111827"},
  {id:"l-medium",cat:"海外社交",name:"Medium",url:"https://medium.com/",icon:"✍️",desc:"英文长文写作平台，技术 / 创业文章",by:"国外常用",color:"#111827"},
  {id:"l-substack",cat:"海外社交",name:"Substack",url:"https://substack.com/",icon:"📰",desc:"独立 newsletter 平台，_indie 圈大量创作者在这",by:"国外常用",color:"#ff6719"},
  {id:"l-pinterest",cat:"海外社交",name:"Pinterest",url:"https://www.pinterest.com/",icon:"📌",desc:"图片收藏，设计 / 选品灵感",by:"国外常用",color:"#e60023"},
  {id:"l-discord",cat:"海外社交",name:"Discord",url:"https://discord.com/",icon:"🎧",desc:"社群聊天，很多开发者社区在这",by:"国外常用",color:"#5865f2"},
  {id:"l-telegram",cat:"海外社交",name:"Telegram",url:"https://web.telegram.org/",icon:"✈️",desc:"即时通讯，订阅频道看资讯",by:"国外常用",color:"#26a5e4"},

  /* ---------- 搜索 / 效率 ---------- */
  {id:"l-google",cat:"搜索效率",name:"Google",url:"https://www.google.com/",icon:"🔍",desc:"全球主搜索引擎",by:"国外常用",color:"#4285f4"},
  {id:"l-gmail",cat:"搜索效率",name:"Gmail",url:"https://mail.google.com/",icon:"📧",desc:"谷歌邮箱",by:"国外常用",color:"#ea4335"},
  {id:"l-gdrive",cat:"搜索效率",name:"Google Drive",url:"https://drive.google.com/",icon:"📁",desc:"谷歌云盘",by:"国外常用",color:"#34a853"},
  {id:"l-gtranslate",cat:"搜索效率",name:"Google 翻译",url:"https://translate.google.com/",icon:"🌐",desc:"看外文资料 / 页面翻译",by:"国外常用",color:"#4285f4"},
  {id:"l-gmaps",cat:"搜索效率",name:"Google Maps",url:"https://www.google.com/maps",icon:"🗺️",desc:"地图，做本地 / 出海工具会用到",by:"国外常用",color:"#34a853"},
  {id:"l-gscholar",cat:"搜索效率",name:"Google 学术",url:"https://scholar.google.com/",icon:"🎓",desc:"论文检索，做健康 / 科学类工具查资料",by:"国外常用",color:"#4285f4"},
  {id:"l-wiki",cat:"搜索效率",name:"Wikipedia",url:"https://www.wikipedia.org/",icon:"📚",desc:"百科，快速查背景知识",by:"国外常用",color:"#6b7280"},
  {id:"l-notion",cat:"搜索效率",name:"Notion",url:"https://www.notion.so/",icon:"📝",desc:"笔记 / 知识库 / 文档协作",by:"国外常用",color:"#111827"},

  /* ---------- AI 助手 ---------- */
  {id:"l-chatgpt",cat:"AI助手",name:"ChatGPT",url:"https://chatgpt.com/",icon:"🌀",desc:"OpenAI 对话助手，最常用",by:"国外常用",color:"#10a37f"},
  {id:"l-gemini",cat:"AI助手",name:"Gemini",url:"https://gemini.google.com/",icon:"♊",desc:"Google 的 AI 助手",by:"国外常用",color:"#4285f4"},
  {id:"l-perplexity",cat:"AI助手",name:"Perplexity",url:"https://www.perplexity.ai/",icon:"🔎",desc:"带出处的 AI 搜索，查资料神器",by:"国外常用",color:"#20808d"},
  {id:"l-grok",cat:"AI助手",name:"Grok",url:"https://grok.com/",icon:"⚡",desc:"xAI 的助手，接 X 实时信息",by:"国外常用",color:"#111827"},
  {id:"l-deepseek",cat:"AI助手",name:"DeepSeek",url:"https://chat.deepseek.com/",icon:"🐋",desc:"国产开源模型，编程 / 推理强",by:"国外常用",color:"#4d6bfe"},
  {id:"l-mscopilot",cat:"AI助手",name:"Microsoft Copilot",url:"https://copilot.microsoft.com/",icon:"🤝",desc:"微软 AI 助手，Edge / Office 集成",by:"国外常用",color:"#0f6cbd"},

  /* ---------- iOS 出海：路飞 7 步 SOP，按流程排序 ---------- */
  {id:"l-appfigures",cat:"iOS出海",name:"AppFigures",url:"https://appfigures.com/",icon:"📊",desc:"❶ 按收入给工具 App 排序、加筛选，从有人付钱的地方找点子",by:"路飞SOP",color:"#0f766e"},
  {id:"l-sensortower",cat:"iOS出海",name:"Sensor Tower",url:"https://sensortower.com/",icon:"📈",desc:"❶ 榜单、收入、关键词数据，验证一个品类值不值得进",by:"路飞SOP",color:"#0f766e"},
  {id:"l-appstore-scraper",cat:"iOS出海",name:"app-store-scraper",url:"https://github.com/facundoolano/app-store-scraper",icon:"📝",desc:"❷ 把 Top 20 的全部评论扒下来，交给 agent 聚类 1–2 星差评",by:"路飞SOP",color:"#0f766e"},
  {id:"l-xcodebuild-mcp",cat:"iOS出海",name:"XcodeBuildMCP",url:"https://github.com/cameroncooke/XcodeBuildMCP",icon:"🧪",desc:"❸ 让 agent 自己构建、测试、跑模拟器，不用你盯着",by:"路飞SOP",color:"#0891b2"},
  {id:"l-ios-sim-mcp",cat:"iOS出海",name:"ios-simulator-mcp",url:"https://github.com/joshuayoes/ios-simulator-mcp",icon:"📱",desc:"❸ 让 agent 像真人一样点、滑、截图，自己验收界面",by:"路飞SOP",color:"#0891b2"},
  {id:"l-foundation-models",cat:"iOS出海",name:"Apple Foundation Models",url:"https://developer.apple.com/apple-intelligence/foundation-models/",icon:"🧠",desc:"❸ 端侧 AI 推理，成本 $0——隐私类 / 离线类工具的答案",by:"路飞SOP",color:"#0891b2"},
  {id:"l-app-intents",cat:"iOS出海",name:"App Intents",url:"https://developer.apple.com/app-intents/",icon:"🗣️",desc:"❸ 把 App 接进 Siri 和其他 agent，喊一句话就能调用",by:"路飞SOP",color:"#0891b2"},
  {id:"l-maestro",cat:"iOS出海",name:"Maestro",url:"https://www.maestro.dev/",icon:"🧭",desc:"❹ 把差评里的流程做成自动化测试，每次构建全尺寸跑一遍",by:"路飞SOP",color:"#d97706"},
  {id:"l-sentry",cat:"iOS出海",name:"Sentry",url:"https://sentry.io/",icon:"🚨",desc:"❹ 抓崩溃和报错，上线后第一时间知道哪里炸了",by:"路飞SOP",color:"#d97706"},
  {id:"l-telemetrydeck",cat:"iOS出海",name:"TelemetryDeck",url:"https://telemetrydeck.com/",icon:"📡",desc:"❹ 隐私优先的数据分析，不碰用户个人信息",by:"路飞SOP",color:"#d97706"},
  {id:"l-testflight",cat:"iOS出海",name:"TestFlight",url:"https://developer.apple.com/testflight/",icon:"🛫",desc:"❹ 上线前发给 Reddit 那 20 条帖子里的真实用户试用",by:"路飞SOP",color:"#d97706"},
  {id:"l-revenuecat",cat:"iOS出海",name:"RevenueCat",url:"https://www.revenuecat.com/",icon:"💰",desc:"❺ 订阅 + MRR 管理，一人公司看收入就靠它",by:"路飞SOP",color:"#7c3aed"},
  {id:"l-superwall",cat:"iOS出海",name:"Superwall",url:"https://superwall.com/",icon:"🧱",desc:"❺ 不发新版本就能 A/B 测付费墙和定价",by:"路飞SOP",color:"#7c3aed"},
  {id:"l-fastlane",cat:"iOS出海",name:"fastlane",url:"https://fastlane.tools/",icon:"🏎️",desc:"❻ snapshot + frameit 自动重生成全部商店截图并做 ASO 测试",by:"路飞SOP",color:"#7c3aed"},
  {id:"l-apify",cat:"iOS出海",name:"Apify",url:"https://apify.com/",icon:"🕷️",desc:"❼ TikTok 爬虫每周拉该领域 top 100 钩子，建钩子库",by:"路飞SOP",color:"#dc2626"},
  {id:"l-arcads",cat:"iOS出海",name:"Arcads",url:"https://arcads.ai/",icon:"🎬",desc:"❼ AI UGC：一个爆款视频批量做 50 个版本",by:"路飞SOP",color:"#dc2626"},
  {id:"l-heygen",cat:"iOS出海",name:"HeyGen",url:"https://www.heygen.com/",icon:"🧑‍🎤",desc:"❼ AI 数字人口播，不出镜也能批量产短视频",by:"路飞SOP",color:"#dc2626"},
  {id:"l-postiz",cat:"iOS出海",name:"Postiz",url:"https://postiz.com/",icon:"📅",desc:"❼ 一处排期，同步发 TikTok、Reels、Shorts",by:"路飞SOP",color:"#dc2626"},
  {id:"l-appsflyer",cat:"iOS出海",name:"AppsFlyer",url:"https://www.appsflyer.com/",icon:"🎯",desc:"❼ 归因：追到哪条视频、哪个创作者、哪条广告真变成收入",by:"路飞SOP",color:"#dc2626"},
  {id:"l-apple-search-ads",cat:"iOS出海",name:"Apple Search Ads",url:"https://searchads.apple.com/",icon:"🔎",desc:"❼ 竞价竞品品牌词，截流正在搜对手的人",by:"路飞SOP",color:"#dc2626"}
];
