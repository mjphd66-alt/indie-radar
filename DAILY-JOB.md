# Indie Radar 每日更新作业手册（自动化任务每次运行时读这份）

仓库路径：`D:\C盘迁移\indie-radar-work\indie-radar`（下文所有命令都在此目录执行）
线上地址：https://mjphd66-alt.github.io/indie-radar/
GitHub 仓库：`mjphd66-alt/indie-radar`，main 分支，`gh` 已登录且有权限。

## 目标（最重要：一手动态流优先）
用户第一诉求：一打开网站，第一眼就看到「关注的独立开发者今天在 X / 博客 / 社区发了什么」的**一手动态流**。
- **最高优先级：`feed-data.js`（一手动态流）**——谁、在哪个平台、什么时间、发了什么原文、可点开的原帖链接。每天必须尽力新增 3-8 条真正的新动态，按 when 时间倒序展示在首屏。
- 次要：`daily-data.js`（项目动态拆解）、`quotes-data.js`（观点卡），作为下钻内容，有真材料就加，没有可少加。
- 静态板块：`links-data.js`（开发者常用网址导航，52 个站点，来自刘小排推荐 + 本站信息源）——**一般不用每天改**，除非发现新工具或某个网址失效。它只负责一键直达，不参与每日抓取。

**当前网络约束（实测 2026-12-13）：** X.com、Nitter、Bluesky API、Mastodon、Indie Hackers RSS、Reddit JSON、Google News RSS、rsshub 全部连不通。稳定可用的是：HN Algolia API、Product Hunt feed、开发者个人博客（如 levels.io）、以及 WebSearch。抓取一律走这些。X 上的 AI Builder 原帖改由 `fb_bridge.py` 走 follow-builders 中央 feed 获取（无需直连 X）。

## 一手动态流的可行抓法（feed-data.js）
1. `python fetch_candidates.py` → Hacker News 的 Show HN（作者本人当天发的新品，带精确时间/作者/objectID）和 Product Hunt 当日热门。Show HN 的 url 用 `https://news.ycombinator.com/item?id=<objectID>`。
2. 开发者本人博客：levels.io 可访问，抓首页文章列表 + 文章页 `datePublished`。最近文章是 Levels 的一手发布。
3. WebSearch 搜关注的人近 1-2 天动态，如 `"Pieter Levels" OR "Marc Lou" indie hacker`（freshness=d2）、`独立开发者 上线 收入 复盘`。可用镜像源：GeekNotes 每日科技推文、Doomers.ai launch 追踪、什么值得做(stringers.io)、theaireceipts、MakerGain——它们会引用 X 原帖原文和日期。
4. 每条必须有 `url`（原帖/原文可点开）、`when`（尽量精确到日期）、`text`（原文，保留英文原话）、`cn`（中文提要）、`platform`、`who`、`tag`。
5. 抓不到真动态就如实跳过，绝不编造、不拿旧闻冒充今天。

## 每次运行步骤

### 1. 抓候选原料
```bash
python fetch_candidates.py > candidates.json
```
产出 Hacker News 的 Show HN、indie 讨论、Product Hunt 当日热门。

### 2. 补充搜索（主力，必须做）
用 WebSearch 按 `WATCHLIST.md` 的名单和话题搜近 1 天内容，例如：
- `"Pieter Levels" OR "Marc Lou" OR "Danny Postma" indie hacker` （freshness=d2）
- `indie hacker launched revenue MRR December 2026` （freshness=d2）
- 中文圈：`独立开发者 上线 收入 复盘` （freshness=d2）
对候选逐条核实：必须有能点开的原始出处 URL，收入数字优先带 RevenueCat/Stripe/榜单等校验；
**当天没有真正的新内容就如实跳过，绝不编造、绝不用旧闻凑数。**

### 3. 提炼成 today.json
格式见仓库里的 `today.json`（作模板）。三条数组（feed 优先）：
- `feed`（一手动态流，最重要）：`id, who, handle, platform, when, text(原文), cn(中文提要), url, color, tag`
- `quotes`（观点卡）：`id, who, initials, color, topic, quote(原文), take(我的解读), src, srcurl`
- `daily`（项目动态）：`id, name, initials, color, maker, handle, xurl, url, revenue, revSub, evidence, when, grp="每日新增", what, tags, quote, why, learn, src, srcurl`

要点：
- `id` 用英文小写短横线，全局唯一，建议带日期或主题（如 `d-xxx-1214`），避免和已有 id 撞车。
- `quote` 是原文/原话，`take`/`why`/`learn` 是中文解读——保持网站「原文原话 + 我的看法」两层风格。
- 每条 `srcurl` 都填真实可点开的链接。
- `date` 填当天日期。

### 4. 合并入库（脚本自动去重、只增不减、幂等）
```bash
python daily_update.py --in today.json
```
脚本会：按 id 去重、新条目插到数组最前面、历史一条不删、更新 QUOTES_DATE/DAILY_DATE。
重复运行同一份 today.json 不会产生重复条目。
同时脚本会自动调用 `fb_bridge.py`（除非加 `--no-follow-builders`）：从已安装的 `follow-builders` skill 的中央 feed（`raw.githubusercontent.com/zarazhangrui/follow-builders/main/feed-x.json` / `feed-podcasts.json` / `feed-blogs.json`，无需 API Key）同步 26 位 AI Builder 的 X 原帖、播客与官方博客，按 id `f-fb-<tweet_id>` 去重并入 `feed-data.js`，tag 为 `AI Builder` / `AI 播客` / `AI 官方博客`。
新增条目的中文提要先写进 `fb_cn_map.json`（key 为 tweet id，播客为 `pod-<guid前8位>`），再重跑 `python fb_bridge.py` 即可生效；没写映射时会回退到「身份 + 互动数」的事实描述，不编造。

### 5. 校验
```bash
node -e "global.window={};['quotes-data.js','daily-data.js','feed-data.js','links-data.js'].forEach(f=>require('./'+f));console.log('OK',window.QUOTES.length,window.DAILY.length,window.FEED.length,window.LINKS.length)"
```

### 6. 提交并推送（这一步让线上同步）
```bash
git add -A
git commit -m "每日更新 YYYY-MM-DD：新增N条动态+M条观点"
git push origin main
```
push 成功后 GitHub Pages 会自动重新部署，用户刷新网址即见更新。
用 `gh api repos/mjphd66-alt/indie-radar/contents/daily-data.js --jq '.content' | base64 -d | head -12`
确认线上已更新。

### 7. 清理
删除 `candidates.json`、`today.json`（临时文件，不必提交）；若 git 状态干净可跳过。

## 约束
- 只增不减，历史数据永不删除或覆盖。
- 没有可信出处的内容不收。
- 抓取源注意：Indie Hackers 的 RSS 被 Cloudflare 挡（403），Reddit JSON 不通，Nitter(X 镜像)全挂——这几类改走 WebSearch。
- curl 需带 `--ssl-no-revoke`（Windows 证书吊销校验会失败），fetch_candidates.py 已内置。
- 若某天搜不到新内容，如实说明「今日无新增」，不要强行填充。
