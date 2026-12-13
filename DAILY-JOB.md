# Indie Radar 每日更新作业手册（自动化任务每次运行时读这份）

仓库路径：`D:\C盘迁移\indie-radar-work\indie-radar`（下文所有命令都在此目录执行）
线上地址：https://mjphd66-alt.github.io/indie-radar/
GitHub 仓库：`mjphd66-alt/indie-radar`，main 分支，`gh` 已登录且有权限。

## 目标
每天抓取独立开发者（X / Indie Hackers / Hacker News / Product Hunt / 个人博客）的新内容，
提炼成「观点卡」和「项目动态」两类，增量写入数据文件，push 到 GitHub，线上自动同步。
**用户只登录网址就能看到当天更新。**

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
格式见仓库里的 `today.json`（作模板）。两条数组：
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

### 5. 校验
```bash
node -e "global.window={};['quotes-data.js','daily-data.js'].forEach(f=>require('./'+f));console.log('OK',window.QUOTES.length,window.DAILY.length)"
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
