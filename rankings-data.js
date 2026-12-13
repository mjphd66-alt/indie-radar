/* ============================================================
   榜单体系 · 静态数据（由我定期补充）
   主文件 indie-radar.html 通过 <script src="rankings-data.js"> 读取
   每条 = 一个真实存在的榜单/数据源：去哪看、能看什么、怎么用来找点子、可信度
   ============================================================ */
window.RANKINGS_DATE = "2026-12-13";
window.RANKINGS = [
  {
    id:"r-trustmrr", name:"TrustMRR", icon:"T", color:"linear-gradient(135deg,#7c3aed,#4c1d95)",
    type:"收入榜", cadence:"实时", free:"免费浏览", url:"https://trustmrr.com/",
    what:"由 Marc Lou 做的「已验证收入数据库」：直接读 Stripe / LemonSqueezy / Polar / Paddle / RevenueCat 等支付渠道，创始人不能手改数字。有 Top 100 榜、开放收入流、以及买卖市场。",
    how:["看 Top 100 和 micro-SaaS 分档榜：$10K–$50K、$5K–$10K 各档里，60% 是一个人做的。","重点看「MoM 增长率」高的，而不是绝对收入——增长快说明需求正在冒头。","进市场区看「待售」列表：每个都写明收入、要价、倍数——这是现成的「什么能卖钱」清单。","看到一个产品名，去 App Store / X 搜它，逆向它的形态和获客。"],
    signal:"收入数字可信度最高（支付渠道直连）。但榜单顶端是大玩家，真正的金矿在 $1K–$10K 档。",
    caveat:"只覆盖用了它支持支付渠道的产品；月收入不等于利润。",
    tags:["收入验证","Top100","买卖市场","必看"]
  },
  {
    id:"r-showmrr", name:"ShowMRR", icon:"S", color:"linear-gradient(135deg,#0ea5e9,#0369a1)",
    type:"收入榜", cadence:"实时", free:"免费+API", url:"https://showmrr.com/",
    what:"另一家支付渠道验证的 MRR 数据库：公开排行榜、创业公司档案、分类浏览、买卖市场，还有 API。和 TrustMRR 是同类，可以交叉核对。",
    how:["用它的「按品类浏览」找你关注的赛道，看这个赛道的收入分布。","把 TrustMRR 和 ShowMRR 都查一遍——同一产品两边数字对得上，可信度更高。","如果你以后自己做出收入，可以拿个免费验证徽章，本身就是曝光。"],
    signal:"两个平台互相印证，能把「创始人自报」和「渠道验证」分开。",
    caveat:"新兴平台，覆盖量可能不如 TrustMRR 全。",
    tags:["收入验证","API","交叉核对"]
  },
  {
    id:"r-ih", name:"Indie Hackers", icon:"IH", color:"linear-gradient(135deg,#f97316,#c2410c)",
    type:"故事社区", cadence:"每天", free:"完全免费", url:"https://www.indiehackers.com/",
    what:"独立开发者的老牌社区。产品页可显示 Stripe 验证收入，论坛里大量「我做了 X，收入 Y，踩了 Z 坑」的第一手复盘。这是 qualitative 信息最富的地方。",
    how:["每天刷「Milestones / Interviews」区，专挑「$0 到 $X」「我失败了 N 次」这类帖子。","搜你关注的词（sober、gout、baby tracker），看有没有人已经在做、做得多烂。","看评论区——用户抱怨和创始人的回答里藏着真正的需求。","产品页有 Stripe 验证标记的，收入更可信。"],
    signal:"最值钱的不是成功故事，是「失败复盘」和「评论区抱怨」——那才是真实需求。",
    caveat:"幸存者偏差极重；很多产品页已停止更新。收入多为创始人自报（部分 Stripe 验证）。",
    tags:["复盘","评论区","第一手","必看"]
  },
  {
    id:"r-producthunt", name:"Product Hunt · Orbit Awards", icon:"PH", color:"linear-gradient(135deg,#ef4444,#b91c1c)",
    type:"新品榜", cadence:"每日/每季度", free:"免费", url:"https://www.producthunt.com/",
    what:"新品首发 daily 榜。2025 年 11 月宣布停掉办了十年的金喵奖（Golden Kitty），改成季度的 Orbit Awards，按评论质量和持续爬升的势头评，而不是一次性投票。首届从 AI 听写类开始。",
    how:["每天看 Top 5 的徽章产品，重点看「你没听过的细分方向」——那是别人验证过的需求。","看评论区的 maker 第一人称故事，学他们怎么讲产品。","季度 Orbit Awards 按品类看（vibecoding、AI 自动化、会议纪要、coding agents）——这是「当下什么在热」的官方总结。","别只看赞数：PH 前 4 小时排名随机化，赞数≠收入。"],
    signal:"看「方向热度」和「怎么讲故事」，不要当收入证据。上榜产品很多赚不到钱。",
    caveat:"点赞机制受账号权重影响；和变现能力关系弱。",
    tags:["新品","方向雷达","讲故事"]
  },
  {
    id:"r-flippa", name:"Flippa / Acquire", icon:"F", color:"linear-gradient(135deg,#22c55e,#15803d)",
    type:"成交榜", cadence:"持续", free:"免费浏览", url:"https://flippa.com/",
    what:"网站和 App 买卖市场。挂牌页会写收入、利润、流量来源、要价倍数——等于一份「什么生意能卖多少钱」的实时报价单。Acquire 偏 SaaS，要求上传 P&L。",
    how:["按「单人、成立不到两年、利润最高」筛，看这批生意长什么样——这是最现实的收入天花板参考。","重点读「为什么卖」「增长渠道」「风险」三段，比收入数字有用。","看倍数：普遍 0.7–1.5 倍年收入——说明买家只为「还剩多少」付钱。","把挂牌和 TrustMRR 对一下，能对上的产品数据更可信。"],
    signal:"唯一能看到「退出价格」的地方。反过来告诉你：什么样的收入曲线才值钱。",
    caveat:"收入多为卖家自填；要价≠成交价；成交价常不公开。",
    tags:["成交价","退出","倍数","必看"]
  },
  {
    id:"r-hn", name:"Hacker News · Show HN", icon:"Y", color:"linear-gradient(135deg,#f59e0b,#b45309)",
    type:"技术社区", cadence:"每天", free:"完全免费", url:"https://news.ycombinator.com/show",
    what:"Y Combinator 的技术社区。Show HN 是开发者展示作品的地方，Ask HN 里大量真实提问和抱怨。对开发者工具类产品，这是最精准的首发流量池。",
    how:["每天看 Show HN 前 30，记录「一周内出现 3 次以上同类需求」的东西。","看 Ask HN 的抱怨帖，尤其「有没有工具能做 X」——那就是需求证明。","看评论区的质疑，比点赞更能判断产品是否真有用。","Spryly 的账本：Show HN 4.2 万访客 → 2400 注册 → 130 付费（0.31% 转化）。"],
    signal:"适合验证「开发者工具」的真需求；不适合测消费级产品。",
    caveat:"HN 用户对营销敏感，硬广会被踩；流量大但转化低。",
    tags:["开发者工具","需求验证","Ask HN"]
  },
  {
    id:"r-reddit", name:"Reddit 垂直板块", icon:"R", color:"linear-gradient(135deg,#ef4444,#7f1d1d)",
    type:"需求金矿", cadence:"实时", free:"完全免费", url:"https://www.reddit.com/",
    what:"r/SaaS、r/indiehackers、r/Entrepreneur、以及各症状板块（r/gout、r/migraine、r/GLP1 等）。这是「人们用自己的话抱怨」的最大场所。",
    how:["搜 \"is there a tool for\" + 你的目标人群词，把反复出现的抱怨记下来。","同一抱怨出现第 3 次，就当成一个值得做的小工具记录下来。","看高赞评论里的「我试过 X，不好用，因为 Y」——Y 就是你的机会。","注意：Reddit 用户反感营销，先当个人参与，别直接发产品链接。"],
    signal:"最真实的痛点语言。你的产品文案都可以直接抄用户原话。",
    caveat:"噪音大；单点抱怨不等于需求，要看重复出现。",
    tags:["痛点","用户原话","必看"]
  },
  {
    id:"r-appstore", name:"App Store / Google Play 畅销榜", icon:"A", color:"linear-gradient(135deg,#0f172a,#475569)",
    type:"榜单", cadence:"实时", free:"免费", url:"https://apps.apple.com/us/charts",
    what:"各国各品类的付费 / 免费 / 畅销榜。单症状健康 App 聚集地——医疗畅销榜上很多是一人做的冷门慢性问题工具。",
    how:["按国家看 Medical / Health & Fitness 畅销榜，记下没见过的单症状 App。","搜一个症状词（migraine、gout、neck pain），看前十有几条是近一年上架的——多，说明机会还在。","前十如果都是 2020 年前老 App、差评在骂难用和贵，这就是明确的空位。","注意本地语言机会：德语、西语、阿语都有人只做一种语言就上榜。"],
    signal:"唯一能直接看到「有人真的付钱下载」的榜单。比 PH 赞数靠谱得多。",
    caveat:"畅销榜只说明有人付钱，不说明金额；区域差异大。",
    tags:["畅销榜","单症状","本地语言","必看"]
  },
  {
    id:"r-acquire-flippa-sold", name:"什么值得做 · 榜单整理", icon:"Z", color:"linear-gradient(135deg,#0284c7,#075985)",
    type:"深度整理", cadence:"不定期", free:"免费", url:"https://stringers.io/",
    what:"中文独立开发分析站。第 067 期「一个症状做一个 App」把 Acquire / Flippa 挂牌、TrustMRR 收入、App Store 畅销榜交叉在一起，还给了选症状的三条标准。这类深度整理比原始数据更省时间。",
    how:["读它的「钱是真的吗」段落——它会标出哪些是支付验证、哪些是卖家自填。","看它给的「怎么选症状」「怎么获客」「什么情况算看错」——这是可直接执行的清单。","类似中文源还有 SoloEZ 周刊、MRR Story、Shipped & Paid——都做「扒+整理」的活。"],
    signal:"中文、免费、已经帮你筛过一遍。适合快速建立行业感。",
    caveat:"二手整理，数字要回原始出处核；观点带作者立场。",
    tags:["中文","深度整理","交叉验证"]
  },
  {
    id:"r-github-trending", name:"GitHub Trending / Octoverse", icon:"G", color:"linear-gradient(135deg,#334155,#0f172a)",
    type:"开源榜", cadence:"每日/年度", free:"完全免费", url:"https://github.com/trending",
    what:"每日 / 每周热门开源项目榜，以及年度 Octoverse 报告。对「开源 + 托管收费」模式特别有用——今天的热门仓库就是明天的 SaaS 候选。",
    how:["看 daily / weekly trending 里同一类工具反复出现——说明开发者在集中解决某问题。","特别关注那些「有免费自托管版但没好用的托管服务」的项目——那就是 Inbox Zero / Rakazo 的路。","看 issue 区用户的抱怨，比看 star 数有用。"],
    signal:"适合找「卖铲子」方向和开源转商业的机会。",
    caveat:"star 多≠能变现；开源社区对商业化敏感。",
    tags:["开源","卖铲子","趋势"]
  },
  {
    id:"r-shippedpaid", name:"Shipped & Paid", icon:"SP", color:"linear-gradient(135deg,#14b8a6,#0f766e)",
    type:"案例库", cadence:"月度报告", free:"免费+付费", url:"https://shippedandpaid.com/",
    what:"专门收录「用 AI 构建的应用」的收入案例，标证据等级、工具栈、获客渠道，还出月度中位数报告（比如 68 个案例月收入中位数 $11,115）。",
    how:["看它的「收入中位数」报告，建立现实预期——别拿头部当基准。","按「Built with Claude / Cursor」筛，看别人用什么工具、多久做到多少。","看每个案例的 verification 标记：Self-reported / Verified / Source removed 分得很清楚。"],
    signal:"最诚实的现实基准之一：中位数、工具栈、证据分级都摊开给你。",
    caveat:"只覆盖 AI 构建的产品；部分案例源链接会失效并被降级。",
    tags:["现实基准","AI构建","证据分级"]
  }
];
