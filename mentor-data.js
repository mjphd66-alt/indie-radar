window.MENTOR = {
  date: "2026-12-24",
  github: "https://github.com/mjphd66-alt",
  headline: "过去 24 小时你一行没提交，这是好事：没有开新坑。但近 48 小时 5 次提交全在打磨 Supper Swap 的免费端（分享预览、14-tortilla 例子、购买后回访），付费入口仍是零——今天 BookWitch 与 poket.cam 用近 60 倍的收入差，把「只差那个 $5 按钮」这件事钉死了。",
  pulse: [
    { date: "12-24", repo: "全账号（9 个公开仓库）", note: "过去 24 小时零提交；最后一次提交停在 12-23 16:18（北京时间），说明没有新开坑，主线收口纪律保住了", url: "https://github.com/mjphd66-alt?tab=repositories" },
    { date: "12-23", repo: "three-dinner-planner", note: "5 次提交：ae3e13f 直达 14-tortilla 例子并显示混合装省钱；0e74a9a 包装比价改价后新增可选购买后回访（+114/-5 行，选择与随机码回传 Supper Swap 后端并记 UTC 日期，不传数量价格）；b7b9333 给三页加分享预览图与固定示例链接；063a827 校验 planner URL 前缀、预览失效时五晚清单仍可访问；b7e1556 显式声明 html/head/body 便于标签校验", url: "https://github.com/mjphd66-alt/three-dinner-planner/commits/main" },
    { date: "12-23", repo: "indie-radar", note: "5 次提交：每日更新、五问判定链、海外口径修正、导师诊断板块、导师自查更正", url: "https://github.com/mjphd66-alt/indie-radar/commits/main" },
    { date: "12-22", repo: "vintage-paper-store", note: "e954455 把 9 个付费 PDF 包的 Buy 按钮切到生产 Waffo 结账链接（store/supper-swap-qcnykv9e/checkout/...）；这是另一品类的收钱引擎，不是 Supper Swap 的付费包", url: "https://github.com/mjphd66-alt/vintage-paper-store/commit/e954455" }
  ],
  portfolio: [
    { name: "Supper Swap · three-dinner-planner", role: "主线 · 免费获客端（仍无付费入口）", state: "12-23 连续第 3 天更新，12-24 停手", url: "https://mjphd66-alt.github.io/three-dinner-planner/", desc: "全英文、离线可用、免注册。三/五晚餐计划 + 家里现有食材抵扣 + 包装单位价与混合装最省钱组合。12-23 实读 index / planner / pack-calculator / feedback 四个文件：三页免费工具里仍无任何 Waffo、checkout、$5 购买按钮；feedback.html 仍在问「Would you pay $5 once for a four-week offline planner with 20 dinners and adjustable lists?」。用户答完 Yes 依然没处可买。新增的购买后回访回传是当前唯一真实行为通道，但还没接到结账。" },
    { name: "Vintage Paper Store · 已验证收钱引擎", role: "主线 · 支付与交付模板（另一品类）", state: "12-22 切生产结账", url: "https://github.com/mjphd66-alt/vintage-paper-store", desc: "junk journaling 可打印复古纸品，与 Supper Swap 不是同一产品线，只是共用 Waffo 店铺 supper-swap-qcnykv9e。10 个 SKU（1 个免费样品 + 9 个付费 $4.80–$6.20 一次性买断），delivery_manifest.json 有 9 条 /checkout/cs_... 生产链接，build_delivery.py 一键生成付款后交付页。价值：海外结账 + 自动交付基础设施已跑通，成交数据仍不可见。" },
    { name: "clearsmoke-web · 清烟之旅", role: "存量 · 习惯戒瘾", state: "04-28 后未动", url: "https://clearsmoke-web.vercel.app", desc: "戒烟精灵养成 + 每日打卡 + 成就 + 省钱统计，PWA。方向对口但停在中文与 localStorage 单机，未接支付。" },
    { name: "body-whisper-web · 身体轻语", role: "存量 · 放松觉察", state: "12-19 加英文版", url: "https://body-whisper-web.vercel.app", desc: "身体觉察 + 英文放松音景播放器，方向健康非医疗，但与「可验证信息 → 可拿走成品」主线不连。" },
    { name: "acupoint-guide · 经络穴位速查", role: "存量 · 重资产 / 暂缓", state: "12-19 补 PWA", url: "https://mjphd66-alt.github.io/acupoint-guide/", desc: "110 穴 + 45 张真人彩图 + 31 组症状配穴，内容投入极大；但中文、且「症状配穴」有医疗合规风险，不适合海外主推。" },
    { name: "english-learning-app / kids-english-checkin / todo-app-web / indie-radar", role: "存量 · 练手与基础设施", state: "4–5 月 / 每日", url: "https://github.com/mjphd66-alt", desc: "前三个是早期练手；indie-radar 是当前每日情报与决策系统，已绑定 GitHub 自动更新。" }
  ],
  fiveQ: [
    { q: "抱怨", a: "给 2–6 人定三/五顿晚饭，冰箱里有剩菜却对不上清单；到超市又算不清「6 装 ×3 还是 10 装 ×2」到底哪个便宜。每周撞一次，不用教育市场。" },
    { q: "竞品情况", a: "Mealime、eMeals、Paprika 等餐计划多为订阅制；Supper Swap 以离线、免注册、一次性买断走侧翼。今天的 BookWitch 用 Stripe 核验 30 天 $6,619、MRR $3,340、179.6K 访客证明「免费单任务工具 → 付费留存物」能收美元；同报告 poket.cam 123.6K 访客只收 $111，是没装付费入口的地板。" },
    { q: "钱从哪一秒来", a: "feedback.html 已把价格测出来：$5 once for a four-week offline planner with 20 dinners and adjustable lists；Vintage Paper Store 的 $4.80–$6.20 一次性买断 + Waffo 生产结账证明这个价格带能成交，Danny Postma 的 Headlime 头几周 $60,000+ 也大半来自一次性买断。断点依旧只有一个：$5 商品没建、入口没接。" },
    { q: "为什么是我", a: "免费工具不是赠品，是获客机器：pantry-aware 抵扣 + 混合装最优解 + 离线 ZIP + 免注册，恰好把用户送到「要不要直接拿走四周清单」的门槛前。和 BookWitch 的「免费解决一下 → 付费把结果留下来」同构；海外、英文、美元，和你的战略一致。" },
    { q: "未来会怎么样", a: "一次性买断没有第二笔钱，靠季节包/新品类包复购；但你已有可复用的 Waffo + build_delivery.py 交付模板，加一个 SKU 成本接近零。护城河不在菜谱，在「免费算清楚 → 付费直接拿走」这条无摩擦链路。风险是继续打磨免费端却不装门，把 179.6K 访客的潜力做成 poket.cam 的 $111。" }
  ],
  roadmap: [
    { name: "① 给 Supper Swap 建第一个 $5 商品并接入口（不是新项目）", trigger: "立刻，本周（已连续 4 天没动这一步）", effort: "你 10 分钟 + 我接线 10 分钟", why: "Waffo 店铺、9 条生产结账链接、build_delivery.py 交付模板都现成；feedback.html 的 $5 意愿题已在收答案，12-23 又补了购买后回访。只差在 Waffo 后台新建「20-Dinner Four-Week Offline Pack」$5 商品，拿到结账链接后我把它接到 planner.html / pack-calculator.html / README。" },
    { name: "② Label Check · 海外配料表规则卡", trigger: "Supper Swap 出现第一批真实结账后启动", effort: "1–2 周", why: "复用已跑通的「免费工具 + 一次性 PDF + Waffo 交付」引擎，而不是抄 Goodie AI 的硬订阅。今天 timothycrosley 的 benefitpredict 再次印证海外卖的是可核对的原始数据：拍配料表 → 逐行原文 + 命中规则行 + 可手动改；免费看结果，付费导出家庭安全清单 PDF。" },
    { name: "③ Clearsmoke 英文版 · 习惯养成", trigger: "①②之一验证「留存 → 第二笔钱」后", effort: "2 周", why: "已有的精灵养成与打卡引擎可直接英文化，接同一套海外支付；但别和主线同时开两个坑。" },
    { name: "暂缓 / 不投新精力", trigger: "长期", effort: "—", why: "acupoint-guide 中文且症状配穴有医疗合规风险，只作资产留存；body-whisper 与主线不连；停止在 Supper Swap 转化数据可见前再开新仓库。" }
  ],
  next: [
    "打开 https://pancake.waffo.ai/store/supper-swap-qcnykv9e 后台，新建 1 个一次性商品「20-Dinner Four-Week Offline Pack」定价 $5，successUrl 指向 GitHub Pages 上的 download/<id>.html（照抄 vintage-paper-store/build_delivery.py 与 delivery_manifest.json）。把结账链接发我，我当天把入口接到 planner.html、pack-calculator.html、README 和 feedback.html 的 $5 题目后面。",
    "给 12-23 新加的购买后回访补上漏斗计数：免费工具完成 → 结账点击 → 成交。对照今天 StoreLight 的 37 次访问 / 2 个账号 / 1 人付 $19，你现在连「有多少人点了买」都还看不到。",
    "对照今天外部素材：BookWitch 179.6K 访客收 $6,619，poket.cam 123.6K 访客收 $111，差的是收费脊梁不是流量。把 Supper Swap 的付费墙放在「拿走四周离线包」，别把免费工具继续打磨成第二个 poket.cam。"
  ]
};
