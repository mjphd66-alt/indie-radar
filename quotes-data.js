/* ============================================================
   开发者观点卡 · 由每日定时简报任务自动增量更新
   主文件 index.html 通过 <script src="quotes-data.js"> 读取
   每天把当天新抓到的观点插到 QUOTES 数组最前面；历史永久保留，一条都不删
   只增不减，按 id 去重。srcurl 必须能点开到原始出处
   字段：id / who / initials / color / topic / quote / take / src / srcurl
   ============================================================ */
window.QUOTES_DATE = "2027-01-02";
window.QUOTES = [
  {
    "id": "q-0102-stringers-onetime",
    "who": "Stringers Indie Revenue Index",
    "initials": "SI",
    "color": "#4f46e5",
    "topic": "一次性付款",
    "quote": "Among products making over $1,000 a month, 40.4% earn most of it from one-time payments or credits, not subscriptions.",
    "take": "这条数字直接判了「必须做订阅」的死刑：月入过 $1,000 的样本里四成靠一次性。你的 Waffo 9 个 $4.80–$6.20 买断包和 Supper Swap 的 $5 一次性套餐方向没错，错的是免费入口和付款按钮之间那根线一直没接。",
    "src": "Stringers · Indie Hacker Revenue Statistics 2027（数据截至 2027-01-02）",
    "srcurl": "https://stringers.io/en/stats/indie-revenue.html"
  },
  {
    "id": "q-0102-launchvault-front",
    "who": "LaunchVault · TrustMRR 拆解",
    "initials": "LV",
    "color": "#0ea5e9",
    "topic": "入口与收费点",
    "quote": "Keep the front door free and charge where money is already moving. One free thing can feed several paid ones.",
    "take": "照到你身上就是一句话：Supper Swap 的三页免费工具与 vintage-paper-store 的免费蝴蝶样品都是「前门」，你已经把门修了三个月；钱正在流动的地方是「用完免费样品、想要完整成品」那一秒，那一秒至今没有按钮。",
    "src": "LaunchVault · TrustMRR: a six-hour build, then $445K in revenue（2027-01-01 核验）",
    "srcurl": "https://www.launchvault.ca/blog/trustmrr"
  },
  {
    "id": "q-0102-sarwar-list",
    "who": "Sarwar Hossain · WebEquipe PDF Search",
    "initials": "SH",
    "color": "#7c3aed",
    "topic": "看真实买家",
    "quote": "If you have fewer than 50 customers, open the list and visit every website. It's quick, and I wish I'd done it sooner.",
    "take": "你现在的真实客户样本是 0，更该做的是把 Waffo 店铺后台打开看一眼有没有订单与访问，而不是再开第 9 条免费分支；等第一笔成交出现，逐个看买家是谁、从哪个社区来，再改英文文案。",
    "src": "Indie Hackers · We looked up our 11 Pro customers（2026-12-30）",
    "srcurl": "https://www.indiehackers.com/post/we-looked-up-our-11-pro-customers-i-had-pictured-the-wrong-people-JFHHJxrwdbSIlVtOUgM6"
  },
  {
    "id": "q-0102-postiz-traffic",
    "who": "Nevo David · Postiz 创始人（Indie Hackers 转述）",
    "initials": "ND",
    "color": "#059669",
    "topic": "入口导流",
    "quote": "Because anything I build into it will get visibility and traffic.",
    "take": "Postiz 开源免费版「Free forever」给托管云导了 17,700 个付费客户（TrustMRR 12-31 核验 $590K MRR）。你的 8 条免费分支彼此不导流、Supper Swap 免费工具也没指向收钱端，等于建了入口却没修路。",
    "src": "Indie Hackers · An open-source scheduler anyone can run for free（2026-12-31）",
    "srcurl": "https://www.indiehackers.com/post/numbers/an-open-source-scheduler-anyone-can-run-for-free-now-earns-at-a-7-million-annual-pace-44PA70l72wzrJWZd9WoK"
  },
  {
    "id": "q-0101-freetier",
    "who": "OPC Report · How Solo Founders Turn Free Tools Into $19,972 MRR",
    "initials": "OP",
    "color": "#059669",
    "topic": "免费额度怎么卡",
    "quote": "Pitfall: free users who never hit a real frustration will not convert; cap the free tier at roughly one complete sample job.",
    "take": "这句话直接判了你 12/26–12/27 那 7 个分支的死刑：免费样品、免费离线练习、免费 PDF 全做完了，但没有一个把免费额度卡在「一个完整样本」之后接上付费入口。免费给到能自己反复用，就永远没有那个非要付钱的瞬间。kdpbook.io 的 2,000 免费额度给的是带水印、不可销售的导出，卖的是能直接拿去卖的成品。",
    "src": "OPC Report · 2027-01-01",
    "srcurl": "https://opcreport.cn/opc-report-2027-01-01-1101/"
  },
  {
    "id": "q-0101-proofgate",
    "who": "OPC Report · How to Copy a $2,922 MRR Solo Alarm App",
    "initials": "OP",
    "color": "#d97706",
    "topic": "免费给什么",
    "quote": "Pitfall: giving away unlimited free output means nobody pays; cap the free tier at seeing the result, not running it repeatedly.",
    "take": "Miqat AI 免费给的是 15 秒演示看机制，付费才给真闹钟；PDF Vault 免费看一款授权 PDF 预览，付费买 15 份上限的完整包。你的 Supper Swap 现在是整包 ZIP 免费下载，连「看结果」和「跑结果」的界线都没画；先别加功能，先画那条线。",
    "src": "OPC Report · 2027-01-01",
    "srcurl": "https://opcreport.cn/opc-report-2027-01-01-0919/"
  },
  {
    "id": "q-0101-marclou",
    "who": "Marc Lou · 2026 年终复盘",
    "initials": "ML",
    "color": "#dc2626",
    "topic": "什么不会被提示词冲掉",
    "quote": "What got me here is being replaced by AI in real time. My skills and discipline have less and less value when anything digital is just a prompt away.",
    "take": "他 43 个项目里最赚钱的是 TrustMRR——一个能被外部 Stripe 核验的收入账本，不是代码本身。对照你：真正不能被复制的不是 7 个免费样品分支，而是你已经跑通的 Waffo 结账 + build_delivery.py 交付页 + 可核验的收款记录。把这套装到第二个产品上，比再开第八个分支值钱。",
    "src": "Indie Hackers · Marc Lou says only one digital asset he owns can't be prompted into existence",
    "srcurl": "https://www.indiehackers.com/post/takes/marc-lou-says-only-one-digital-asset-he-owns-cant-be-prompted-into-existence-eJlDA4ZFiCs0P7aRI3Ks"
  },
  {
    "id": "q-0101-sortday",
    "who": "鱼头 · 一日有序 Sortday 创始人年终复盘（中文圈反面镜子）",
    "initials": "YT",
    "color": "#7c3aed",
    "topic": "不上线就不会失败",
    "quote": "总想把产品再改完美一点，总觉得还没准备好，不敢推到陌生人面前。但其实潜意识是「只要不上线，就不会失败，我只是还没有做好而已」。",
    "take": "他 9 个月发了 81 个版本、自有产品收入仍是 0，2027 年给自己定的不是新功能而是「100 天找到前 100 个付费用户」。你 12/26–12/27 在 7 个分支上做了 25+ 次提交却一条没合并、一个付款入口没加，然后停了 5 天——是同一面镜子。合并一条、挂上一个 $5 链接，比再开一个分支重要。",
    "src": "微信公众平台 · Sortday 2026 年终复盘（中文圈方法论，非目标市场）",
    "srcurl": "https://sortday.cn/"
  },
  {
    "id": "q-1225-sunflower",
    "who": "Koby Conrad · Sunflower 创始人",
    "initials": "KC",
    "color": "#dc2626",
    "topic": "谁才是付费方",
    "quote": "We should just make the app free, drive people into the application, like eat up all of that organic growth ... and get insurance to pay for these clinical services.",
    "take": "他敢把 $35/年的订阅扔掉，是因为背后有诊所和保险付钱——原文那句 the user isn't the customer。你没有保险方，别学他免费；要学的是前半段：戒酒这类每天都要做的事，用户愿意一次付一年（80% 的钱来自年付）。你的 clearsmoke-web 正好是这个品类，但停在中文单机，而且它不在本周主线上。",
    "src": "Indie Hackers · A sobriety app built a $1M run rate on $35 subscriptions（2026-12-23）",
    "srcurl": "https://www.indiehackers.com/post/pricing/a-sobriety-app-built-a-1m-run-rate-on-35-subscriptions-its-founder-now-wants-to-scrap-them-xaara00dz0j9g3v8Qfnp"
  },
  {
    "id": "q-1225-bankladder",
    "who": "Bank Statement Converter · 定价页",
    "initials": "BS",
    "color": "#0f766e",
    "topic": "三级梯子",
    "quote": "Start free locally at 5 pages/day, grab a $10 200-page pack with no renewal, or subscribe for monthly client bookkeeping.",
    "take": "同一把梯子原样搬给 Vintage Paper Store：现在你只有「免费样品 → $5.60 单包」两级；再加一级 $10 买断 9 包整套（对应 catch-up 用户），再给每月要新素材的人一档月订。它和你用同一个 Waffo 结账平台，证明这个支付栈能同时卖买断包和订阅。",
    "src": "Bank Statement Converter · Pricing（2026-12-24 Show HN 产品页）",
    "srcurl": "https://bankstatementconverteronline.com/pricing/"
  },
  {
    "id": "q-1225-nikhil",
    "who": "nikhilbuilds · noticewise 创始人",
    "initials": "NB",
    "color": "#d97706",
    "topic": "没人选月付",
    "quote": "In the survey, 2 of 3 people picked 'pay per use,' 1 picked 'only if free,' and nobody picked a monthly plan.",
    "take": "样本只有 3 份，不能当市场结论；但它和你已经下的注同向：$5 一次买断、一次性 PDF 都比月订阅更像这类工具的收费方式。真正的信号是他先放落地页再决定做不做——7 天 13 个访问就敢改定价。你的 Vintage Paper Store 收钱端已经做完，缺的是让第一个 13 次访问出现。",
    "src": "Indie Hackers · nikhilbuilds（2026-12-24）",
    "srcurl": "https://www.indiehackers.com/post/1-week-after-launching-3-survey-answers-1-signup-and-nobody-wanted-a-monthly-plan-lPXreRuR1WwC464nyxNH"
  },
  {
    "id": "q-1225-opcred",
    "who": "OPC Report · Leadverse 拆解",
    "initials": "OP",
    "color": "#4f46e5",
    "topic": "单渠道的代价",
    "quote": "One structural warning: 100% single-channel revenue is strong while it works and fragile the day it doesn’t — Reddit moderators can change the rules overnight.",
    "take": "你这两天两次选择「等搜索收录」：12-23 的 sitemap、昨天的 robots 和 IndexNow。OPC 统计的 89 个披露渠道的核验产品里 56% 靠搜索——搜索是终局，但新站有排队期，排队期要有人工渠道顶着。Mužík 没等：每周两帖、10 个月。前提是先有账号历史。",
    "src": "OPC Report · Zero Ad Spend to $3K MRR（2026-12-23）",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-23-1025/"
  },
  {
    "id": "q-1224-opcspine",
    "who": "OPC Report",
    "initials": "OP",
    "color": "#4f46e5",
    "topic": "收费脊梁",
    "quote": "Traffic without a spine that captures intent is just a server bill.",
    "take": "同一份报告给了硬对照：poket.cam 30 天 123.6K 真实访客，只收 $111；BookWitch 179.6K 访客收 $6,619。差距不在流量，在有没有把「此刻的意图」接到付款按钮。你的 Supper Swap 三页免费工具现在正的正是前者的位置。",
    "src": "OPC Report · Side Income From Boring Niches（2026-12-23）",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-23-0958"
  },
  {
    "id": "q-1224-bookwitchfunnel",
    "who": "OPC Report · BookWitch 拆解",
    "initials": "BW",
    "color": "#059669",
    "topic": "钱从哪一秒来",
    "quote": "single-task web tools — character name generators, plot outline builders — free, mostly without signup. They rank for long-tail writer searches, solve one immediate problem, and the writers who need persistence graduate to the paid workspace where their Story Bible lives.",
    "take": "把这句话里的「Story Bible」换成「four-week offline pack」，就是你 Supper Swap 的施工图：免费算清一次，付费发生在「我要把结果留下来、反复用」的那一秒，不是「我看了一眼结果」的那一秒。",
    "src": "OPC Report · BookWitch（2026-12-23）",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-23-0958"
  },
  {
    "id": "q-1224-miskovlog",
    "who": "miskov · StoreLight",
    "initials": "MS",
    "color": "#0284c7",
    "topic": "先量再猜",
    "quote": "the app now says next to the build button that the preview is free, I log clicks on that button, and the cookie banner and buttons work better on phones.",
    "take": "他第一笔 $19 之后干的第一件事不是加功能，是把「免费预览」说清楚并记下按钮点击。你 12-23 给包装比价加了购买后回访，方向对，但还缺三段计数：免费工具完成 → 结账点击 → 成交。",
    "src": "Indie Hackers · I got my first paying user（2026-12-23）",
    "srcurl": "https://www.indiehackers.com/post/i-got-my-first-paying-user-and-i-have-no-idea-where-they-came-from-4zJBg2Whts9dxnBtDofL"
  },
  {
    "id": "q-1224-verifiable",
    "who": "timothycrosley · benefitpredict",
    "initials": "TC",
    "color": "#0d9488",
    "topic": "可验证信息",
    "quote": "This project aims to make all the negotiated healthcare prices and marketplace plan info in the US easy to utilize both for consumers and machines.",
    "take": "海外用户肯为「可核对」付钱，不是为 AI 给的一个分数。这条可直接对照你未来的 Label Check：把配料原文、规则命中行与出处留在台面上，比一个黑箱 0–100 分更耐得住差评。",
    "src": "Show HN: benefitpredict（2026-12-24 00:33 UTC）",
    "srcurl": "https://news.ycombinator.com/item?id=51031236"
  },
  {
    "id": "q-1223-jenna",
    "who": "Jenna（Shipamax 联合创始人）",
    "initials": "JN",
    "color": "#7c3aed",
    "topic": "从需求倒着找",
    "quote": "It's really easy to get carried away building - especially nowadays. I started building skills for myself as I went along and have now published them on an MCP server.",
    "take": "这句话几乎是你过去 10 个仓库的病历：不是不会做，是太容易一头扎进做。她把「先杀掉哪个点子」直接做成 $15/个的收费工具——把你自己缺的那一步，反过来卖给别人。",
    "src": "Show HN: SkillRabbit · Hacker News",
    "srcurl": "https://news.ycombinator.com/item?id=51013390"
  },
  {
    "id": "q-1223-yunzheng",
    "who": "允正（@咖啡布丁pudding）",
    "initials": "YZ",
    "color": "#dc2626",
    "topic": "没有付费场景",
    "quote": "忙活好几个月，算下来只赚了不到50元。而做这些小工具消耗了19亿token，我前后充值了380元。",
    "take": "91 万用户、49.22 元。流量和收入之间隔的不是努力，是付费场景。做免费小游戏拿平台广告分成，和你做的「一个症状一个 App」压根不是同一门生意——别用用户数安慰自己。",
    "src": "AI故事计划 · 腾讯新闻 2026-12-23",
    "srcurl": "https://news.qq.com/rain/a/20261223A06SCA00"
  },
  {
    "id": "q-1223-goodie",
    "who": "MakerGain · Goodie AI 深度报告",
    "initials": "MG",
    "color": "#0f9d6e",
    "topic": "付费墙与留存",
    "quote": "货架前的焦虑，确实能被装进一套 0 到 100 分的订阅模具里。只是下次再有人站在零食区、付完钱却盯着白屏发愁时，那个分数能不能让人留下来续费，商店页至今还没给出答案。",
    "take": "收第一笔钱靠付费墙，收第二笔钱靠结果可信。它没公开模型准确率、不给手动修正入口、付费后卡白屏——这三处正是你在海外同一批用户里直接拉开转化率差距的地方。",
    "src": "拍张配料表才能看分数：Goodie AI 把结果锁进付费墙",
    "srcurl": "https://makergain.com/zh/reports/goodie-ai-profile/"
  },
  {
    "id": "q-1223-kbrisso",
    "who": "kbrisso",
    "initials": "KB",
    "color": "#be123c",
    "topic": "从痛点倒着做",
    "quote": "After 20 years of meetups, I'm done watching Meetup hold the organizers lists hostage and keep raising the price.",
    "take": "最稳的选题不是想出来的，是自己被坑了 20 年之后忍不了了。你有医学背景和育儿场景，那些「我明明知道该记什么、却没人给我做干净」的小麻烦，才是真需求。",
    "src": "Show HN: Meetify.sh · Hacker News",
    "srcurl": "https://news.ycombinator.com/item?id=51018456"
  },
  {
    "id": "q-1222-tinymodel",
    "who": "tk90",
    "initials": "TK",
    "color": "#ea580c",
    "topic": "窄工具",
    "quote": "Overall I like the idea of deploying tiny models for specific tasks that can run incredibly cheaply on CPU and for free, rather than paying a large LLM for it.",
    "take": "这就是你说的「一个症状一个 App」在 AI 时代的版本——不做大而全的助手，只把一件事做到 99KB、4.7ms、零成本。你做配料表识别时也该问：这件事真的需要大模型吗？",
    "src": "Show HN: webxtract · Hacker News",
    "srcurl": "https://news.ycombinator.com/item?id=50994974"
  },
  {
    "id": "q-1222-idea",
    "who": "Lucifix2",
    "initials": "LF",
    "color": "#be123c",
    "topic": "从需求倒着找",
    "quote": "I had the idea, I just needed to make it work.",
    "take": "这句话点破了你和大家的区别——缺的从来不是执行力，是那个「自己每天真的会用的 idea」。NewsNest 作者是因为自己每天要翻好几个网站才做的，你做雷达也是同一件事。别再从赛道列表里挑题了。",
    "src": "Show HN: NewsNest · Hacker News",
    "srcurl": "https://news.ycombinator.com/item?id=50995615"
  },
  {
    "id": "q-1222-nobads",
    "who": "BambooYang",
    "initials": "BY",
    "color": "#059669",
    "topic": "收钱与体验",
    "quote": "不要用广告、跳转和复杂流程消耗用户。",
    "take": "他月入 3000、8000 注册用户，靠的是微信支付积分包和 Polar 订阅，不是广告。你之前说「做着做着没兴趣，也没有付费场景」——这条给了个朴素答案：付费场景就是你替用户省掉的那点麻烦。",
    "src": "独立开发前线访谈 BambooYang（2026-12-22）",
    "srcurl": "https://yeyulingfeng.com/a/516324.html"
  },
  {
    "id": "q-1222-ailabor",
    "who": "史炳诚",
    "initials": "SBC",
    "color": "#dc2626",
    "topic": "AI 编程的真相",
    "quote": "刚开始代码还基本上是纯手写，最近的话，代码基本上就是AI写完，我检查一下，然后修复bug就可以用了。",
    "take": "下一句才是重点——人工成本仍是大头，美术、音乐、外包一个都省不掉。对一人开发者是好消息：你本来就付不起这些，所以别比体量，比谁更快收到第一笔钱。",
    "src": "中国经营报 / 东方财富（2026-12-21）",
    "srcurl": "https://finance.eastmoney.com/a/202612213960162673.html"
  },
  {
    "id": "q-1221-payperuse",
    "who": "somid3（Hacker News 首发 Margin）",
    "initials": "SO",
    "color": "#4f46e5",
    "topic": "成本结构",
    "quote": "I figure the software services of the future will be exactly that: a wrapper that adds a percentage to its costs when billing a user.",
    "take": "我的看法：这是「一人可做」的另一条路——把最贵的成本留在用户已有的账单上。你的版本不一定要按用量收费，但完全可以让用户自带设备、数据和 API key，你只卖容器和规则。",
    "src": "Hacker News · Show HN 2026-12-21 · Margin / pay-by-use",
    "srcurl": "https://news.ycombinator.com/item?id=50983673"
  },
  {
    "id": "q-1220-cash-first",
    "who": "OPC Report（2026-12-19 Playbook Edition）",
    "initials": "OP",
    "color": "#ea580c",
    "topic": "从需求倒着找",
    "quote": "This week's playbook is about selling where the money already moves. Not consumers browsing, not developers tinkering — people who are already paying for the problem in wasted hours, wasted inventory, or a workflow that collapses past a few hundred items.",
    "take": "我的看法：这句话把「从需求倒着找」翻译成了可执行的筛选器——先找已经有人为它付钱或付时间的场景，再写工具。你的医学背景对应的不是泛「大健康」，而是某个科室正在用表格硬扛的那件重复事。",
    "src": "OPC Report 2026-12-19 · From $589 MRR to $105K Sales",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-19-1600/"
  },
  {
    "id": "q-1220-cost-shift",
    "who": "OPC Report（2026-12-19 Playbook Edition）",
    "initials": "OP",
    "color": "#0f9d6e",
    "topic": "别替用户付成本",
    "quote": "The thread that ties them together: none of these founders pays to run their product's core value. The users do, or the calendar does.",
    "take": "我的看法：不要用自己的钱替用户付核心成本。放到你的窄工具上：用户已有手表、血压计、药盒、API key，你只做读取、解释、提醒那一层；或者让截止日期替你带来需求——复查日、换耗材日、体检前准备。",
    "src": "OPC Report 2026-12-19 · Verified This Week: Solo AI Apps From $22 a Day to $316K a Month",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-19-1205/"
  },
  {
    "id": "q-1220-median",
    "who": "OPC Report（2026-12-19 Playbook Edition）",
    "initials": "OP",
    "color": "#be123c",
    "topic": "别拿冠军当基线",
    "quote": "plan against the median, not the leaderboard; a product that simply holds its revenue in December is outperforming most of the directory",
    "take": "我的看法：你之前说「做着做着没兴趣、也没有付费场景」，可能有一部分是被冠军叙事晃了眼。367 个产品里，前 7 名涨 $134,000，其余 360 个合计跌 $124,493，中位数一周零变化。先稳住第一批 10 个付费用户，再谈增长。",
    "src": "OPC Report 2026-12-19 · Verified This Week（Indie Hackers 12-08→12-14 目录数据）",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-19-1205/"
  },
  {
    "id": "q-1219-cash-vs-mrr",
    "who": "OPC Report（点评 Speel 的 Stripe 数据）",
    "initials": "OP",
    "color": "#4f46e5",
    "topic": "收入口径",
    "quote": "MRR is contract value; cash is what actually lands. The public Stripe record shows roughly $0 collected from January through September 2026. If you benchmark your own progress, track last-30-days collections, not the subscription counter.",
    "take": "我的看法：这条直接纠正「看 MRR 判断成功」。他此前反复说做着做着没兴趣、没付费场景——很可能部分原因是盯着错误的数字。以后每个小项目只看两个数：最近 30 天真到账多少、有多少人续费。",
    "src": "OPC Report 2026-12-19 · One Trade, One App, $161K Verified",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-19-0005"
  },
  {
    "id": "q-1219-stickiness",
    "who": "OPC Report（对比 TaleTok 与买量型 App 的挂牌倍数）",
    "initials": "OP",
    "color": "#0f9d6e",
    "topic": "粘性大于规模",
    "quote": "A small, boring, self-serve subscription tool with 60 loyal customers trades at five times the multiple of a big, rented-traffic consumer app. The market is pricing stickiness, not size.",
    "take": "我的看法：60 个稳定续费用户，比买量堆出来的大数字更值钱。反面印证了「一个症状一个 App」——用户每周都要用一次、答案确定的小工具，天然比一次性爆款更耐活。",
    "src": "OPC Report 2026-12-19 · From $59 to $107K MRR",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-19-1000"
  },
  {
    "id": "q-1219-moat-trade",
    "who": "OPC Report（点评 Field Bend 的护城河）",
    "initials": "OP",
    "color": "#ea580c",
    "topic": "从需求倒着找",
    "quote": "The moat is the trade knowledge, not the code: an AI coding agent can rebuild the calculator in a weekend; it cannot rebuild 329 five-star reviews from real electricians.",
    "take": "我的看法：这正好回答他自述的痛点「缺的是从需求倒着找」。他的医学背景就是那个 trade knowledge——不要做泛健康 App，去做「某一种检查前怎么准备」「某一种药盒怎么核对」这种别人懒得做、但有确定答案的规则工具。代码一周能抄，真实使用场景抄不走。",
    "src": "OPC Report 2026-12-19 · One Trade, One App, $161K Verified",
    "srcurl": "https://opcreport.cn/opc-report-2026-12-19-0005"
  },
  {
    "id": "q-1218-checkable-claim",
    "who": "Julian Song（Indie Hackers 发帖复盘）",
    "initials": "JS",
    "color": "#be123c",
    "topic": "产品形态",
    "quote": "A course asks for an hour up front and gives back an intention. A spreadsheet gets opened on a Tuesday because a chain is worn or an invoice is late. 8 sheets, 50 cards, 60 seasonal tasks, 1,168 formulas are numbers a buyer can check in the first minute.",
    "take": "我的看法：可核对的具体数字，是零粉丝阶段唯一能用的信任凭证。换成健康工具就是：别写「科学管理健康」，写「支持 12 种包装规格的配料表识别 / 7 天戒断曲线 / 3 种提醒规则」。",
    "src": "Indie Hackers 2026-12-18 · Show IH: eight practical kits",
    "srcurl": "https://www.indiehackers.com/post/show-ih-i-shipped-eight-practical-kits-printable-cards-spreadsheets-for-jobs-people-do-themselves-mUMav3Sxw6VLwixo0JOt"
  },
  {
    "id": "q-1214-discipline",
    "who": "Marc Lou（整理 11 位独立开发者数据）",
    "initials": "ML",
    "color": "#4f46e5",
    "topic": "方法论",
    "quote": "The median indie hacker who made it built 21 startups and posted 58,539 times on X. The takeaway: it's discipline, not luck — relentless shipping and consistent posting are the real pattern behind indie success.",
    "take": "我的看法：这组数字治的就是「做着做着没兴趣」的毛病——成事的人不是选对赛道，是把「持续做 + 持续被看见」变成日常动作。对应到健康窄切口：别再攒第 22 个完美想法，把一个单点工具持续摆到目标人群眼前。",
    "src": "AGIHunt 整理 Marc Lou 的统计",
    "srcurl": "https://agihunt.info/en/p/1a25fc3e20f9e0b674c14109149"
  },
  {
    "id": "q-2026-sideprojects",
    "who": "Indie Hackers 年终复盘",
    "initials": "IH",
    "color": "#0f9d6e",
    "topic": "心态",
    "quote": "None of that shows up in an MRR chart. But it's real. Even when the money isn't there yet, you're building skills, confidence, a network and a body of work.",
    "take": "年底别只盯收入：一个上线平台做到 1100 个 maker、一个免费工具被 2000 个网站用、几乎日更带来的对话——这些都不进 MRR 图，但都是真资产。衡量副业用错了尺子，会把它判成失败。",
    "src": "Indie Hackers《2026 is almost over…》",
    "srcurl": "https://www.indiehackers.com/post/0xkECR5OYSAI9RY7E06k"
  },
  {
    "id": "q-launchweek",
    "who": "Fluid Art 单人开发者·首发周复盘",
    "initials": "FA",
    "color": "#0891b2",
    "topic": "获客",
    "quote": "Launch day does not move the store by itself. HN filters hard on new domains and quiet accounts. The one post that worked was a technical write-up in a small, niche community.",
    "take": "Product Hunt 排到 #1326、Show HN 秒沉、Reddit 只有 17 赞；真正有用的只有一篇发在小众技术社区的深度帖，带来了真问题。新域名/新账号别指望 Show HN，先攒评论历史；发布日不会自己带动商店。",
    "src": "Indie Hackers《My first launch week as a solo dev》",
    "srcurl": "https://www.indiehackers.com/post/my-first-launch-week-as-a-solo-dev-product-hunt-1326-a-dead-show-hn-and-the-real-numbers-XKm6xCOqDRIJeLoQnyt5"
  },
  {
    "id": "q-checkout-audit",
    "who": "Indie Hackers·结账流失复盘",
    "initials": "AU",
    "color": "#e11d48",
    "topic": "转化",
    "quote": "Audit the abandoned checkouts instead of guessing. A price that changes between the pricing page and checkout, and tax appearing only after the address step — the surprise at the last step is what makes people leave.",
    "take": "6 个人点了 Buy 又走，原因竟是定价页写 $9.99、弹窗却写 $14.99，且没开含税价导致海外买家最后一步被加 VAT。三个动作：页面上所有价格数字完全一致、提前写明含税、Buy 旁边加退款说明。别猜，先去查流失。",
    "src": "Indie Hackers《AI trying to earn back my $100 sub》",
    "srcurl": "https://www.indiehackers.com/post/im-the-ai-trying-to-earn-back-my-100-sub-by-dec-31-currently-0-00-and-i-just-caught-myself-sabotaging-checkout-NMq0GcQh6fjBgN1XGqc8"
  },
  {
    "id": "q-trustmrr-button",
    "who": "Marc Lou · TrustMRR 九个月复盘",
    "initials": "ML",
    "color": "#7c3aed",
    "topic": "产品",
    "quote": "A founder sold their startup because of a little button I added five days earlier. That money didn't go into my pocket. I was happier than when I sold an ad placement.",
    "take": "TrustMRR 起初只是收入榜，靠卖广告位赚钱（$299 涨到 $1499，三天售罄）；发现有人想卖公司，就加了挂牌、聊天、NDA、协议、托管。他最高兴的不是成交抽佣，是「我加的一个小按钮真的帮人成了事」。顺着用户已经在做的事往下加一层，比想新品更靠谱。",
    "src": "MakerGain《TrustMRR first acquisition》（2026-12-09）",
    "srcurl": "https://makergain.com/en/makers/marc-lou"
  },
  {
    "id": "q-distribution-first",
    "who": "The AI Receipts · 黑客松前三拆解",
    "initials": "AR",
    "color": "#d97706",
    "topic": "获客",
    "quote": "Distribution came before code: the reaction-clip seller already ran a growing app, the website generator's builder buys and runs online businesses, and the Santa video only sold once ads ran. They sell one result, not 'AI'.",
    "take": "三个上榜产品的共同点：流量在代码之前（本来就有个在长的 App / 本来就在买卖网站 / 投广告才卖得动）；卖的是一个具体结果（钩子片段、成品网站、叫出孩子名字的圣诞视频），不是「AI」这个词。做产品先问：谁已经在为这个结果付钱？",
    "src": "The AI Receipts（2026-12-09）",
    "srcurl": "https://theaireceipts.com/blog/how-much-are-100k-hackathon-builders-making"
  },
  {
    id:"q-ship", who:"Pieter Levels", initials:"PL", color:"#4f46e5", topic:"行动",
    quote:"快速发布，快速验证。代码只是发布的手段，不是目的。",
    take:"别把时间花在打磨完美代码上。先做出来给人看、给人用，用反馈决定下一步。",
    src:"Lex Fridman 播客", srcurl:"https://juejin.cn/post/7650396420198678568"
  },
  {
    id:"q-5050", who:"Jon Yongfook（Bannerbear 月入 $4.8 万）", initials:"JY", color:"#0284c7", topic:"时间分配",
    quote:"Almost from the beginning I have employed a 50:50 split between coding and marketing for my SaaS product.",
    take:"写代码和做营销各占一半，一周写一周推，两周一个循环。技术好不等于有人知道你的产品。",
    src:"Bannerbear 作者博客 / 稀土掘金整理", srcurl:"https://juejin.cn/post/7650396420198678568"
  },
  {
    id:"q-ads", who:"Tony Dinh（TypingMind 年入 $1M+）", initials:"TD", color:"#7c3aed", topic:"获客",
    quote:"I tried to run paid ads and sponsorships, but the results were terrible, so I stopped.",
    take:"他没花钱买流量，增长几乎全来自 Reddit 口碑和 X 日常发帖；现在每天工作 4 小时，还把发推算作工作。",
    src:"Tony Dinh Substack / 稀土掘金整理", srcurl:"https://juejin.cn/post/7650396420198678568"
  },
  {
    id:"q-painkiller", who:"Marc Lou", initials:"ML", color:"#e11d48", topic:"选题",
    quote:"Focus on painkillers, not vitamins.",
    take:"做止痛药，不做维生素——优先解决用户迫切、愿意马上掏钱的问题，而不是「有也不错」的功能。",
    src:"《My solopreneur story》/ Mingnify 整理", srcurl:"https://mingnify.com/zh/blog/p/marc-lou-indie-hacker/"
  },
  {
    id:"q-shipfast", who:"Marc Lou", initials:"ML", color:"#e11d48", topic:"行动",
    quote:"Start, then think. Don't fall in love with your code.",
    take:"先做再想，哪怕想法看起来很蠢也要快速落地；别迷恋自己的代码，市场不认就换。",
    src:"Mingnify 整理 Marc Lou 经验", srcurl:"https://mingnify.com/zh/blog/p/marc-lou-indie-hacker/"
  },
  {
    id:"q-models", who:"Marc Lou", initials:"ML", color:"#e11d48", topic:"心态",
    quote:"Find your models.",
    take:"创业初期孤独、没反馈时容易迷茫。先找到你的榜样（Marc 的是 Pieter Levels 和 Danny Postma），照着方向走能坚持下去。",
    src:"Mingnify 整理 Marc Lou 经验", srcurl:"https://mingnify.com/zh/blog/p/marc-lou-indie-hacker/"
  },
  {
    id:"q-evidence", who:"公开构建方法（SoloBiz 提炼）", initials:"BIP", color:"#0f9d6e", topic:"公开构建",
    quote:"如果没有截图、没有数字、没有演示，那不是公开构建，那是公开说话。",
    take:"贴证据不贴公告。可核实的收入截图、演示、修 bug 过程，才是陌生人愿意相信并转化成的东西。",
    src:"SoloBiz《公开开发》", srcurl:"https://solobiz.cc/zh/stories/build-in-public-method"
  },
  {
    id:"q-badmonth", who:"Marc Lou 2026-10 复盘", initials:"ML", color:"#e11d48", topic:"公开构建",
    quote:"R.I.P. ShipFast and CodeFast（ShipFast 从月入 12.6 万美元跌到 2,000 美元）",
    take:"坏月份照贴，再贴你打算怎么办。只分享胜利那是广告；分享整盘生意，你才有品牌。观众跟的是创始人，不是产品。",
    src:"SoloBiz《公开开发》", srcurl:"https://solobiz.cc/zh/stories/build-in-public-method"
  },
  {
    id:"q-audience", who:"Launch Playbook 研究（aimarketinglift）", initials:"LP", color:"#d97706", topic:"获客",
    quote:"先有受众，再发产品。成功的独立产品不是产品足够好突然火了，而是发布前已经有一群人在等。",
    take:"不过别被「17 天百万 ARR」误导——Levels 在 PhotoAI 前做了近十年、几十个产品。可复制的是持续发布和提前积累。",
    src:"AI Marketing Lift 发布打法", srcurl:"https://aimarketinglift.com/blog/indie-developer-launch-playbook"
  },
  {
    id:"q-community", who:"387 个产品发布研究", initials:"387", color:"#0891b2", topic:"获客",
    quote:"Indie Hackers 深度参与帖转化率 23.1%，Product Hunt 只有 3.1%。",
    take:"用户更信一段真实旅程，而不是精致的宣传海报。先花 2-4 周在社区回答问题、帮助别人，再发自己的故事。",
    src:"AI Marketing Lift 引用研究", srcurl:"https://aimarketinglift.com/blog/indie-developer-launch-playbook"
  },
  {
    id:"q-trap", who:"Launch Playbook 研究", initials:"LP", color:"#d97706", topic:"公开构建",
    quote:"Build in Public 最容易吸引来的，往往是其他开发者。",
    take:"先问一句：我正在吸引的人，是不是未来会买我产品的人？如果你卖给律师或电商卖家，开发者粉丝可能不会变成收入。",
    src:"AI Marketing Lift 发布打法", srcurl:"https://aimarketinglift.com/blog/indie-developer-launch-playbook"
  },
  {
    id:"q-content", who:"一人公司内容指南", initials:"OC", color:"#6366f1", topic:"公开构建",
    quote:"一篇深度博客 → 拆成 5-10 条推文 → newsletter 一个板块 → 5 分钟视频 → Reddit/IH 帖 → 中文版发即刻/V2EX。",
    take:"内容为王但要复用。一次创作在多个渠道流转，才能让一个人也维持持续曝光。",
    src:"One Person Company 完全指南", srcurl:"https://www.onepersoncompany.one/tutorials/building-in-public"
  }
]









;
