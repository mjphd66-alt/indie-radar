/* ============================================================
   每日增量数据 · 由定时简报任务自动更新
   主文件 indie-radar.html 通过 <script src="daily-data.js"> 读取
   每天把当天新抓到的案例插到 DAILY 数组最前面；历史案例永久保留，一条都不删
   只增不减，越滚越大。插入前按 id/name 去重，避免同一项目重复堆积
   字段与 MORE 一致；grp 用「每日新增」
   ============================================================ */
window.DAILY_DATE = "2026-12-13";
window.DAILY = [
  {
    id:"d-sober", name:"Sober Tracker", initials:"ST", color:"linear-gradient(135deg,#0891b2,#0e7490)",
    maker:"Ivan Terekhin（第比利斯）· 一人", handle:"", xurl:"", url:"",
    revenue:"$5,010 / 30天", revSub:"789 订阅 · 72% 来自 Android", evidence:"A", when:"2026-11-02", grp:"每日新增",
    what:"戒酒 App：记戒酒天数、省下的钱、想喝时的冲动。他自己戒过酒，先给自己做。原先 $5 买断，改成订阅当月收入从 $442 涨到 $857，5 月 $3,420，9 月 $5,621。他账号下一共 22 个 App（Smoke Tracker、Quit Weed、Ctrl+Neck…），成的只有这一个。",
    tags:["戒瘾打卡","搜索获客","撒网22中1","单人"],
    quote:"I built 22 apps, only one worked. He told MRR Story that ~72% of revenue comes from Android, and that he had spent up to $750/month on Apple Search Ads plus Google Ads before turning them off — downloads and revenue kept growing.（他做了 22 个 App，只成了一个；自述七成收入来自 Android，关掉每月最多 $750 的广告后下载和收入还在涨。）",
    why:"这就是你说的「仿照戒色做戒烟戒酒」的活样板——同一个打卡形态，换个戒的对象就是一个新 App，而 App 名字本身就是 App Store 的搜索词。关键数据：把买断改订阅，收入翻了一倍。",
    learn:"这不是「做一个爆款」的思路，是「撒网」：一个形态批量换 20 个症状词，两个月看有没有自然量和第一笔收入，没有就做下一个。做成的那个靠搜索框活，不靠社媒。你把医学背景用在这里，就是能判断哪个症状词背后是「慢性、反复、成年人自己掏钱」。",
    src:"什么值得做 067 期·一个症状做一个 App", srcurl:"https://stringers.io/demo/article/067.html"
  },
  {
    id:"d-quitadult", name:"戒色打卡 App（已售出）", initials:"QA", color:"linear-gradient(135deg,#7c3aed,#5b21b6)",
    maker:"匿名单人创始人 · 2025 上线", handle:"", xurl:"", url:"",
    revenue:"$24K ARR · 售出 $70K", revSub:"735 订阅 · 净利率 ~70%", evidence:"B", when:"2026-05-29", grp:"每日新增",
    what:"基于神经科学的戒色追踪 App：连续天数 + 冲动管理 + 多巴胺排毒日常 + AI 生成恢复计划。创始人自己有多年困扰，先在 subreddit 发真诚故事帖验证第一批付费用户，再用 Instagram 的 UGC 达人（5k–250k 粉丝）按视频付费放大。每周 / 月 / 年 / 终身 $8.99–$89.99，年付转化最好。",
    tags:["戒色","UGC达人","AI计划","已验证变现"],
    quote:"I built it after struggling with the problem myself for years and finding that existing tools treated it as a moral failing rather than a behavioral and neurological one. … I DM small-to-mid creators (5k–250k followers consistently outperform 500k+), pay per video, kill underperformers fast.（我做它是因为自己困扰多年，而现有工具把它当成道德失败而非行为问题。我私信中小达人——5k 到 25 万粉的 consistently 跑赢 50 万粉以上的——按视频付费，表现差的立刻停。）",
    why:"美国 iOS 安装转付费 15%、全球 6%、流失率 4.1%，创始人每天只花 30–60 分钟。这是「戒 X」形态里少见的把转化和成本都披露清楚的样本，而且已经卖掉了。",
    learn:"抄的不是戒色这个内容，是这套组合：连续打卡（留人）+ 冲动来的那一刻给一个动作（兑现价值）+ AI 计划（溢价点）+ UGC 达人（低成本量）。但注意——它靠达人网络，你没达人资源就别碰「戒色 / 失恋」这类靠短视频喂的词，做「血压 / 痛风」这类靠搜索的词。",
    src:"Microns 出售挂牌（创始人自述 + RevenueCat 验证）", srcurl:"https://www.microns.io/startup-listings/mobile-app-to-quit-adult-content-addiction"
  },
  {
    id:"d-monke", name:"Monke Reset", initials:"MR", color:"linear-gradient(135deg,#f59e0b,#b45309)",
    maker:"boris_builds · 一人", handle:"", xurl:"", url:"",
    revenue:"$491 / 30天", revSub:"$716 累计 · RevenueCat 验证", evidence:"A", when:"2026-11-09", grp:"每日新增",
    what:"把「戒掉强迫行为」做成游戏化爬升：连续 clean days 让你的 monke 升级，反复时用鼓励而非惩罚。面向 NoFap 人群。",
    tags:["戒瘾打卡","游戏化","连续天数","单人"],
    quote:"A gamified recovery app designed specifically for individuals seeking to overcome challenges related to compulsive behaviors… By transforming the recovery process into an engaging climb, users build and maintain a streak of clean days while leveling up their 'monke' as they progress.（把康复过程变成一场有趣的爬升，用户维持连续干净天数、给自己的 monke 升级。）",
    why:"收入曲线很干净：$62 → $87 → $36 → $72 → $133 → $236 → $295 → $393 → $456 → $491，十周稳步爬。这是「小切口 + 游戏化」能自然增长的证据。",
    learn:"游戏化不是加徽章，是给「今天没破戒」一个看得见的累积物。你可以把 monke 换成任何东西（一棵树、一条健康曲线），配到戒烟 / 戒糖 / 戒熬夜上。做的时候盯住那条曲线——如果两个月还贴着几十美元，换词重来。",
    src:"VibeCrowd 项目页（标注 RevenueCat 校验）", srcurl:"https://vibecrowd.ai/projects/monke-reset"
  },
  {
    id:"d-bloomli", name:"Bloomli", initials:"BL", color:"linear-gradient(135deg,#ec4899,#9d174d)",
    maker:"rauldev · 一人", handle:"", xurl:"", url:"https://bloomliapp.com",
    revenue:"$10 MRR", revSub:"2 订阅 · 约 1000 用户", evidence:"A", when:"2026-11-29", grp:"每日新增",
    what:"你说的「育儿咨询」原型：每天 2 分钟一个小课，用吉祥物讲循证育儿知识——睡眠、发脾气、里程碑、亲子连接。免费 14 个主题，付费 21 个主题订阅。",
    tags:["育儿","内容订阅","循证","反面样本"],
    quote:"Learn evidence-based parenting skills in 2-minute daily lessons with adorable mascot guides. From sleep to tantrums, milestones to bonding.（每天 2 分钟小课学循证育儿技巧，配可爱吉祥物：从睡眠到发脾气、里程碑到亲子连接。）Revenue is verified with RevenueCat API key.（收入经 RevenueCat 密钥校验。）",
    why:"1000 用户只有 2 个付费——这比成功案例更值得你看。它证明了「育儿知识内容」这个形态收不到钱：用户查完就走，没有高频记录，也没有必须完成的动作。",
    learn:"同样是育儿，能收到钱的是 Buma / Malyatko 那种「记录 + 共享」工具（下面两条），不是「讲课」。你的医学背景若要做育儿，方向是「把父母每天手动干的一件事变简单」，比如拍一下医嘱、记一次喂药、生成给医生看的报告。内容型免费送，工具型才收费。",
    src:"TrustMRR（RevenueCat 校验）", srcurl:"https://trustmrr.com/startup/bloomli-parenting-made-easy"
  },
  {
    id:"d-malyatko", name:"Malyatko", initials:"MY", color:"linear-gradient(135deg,#3b82f6,#1e40af)",
    maker:"乌克兰 iOS 开发者 · 一人", handle:"", xurl:"", url:"",
    revenue:"$150 MRR", revSub:"450 下载/月 · D1 留存 45%", evidence:"B", when:"2026-12", grp:"每日新增",
    what:"给新生儿父母用的宝宝记录 App。他自己做了十年外包，儿子 29 周早产、出院后记录每次喂奶和体重给儿科医生看，找不到好用的就自己做一个。29 种语言，数据只存本机和私人 iCloud。",
    tags:["育儿","记录工具","ASO研究","诚实账本"],
    quote:"I spend ~$350/month on Apple Search Ads and earn $150. So yes — I lose money every month, on purpose.（我每月花 $350 投 Apple Search Ads，赚 $150。所以我每个月都亏钱——是故意的。）… designed for a mother who hasn't slept in weeks. If she can't work it out half-awake at 4am, it's wrong.（为几周没睡好的妈妈设计。如果她凌晨四点迷迷糊糊都用不明白，那就是错的。）",
    why:"他把广告当研究工具而不是获客：每月只推进 2–3 个国家、$300–400，用精确匹配测出哪些词真能转化，再改写该国标题和副标题；一个词排到前 1–3 名就停广告吃自然量。",
    learn:"这段「凌晨四点迷糊也能用」的产品原则，可以直接搬到你任何健康工具上。另外他的 ASO 循环很值得抄：别一上来砸钱买量，先用小预算把「哪个词能带来付费用户」测出来。注意他现在是亏钱的——育儿工具获客成本很高，别把它当捷径。",
    src:"Indie Hackers 一年复盘（创始人自述）", srcurl:"https://www.indiehackers.com/post/T8YVhq8vMDN0Dn1ibS5e"
  },
  {
    id:"d-buma", name:"Buma Baby Tracker", initials:"BU", color:"linear-gradient(135deg,#14b8a6,#0f766e)",
    maker:"@mmartynasn · 一人", handle:"@mmartynasn", xurl:"", url:"https://bumababy.app",
    revenue:"$1,260 MRR", revSub:"$15.1K ARR · Stripe 校验", evidence:"A", when:"2026-12", grp:"每日新增",
    what:"宝宝记录 + 家庭共享日记：睡眠、喂奶、换尿布、趴玩时间，一个时间线。邀请伴侣或照护者一起记，一份订阅管全家。",
    tags:["育儿","共享协作","家庭订阅","Stripe校验"],
    quote:"Invite a partner or caregiver so everyone can add and edit updates for the same baby, stay in sync across accounts, and keep a complete record of daily routines.（邀请伴侣或照护者，所有人都能给同一个宝宝添加和修改记录，跨账号同步，保留完整日常记录。）",
    why:"「一份订阅管全家」是育儿类少见的定价技巧——付费的人不是因为功能多，是因为要让另一半一起用。收入经 Stripe 校验。",
    learn:"抄这个形态：把「一个人用的记录工具」改成「必须两个人一起用」，付费意愿会明显提高。你的健康背景可以做「家庭健康记录共享」——比如给父母记血压、给孩子记过敏原，让全家人在一个时间线上。",
    src:"Profitable.app（Stripe 校验）", srcurl:"https://profitable.app/companies/bumababy.app"
  },
  {
    id:"d-blocksite", name:"色情屏蔽网页工具", initials:"BS", color:"linear-gradient(135deg,#64748b,#334155)",
    maker:"美国 · 一人 · Bubble 做的网页", handle:"", xurl:"", url:"",
    revenue:"$125,000 / 年", revSub:"$108,000 利润 · 广告费 $0", evidence:"B", when:"2026-11-02", grp:"每日新增",
    what:"不是 App，是一个 Bubble 做的网页：帮你锁住 iPhone 屏幕时间设置 + 一个 Windows 程序。过去 12 个月收入 $125K、利润 $108K。",
    tags:["网页工具","零广告","搜索流量","Bubble"],
    quote:"它证明的是「搜索意图」值钱，不是「iOS 订阅 + Apple Search Ads」值钱。起量全靠一条在 YouTube 搜索里排得很高的视频，广告费是零。（卖家在 Flippa 上自述）",
    why:"这是你问「是不是一定要 AI 产品」的直接回答：不是。一个 Bubble 网页、零广告、靠一条 YouTube 搜索长尾视频，做到年入 $125K。形态比技术重要。",
    learn:"核心是「用户正在搜索框里敲的那句话」。你要做的不是想产品，是去 App Store 和 Google 搜「痛风 能吃什么」「血压 记录」这类词，看有没有人已经在搜、现有结果有多烂。做网页工具比做 App 启动快得多，值得先试。",
    src:"什么值得做 067 期（Flippa 挂牌自述）", srcurl:"https://stringers.io/demo/article/067.html"
  },
  {
    id:"d-wagiff", name:"وقف | Wagiff", initials:"WG", color:"linear-gradient(135deg,#059669,#047857)",
    maker:"Experiment Command · 沙特", handle:"", xurl:"", url:"",
    revenue:"$21,700 / 月", revSub:"Google Play 14.5 万安装", evidence:"B", when:"2026-11-02", grp:"每日新增",
    what:"阿拉伯语戒色 App：连续天数、复发记录、21 天计划，可选古兰经经文和祷词，年费 89.99 里亚尔。官网最早用 Lovable 搭在二级域名上。",
    tags:["戒瘾打卡","本地语言","Lovable搭建","搜索+广告"],
    quote:"挂牌里有一句话很关键：9 月广告费砍了 76%，收入还涨了 11%。（沙特区评分 2,098 条，Google Play 145,638 次安装、16,111 条评分、4.7 分。）",
    why:"两个信号：一是本地语言是空位（阿拉伯语、德语、西语都有人只做一种语言就起来）；二是「砍广告收入还涨」说明已经攒够了付费用户，量可以靠自然和口碑。",
    learn:"但同一批评论里有值得记住的一星：「不是每个人都有银行卡，有的人得找家里人付，可他不想让家里知道。」以及「为什么要当作只是男人的问题？我是女性，我也有同样的问题。」——做戒瘾类产品，支付方式和性别视角是两个现成的差异化空位。",
    src:"什么值得做 067 期（挂牌自述 + 商店榜单）", srcurl:"https://stringers.io/demo/article/067.html"
  },
  {
    id:"d-migraine", name:"偏头痛追踪 App（匿名挂牌）", initials:"MG", color:"linear-gradient(135deg,#8b5cf6,#6d28d9)",
    maker:"波兰 · 一人", handle:"", xurl:"", url:"",
    revenue:"$307,000 / 年", revSub:"$195,400 利润 · 上月 $24,100", evidence:"B", when:"2026-11-02", grp:"每日新增",
    what:"记先兆、诱因，结合气压给当天发作风险。过去 12 个月收入 $307K、利润 $195.4K（82% 净利率），挂牌要价 $380K。",
    tags:["症状追踪","搜索获客","高利润","年付订阅"],
    quote:"卖家写：Apple Search Ads 渠道「能盈利、能放大」，在五个一线市场的 ASO 里排前五，82% 的净收入利润率。但他也写了两句不好听的：收入已经低于 5 月的峰值；约七成用户买的是年付，第一批续费要到 2026 年 12 月才到期——这部分上行空间不计价。",
    why:"这是「一个症状一个 App」里最赚钱的形态，但它把风险也说透了：头一年收入大部分是第一年的年费，续费率还没人见过。所以别只看 $307K。",
    learn:"选症状的三条标准（这篇文章给的）：慢性反复（偏头痛、颈椎、打鼾、下颌疼、肠易激），成年人自己掏钱，发作时有一个「此刻就要」的动作。你的医学背景正好能判断哪些症状符合——这是你相对普通开发者的真正优势。",
    src:"什么值得做 067 期（Acquire 挂牌，卖家填数）", srcurl:"https://stringers.io/demo/article/067.html"
  },
  {
    id:"d-lenscal", name:"LensCal", initials:"LC", color:"linear-gradient(135deg,#f97316,#c2410c)",
    maker:"Bascarau Claudiu（罗马尼亚）", handle:"@bascaclau", xurl:"", url:"https://lenscal.com",
    revenue:"$530 MRR", revSub:"166 订阅 · RevenueCat 校验", evidence:"A", when:"2026-10-25", grp:"每日新增",
    what:"对着一盘菜拍照，几秒出热量、蛋白质、碳水。用照片代替手动输入。$7.99/月、$29.99/年。",
    tags:["拍照识别","饮食","订阅","Apple Health"],
    quote:"Point your camera at any meal — calories, protein, carbs in seconds. The AI food scanner app that replaces typing with a single photo.（把相机对准任何一餐，几秒出热量、蛋白质、碳水——用一张照片替代打字。）Revenue is verified with RevenueCat API key.",
    why:"这是你「拍照识别」想法的真实样本：能收到钱（$530 MRR、166 订阅），但注意它是红海——同类 Foodnoms 做了 6.5 年才 $50K MRR，Scalie 上线一个月只有 $47。",
    learn:"关键在识别对象：拍一盘菜，AI 只能猜，误差大；拍包装上的营养成分表、药盒、血压计屏幕，数字是印在上面的，可验证。你做健康方向，应该往「拍可验证的东西」走——这正好绕开了拍照算热量的准确率黑洞。",
    src:"TrustMRR（RevenueCat 校验）", srcurl:"https://trustmrr.com/startup/lenscal"
  },
  {
    id:"d-labscan", name:"食品标签扫描 App（待售）", initials:"LS", color:"linear-gradient(135deg,#84cc16,#4d7c0f)",
    maker:"一人 · 2026 上线", handle:"", xurl:"", url:"",
    revenue:"$70.84 MRR", revSub:"14 订阅 · 553 下载", evidence:"A", when:"2026-11-06", grp:"每日新增",
    what:"扫条形码或拍配料表，解释成分和添加剂、给食品评分、推荐更健康的替代品、召回提醒。SwiftUI + Firebase + Azure OpenAI + Open Food Facts。仅靠 ASO，没做其他营销。",
    tags:["拍照识别","配料表","仅ASO","可验证数字"],
    quote:"Users can scan barcodes or photograph ingredient labels to get explanations of ingredients and additives, food scores, healthier alternatives, and recall alerts.（用户可以扫条形码或拍配料表，得到成分和添加剂解释、食品评分、更健康替代品和召回提醒。）Growth has focused on App Store optimization. No other marketing activities have been carried out.（增长只靠 ASO，没做其他营销。）",
    why:"这是「拍可验证的东西」的样板：配料表上的字是印着的，AI 不需要猜。虽然只有 $70 MRR，但它是你医学背景能直接建立信任的形态——你能判断哪些添加剂解释是对的。",
    learn:"它的定价 $6.99 / $35.99 / $69.99，14 个付费用户、553 下载，转化率约 2.5%。别指望这个立刻赚钱，但可以把它当「小切口验证」的模板：做出来、放到商店、看有没有人搜。你要收窄的话，别做「所有配料」，做「痛风不能吃的配料表扫描」——规则明确，你说了算。",
    src:"Microns 出售挂牌（RevenueCat 校验）", srcurl:"https://www.microns.io/startup-listings/ai-food-label-scanner-for-ios"
  },
  {
    id:"d-shortcut", name:"ShortcutStudio", initials:"SS", color:"linear-gradient(135deg,#0284c7,#075985)",
    maker:"一人 · 2026-01 上线", handle:"", xurl:"", url:"",
    revenue:"$248 MRR", revSub:"31 订阅 · 约 5000 用户", evidence:"A", when:"2026-08-10", grp:"每日新增",
    what:"用大白话描述你要自动做什么，它帮你搭好并导出成 Apple 快捷指令，让不懂技术的 iPhone 用户也能装上就跑。",
    tags:["快捷指令","iOS自动化","零营销","一人"],
    quote:"ShortcutStudio takes a plain-English automation request, helps build and refine an Apple Shortcut, and exports it into Apple's Shortcuts app.（把大白话的自动化需求，搭成并导出到 Apple 快捷指令 App。）TrustMRR lists $248 MRR, 31 active subscriptions, and about 5,000 users. Revenue is verified through RevenueCat.",
    why:"这是你说的「开 Siri 快捷指令」方向的现成样本：不自己做完整 App，而是帮用户把自动化搭出来。5000 用户里只有 31 个付费，说明这类工具要让免费用户自己撞到付费点。",
    learn:"对你的意义更大的是：快捷指令可以是你的验证工具，不一定是产品。先把「拍一下配料表 → 记进健康 App」用快捷指令搭给自己用（成本几乎为零），看你自己会不会天天用、用的时候卡在哪，再决定要不要做成 App。",
    src:"NeoDrop（TrustMRR / RevenueCat 校验）", srcurl:"https://neodrop.ai/ko/post/IrgjDfWL1ZN"
  },
  {
    id:"d-smokify", name:"Smokify（戒烟·反面）", initials:"SF", color:"linear-gradient(135deg,#ef4444,#991b1b)",
    maker:"单人 · 2026-03 峰值", handle:"", xurl:"", url:"",
    revenue:"$4,166 → $321", revSub:"7 个月从峰值退到一成", evidence:"B", when:"2026-10", grp:"每日新增",
    what:"戒烟 App，3 月靠短视频冲到 $4,166，10 月只剩 $321。同一批里的失恋 App（Zero Contact）也从 9 月 $13,996 的顶回落。",
    tags:["戒烟","短视频获客","反面样本","衰减"],
    quote:"靠短视频的，峰值来得快，退得也快，半年就能从峰顶退到一成。靠搜索的，起得慢，但人每天都在搜：戒酒、虫咬、肠易激。（什么值得做的判断）",
    why:"这条直接回答你「仿照戒色做戒烟戒酒」的最大风险：同一个形态，靠达人短视频喂的量，半年就退掉九成；靠搜索框的量起得慢但稳。戒酒 App 和戒烟 App 长得几乎一样，命运完全不同，差别只在量从哪来。",
    learn:"所以抄形态之前先抄获客：先问自己「我能持续拿到这类流量吗」。你没有达人网络，就选那些用户会主动去 App Store 搜的词（症状、身体指标），避开靠情绪冲动的词（失恋、戒色、减肥针）。",
    src:"什么值得做 067 期（TrustMRR 曲线）", srcurl:"https://stringers.io/demo/article/067.html"
  }
];
