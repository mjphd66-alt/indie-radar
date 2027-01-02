# 独立开发者跟踪名单（每日抓取目标）

每日更新任务按此名单去 X / Indie Hackers / Hacker News / Product Hunt / 个人博客抓"观点"和"项目动态"。
名单可由用户随时增补；新增人物时给一个稳定的 `id`（英文短横线小写）。

## A. 核心人物（网站原有 + 已知头部，重点每天扫）

| id | 姓名 | X 账号 | 主要阵地 | 关注什么 |
|----|------|--------|----------|----------|
| levelsio | Pieter Levels | @levelsio | x.com / levels.io | 新产品上线、收入数字、极简打法观点 |
| marclou | Marc Lou | @marc_lou | x.com / Indie Hackers | ShipFast、黑客松、公开构建复盘、选题观点 |
| dannypostma | Danny Postma | @DannyPostma | x.com | SEO 品类占位、联盟营销、AI 产品 |
| tony dinh | Tony Dinh | @tdinh_me | x.com / Substack | TypingMind、BYOK、不投广告的增长观 |
| jon yongfook | Jon Yongfook | @yongfook | x.com / 博客 | 50:50 编码/营销、Bannerbear 复盘 |
| solo biz | SoloBiz / 公开构建 | — | solobiz.cc | 公开构建方法论、贴证据的观点 |

## B. 扩充人物（英文独立开发圈活跃、值得跟）

| id | 姓名 | X 账号 | 主要阵地 | 关注什么 |
|----|------|--------|----------|----------|
| peter levels 系 | Rob Walling | @robwalling | MicroConf / 博客 | SaaS 增长、bootstrap 方法论 |
| jason cohen | Jason Cohen | @asmartbear | 博客 / Indie Hackers | 定价、创业心态经典观点 |
| sahil | Sahil Lavingia | @shl | Gumroad / 博客 | 一人公司、公开收入 |
| patrick collins | Patrick Collins | @patrickcollins | Stripe / 博客 | 支付、创业早期观点 |
| dhh | DHH | @dhh | 37signals / 博客 | 小团队、反 VC、软件工艺 |
| gergely | Gergely Orosz | @GergelyOrosz | The Pragmatic Engineer | 工程管理与职业观点 |
| swyx | swyx | @swyx | Latent Space | AI 创业、开发者工具趋势 |
| levels 中文圈 | 小互 / 归藏 等 | — | X /即刻 | 中文独立开发圈的观点与案例转述 |

## C. 聚合源（不针对个人，抓当天热门动态）

- **Hacker News / Show HN**：`https://hn.algolia.com/api/v1/search_by_date?query=Show%20HN&tags=story`（当日新产品）
- **Product Hunt**：`https://www.producthunt.com/feed`（当日发布热门）
- **Indie Hackers**：用搜索 `site:indiehackers.com <关键词>`（RSS 被 Cloudflare 挡，改走搜索）
- **搜索式抓取**（主力）：按人名/话题用 WebSearch 搜近 1 天/近 1 周，如
  - `"Pieter Levels" OR "Marc Lou" indie hacker` + freshness=d1/d7
  - `indie hacker launched revenue December 2026`
  - 中文源：`独立开发 收入 复盘 2026`

## 抓取与去重规则

1. **只抓有出处的内容**：每条观点/动态必须有可点开的 `srcurl`（原始帖、文章、榜单页）。
2. **按 id 去重**：一手动态写入 `feed-data.js`（`when` 用 ISO 日期、`whenSort` 用于排序）、每日案例拆解写入 `daily-data.js`、观点卡写入 `quotes-data.js`，插入前先检查 id 是否已存在；存在则跳过，绝不覆盖历史。
3. **只增不减**：新条目插到数组最前面，历史条目一条不删。
4. **证据分级**：收入数字优先带 RevenueCat / Stripe / 榜单截图等可核验证据；纯口述标 B/C。
5. **两层结构**：观点卡 = 原文 `quote` + 我的解读 `take`；项目动态 = `what/quote` 原文 + `why/learn` 我的看法。
