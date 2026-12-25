window.MENTOR = {
  date: "2026-12-25",
  github: "https://github.com/mjphd66-alt",
  headline: "你昨天下午用 24 分钟、12 次提交替自己投了票：主线是 Vintage Paper Store。修掉 24 小时就过期的结账链接、把免费样品从 Waffo 结账改成直下 + 同屏 $5.60 升级、补上 sitemap/robots/IndexNow——这条线第一次有了完整的「免费 → 收钱」漏斗。断点只剩一个，而且很硬：没人知道它存在；另外你顺手把免费样品页也挡在了搜索门外。Supper Swap 的 $5 入口已是第 5 天缺席。",
  pulse: [
    { date: "12-25", repo: "全账号（9 个公开仓库）", note: "截至 09:20 过去 12 小时零提交；最后一次动作停在 12-24 16:57（北京时间）vintage-paper-store 的 IndexNow key。没有开新仓库，没有新坑", url: "https://github.com/mjphd66-alt?tab=repositories" },
    { date: "12-24", repo: "vintage-paper-store · 收钱链路（6 次，16:34–16:37）", note: "6d8a89d / 85cdbe0：把 24 小时过期的 API checkout session 换成永久 Waffo 商品链接（store supper-swap-qcnykv9e，01–09 共 9 个 PROD_ 写死进 gen_site.py，买家打开商品链接由 Waffo 现场新建结账）；2e94c96 / 52cc6ea / c747686 / e02f4af：OG 与社交预览、robots.txt、sitemap.xml、付费 PDF 不进索引", url: "https://github.com/mjphd66-alt/vintage-paper-store/commits/master" },
    { date: "12-24", repo: "vintage-paper-store · 免费样品改直下 + 升级（5 次，16:43–16:57）", note: "980b6f7 / e486b21：首屏与生成模板加入口；5bfd1ae / 866d384：首屏 Get a free sample 从 Waffo 免费样品结账（PROD_1YYH...）改成 download-00.html；1fffae2：免费页改成直接下载 2 页蝴蝶样品 PDF + 下方同屏卖 $5.60 的 Butterfly & Insect Specimens 整包（9 页，PROD_2F...）；3bf9d03：加 IndexNow key", url: "https://github.com/mjphd66-alt/vintage-paper-store/commit/1fffae2ddc21b4b82e56b57b933d156e4daf4dc8" },
    { date: "12-25", repo: "线上实测（我逐条打开）", note: "首页 / download-00.html / downloads/00_Free_Sample.pdf（141KB）/ sitemap.xml / IndexNow key 全部 200；$5.60 商品链接 PROD_2FIvcGpsZLj5E0mdmoSPEU 返回 200。但 download-00.html 自带 noindex,nofollow，robots 的 Disallow: /download 是前缀匹配，连它也一起挡；sitemap 里只有首页、terms、privacy 3 条", url: "https://mjphd66-alt.github.io/vintage-paper-store/" },
    { date: "12-23", repo: "three-dinner-planner / Supper Swap", note: "最后一次提交停在 12-23 16:18（b7e1556）；今天实读 index / planner / pack-calculator / feedback / README：仍无任何 Waffo 或结账链接（pack-calculator 里的 checkout 是超市结账清单），feedback 的 $5 意愿题答完没处买", url: "https://github.com/mjphd66-alt/three-dinner-planner/commits/main" }
  ],
  portfolio: [
    { name: "Vintage Paper Store · 复古纸品可打印 PDF", role: "主线 · 收钱端已闭环（获客为零）", state: "12-24 12 次提交，线上已生效", url: "https://mjphd66-alt.github.io/vintage-paper-store/", desc: "junk journaling 可打印复古纸品，10 个 SKU（1 个免费蝴蝶样品 + 9 个付费 $4.80–$6.20 一次性买断），Waffo 店铺 supper-swap-qcnykv9e，全店累计 18 次提交、其中 12 次是昨天下午。现在：9 个付费包用永久商品链接，不会再 24 小时过期；免费样品 2 页直下、同屏升级 $5.60 的 9 页整包；有 sitemap / robots / IndexNow。断口：① 搜索入口被自己封了一半——robots 的 Disallow: /download 连 download-00.html 一起挡，该页还自带 noindex,nofollow，sitemap 只有 3 条 URL，搜索永远只能看到首页；② 站外没有任何来源，成交数据还看不到。" },
    { name: "Supper Swap · three-dinner-planner", role: "主线 · 免费获客端（待收口）", state: "12-23 后未动；付费入口连续第 5 天缺席", url: "https://mjphd66-alt.github.io/three-dinner-planner/", desc: "全英文、离线、免注册：三/五晚餐计划 + 家里食材抵扣 + 包装单位价与混合装最省钱组合。三页免费工具和 feedback.html 仍无任何付款入口；feedback 还在问 Would you pay $5 once for a four-week offline planner with 20 dinners?，答 Yes 也没处买。它现在是一家没有收银台的店：Waffo 建 $5 商品是 10 分钟的事，给到 12-31；不做就冻结成存量，别让它继续消耗注意力。" },
    { name: "clearsmoke-web · 清烟之旅", role: "存量 · 戒瘾（今天有了海外定价参照）", state: "04-28 后未动", url: "https://clearsmoke-web.vercel.app", desc: "戒烟精灵养成 + 每日打卡 + 成就 + 省钱统计。今天 Sunflower 证明这个品类海外能收 $35/年、80% 的钱来自年付、10 个月 $1M 年化；但它是拿诊所和保险做的局，你学不了。要做成海外版等于把中文网页重做成英文 App，排在 Label Check 之后，不是本周选项。" },
    { name: "body-whisper-web · 身体轻语", role: "存量 · 与主线不连", state: "12-19 加英文版", url: "https://body-whisper-web.vercel.app", desc: "身体觉察 + 英文放松音景，方向健康非医疗，但离「可核对的成品 → 付钱」主线太远，不投新精力。" },
    { name: "acupoint-guide · 经络穴位速查", role: "存量 · 暂缓", state: "12-19 补 PWA", url: "https://mjphd66-alt.github.io/acupoint-guide/", desc: "110 穴 + 45 张真人彩图 + 31 组症状配穴，资产很重；中文 + 症状配穴有医疗合规风险，不做海外主推。" },
    { name: "english-learning-app / kids-english-checkin / todo-app-web / indie-radar", role: "存量 · 练手与基础设施", state: "4–5 月 / 每日", url: "https://github.com/mjphd66-alt", desc: "前三个早期练手；indie-radar 是当前每日情报与决策系统。今天 HN 上的 Say Sans（156 分）说明英语学习类免费演示能换注意力，但你不再为这个品类开新仓库。" }
  ],
  fiveQ: [
    { q: "抱怨", a: "晚上想把一页拼贴手账做出来，缺的是成套、高清、能立刻打印的复古纸品：Etsy 上单包要挑半天，Pinterest 的图糊得不能直接用，免费扫描站（如 Redwood Retro）整页老书扫描得自己抠。买家要的是「这一晚就能打印出来贴上」。" },
    { q: "竞品情况", a: "同品类主战场在 Etsy 和独立 printable 店，多是单包一次性买断，你的 $4.80–$6.20 在这条价格带里；免费侧有整页扫描站。这一问今天没有找到可核验的独立店流水——它只能靠你自己的成交回答，而你现在连访问都还没有，所以是「价格带合理、付费意愿未自测」。" },
    { q: "钱从哪一秒来", a: "钱在「免费 2 页蝴蝶样品下载完，发现整包还有 6 张蝴蝶标本卡 + 6 张昆虫卡 + 12 张收藏标签 + 8 张翅纹图，一共 9 页」那一秒：同屏就是 $5.60 一次性买断（PROD_2F...，已实测 200 可结账）。这条同屏链路 12-24 16:50 才接上；之前要先走 Waffo 结账才能拿样品，每多一步都在漏人。" },
    { q: "为什么是我", a: "同一批买家不只在 Etsy 搜，也在 r/JunkJournal、Pinterest 问「哪里买便宜好看的 vintage printables」。你一个人做到零注册、网页直下、同屏升级、付款秒交付，而且全英文美元——这是大多数 Etsy 手作卖家的网页端做不到的。差异不是再多画几张 PDF，是「看见样品 → 拿到整包」之间只有一次点击。" },
    { q: "未来会怎么样", a: "单包 $4.80–$6.20 一次性买断没有续费，第二笔钱只能靠三级梯子：免费样品 → $5.60 单包 → $10 买断 9 包整套（今天 Bank Statement Converter 的 catch-up 买断）→ 每月新主题包月订（先做 1 期验证有人续）。护城河不在 PDF，在漏斗。风险：Etsy 同款多、免费扫描站拉低心理价，所以 7 天内必须看到第一条站外来源与第一笔单，否则不是产品问题，是根本没做获客。" }
  ],
  roadmap: [
    { name: "① Vintage Paper Store 拿到第一笔 $5.60（本周唯一主线）", trigger: "立刻，今天", effort: "今天 10 分钟 + 本周每天 10 分钟", why: "收钱端已闭环，只差人。今天先把搜索入口解开（robots 由 Disallow: /download 改成 Disallow: /download/，去掉 download-00.html 的 noindex,nofollow，把它写进 sitemap 与 gen_site.py 模板）；再照 Leadverse 的路子去 r/JunkJournal 等买家社区出现——先攒账号历史，每周回两帖。7 天内要看到第一批来源与一笔试单。" },
    { name: "② Supper Swap 的 $5 商品（10 分钟，截止 12-31）", trigger: "12-31 前；不做就冻结成存量", effort: "你 10 分钟 + 我接线 10 分钟", why: "feedback.html 的 $5 意愿题和 12-23 的购买后回访都还在收数，但没有收银台。Waffo 后台建 20-Dinner Four-Week Offline Pack $5 只要 10 分钟，链接发我当天接进 planner / pack-calculator。12-31 还没建就停止在它上面打磨免费端，注意力全给 ①。别同时开两条半条线。" },
    { name: "③ Vintage Paper 第二级和第三级价格：$10 整套买断 + 首期月订包", trigger: "①出现第一笔真实成交后启动", effort: "1 周", why: "今天 Bank Statement Converter（同一个 pancake.waffo.ai 结账）和 Xquik（预付额度永不过期）给了两级参照：一次性买断负责 catch-up，月订只卖给持续要新素材的人。没成交之前不做，避免第三个半成品。" },
    { name: "④ Label Check · 海外配料表规则卡", trigger: "①或②出现第一批真实成交后启动", effort: "1–2 周", why: "继续复用「免费工具 + 一次性 PDF + Waffo 交付」引擎。今天素材里没有比它更值得的新品类，条件没到就不启动。" },
    { name: "暂缓 / 不投新精力", trigger: "长期", effort: "—", why: "acupoint-guide（中文 + 症状配穴合规风险）、body-whisper（与主线不连）；clearsmoke 英文版今天有了定价参照（$35/年、80% 来自年付）但工程量等于重做 App，列在 ④ 之后。停止在主线成交可见前再开新仓库。" }
  ],
  next: [
    "10 分钟：在 vintage-paper-store 把 robots.txt 的 Disallow: /download 改成 Disallow: /download/（只封付费交付目录，别再挡 download-00.html），去掉 download-00.html 里的 noindex,nofollow 与「Back to the collection」外的空链，把 https://mjphd66-alt.github.io/vintage-paper-store/download-00.html 加进 sitemap.xml 和 gen_site.py 模板，推送后在 Bing Webmaster 的 URL 提交里提交一次。",
    "10 分钟：打开 https://www.reddit.com/r/JunkJournal/search/?q=printable&restrict_sr=1&sort=new ，连同站内搜 https://www.reddit.com/search/?q=junk%20journal%20printable%20where%20to%20buy ，存 20 条「有人在问哪里买 / 求推荐 vintage printables」的帖（标题+链接）。今天只存不发：noticewise 的新号帖被删两次；先认真回 3 条别人的问题攒账号历史。",
    "5 分钟：登录 Waffo 后台看店铺 supper-swap-qcnykv9e 有没有订单或访问（0 也记下来），顺手决定 Supper Swap 的 $5 商品到底建不建，给它一个 12-31 的死线。"
  ]
};
