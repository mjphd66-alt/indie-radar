/* ============================================================
   开发者观点卡 · 由每日定时简报任务自动增量更新
   主文件 index.html 通过 <script src="quotes-data.js"> 读取
   每天把当天新抓到的观点插到 QUOTES 数组最前面；历史永久保留，一条都不删
   只增不减，按 id 去重。srcurl 必须能点开到原始出处
   字段：id / who / initials / color / topic / quote / take / src / srcurl
   ============================================================ */
window.QUOTES_DATE = "2026-12-14";
window.QUOTES = [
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
