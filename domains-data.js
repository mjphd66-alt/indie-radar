/* ============================================================
   多领域案例库 · 静态数据（由我定期补充）
   主文件 indie-radar.html 通过 <script src="domains-data.js"> 读取
   字段与 MORE 一致，grp = 领域名
   ============================================================ */
window.DOMAINS_DATE = "2026-12-13";
window.DOMAINS = [
  /* ---------- 效率工具 ---------- */
  {
    id:"x-zigpoll", name:"Zigpoll", initials:"ZP", color:"linear-gradient(135deg,#2563eb,#1e3a8a)",
    maker:"Jason Zigelbaum · 一人", handle:"@zigpoll", xurl:"https://x.com/zigpoll", url:"https://zigpoll.com",
    revenue:"$125K MRR", revSub:"年化 ~$150K×12 · 自报", evidence:"B", when:"2026-06", grp:"效率工具",
    what:"装在 Shopify 店铺上的问卷工具：顾客结账后或准备关页面时弹一句话，帮店家收集平时收不到的反馈。按每月问卷回复数分级订阅。一个人、没融资、没销售团队。",
    tags:["问卷反馈","Shopify生态","一人","长期复利"],
    quote:"I spent 2 years building a feedback tool with only the features I need.（我花了两年，只做自己需要的功能。） Shopify App Store 贡献约 1/3 新注册，口碑约 1/4，AI 工具/LLM 引荐约 14%。",
    why:"关键不是功能，是渠道选择：把产品放进「商家本来就在搜解决方案」的 Shopify 应用商店，内置分发。上市两年才起量，靠六年持续在 Hacker News 公开真实收入 + 50% 终身联盟。",
    learn:"抄这招：选一个「自带流量」的生态（Shopify / Notion / Chrome / Figma / iOS），用户已经在那搜东西，你不用从零买流量。另外他把定价当成产品——不涨价，但让大用户有匹配的档位，客单价自然涨 24%。",
    src:"Systemaic 拆解 / Indie Hackers 采访（创始人数，未审计）", srcurl:"https://www.systemaic.com/teardowns/zigpoll"
  },
  {
    id:"x-inboxzero", name:"Inbox Zero / Rakazo", initials:"IZ", color:"linear-gradient(135deg,#0891b2,#155e75)",
    maker:"Elie Steinbock（特拉维夫）· 一人+开源贡献者", handle:"", xurl:"", url:"",
    revenue:"~$8.6K MRR", revSub:"Rakazo 自报 $103K ARR 节奏", evidence:"B", when:"2026-12-11", grp:"效率工具",
    what:"开源的 AI 邮件助手 Inbox Zero（帮你起草回复、归档、清空收件箱），用「开源免费 + 托管付费」模式。2026 年又做了 Rakazo（开源版 AI 队友 / Grok Bot 替代）。",
    tags:["开源","邮件","AI Agent","托收费"],
    quote:"I wasn't going to pay for a human assistant, but I figured why not use an AI to do a lot of this repetitive work.（我不打算花钱请人类助理，但我想为什么不用 AI 做这些重复工作。）",
    why:"开源免费用户和贡献者先来，愿意付费的是「不想自己维护服务器」的那批人。Rakazo 11 月 25 日立下 $100K ARR 目标，12 月 11 日就贴出约 $103K 的仪表盘——提前三周。",
    learn:"开源 + 托管是单人项目少见的「既涨名气又收钱」结构。但注意：他是资深全栈、有 TinySeed 孵化，不是零基础起步。可抄的是「自己每天被烦的事 → 开源 → 托管收费」这条链。",
    src:"IndieFounder（公开信息整理，数字自报）", srcurl:"https://indiefounder.me/stories/elie-steinbock-inbox-zero-rakazo"
  },
  {
    id:"x-screenshotone", name:"ScreenshotOne", initials:"S1", color:"linear-gradient(135deg,#7c3aed,#4c1d95)",
    maker:"Dmytro Krasun（乌克兰）· 一人", handle:"", xurl:"", url:"https://screenshotone.com",
    revenue:"~$25K MRR", revSub:"$17–259/月 · 自报", evidence:"B", when:"2026-03", grp:"效率工具",
    what:"把「大规模给网站截图」做成可靠的 API：OG 图、预览、监控、画廊。开发者不用自己维护 headless Chrome。",
    tags:["API","卖铲子","开发者工具","高利润"],
    quote:"MRR 路径（均为创始人自述）：$2.5K(2023) → $12K(2024-11) → $20K(2025-07) → ~$25K(2026)。",
    why:"卖铲子给开发者：一个没人愿意维护的基础设施，一个人做成 API，靠「收得最贵」而不是最便宜赢。护城河薄，但可靠性和 SEO 会复利。",
    learn:"他放弃了自己没热情的 Twitter 工具，回到做了 10 年的后端基础设施——这才是他的不公平优势。你也一样：别追风口，回到你真正懂的东西（医学背景判断需求）。",
    src:"Kaeda 案例库 / 创始人站点（自述，非审计）", srcurl:"https://kaeda.co/cases/screenshotone"
  },
  {
    id:"x-spryly", name:"Spryly", initials:"SP", color:"linear-gradient(135deg,#0f766e,#134e4a)",
    maker:"一人独立开发者", handle:"", xurl:"", url:"",
    revenue:"~$800 MRR", revSub:"130 付费用户 · 78 天", evidence:"B", when:"2026-08", grp:"效率工具",
    what:"依赖管理工具：扫你的仓库，盯 npm / PyPI / Maven 依赖更新。月付 $12、年付 $99。免费版只能跟踪 1 个仓库。",
    tags:["开发者工具","Show HN","GitHub Trending","真实漏斗"],
    quote:"转化漏斗：HN 首帖 4.2 万独立访客 → 注册 2400 → 激活(连仓库) 420 → 付费 130。最终转化约 0.31%，属开发者工具中位数（典型 0.2%–0.5%）。",
    why:"这份账本罕见的完整：前 6 个月每月服务器约 $80、Stripe 手续费 $23、域名邮件监控约 $25，给自己发工资 $0。不能辞职，但够维持动力。",
    learn:"开发者工具从「看到」到「付费」要走四步，每一步都合理流失——别因为 0.3% 就放弃。免费版限制 1 个仓库是神来之笔：一个开发者通常同时维护十几个仓库，等于逼你付费。",
    src:"乌鸦部落（创始人公开账本）", srcurl:"https://wuyabuluo.com/thread-137482-1-1.html"
  },

  /* ---------- 教育 ---------- */
  {
    id:"x-studizy", name:"Studizy", initials:"SZ", color:"linear-gradient(135deg,#f43f5e,#9f1239)",
    maker:"Nils Lopez Martin（比利时）· 一人", handle:"", xurl:"", url:"",
    revenue:"$11,040 MRR", revSub:"2084 订阅 · 累计 $193K", evidence:"A", when:"2026-12-10", grp:"教育",
    what:"把课程材料（PDF、幻灯片、照片、粘贴的文字）变成结构化的学习纸、测验、音频总结和「学习对决」。",
    tags:["AI教育","学生","TikTok获客","一人"],
    quote:"Turns course materials into structured interactive study sheets, quizzes, audio summaries, and study duels.（把课件变成交互式学习纸、测验、音频总结和学习对决。）Revenue is verified with RevenueCat API key.",
    why:"约 10 万用户、2084 个订阅、$34.99/年 或 $9.99/月。创始人却说「我们要去新市场开新公司，离开消费者赛道」——消费级教育 App 做到这个数也会选择转向。",
    learn:"「把一堆材料变成一种更好用的形态」是万能公式（课件→学习纸、会议→纪要、照片→记录）。关键在交付物要「结构化、可分享」，而不只是总结。",
    src:"TrustMRR（RevenueCat 校验）", srcurl:"https://trustmrr.com/startup/studizy"
  },
  {
    id:"x-pocketdpe", name:"PocketDPE", initials:"PD", color:"linear-gradient(135deg,#0284c7,#0c4a6e)",
    maker:"一人 · bootstrapped", handle:"", xurl:"", url:"",
    revenue:"$7,200 MRR", revSub:"290 订阅 · 30天 +92%", evidence:"A", when:"2026-11-26", grp:"教育",
    what:"让学生飞行员用 AI 语音考官练习 FAA 检查的口语部分。9 月 $1,300、10 月 $9,900、11 月到 26 日 $11,900。",
    tags:["AI口语","考试","高客单价","一人"],
    quote:"At about $25 per subscription (our calc.), one high-stakes exam earns several times what a general language app does.（约 $25/订阅——一场高风险考试，收入是通用语言 App 的好几倍。）",
    why:"同一个「AI 陪练」形态：通用语言学习 $5/月要几千人，PocketDPE $25/月只要几百人。增长最快（+92%/30天），创始人 X 粉丝为 0。",
    learn:"这就是你医学背景的用武之地：不要做「健康知识 App」，做「某个高风险考试 / 认证的练习工具」——把你的专业判断变成题目和评分规则。窄、客单价高、不需要粉丝。",
    src:"The AI Receipts（RevenueCat via TrustMRR）", srcurl:"https://theaireceipts.com/blog/how-much-do-ai-education-businesses-make"
  },
  {
    id:"x-feynman", name:"Feynman AI", initials:"FA", color:"linear-gradient(135deg,#7c3aed,#5b21b6)",
    maker:"Alex Nguyen（越南）· 25 岁一人", handle:"@alexcooldev", xurl:"", url:"",
    revenue:"~$19K/月", revSub:"37 万用户 · 4月总 $47.5K", evidence:"B", when:"2026-04", grp:"教育",
    what:"上传讲课录音、播客或 PDF，AI 生成笔记、思维导图、抽认卡和测验，用「费曼技巧」逼你真正学懂。另一个 App MedDeep AI 做医疗诊断辅助，$6–7K/月。",
    tags:["AI教育","TikTok","ASO","一人多产品"],
    quote:"Consumers don't buy APIs; they buy workflows.（消费者买的不是 API，是工作流。）… with Feynman AI, we wrapped the LLM into a specific, mobile-native experience. You hit record during a lecture. When you walk out, you immediately have a visual mind map.（我们把它包成一个移动原生体验：课上按录音，走出教室就有思维导图。）",
    why:"TikTok + App Store SEO 双引擎。「Volume over virality」——跑几十个账号，用 AI 生成脚本，逆向工程已经有效的形式。核心是把「时间到价值」压到零。",
    learn:"第一笔钱在上线后 20 天。Idea 来自朋友听不懂英文课的真实痛点——不是自己拍脑袋。注意他做 MedDeep  medical 方向，但定位是「诊断与决策支持」，这条线监管风险高，你别碰。",
    src:"MRR Story（采访整理，自报）", srcurl:"https://www.mrrstory.com/stories/from-0-to-370k-users-using-tiktok-app-store-seo"
  },
  {
    id:"x-codedex", name:"Codédex", initials:"CX", color:"linear-gradient(135deg,#14b8a6,#0f766e)",
    maker:"Sonny Li · 单人起家", handle:"", xurl:"", url:"",
    revenue:"$86,221 MRR", revSub:"6830 订阅 · Stripe 校验", evidence:"A", when:"2026-09-16", grp:"教育",
    what:"把学编程做成闯关升级的游戏化平台。免费层大部分课程可看（有广告和限制），Club 年付 $119.88、月付 $14.99。",
    tags:["游戏化学习","SEO","本地化定价","Stripe校验"],
    quote:"2024 年先对印度、墨西哥、哥伦比亚、阿根廷、印尼、菲律宾六国做本地化定价，2025 年 4 月又加巴西等三国。编程教育的全球付费意愿是按国家分层的，直接挂美元价等于放弃新兴市场。",
    why:"把月付价往上抬、同时用年付折扣把主力用户往年付赶——不是简单涨价。TrustMRR 对接 Stripe API 验证：近 12 月营收 $876,029，累计 $1.4M。",
    learn:"两招能直接用：① 游戏化（把枯燥学习变成闯关）；② 按国家分层定价（同一产品在新兴市场卖得起量）。这两招对健康习惯类工具同样适用。",
    src:"飞出国论坛（TrustMRR 接 Stripe API 验证）", srcurl:"https://bbs.fcgvisa.com/t/codedex-6830/57580/1"
  },

  /* ---------- 电商/跨境 ---------- */
  {
    id:"x-widespread", name:"WideBundle", initials:"WB", color:"linear-gradient(135deg,#f59e0b,#b45309)",
    maker:"Mat De Sousa（学生）· 一人", handle:"", xurl:"", url:"",
    revenue:"$25K MRR", revSub:"不到一年", evidence:"B", when:"2026", grp:"电商跨境",
    what:"Shopify 的购物车加购 / 捆绑销售 App。在拥挤 market 里只盯一个具体问题。",
    tags:["Shopify","捆绑销售","客服即营销","学生"],
    quote:"Prioritizing acquisition over retention is a mistake for a Shopify app. He treated customer support as a primary feature — by tracking data and speaking directly to customers, he created organic growth that required no paid advertising to reach 2,000 users.（对 Shopify App 来说重获客轻留存是错的。他把客服当成核心功能——靠数据和直接和用户说话，零广告做到 2000 用户。）",
    why:"把客服当营销：快速解决 onboarding 问题 → 五星评论 → 更高排名 → 更多自然安装。定价和流失决定生死，不是获取量。",
    learn:"如果你做电商工具，别一上来投广告。先手动服务好前 50 个用户，把他们的抱怨变成产品功能，评论和排名会自然来。",
    src:"CloneCoding（Shopify 组合分析）", srcurl:"https://clonecoding.com/en/article/shopify-app-portfolio-mrr"
  },
  {
    id:"x-kaching", name:"Kaching Appz", initials:"KA", color:"linear-gradient(135deg,#22c55e,#15803d)",
    maker:"Erikas Mališauskas · 一人", handle:"", xurl:"", url:"",
    revenue:"六位数 MRR", revSub:"首个 App 卖出 $250K", evidence:"B", when:"2026", grp:"电商跨境",
    what:"从自由职业者转型做 Shopify App 组合。2018 年起失败多次，2021 年一个 App 做到 $6.5K MRR，卖掉拿了 $250K，再用这笔钱做 Kaching Appz 组合。",
    tags:["Shopify","组合产品","退出变现","自由职业转型"],
    quote:"Erikas spent years in the freelancing game, attempting to build products to replace his client work. After a series of failures starting in 2018, he launched a Shopify app in 2021 that scaled to $6.5k MRR. He sold it for $250k.（做了多年自由职业，想用产品替代接单。2018 起连续失败，2021 一个 Shopify App 做到 $6.5K MRR，卖了 $25 万。）",
    why:"「先做一个 wedge 打穿，再用收入和退出资金扩张组合」——这是 Shopify 生态里可复制的路径。反过来，同时启动多个 App 而没有现金流，会注意力分散而死。",
    learn:"注意他的顺序：不是一个 App 成功后立刻铺 10 个，而是先用小产品证明自己 + 攒到退出资金。你如果要做组合，先让第一个活下来。",
    src:"CloneCoding（Shopify 组合分析）", srcurl:"https://clonecoding.com/en/article/shopify-app-portfolio-mrr"
  },

  /* ---------- 开发者工具 ---------- */
  {
    id:"x-late", name:"Late (社交媒体 API)", initials:"LT", color:"linear-gradient(135deg,#6366f1,#4338ca)",
    maker:"一人 · AI 辅助开发", handle:"", xurl:"", url:"",
    revenue:"$40K MRR", revSub:"7 个月", evidence:"C", when:"2026", grp:"开发者工具",
    what:"社交媒体 API 产品，一个人用 AI 辅助开发工具在 7 个月内做到 $40K MRR，没有工程团队、没有股权稀释。",
    tags:["API","AI开发","7个月","一人"],
    quote:"a founder building a social media API product called Late hit $40K MRR in seven months. The entire stack was built by one person using AI-assisted development tools.（一个做社交媒体 API 的人 7 个月做到 $4 万 MRR，整套技术栈由一个人用 AI 辅助开发工具搭建。）",
    why:"属于「agent-leveraged solo founder」这一波：2026 年 34% 新 micro-SaaS 由没有编程经验的人做出来，很多做到 $5K–$50K MRR。",
    learn:"这条的意义是「一个人能做到的上限」在抬高。但别被头部数字带跑——这是 C 级转述，且是 7 个月的冲刺结果。你要学的是方法：把 AI 当工程队，自己只做判断。",
    src:"AgentMarketCap（行业分析，转述）", srcurl:"http://agentmarketcap.ai/blog/2026/04/11/agent-leveraged-solo-founder-micro-saas-2026"
  },
  {
    id:"x-multiagent", name:"AI Multi-Agent Dev Toolkit", initials:"MA", color:"linear-gradient(135deg,#8b5cf6,#6d28d9)",
    maker:"一人 · 2026-08 上线", handle:"", xurl:"", url:"",
    revenue:"$343 MRR", revSub:"105 订阅 · 7 周 · 成本 $15/月", evidence:"A", when:"2026", grp:"开发者工具",
    what:"一条命令把 Claude Code / Cursor 变成一支工程队：从头脑风暴到架构、测试先行的构建、代码审查、部署，每步暂停等你批准。已售出。",
    tags:["AI Agent","Polar校验","99%毛利","已售出"],
    quote:"105+ active subscriptions in about 7 weeks since launch. Checkout conversion: 13.8%. Margin: about 99% (costs around $15/month).（上线 7 周 105+ 活跃订阅，结账转化 13.8%，毛利约 99%，月成本约 $15。）",
    why:"全部自然流量：X 帖子、博客、目录站、Google、以及 ChatGPT 等 AI 的引用。零广告。每天只花 30 分钟，主要是发社交内容。",
    learn:"注意它的转化 13.8%（极高）和毛利 99%——这类「卖 AI 工具给 AI 开发者」的产品，成本几乎为零。但收入绝对值小（$343），适合当副业验证，别当主业预期。",
    src:"Microns 出售挂牌（Polar 校验）", srcurl:"https://www.microns.io/startup-listings/ai-multi-agent-development-toolkit"
  },

  /* ---------- 财务金融 ---------- */
  {
    id:"x-agentaos", name:"AgentaOS", initials:"AO", color:"linear-gradient(135deg,#0ea5e9,#0369a1)",
    maker:"Panche Isajeski（爱沙尼亚）· 一人+AI 团队", handle:"", xurl:"", url:"",
    revenue:"$9.5K MRR", revSub:"400+ 创始人 · 上线 2 月", evidence:"B", when:"2026-10-06", grp:"财务金融",
    what:"给自由职业者、代理商、SaaS 创始人的「商户记录」服务：全球收卡和月付，处理税、发票、拒付。你和他共用 AI 团队做 onboarding、客服、运营和大部分代码。",
    tags:["支付","AI运营","零员工","收全球款"],
    quote:"I run it with zero employees — just me and a team of AI agents handling onboarding, support, operations, and much of the code.（零员工——就我和一支 AI 代理团队处理 onboarding、客服、运营和大部分代码。）",
    why:"创始人是 20 年支付经验的工程师，不是新手。他第一版用自己「喜欢的技术」做，没有任何收入——先跟大量潜在客户聊，再动手。写「问题」而不是写「产品」。",
    learn:"两条通用原则：① 从第一天就收费，把收入和用户的成功绑在一起（他抽销售的 4.5%）；② 涉及别人的钱，关键代码必须有人复核，哪怕 AI 写的。",
    src:"Shipped & Paid（Indie Hackers 采访，自报）", srcurl:"https://shippedandpaid.com/cases/agentaos-merchant-of-record-9-5k-mrr-ai-agents-claude-code"
  },
  {
    id:"x-budgetbestie", name:"Budget Bestie", initials:"BB", color:"linear-gradient(135deg,#ec4899,#be185d)",
    maker:"@rsalimx · 女性向", handle:"@rsalimx", xurl:"https://x.com/rsalimx", url:"",
    revenue:"$20K/月", revSub:"单条视频 3000 万播放", evidence:"C", when:"2026-11-30", grp:"财务金融",
    what:"iPhone 专属的「现金信封」预算 App：手动记收支，把钱分配到虚拟信封（食物、房租、假期）。不连银行——主打隐私和低摩擦。",
    tags:["女性向","短视频爆款","叙事化","不连银行"],
    quote:"一条视频：女人对着镜子问「发工资前还剩多少？」把抽象的预算变成有共鸣的叙事，据称拿到 3000 万播放。",
    why:"金融工具这种「枯燥」品类也能靠情绪化短视频出圈。关键不是功能多，是把功能包装成「发工资前还剩多少」这种人人有感的场景。〔去重口径：原「近期项目」f-budget 与本条同为 SoloEZ 周刊 168 期转述、同为 $20K/月（证据 C），内容已合并至此，不并列计数。〕",
    learn:"如果你做健康工具，也可以照这个套路：别展示功能列表，展示一个具体场景（凌晨三点宝宝哭了、痛风发作前那顿饭）。情绪张力比功能点更容易传播。",
    src:"SoloEZ 周刊 168 期（转述原帖）", srcurl:"https://www.soloez.com/weekly/soloez-168"
  },

  /* ---------- 内容创作 ---------- */
  {
    id:"x-writestack", name:"WriteStack", initials:"WS", color:"linear-gradient(135deg,#f97316,#c2410c)",
    maker:"Orel（美国）· 一人", handle:"", xurl:"", url:"",
    revenue:"$12,984 MRR", revSub:"486 订阅 · Stripe 校验", evidence:"A", when:"2026-10-13", grp:"内容创作",
    what:"给 Substack 写作者的排期、分析和发布助手。$24 / $33 / $100 每月三档。",
    tags:["Substack生态","排期分析","Stripe校验","一人"],
    quote:"Substack writers hit a point where scheduling Notes takes longer than writing them, and the stats do not say which Note brought a subscriber.（Substack 作者到了「排期 Note 比写 Note 还久」的阶段，而且统计看不出哪条 Note 带来了订阅。）",
    why:"「做一个正在成长的平台的缺失工作流」——不去做另一个通用社交套件，只做 Substack Notes 的排期+分析。486 个小额席位堆成 $13K/月。",
    learn:"这和 Zigpoll 做 Shopify、ShortcutStudio 做 Apple 快捷指令是同一个套路：寄生在一个有流量的大平台，补它不愿做的小功能。你做健康工具，也可以想「哪个平台上有群人天天在做某件重复的事」。",
    src:"Wlad（Stripe 校验）", srcurl:"https://www.wlad.me/blog/companies/writestack"
  },
  {
    id:"x-mailcheap", name:"MailCheap", initials:"MC", color:"linear-gradient(135deg,#0f172a,#334155)",
    maker:"Marc Lou · 一人", handle:"@marclou", xurl:"https://x.com/marclou", url:"",
    revenue:"$4,713/月", revSub:"115 订阅 · Stripe 校验", evidence:"A", when:"2026-12-07", grp:"内容创作",
    what:"按发送邮件数收费的 newsletter 平台（$19/月起），另有免费自托管版。vibe-coding 出来的 beehiiv 平替，主打便宜 83%。",
    tags:["邮件","开源+托管","大V launch","一人"],
    quote:"Launch post titled along the lines of vibe-coding a beehiiv-style tool that is 83% cheaper, with about 1.36 million views.（发布帖标题大意是「用 vibe coding 做了个便宜 83% 的 beehiiv」，约 136 万浏览。）",
    why:"10 月 15 日上线，10 月 21 日就 $653 MRR，12 月 7 日 $4,713。但文章直说：这波靠的是他 40 万+ 的 X 粉丝——大多数新开发者没有这个。",
    learn:"别把大 V 的 launch 当常态。可抄的是「对比定价」那一招：4,000 订阅者每周一封，我们 $19、beehiiv $109——用一个具体数字把「便宜」讲清楚，比说「性价比高」强十倍。",
    src:"ProofOfIncome（Stripe via TrustMRR 校验）", srcurl:"https://www.proofofincomeai.com/case-mailcheap"
  },
  {
    id:"x-soulin", name:"Soulin Social", initials:"SS", color:"linear-gradient(135deg,#a855f7,#7e22ce)",
    maker:"韩国女性 · 完全不会写代码", handle:"", xurl:"", url:"",
    revenue:"€2,900 MRR", revSub:"94 付费 · churn 8.2%", evidence:"B", when:"2026-03", grp:"内容创作",
    what:"给单人创业者做的内容运营工具（写、排期、跨平台分发）。创始人没有技术背景、没有学位、没有 CTO，用 Claude 一边描述需求一边让 AI 写代码。",
    tags:["零基础","AI编程","真实账本","砍功能"],
    quote:"I didn't learn to code. I learned to communicate with something that codes.（我没学会写代码。我学会了和一个会写代码的东西沟通。） The first version was terrible. I shipped it anyway.（第一版很糟。我还是发出去了。）",
    why:"第一版 12 个用户（全是朋友），平均使用 4 分钟、功能采用率 23%。她砍掉 60% 的功能——「像在有人住的房子里翻新，一次一个房间」——才活下来。",
    learn:"这段最该给你看：非技术创始人、砍掉 60% 功能、churn 8.2%、€2,900/月。这是「正常」的样子，不是 Twitter 上那种神话。你若做健康工具，第一版也该只留 3 个真正有人用的功能。",
    src:"Soulin 博客（创始人公开真实数据）", srcurl:"https://soulin.co/blog/soulin-social-real-numbers"
  },

  /* ---------- 游戏娱乐 ---------- */
  {
    id:"x-dreambook", name:"Dreambook", initials:"DB", color:"linear-gradient(135deg,#6366f1,#312e81)",
    maker:"个人开发者", handle:"", xurl:"", url:"",
    revenue:"Product Hunt 年度入围", revSub:"iOS · 128 赞", evidence:"C", when:"2026-01", grp:"游戏娱乐",
    what:"梦境日记、解梦和追踪 App。Product Hunt 年度奖项（Golden Kitty）入围产品之一。",
    tags:["梦境记录","Product Hunt","iOS","小众"],
    quote:"Dreambook—Dream journal, interpreter and tracker · iOS · 128 赞（Product Hunt 年度榜单候选列表）。",
    why:"上榜的还有 paint.wtf（AI 当裁判的绘画游戏）、Track Biden 等。PH 年度榜是「什么方向有人在试」的免费雷达，但赞数不等于收入。",
    learn:"游戏娱乐类最容易被低估的是「记录 + 解读」结构：梦境、情绪、习惯都能套。你的健康背景做「症状日记 + 解读」会比纯娱乐更有信任感。",
    src:"Product Hunt Newsletter（年度榜候选）", srcurl:"https://www.producthunt.com/newsletters/archive/7883-product-of-the-year-is"
  },
  {
    id:"x-autosnore", name:"AutoSnore", initials:"AS", color:"linear-gradient(135deg,#0ea5e9,#1e3a8a)",
    maker:"AutoSleep 作者 · 一人", handle:"", xurl:"", url:"",
    revenue:"畅销榜 12 市场", revSub:"$4.99 买断 · 不订阅", evidence:"B", when:"2025-11-02", grp:"游戏娱乐",
    what:"录一夜鼾声。$4.99 一次买断、不做订阅。上线一年内在 12 个市场医疗畅销榜上榜，美区医疗付费第 2，1380 条评分。",
    tags:["买断制","睡眠健康","畅销榜","单症状"],
    quote:"AutoSnore · 录一夜鼾声；$4.99 买断，不订阅；12 个市场医疗畅销，日 16、韩 20、德 45、美 151；美区医疗付费第 2。（什么值得做 067 期榜单整理）",
    why:"在一个「人人都说必须订阅」的时代，用买断制也能上榜。而且作者是 AutoSleep 的老手——不是从零开始。",
    learn:"两个反直觉点：① 单症状 App 不一定要订阅，$4.99 买断也能上畅销榜；② 上有老牌产品背书的人做同类更容易。你做健康工具，先从「一个动作录一夜 / 记一次」开始。",
    src:"什么值得做 067 期（App Store 畅销榜，11-02）", srcurl:"https://stringers.io/demo/article/067.html"
  }
];
