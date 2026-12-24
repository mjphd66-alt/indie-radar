/* ============================================================
   开发者动态流 · 一手信息（谁/在哪/何时/发了什么）
   由每日定时任务自动增量更新；主文件 index.html 通过 <script src="feed-data.js"> 读取
   每条 = 一个开发者在社交平台/博客/社区的真实发帖，按 when 时间倒序展示
   字段：id / who / handle / platform / when / text(原文) / cn(中文) / url / color / tag
   只增不减，按 id 去重。text 尽量保留原帖原话，cn 是中文提要。
   ============================================================ */
window.FEED_DATE = "2026-12-24";
window.FEED = [
  {
    "id": "f-1224-miskov",
    "who": "miskov · StoreLight 创始人",
    "handle": "miskov",
    "platform": "Indie Hackers",
    "when": "2026-12-23",
    "tag": "一手收入",
    "text": "The day I published it, someone signed up. That person: uploaded 8 screenshots, built a set and exported it for free; paid $19 for Pro an hour after signing up; translated the set into 10 languages and exported three more times. Cost of this customer so far: about $0.26 in AI calls, $0 in ads. December 17 to 23, bots filtered out: 37 visits (some are probably mine); 2 new accounts, and both built a set; 1 paid; the other opened checkout 8 minutes after signing up and left. 18 visits were direct and 7 came from Reddit.",
    "cn": "一个独行者把第一笔钱摊开给你看：37 次访问、2 个账号、1 人注册一小时后付 $19 Pro，AI 成本 $0.26、广告 $0；另一个人注册 8 分钟后打开结账页就走了。这才是可对照的真实转化，不是「上线即爆」。",
    "url": "https://www.indiehackers.com/post/i-got-my-first-paying-user-and-i-have-no-idea-where-they-came-from-4zJBg2Whts9dxnBtDofL",
    "color": "#059669"
  },
  {
    "id": "f-1224-opcbookwitch",
    "who": "OPC Report · BookWitch 核验",
    "handle": "OPC Report",
    "platform": "OPC Report",
    "when": "2026-12-23",
    "tag": "免费工具漏斗",
    "text": "A fiction-writers’ AI editor grew its 30-day Stripe revenue +245% month-over-month by giving away tiny free tools and charging for the real workspace. Rolling 30 days as of December 21: $6,619 — up 244.8% month-over-month — with MRR at $3,340 and $13,968 collected all-time. TrustMRR measured 179.6K real visitors over 30 days.",
    "cn": "BookWitch 用「免注册的单任务免费小工具」接长尾搜索，把需要保存设定的作者导进付费工作区；Stripe 核验 30 天 $6,619、环比 +244.8%、MRR $3,340。和 Supper Swap 的三页免费工具是同一副骨架，只多了一段付费去处。",
    "url": "https://opcreport.cn/opc-report-2026-12-23-0958",
    "color": "#4f46e5"
  },
  {
    "id": "f-1224-mediquest",
    "who": "jsw548 · Show HN 本人发布",
    "handle": "jsw548",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-24 04:46 UTC",
    "tag": "Show HN · 症状",
    "text": "Show HN: MediQuest – Zero-login visual symptom map to prep for doctor visits",
    "cn": "零登录、用可视化症状地图帮人准备看医生。原帖无正文，仅记录作者本人当天发布的产品与定位：海外同赛道正在往「免注册 + 单一场景」收窄，和你的离线免注册工具同一思路。",
    "url": "https://news.ycombinator.com/item?id=51033339",
    "color": "#dc2626"
  },
  {
    "id": "f-1224-tummy",
    "who": "biswajitkar01 · Show HN 本人发布",
    "handle": "biswajitkar01",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-23 18:24 UTC",
    "tag": "Show HN · 育儿",
    "text": "Show HN: Tummy: A local-first iOS baby tracker with WebRTC P2P and iCloud sync",
    "cn": "本地优先（local-first）的 iOS 育儿追踪器，用 WebRTC P2P 加 iCloud 同步。育儿记录是你方向之一，海外同行的卖点已经从「云端账号」转向「数据先留在自己设备上」。",
    "url": "https://news.ycombinator.com/item?id=51026822",
    "color": "#7c3aed"
  },
  {
    "id": "f-1224-moosetools",
    "who": "jvxiao · Show HN 本人发布",
    "handle": "jvxiao",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-24 06:59 UTC",
    "tag": "Show HN · 免注册",
    "text": "Show HN: MooseTools – Free page SEO and technical health checker (no signup)",
    "cn": "免费页面 SEO 与技术健康检查，标题直接把「no signup」当卖点。今天 Show HN 前排连续出现零登录工具，印证「先免注册解决一下」已是海外窄工具的默认门槛。",
    "url": "https://news.ycombinator.com/item?id=51034311",
    "color": "#0284c7"
  },
  {
    "id": "f-1224-benefitpredict",
    "who": "timothycrosley · Show HN 本人发布",
    "handle": "timothycrosley",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-24 00:33 UTC",
    "tag": "Show HN · 可核对",
    "text": "Hi HN! I've been working the last few weeks on benefitpredict.org. This project aims to make all the negotiated healthcare prices and marketplace plan info in the US easy to utilize both for consumers and machines. Please try it out and let me know what you think.",
    "cn": "把美国协商医疗价格与医保计划数据做成人和机器都能用的开放数据。海外「可验证信息」的底层做法不是堆 AI 评分，而是把原始出处公开、可机读——这正是你做配料表规则卡时可借的信任结构。",
    "url": "https://news.ycombinator.com/item?id=51031236",
    "color": "#0d9488"
  },
  {
    "id": "f-1224-danny",
    "who": "Danny Postma · MakerGain Maker 082",
    "handle": "Headlime",
    "platform": "MakerGain",
    "when": "2026-12-24 收录",
    "tag": "买断与订阅",
    "text": "Headlime brought in more than 60,000 US dollars in its first few weeks. Most of that came from a limited-time offer for a single upfront payment. Danny Postma 想把一本 19 美元的电子书改成按月收费的工具。首版大半销售额却来自买断。直到他用 GPT-3 重做文案生成器，订阅才成了这段生意的主角。",
    "cn": "Headlime 头几周超 $60,000 的销售大半来自一次性买断，不是订阅。这对你是个正面证据：$5 一次性离线包不是「低级模式」，而是先收到第一笔美元最顺的形状。",
    "url": "https://makergain.com/en/makers/danny-postma",
    "color": "#d97706"
  },
  {
    "id": "f-1224-bhanu",
    "who": "Bhanu Teja Pachipulusu · MakerGain Maker 080",
    "handle": "SiteGPT / Feather",
    "platform": "MakerGain",
    "when": "2026-12-24 收录",
    "tag": "免费工具引流",
    "text": "SiteGPT 首日不设免费版、等 Paddle 审了数周，后来在产品之外铺近 50 个免费工具承接搜索",
    "cn": "先用付费墙验证、再铺近 50 个免费工具承接搜索流量。和 BookWitch 互为镜像：免费工具不是赠品，是长尾获客的入口矩阵。",
    "url": "https://makergain.com/zh/makers/bhanu-teja-pachipulusu/",
    "color": "#9333ea"
  },
  {
    "id": "f-1223-yunzheng",
    "who": "允正（@咖啡布丁pudding）· AI故事计划一手自述",
    "handle": "咖啡布丁pudding",
    "platform": "AI故事计划 · 腾讯新闻",
    "when": "2026-12-23",
    "tag": "中文一手",
    "text": "做的10款小工具里，只有一款拿到了广告分成，一共38.03元。我又点开另一个入驻的小游戏平台，本月收益11.19元。忙活好几个月，算下来只赚了不到50元。而做这些小工具消耗了19亿token，我前后充值了380元。",
    "cn": "今天最扎心的中文一手：9 款小工具累计 91 万人使用、最火一款 43 万用户，总收入 49.22 元。这不是能力问题，是从一开始就没设计付费场景——正好是你反复说的「做着做着没兴趣、没有付费场景」的镜像。",
    "url": "https://news.qq.com/rain/a/20261223A06SCA00",
    "color": "#dc2626"
  },
  {
    "id": "f-1223-pscanf",
    "who": "pscanf",
    "handle": "pscanf",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-22 23:08 UTC",
    "tag": "育儿家庭",
    "text": "I've made this for my 84-yo almost-tech-illiterate dad (whom I set up with Xubuntu, which is actually a great distro for people like him). It seems to be working well for him, so I thought to make a more polished open source version.",
    "cn": "给 84 岁几乎不会用电脑的父亲做的极简远程技术支持工具（Cyrano），自己用着顺手才开源。典型的「先给自己家人解决一个具体麻烦」，一个症状一个 App 的家庭版样本。",
    "url": "https://news.ycombinator.com/item?id=51015424",
    "color": "#0f9d6e"
  },
  {
    "id": "f-1223-xiaojenna",
    "who": "Jenna（Shipamax 联合创始人）",
    "handle": "xiaojenna",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-22 20:58 UTC",
    "tag": "从需求倒着找",
    "text": "Hi HN, I'm Jenna. I co-founded Shipamax (YC W17). We sold the company Nov 22 and I left my job in July and have been trying out different business ideas since around Sept. As I've been ideating, I wanted a framework to help me cut through some of my own bias. It's really easy to get carried away building - especially nowadays. ... The first conversation is free, then it's $15 for a single idea or $15/month.",
    "cn": "卖掉公司后自己试错点子，干脆把「该杀掉哪个点子」做成 17 个 MCP 技能，帮人 sharpen 问题、设计客户访谈与验证实验；首轮免费，之后 $15/个想法或 $15/月。她把「从需求倒着找」本身做成了收钱工具。",
    "url": "https://news.ycombinator.com/item?id=51013390",
    "color": "#7c3aed"
  },
  {
    "id": "f-1223-emmanueltsakpo",
    "who": "emmanueltsakpo",
    "handle": "emmanueltsakpo",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-22 20:34 UTC",
    "tag": "育儿家庭",
    "text": "I've been experimenting with AI safety for kids and kept wondering about how to make it safe for them. Barth is an open-source AI that let's parents approve what their kid can discuss with LLM",
    "cn": "给家长一个白名单：孩子能跟大模型聊什么，先由父母批准。育儿 + 规则查询，不做诊断不做治疗，正好落在你划定的「健康但非医疗」边界内。",
    "url": "https://news.ycombinator.com/item?id=51012970",
    "color": "#0891b2"
  },
  {
    "id": "f-1223-honestly",
    "who": "Aleksandar Blazhev / Scott Davidson Jr. / Kalvin Kazemi",
    "handle": "scott_davidson_jr",
    "platform": "Product Hunt · 当日第 1 名",
    "when": "2026-12-23",
    "tag": "可验证信息",
    "text": "Trust is missing from online shopping. Shop Honestly is a free Chrome extension that brings real product opinions from Reddit, TikTok, YouTube & Instagram to product pages. Ads, sponsored content, and AI-generated posts are labeled so you can find honest opinions in one click.",
    "cn": "把分散在社媒里的真实评价直接叠到购物页，并标出广告、赞助和 AI 生成内容。和「拍照识别配料表」是同一个产品逻辑：在用户做决策的那一秒，把可验证的信息摆到眼前。",
    "url": "https://www.producthunt.com/products/honestly",
    "color": "#ea580c"
  },
  {
    "id": "f-1223-kbrisso",
    "who": "kbrisso",
    "handle": "kbrisso",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-23 04:41 UTC",
    "tag": "独立开发圈",
    "text": "It's a lower-cost Meetup alternative where organizers keep their member emails, can export their data any time, and never see an ad. I will never sell your data. After 20 years of meetups, I'm done watching Meetup hold the organizers lists hostage and keep raising the price.",
    "cn": "自己办了 20 年 meetup 被平台反复涨价、扣住成员名单，干脆做了低价替代品 Meetify.sh：组织者随时可导出数据、无广告、不卖数据。从自己被坑的具体痛点倒着做，一人可交付。",
    "url": "https://news.ycombinator.com/item?id=51018456",
    "color": "#be123c"
  },
  {
    "id": "f-1223-desktopentree",
    "who": "desktopentree",
    "handle": "desktopentree",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-22 17:23 UTC",
    "tag": "医学背景",
    "text": "For some reason we couldn't find easy access to unbiased, non-medical questionnaires that helped aspiring medical professionals decide which specialty best fits them based on how they like to work and their personality. ... The specialty quiz is 72 questions, takes about 15 minutes, and ranks 39 specialties.",
    "cn": "72 道题、15 分钟、给 39 个医学专科排序，明确强调「non-medical」，只问你喜欢怎样的工作、不考医学知识。医学背景 + 不做诊断治疗，这类「规则/问卷→结果」窄工具正是你的舒适区。",
    "url": "https://news.ycombinator.com/item?id=51009977",
    "color": "#4f46e5"
  },
  {
    "id": "f-1223-yoaviram",
    "who": "yoaviram",
    "handle": "yoaviram",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-22 17:53 UTC",
    "tag": "育儿家庭",
    "text": "This holiday season, among the latest phones, tablets, smart-watches, game consoles and other shiny new devices, did you consider how to help your child to use these amazing technologies in a healthy, safe and productive way? ... Yet while a driving license came with tests and rules, as a society we do nothing to guide our kids into digital adulthood.",
    "cn": "把孩子第一次拿智能手机类比成考驾照：有规则、有测试、有陪跑，而不是把家长一个人丢在焦虑里。育儿家庭方向里「一套规则 + 进度记录」的产品切口。",
    "url": "https://news.ycombinator.com/item?id=51010468",
    "color": "#059669"
  },
  {
    "id": "f-1222-beachcomb",
    "who": "fredcal",
    "handle": "fredcal",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-22 00:51 UTC",
    "tag": "独立开发圈",
    "text": "Show HN: Beachcomb – a feed of independent web pages",
    "cn": "一个专门收集独立网页的 feed——不是算法推荐，而是把人自己做的网站聚在一起。你做的灵感雷达本质也是这件事：先喂饱一手动态，再谈观点。",
    "url": "https://news.ycombinator.com/item?id=51000061",
    "color": "#4f46e5"
  },
  {
    "id": "f-1222-tts",
    "who": "mesmertech",
    "handle": "mesmertech",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-22 00:48 UTC",
    "tag": "音频工具",
    "text": "Show HN: 600-1200x realtime TTS, 0.7 MB. Distilled KokoroTTS",
    "cn": "蒸馏后的 KokoroTTS 只有 0.7MB，实时合成速度 600–1200 倍。你给收藏文章配中文音频一直要靠在线合成，这种端侧小模型意味着「朗读」可以完全本地、离线跑。",
    "url": "https://news.ycombinator.com/item?id=51000025",
    "color": "#0891b2"
  },
  {
    "id": "f-1222-bamboo",
    "who": "BambooYang（独立开发前线访谈）",
    "handle": "",
    "platform": "独立开发前线 · 欧维访谈",
    "when": "2026-12-22 08:33",
    "tag": "中文一手",
    "text": "我是 BambooYang，独立开发者，主要做 Web 全栈和后端服务。除了 freesavevideo，其他正在进行的项目还有 无痛学习(nopainstudy.top)、食品成份速查(yumcheck.online)、帮你找东西(finditbuddy.online)",
    "cn": "今天早上刚发的中文一手访谈。他主做视频下载站 freesavevideo，月入 3000；更值得注意的是他手上还有「食品成份速查」——配料表查询，正好是你偏好的拍照识别可验证方向，而且是中文圈同类人正在做。",
    "url": "https://yeyulingfeng.com/a/516324.html",
    "color": "#0f9d6e"
  },
  {
    "id": "f-1222-deducle",
    "who": "Gluncho",
    "handle": "Gluncho",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-21 19:14 UTC",
    "tag": "习惯打卡",
    "text": "Hi HN, I made a small daily game. Every day there's one question about something that really happened. You read a few clues, then you have 60 seconds and one try to type the answer. There's a hint after 30 seconds. It's free, no ads, no sign-up. I built it alone and I'm not a designer, so any feedback is welcome: too easy, too hard, confusing, ugly, anything.",
    "cn": "一天一题、60 秒、一次机会、30 秒给提示；免费、无广告、无注册。一个人做的「每日一题」窄工具，机制简单到不需要教程——和你做习惯打卡类工具的产品形态几乎一样。",
    "url": "https://news.ycombinator.com/item?id=50995322",
    "color": "#7c3aed"
  },
  {
    "id": "f-1222-webxtract",
    "who": "tk90",
    "handle": "tk90",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-21 18:54 UTC",
    "tag": "窄工具",
    "text": "Overall I like the idea of deploying tiny models for specific tasks that can run incredibly cheaply on CPU and for free, rather than paying a large LLM for it.",
    "cn": "他训了一个 99KB 的小模型，只做「从乱 HTML 里抽文章」一件事，跑在浏览器里约 4.7ms、准确率提升 90%。单一任务、极低成本、不依赖大模型——这是「一个症状一个 App」在 AI 时代的等价物。",
    "url": "https://news.ycombinator.com/item?id=50994974",
    "color": "#ea580c"
  },
  {
    "id": "f-1222-newsnest",
    "who": "Lucifix2",
    "handle": "Lucifix2",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-21 19:30 UTC",
    "tag": "独立开发圈",
    "text": "Since it's not that difficult to build an application with the help of AI these days, I decided to build my own. I had the idea, I just needed to make it work.",
    "cn": "嫌每天翻好几个网站太费时、又不想被 Google News 的算法牵着走，他自己做了自托管的 NewsNest，用 AI 给每篇文章打相关度、把同一事件的不同报道聚成一组。你的雷达在做同一件事，可以直接抄「同事件聚合」这个思路。",
    "url": "https://news.ycombinator.com/item?id=50995615",
    "color": "#be123c"
  },
  {
    "id": "f-1222-investige",
    "who": "investori",
    "handle": "investori",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-21 17:23 UTC",
    "tag": "窄工具",
    "text": "I'd welcome feedback on the site, and on how to grow a site in a small language.",
    "cn": "格鲁吉亚语的个人理财站：1010 个金融词条、22 门课 203 节课、14 个计算器、2774 只股票数据，全免费、不注册。小语种+窄人群+工具集合，是腰部样本里最容易被忽略的一类。",
    "url": "https://news.ycombinator.com/item?id=50993629",
    "color": "#0369a1"
  },
  {
    "id": "f-1222-lakebrowser",
    "who": "Lake Browser（Product Hunt 产品页自述）",
    "handle": "",
    "platform": "Product Hunt",
    "when": "2026-12-22",
    "tag": "隐私本地",
    "text": "Private iPhone browser where your data + AI stays on device",
    "cn": "iPhone 上的隐私浏览器，数据和 AI 都留在设备上，今天 PH 榜上 80 upvote。iOS + 本地处理 + 隐私，和你偏好的「拍照识别可验证的东西」是同一套信任逻辑。",
    "url": "https://www.producthunt.com/products/lake-browser",
    "color": "#059669"
  },
  {
    "id": "f-1221-margin",
    "who": "somid3",
    "handle": "somid3",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-21 00:43 UTC",
    "tag": "开发者自述",
    "text": "I figure the software services of the future will be exactly that: a wrapper that adds a percentage to its costs when billing a user.",
    "cn": "他花一年把 Frame.io 重做成按用量计费的 Margin：不做按席位收费，而是在用户实际消耗的成本上加一层百分比。对他来说，SaaS 的未来是按用量，不是按人头。",
    "url": "https://news.ycombinator.com/item?id=50983673",
    "color": "#4f46e5"
  },
  {
    "id": "f-1221-stepyear",
    "who": "isasuke",
    "handle": "isasuke",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-19 17:48 UTC",
    "tag": "健康可视化",
    "text": "Show HN: StepYear – 365-day GitHub-style Apple Health step heatmap (100% local)",
    "cn": "把 Apple Health 里已有的步数画成 365 天 GitHub 风格热力图，100% 本地运行。不采集新数据、不做诊断，只把用户已有的数字变成看得见的图——这正是健康类非医疗工具的安全边界。",
    "url": "https://news.ycombinator.com/item?id=50967842",
    "color": "#0f9d6e"
  },
  {
    "id": "f-1220-snapverto",
    "who": "devtrollo_qr",
    "handle": "devtrollo_qr",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-20 10:50 UTC",
    "tag": "拍照识别",
    "text": "Show HN: SnapVerto – on-device OCR translator for screenshots and camera text",
    "cn": "对截图和相机视野里的文字做端侧 OCR 翻译。拍的是「看得见、能核对的字」，不是拍照猜热量——这正是你偏好的拍照识别方向。",
    "url": "https://news.ycombinator.com/item?id=50975483",
    "color": "#0891b2"
  },
  {
    "id": "f-1220-nounogram",
    "who": "kristjan",
    "handle": "kristjan",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-20 18:53 UTC",
    "tag": "育儿家庭",
    "text": "My kid's handwriting is awful. So is mine, but I don't have to use pencils anymore. We both hate the rote sheets, so I sat down to figure out a logic puzzle to capture their attention and landed on nonograms, but then you fill the unshaded cells with a list of words.",
    "cn": "一个爸爸为了让孩子练字，把数织和填字合成一张纸：先解逻辑格，再在空格里写单词。起点是「我和孩子都讨厌机械练字帖」，不是市场规模——这是家庭窄需求最真实的样子。",
    "url": "https://news.ycombinator.com/item?id=50980259",
    "color": "#ea580c"
  },
  {
    "id": "f-1220-redactlocal",
    "who": "sidehustle2026",
    "handle": "sidehustle2026",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-20 16:00 UTC",
    "tag": "隐私本地",
    "text": "Show HN: Redact PDFs and screenshots in the browser, no upload",
    "cn": "在浏览器里给 PDF 和截图打码，文件不上传。医疗账单、化验单、药盒照片这类敏感材料的处理工具，「本地处理」本身就是卖点，不需要靠 AI 玄学。",
    "url": "https://news.ycombinator.com/item?id=50978255",
    "color": "#be123c"
  },
  {
    "id": "f-1221-boopdiary",
    "who": "Boop Diary（Product Hunt 产品页自述）",
    "handle": "",
    "platform": "Product Hunt",
    "when": "2026-12-21",
    "tag": "习惯打卡",
    "text": "Journals feel like homework. Boop is a diary that draws: snap a photo and it's redrawn in crayon, add a line and the day's song, tick your habits, and each day becomes a small doodle. A month or a whole year fits on one page. Trips turn into postage stamps on a globe. Free to start.",
    "cn": "拍照自动变成蜡笔涂鸦、写一句当天的话和歌曲、勾几个习惯，一天就缩成一张小画；一个月或一年压在一页，旅行变成地球上的邮票。把「坚持记录」变成看得见的作品，比纯数字打卡柔和。PH 页面未列 maker 姓名，所以这里不编造。",
    "url": "https://www.producthunt.com/products/boop-diary",
    "color": "#7c3aed"
  },
  {
    "id": "f-1220-pilotlight",
    "who": "devjoe",
    "handle": "devjoe",
    "platform": "V2EX",
    "when": "2026-12-20",
    "tag": "中文圈",
    "text": "最开始只是让 AI 用 Python 写了个手机自动化脚本跑日常任务，后来脚本越堆越多、越来越难管理，干脆用 Node 24 + TypeScript + React 从头重写了一套，写着写着就做成了个带 Web 控制台和投屏的平台。",
    "cn": "中文独立开发者的自述：从「让 AI 写个脚本跑日常任务」长成自托管自动化控制台，顺手把 NAS 上的青龙也替掉了。他直说 iOS 受系统限制体验一般、真机自动化建议用 Android——肯讲短板的贴子比只吹能力的更可信。",
    "url": "https://www.v2ex.com/t/1266057",
    "color": "#2563eb"
  },
  {
    "id": "f-1221-memorymix",
    "who": "pfilzweg",
    "handle": "pfilzweg",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-19 18:09 UTC",
    "tag": "家庭场景",
    "text": "Last Christmas we had a big show of the favorite Photos of my Family members in 2025. I had this Idea to gather 12 photos per person, ~1 Picture per months and turn it into a Slideshow on the TV. For this year, I stepped up the production quality! :)",
    "cn": "一个家庭照片玩法：每人挑 12 张、大约每月一张，做成电视上的幻灯片，不用账号也不用安装。解决的是「过年家里那块屏幕放什么」——家庭场景里最容易被忽略的小需求。",
    "url": "https://news.ycombinator.com/item?id=50968128",
    "color": "#0f766e"
  },
  {
    "id": "f-1220-circul",
    "who": "yoshiki_oshima",
    "handle": "@yoshiki_oshima",
    "platform": "Product Hunt",
    "when": "2026-12-20",
    "tag": "新产品",
    "text": "Garbage collection days for 1,600+ cities in Japan. Every schedule is built from the city's official information, and each page links back to its source.",
    "cn": "日本 1,600+ 城市的垃圾分类日历：按地址查出哪天扔哪类垃圾，附带「这个东西怎么扔」查询、提醒和桌面小组件。每个日程都来自市政府官方资料，页面可点回原始来源。一个反复出现的小问题 + 官方可核对的数据 + 提醒，几乎就是你要的窄工具模板。",
    "url": "https://www.producthunt.com/products/circul",
    "color": "#0891b2"
  },
  {
    "id": "f-1220-waterhardness",
    "who": "hacphong",
    "handle": "hacphong",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-20 09:20 UTC",
    "tag": "新产品",
    "text": "Show HN: Waterhardness.uk – UK water hardness across 2,977 postcodes",
    "cn": "一个人把英国 2,977 个邮编的水质硬度做成查询站。不讲故事、不做社区，就是一个有确定答案的问题：我这儿的水硬不硬。可验证的公共数据 + 邮编查询，是「一个症状一个 App」的安全版本。",
    "url": "https://news.ycombinator.com/item?id=50974963",
    "color": "#0f9d6e"
  },
  {
    "id": "f-1220-mailclean",
    "who": "ravimehra9911",
    "handle": "ravimehra9911",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-20 08:27 UTC",
    "tag": "新产品",
    "text": "Show HN: MailClean – Open-source inbox cleaner that runs locally over IMAP",
    "cn": "开源收件箱清理工具，直接走 IMAP 在本地运行。同为「本地处理 + 不上传隐私数据」的思路，可迁移到家庭/健康记录类工具上。",
    "url": "https://news.ycombinator.com/item?id=50974659",
    "color": "#4f46e5"
  },
  {
    "id": "f-1220-perch",
    "who": "hacktivist1512",
    "handle": "hacktivist1512",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-20 06:22 UTC",
    "tag": "新产品",
    "text": "Show HN: Perch – a reading app with on-device voices that works offline",
    "cn": "离线可用的阅读 App，语音完全在本地设备跑。对你有参考的是架构选择：把能力塞进用户已有的设备，而不是依赖后端和账号。",
    "url": "https://news.ycombinator.com/item?id=50973988",
    "color": "#7c3aed"
  },
  {
    "id": "f-1220-soundloom",
    "who": "codetrips_root",
    "handle": "codetrips_root",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-20 05:01 UTC",
    "tag": "开发者自述",
    "text": "I wanted an app for my coding/focus time, to play ambient sounds, that would respect my privacy, without ads, tracking links and the other invasive crap you see in all the existing apps.",
    "cn": "作者自己做了一个 iOS 环境音 App，因为现有产品全是广告和弹窗。「为了专注而做的产品却在劫持注意力」——这个矛盾本身就是产品定位，适合做成有明确规则的小工具。",
    "url": "https://news.ycombinator.com/item?id=50973627",
    "color": "#ea580c"
  },
  {
    "id": "f-1219-aiplandiff",
    "who": "hgchenggong",
    "handle": "hgchenggong",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-19 23:19 UTC",
    "tag": "新产品",
    "text": "AI Plan Diff compares ChatGPT, Claude and Gemini plans by monthly price, usage limits and included features. It also includes a token calculator to explore costs before upgrading.",
    "cn": "把三家 AI 订阅的月费、用量上限和包含功能并排比较，还带一个升级前的 token 成本计算器。纯规则查询 + 对比表，没有 AI 玄学。",
    "url": "https://news.ycombinator.com/item?id=50971364",
    "color": "#2563eb"
  },
  {
    "id": "f-1219-medical-bills",
    "who": "newriver",
    "handle": "newriver",
    "platform": "Hacker News · Show HN",
    "when": "2026-12-19 22:40 UTC",
    "tag": "新产品",
    "text": "Show HN: A free tool that explains medical bills in plain English",
    "cn": "把医疗账单翻译成大白话的免费工具。注意它做的是「解释规则」，不是诊断或治疗建议——这正是健康类窄工具的安全边界。",
    "url": "https://news.ycombinator.com/item?id=50971048",
    "color": "#0f766e"
  },
  {
    "id": "f-1218-julian-kits",
    "who": "Julian Song",
    "handle": "juliansongbooks",
    "platform": "Indie Hackers",
    "when": "2026-12-18",
    "tag": "发布复盘",
    "text": "A course asks for an hour up front and gives back an intention. A spreadsheet gets opened on a Tuesday because a chain is worn or an invoice is late. On day two of a business, a claim a buyer can check is the only kind worth making.",
    "cn": "三天上线 8 个付费工具包（打印卡片 + 表格），零粉丝账号，第二天没卖出就降价：从 $9–24 改到 $4–12 加 40% 折扣码，并加了不要邮箱的免费样本。他解释为什么做表格而不是课程：课程要先花一小时，表格是在链条磨损、发票逾期那天被打开的。",
    "url": "https://www.indiehackers.com/post/show-ih-i-shipped-eight-practical-kits-printable-cards-spreadsheets-for-jobs-people-do-themselves-mUMav3Sxw6VLwixo0JOt",
    "color": "#be123c"
  },
  {
    "id": "f-1214-marc-stats",
    "who": "Marc Lou",
    "handle": "@marc_lou",
    "platform": "X / agihunt 整理",
    "when": "2026-12-14",
    "tag": "观点",
    "text": "marclou compiled stats for 11 well-known indie hackers: Pieter Levels built 114 startups with 182,299 posts, Arvid Kahl 11 startups with 86,861 posts, Tony Dinh 14 startups with 28,466 posts. The median indie hacker who made it built 21 startups and posted 58,539 times on X. The takeaway: it's discipline, not luck.",
    "cn": "Marc Lou 统计 11 位成名独立开发者：Levels 做过 114 个产品、发了 18.2 万条推；中位数是 21 个产品、58,539 条推。结论是「这是纪律，不是运气」——持续发布和持续做，才是真模式。",
    "url": "https://agihunt.info/en/p/1a25fc3e20f9e0b674c14109149",
    "color": "#4f46e5"
  },
  {
    "id": "f-1214-frank-kratzer",
    "who": "Frank Kratzer",
    "handle": "",
    "platform": "IndieFounder 编辑整理",
    "when": "2026-12-14",
    "tag": "新产品",
    "text": "San Jose engineer who built a photo-to-sold-price tool for his wife's reselling, reached Stripe-verified ~$4.5k MRR in 11 months while keeping his full-time role. ~9,900 accounts, ~350 paying.",
    "cn": "一位硅谷工程师给妻子做二手转卖用的「拍照估售价」工具，兼职 11 个月，Stripe 验证约 $4.5K MRR。关键是它拍的是有确定答案的东西（这物件能卖多少钱），不是模糊的一盘菜。",
    "url": "https://indiefounder.me/stories/frank-kratzer-underpriced-ai",
    "color": "#0891b2"
  },
  {
    "id": "f-1214-cozy-mac",
    "who": "Sukhmanpreet Singh",
    "handle": "",
    "platform": "OPC Report / TrustMRR",
    "when": "2026-12-14",
    "tag": "新产品",
    "text": "CozyMac: a Mac app that turns your desktop into a cozy seasonal scene with snow and rain that follow your local live weather. $8,304 all-time revenue, verified by TrustMRR reading Stripe — $6,491 on Nov 30, $8,083 on Dec 11.",
    "cn": "$9.99 买断的 Mac 桌面美化工具：桌面变成跟随当地实时天气的季节场景。30 天累计 $8,304（TrustMRR 直读 Stripe），是平滑日增不是一个爆点。他专门挑 12 月「最需要温暖」的月份上线。",
    "url": "https://opcreport.cn/opc-report-2026-12-14-0008",
    "color": "#ea580c"
  },
  {
    "id": "f-1214-web3forms",
    "who": "Surjith",
    "handle": "",
    "platform": "OPC Report / Paddle 账本",
    "when": "2026-12-14",
    "tag": "案例",
    "text": "Surjith, a solo front-end developer, built Web3Forms: paste a contact form into any static site, point its action at a Web3Forms access key, and submissions land in your email — no backend. $377,409 collected, per TrustMRR's public Paddle ledger.",
    "cn": "一个前端开发者做了 Web3Forms：静态站贴一段表单、填个 key，留言直接进邮箱，不用后端。磨了五年自然增长，Paddle 公开账本累计 $377,409。小痛点 + 长坡厚雪也能成。",
    "url": "https://opcreport.cn/opc-report-2026-12-13-2005",
    "color": "#7c3aed"
  },
  {
    "id": "f-1214-heyron",
    "who": "Robby Houston",
    "handle": "",
    "platform": "The AI Receipts / TrustMRR",
    "when": "2026-12-13",
    "tag": "反面样本",
    "text": "Heyron, a hosted AI agent for solo founders at $49/month, makes $14.8k MRR (TrustMRR via Stripe) — but revenue has fallen every month since April 2026.",
    "cn": "给一人公司用的托管 AI agent，$49/月，$14.8K MRR（TrustMRR 直读 Stripe）。但关键在后面：收入从 4 月起逐月下滑。提醒——AI 赛道就算拿到支付验证，也要看趋势，别只看绝对值。",
    "url": "http://theaireceipts.com/case-studies/heyron",
    "color": "#dc2626"
  },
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
