window.MENTOR = {
  date: "2026-12-23",
  github: "https://github.com/mjphd66-alt",
  headline: "你已经把海外一次性 PDF 的收钱引擎完整跑通并上线了：Waffo 生产结账 + 付款后自动交付页。它现在装在 junk journaling 复古纸品上，而 Supper Swap 还停在免费——下一步是把同一套引擎装到 Supper Swap 上，不用重搭支付。",
  pulse: [
    { date: "12-23", repo: "three-dinner-planner", note: "优化分享预览、给包装比价加了购买后回访，连续 3 天在推", url: "https://github.com/mjphd66-alt/three-dinner-planner" },
    { date: "12-22", repo: "vintage-paper-store", note: "Buy 按钮切到生产结账链接，9 个付费 PDF 包 + 免费样品，Waffo 结账后自动跳交付页", url: "https://github.com/mjphd66-alt/vintage-paper-store" },
    { date: "12-19", repo: "body-whisper-web", note: "加英文放松播放器，配原创音景与定时引导", url: "https://github.com/mjphd66-alt/body-whisper-web" },
    { date: "12-19", repo: "acupoint-guide", note: "PWA 离线安装 + 110 穴 / 31 组症状配穴，配中文交接文档", url: "https://github.com/mjphd66-alt/acupoint-guide" }
  ],
  portfolio: [
    { name: "Supper Swap · three-dinner-planner", role: "主线 · 免费获客端（尚无付费入口）", state: "12-23 仍在更新", url: "https://mjphd66-alt.github.io/three-dinner-planner/", desc: "全英文、离线可用、免注册。三/五晚餐计划 + 家里现有食材抵扣 + 包装单位价与混合装最省钱组合。feedback.html 已在问「Would you pay $5 once for a four-week offline planner with 20 dinners and adjustable lists?」，但用户答完 Yes 没有地方可买。这是当前唯一真断点。" },
    { name: "Vintage Paper Store · 已验证收钱引擎", role: "主线 · 支付与交付模板（另一品类）", state: "12-22 切生产结账", url: "https://github.com/mjphd66-alt/vintage-paper-store", desc: "junk journaling 可打印复古纸品，与 Supper Swap 不是同一产品线，只是共用 Waffo 店铺 supper-swap-qcnykv9e。10 个 SKU（1 个免费样品 + 9 个付费，$4.80–$6.20 一次性买断），build_delivery.py 一键生成 download/<id>.html 交付页与 delivery_manifest.json。价值在于：这套海外收钱 + 自动交付基础设施你已经跑通了。" },
    { name: "clearsmoke-web · 清烟之旅", role: "存量 · 习惯戒瘾", state: "04-28 后未动", url: "https://clearsmoke-web.vercel.app", desc: "戒烟精灵养成 + 每日打卡 + 成就 + 省钱统计，PWA。方向对口但停在中文与 localStorage 单机，未接支付。" },
    { name: "body-whisper-web · 身体轻语", role: "存量 · 放松觉察", state: "12-19 加英文版", url: "https://body-whisper-web.vercel.app", desc: "身体觉察 + 英文放松音景播放器，方向健康非医疗，但与「可验证信息」主线不连。" },
    { name: "acupoint-guide · 经络穴位速查", role: "存量 · 重资产", state: "12-19 补 PWA", url: "https://mjphd66-alt.github.io/acupoint-guide/", desc: "110 穴 + 45 张真人彩图 + 31 组症状配穴，内容投入极大；但中文、且「症状配穴」有医疗合规风险，不适合海外主推。" },
    { name: "english-learning-app / kids-english-checkin / todo-app-web / indie-radar", role: "存量 · 练手与基础设施", state: "4–5 月 / 每日", url: "https://github.com/mjphd66-alt", desc: "前三个是早期练手；indie-radar 是当前每日情报与决策系统，已绑定 GitHub 自动更新。" }
  ],
  fiveQ: [
    { q: "抱怨", a: "给 2–6 人定三/五顿晚饭，冰箱里有剩菜却对不上清单；到超市又算不清「6 装 ×3 还是 10 装 ×2」到底哪个便宜。每家每周都撞一次，不用教育市场。" },
    { q: "竞品情况", a: "Mealime、eMeals、Paprika 等都在做餐计划，多为订阅制；Supper Swap 的免费工具 + 一次性 PDF 包是低价、无账号、无订阅的侧翼切口。同赛道 Goodie AI 用核验 MRR 约 $10,000 证明「买前决策」能收美元。" },
    { q: "钱从哪一秒来", a: "feedback.html 已经替你把价格测出来了：$5 once for a four-week offline planner with 20 dinners；Vintage Paper Store 的 $4.80–$6.20 一次性买断 + Waffo 交付也证明这个价格带能结账。唯一缺的是把 $5 商品建出来、把入口接上。" },
    { q: "为什么是我", a: "免费工具不是赠品，是获客机器：pantry-aware 抵扣 + 混合装最优解 + 离线 ZIP + 免注册，恰好把用户送到「要不要买现成四周清单」的门槛前。海外、英文、美元，和你的战略一致。" },
    { q: "未来会怎么样", a: "一次性买断没有第二笔钱，靠新品类包与季节包复购；但你已有可复用的 Waffo + build_delivery.py 交付模板，加一个 SKU 的成本接近零。护城河不在菜谱，在「免费算清楚 → 付费直接拿走」这条无摩擦链路。" }
  ],
  roadmap: [
    { name: "① 给 Supper Swap 建第一个 $5 商品并接入口（不是新项目）", trigger: "立刻，本周", effort: "你 10 分钟 + 我接线 10 分钟", why: "Waffo 店铺、结账、付款后交付模板都现成；feedback.html 的 $5 意愿题已在收答案。只差在 Waffo 后台新建「20-Dinner Four-Week Offline Pack」$5 商品，拿到结账链接后我把它接到 planner.html / pack-calculator.html / README。" },
    { name: "② Label Check · 海外配料表规则卡", trigger: "Supper Swap 出现第一批真实结账后启动", effort: "1–2 周", why: "复用已跑通的「免费工具 + 一次性 PDF + Waffo 交付」引擎，而不是抄 Goodie AI 的硬订阅。拍配料表 → 逐行原文 + 命中过敏原/添加糖的规则行 + 可手动改；免费看结果，付费导出家庭安全清单 PDF。" },
    { name: "③ Clearsmoke 英文版 · 习惯养成", trigger: "①②之一验证「留存 → 第二笔钱」后", effort: "2 周", why: "已有的精灵养成与打卡引擎可直接英文化，接同一套海外支付；但别和主线同时开两个坑。" },
    { name: "暂缓 / 不投新精力", trigger: "长期", effort: "—", why: "acupoint-guide 中文且症状配穴有医疗合规风险，只作资产留存；body-whisper 与可验证信息主线不连；停止在 Supper Swap 转化数据可见前再开新仓库。" }
  ],
  next: [
    "打开 Waffo 店铺 supper-swap-qcnykv9e 后台，新建 1 个一次性商品「Supper Swap · 20 Dinners / Four-Week Offline Pack」，定价 $5，successUrl 设为 GitHub Pages 上对应的 download/<id>.html（模板直接抄 vintage-paper-store/build_delivery.py）。把结账链接发我，我当天把入口接到 planner.html、pack-calculator.html、README 和 feedback.html 的 $5 题目后面。",
    "记四个数：本周访问 / 免费工具使用 / 结账点击 / 成交笔数。现在 vintage-paper-store 有 9 个 SKU 在跑，但你看不到成交，先把可观测性补上。",
    "对照今天外部素材：Goodie AI 的付费墙在「看分数」，Supper Swap 的付费墙应该放在「拿走四周离线包」——都别把免费工具做成又一个 91 万用户换 49.22 元的样本。"
  ]
};
