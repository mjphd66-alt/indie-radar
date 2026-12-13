# 创业心法局 · 网站整合说明

「创业心法局」已整合进灵感雷达网站。用户在网站上直接输入自己的创业困惑，即可让三位 AI 创业者视角分头碰撞、主持人收束裁决。

## 线上使用

打开网站 → 顶部导航点 **⚡ 创业心法局** → 首次使用填一次 API Key（存本机浏览器）→ 选玩法、写问题、点「开始碰撞」。

## 这个整合包含什么

| 文件 | 作用 |
|------|------|
| `council.js` | 网页版核心逻辑：三位创业者的方法论 system prompt、大模型 API 调用、Markdown 渲染、本地配置 |
| `index.html` | 新增「创业心法局」导航项、页面板块、样式；引入 council.js 并初始化 |
| `founder-mind-council/` | 完整专家包源码（agents 定义、知识库档案、头像、plugin.json），即 WorkBuddy 专家「创业心法局」的原始代码 |

## 三位创业者是谁

- **刘小排**（产品视角）：找需求 / 做产品 / 搞流量。方法论：佛经倒读、四圣谛、需求五层、三个一、守破离、Build a business not an App。
- **立行**（工程视角）：Agent 工程 / 提效 / 落地。方法论：Context × Loop、主脑-执行器-门禁、成本即护城河、AI Native。
- **亦仁**（机会视角）：机会洞察 / 商业模式 / 认知破局。方法论：小闭环正反馈、Filter、超级标、最后的狂欢。
- **主持人知独明**：把三方碰撞收束成「一句话判断 + 行动项 + 最小动作」，明确裁决、不和稀泥。

方法论提炼自 `founder-mind-council/skills/founder-playbook/references/` 三份档案，是公开思想的整理，非本人观点；涉及具体数据请回原文核实。

## 技术说明

- 纯前端实现，无后端。网站是 GitHub Pages 静态站，不需要服务器。
- API 调用走 OpenAI 兼容的 `/chat/completions` 格式，默认 DeepSeek，可切换 Kimi / 通义 / OpenAI / 自定义接口。
- **API Key 只存 localStorage**，不上传本站；请求从用户浏览器直连所选大模型服务商。
- 密钥安全提醒：在公用电脑上用完记得清除。

## 维护

- 想改三位创业者的方法论/提示词：编辑 `council.js` 顶部的 `COUNCIL_SYSTEM`。
- 想加玩法：改 `COUNCIL_USES`。
- 想加服务商：改 `COUNCIL_PROVIDERS`。
