window.MENTOR = {
  date: "2026-12-23",
  github: "https://github.com/mjphd66-alt",
  headline: "你已经接上了第一笔真实支付链路：Supper Swap 的 9 个可打印 PDF 包，经 Waffo 以 $4.80–$6.20 一次性买断即时交付。现在最该做的不是再开新坑，是把这条线的转化跑出数字。",
  pulse: [
    { date: "12-23", repo: "three-dinner-planner", note: "优化分享预览、给包装比价加了购买后回访，连续 3 天在推", url: "https://github.com/mjphd66-alt/three-dinner-planner" },
    { date: "12-22", repo: "vintage-paper-store", note: "Buy 按钮切到生产结账链接，接 Waffo 支付与付款后下载页", url: "https://github.com/mjphd66-alt/vintage-paper-store" },
    { date: "12-19", repo: "body-whisper-web", note: "加英文放松播放器，配原创音景与定时引导", url: "https://github.com/mjphd66-alt/body-whisper-web" },
    { date: "12-19", repo: "acupoint-guide", note: "PWA 离线安装 + 110 穴 / 31 组症状配穴，配中文交接文档", url: "https://github.com/mjphd66-alt/acupoint-guide" }
  ],
  portfolio: [
    { name: "Supper Swap · three-dinner-planner", role: "主线 · 免费获客端", state: "12-23 仍在更新", url: "https://mjphd66-alt.github.io/three-dinner-planner/", desc: "全英文、离线可用、免注册。三/五晚餐计划 + 家里现有食材抵扣 + 包装单位价与混合装最省钱组合。有反馈页、购买后回访、分享图、sitemap。这是你完成度最高、最像产品的一款。" },
    { name: "vintage-paper-store", role: "主线 · 收钱端", state: "12-22 切生产结账", url: "https://github.com/mjphd66-alt/vintage-paper-store", desc: "9 个可打印 PDF 包，$4.80–$6.20 一次性买断、无订阅无账号；Waffo 结账后跳 download/<id>.html 即时给 PDF。你过去 10 个仓库里第一次真正把支付链路接上。" },
    { name: "clearsmoke-web · 清烟之旅", role: "存量 · 习惯戒瘾", state: "04-28 后未动", url: "https://clearsmoke-web.vercel.app", desc: "戒烟精灵养成 + 每日打卡 + 成就 + 省钱统计，PWA。方向对口但停在中文与 localStorage 单机，未接支付。" },
    { name: "body-whisper-web · 身体轻语", role: "存量 · 放松觉察", state: "12-19 加英文版", url: "https://body-whisper-web.vercel.app", desc: "身体觉察 + 英文放松音景播放器，方向健康非医疗，但与「可验证信息」主线不连。" },
    { name: "acupoint-guide · 经络穴位速查", role: "存量 · 重资产", state: "12-19 补 PWA", url: "https://mjphd66-alt.github.io/acupoint-guide/", desc: "110 穴 + 45 张真人彩图 + 31 组症状配穴，内容投入极大；但中文、且「症状配穴」有医疗合规风险，不适合海外主推。" },
    { name: "english-learning-app / kids-english-checkin / todo-app-web / indie-radar", role: "存量 · 练手与基础设施", state: "4–5 月 / 每日", url: "https://github.com/mjphd66-alt", desc: "前三个是早期练手；indie-radar 是当前每日情报与决策系统，已绑定 GitHub 自动更新。" }
  ],
  fiveQ: [
    { q: "抱怨", a: "给 2–6 人定三/五顿晚饭，冰箱里有剩菜却对不上清单；到超市又算不清「6 装 ×3 还是 10 装 ×2」到底哪个便宜。每家每周都撞一次，不用教育市场。" },
    { q: "竞品情况", a: "Mealime、eMeals、Paprika 等都在做餐计划，多为订阅制；你的免费工具 + $4.80–$6.20 一次性 PDF 包是低价、无账号、无订阅的侧翼切口。同赛道里 Goodie AI 刚用核验 MRR 约 $10,000 证明「拍照/清单 → 买前决策」能收美元。" },
    { q: "钱从哪一秒来", a: "用户决定「就照这份菜单去采购」的那一秒，买一份 $4.80–$6.20 的可打印 PDF 包，一次性、无订阅。9 个 SKU 与生产结账链接 12-22 已就位，但转化数据还看不见。" },
    { q: "为什么是我", a: "免费工具不是赠品，是获客机器：pantry-aware 抵扣 + 混合装最优解 + 离线 ZIP + 免注册，恰好把用户送到「要不要买现成清单」的门槛前。海外、英文、美元，和你的战略一致。" },
    { q: "未来会怎么样", a: "一次性买断没有第二笔钱，靠的是新品类包与季节包复购；Waffo 是第三方结账，订单与转化必须自己看得见。护城河不在菜谱，在「免费算清楚 → 付费直接拿走」这条无摩擦链路。" }
  ],
  roadmap: [
    { name: "① 收口 Supper Swap（不是新项目）", trigger: "立刻，本周", effort: "半天", why: "免费工具栏与付费 PDF 包分在两个仓库，转化入口与订单数据都还没闭环。先让第一笔 $4.80 可被看见、可被复盘，再谈扩张。" },
    { name: "② Label Check · 海外配料表规则卡", trigger: "Supper Swap 出现第一批真实结账后启动", effort: "1–2 周", why: "复用已跑通的「免费工具 + 一次性 PDF 清单/家庭规则卡」模式，而不是抄 Goodie AI 的硬订阅。拍配料表 → 逐行原文 + 命中过敏原/添加糖的规则行 + 可手动改；免费看结果，付费导出家庭安全清单。" },
    { name: "③ Clearsmoke 英文版 · 习惯养成", trigger: "①②之一验证「留存 → 第二笔钱」后", effort: "2 周", why: "已有的精灵养成与打卡引擎可直接英文化，方向对口；但别和主线同时开两个坑。" },
    { name: "暂缓 / 不投新精力", trigger: "长期", effort: "—", why: "acupoint-guide 中文且症状配穴有医疗合规风险，只作资产留存；body-whisper 与可验证信息主线不连；停止在转化数据可见前再开新仓库。" }
  ],
  next: [
    "打开 vintage-paper-store 的 9 个 Waffo 结账链接，确认哪个包被点了、有没有成交；把免费 planner.html / pack-calculator.html 里指向付费包的入口贴到同一屏。",
    "给 Supper Swap 记一张最简单的账：本周访问 / 免费工具使用 / 结账点击 / 成交笔数，四个数就够，别上复杂分析。",
    "今天外部素材里 Goodie AI 的五问，套到你自己的 Supper Swap 上：它的付费墙在「看分数」，你的付费墙在「拿走清单」——都别把免费工具做成又一个无人付费的 91 万用户样本。"
  ]
};
