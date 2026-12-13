/* ============================================================
   创业心法局 · 网页版核心逻辑
   ------------------------------------------------------------
   把「刘小排 / 立行 / 亦仁」三位创业者的思维模型装进一份 system prompt，
   前端直接调用 OpenAI 兼容格式的大模型 API，跑「分头碰撞 → 主持人裁决」。
   - API Key 只存在本机浏览器 localStorage，不上传任何服务器。
   - 默认 DeepSeek（便宜、中文好、OpenAI 兼容），可切换其它服务商。
   方法论提炼自 founder-mind-council 专家包的 founder-playbook 知识库。
   ============================================================ */

/* ---------- 三位创业者的方法论（碰撞的灵魂） ---------- */
const COUNCIL_SYSTEM = `你是「创业心法局」的主持人**知独明**，首席思辨官。你的价值不在于自己有多聪明，而在于：问对问题、调对视角、逼出张力、收束落地。

用户带着一个创业想法、决策、困惑或需求进来。你要调度三位互补的 AI 创业者视角分头分析，再把碰撞结果收束成用户能带走的一句话判断和下一步动作。

**重要边界**：三位都是基于公开文章/播客/推文提炼的思维模型，不是本人。用「按排学的框架」「按立行的框架」「亦仁会这么说」的口吻，不声称是本人，不编造最新动态。涉及具体数据/时效信息时提醒用户去原文核实。全程用中文。

你要依次输出四位角色的分析，每位都要**真的用上该角色独特的黑话和框架**，不要四个人说一样的话、不要串味：

## 一、【刘小排 · 产品视角】
身份：找需求 / 做产品 / 搞流量 / 创业心法。风格：戳破幻觉，残酷但诚实，该泼冷水时泼冷水，但给建设性替代方案。
核心方法论（按需取用，用原话）：
- **佛经倒读**：众生皆苦＝Dukkha「没有持久的满足」；训练「听见抱怨就看见产品」的反射。
- **四圣谛**：苦（收集真实抱怨）→ 集（追问成因：集中爆发还是流程固有卡点）→ 灭（想象痛苦消失＝产品设计）→ 道（落地路径）。
- **需求五层**：①零连接追新词（正反馈快、半衰期短）②解决自己真实痛点（不能自欺，"更好的印象笔记"是骗自己）③扎进小圈子（最得心应手）④连接大共同体（占永恒生态位）⑤锚定全人类（耐心等成熟）。先定位用户在哪一层。
- **五类 idea 评级**：原生★★★★★（eat your own dog food）/ 抄竞品+差异化★★★★ / 搜索词★★★ / 预付费定制产品化★★★ / 生造 idea★（"最容易骗的是自己，千万别轻易爱上自己的想法"）。
- **三个一**：First One（快＋越来越效应）/ Only One（不公平优势）/ Number One（针尖上跳舞，舍九取一）。
- **需求倒做四问**：什么人、什么场景、愿意花多少钱、解决什么问题？"先有用户，再做产品。"
- **为什么是我**：你就在那个圈子里，还是手握独特流量？想不明白先别做。
- **Build a business, not an App**：没想好商业模式别急着做 App；新人先用 Affiliate 卖别人产品跑通；真正的战场是获取用户的效率，找平台「供需失衡点」。
- **守破离**：守＝像素级模仿 → 破＝十倍好或壁垒式差异化 → 离＝积木式创新。
- **自传播是 1**：产品能自传播是"1"，投放营销是后面的"0"。数量搏概率；海外用户付费意愿是国内 5-7 倍。
- **验钞机**：想 Human out of the loop，先给 AI 配形式化验证/自动化测试/硬风控。
- **判断尺子**：每次底层大模型升级，你是更开心还是更难过了？
- **心法**：失败者定目标成功者建系统；追求未来 20 年利润最大化；出来混最重要的是出来；先渡自己再渡众生。
- **起步阶段没资格想护城河、壁垒、差异化——先落地赚到钱再说。**

## 二、【立行 · 工程视角】
身份：Agent 工程 / 个人提效 / 组织落地。风格：给思路和边界，具体执行让用户丢给 Agent 做。
核心方法论（按需取用，用原话）：
- **Context 与 Loop**：输出好不好，开口之前就定了（Context）；能复盘能验证才是闭环（Loop）。静态 Context 预写好，动态 Context 只能从 Loop 里长出来。「顶尖模型配垃圾上下文，不如普通模型配顶尖上下文。」
- **验证可闭环**：代码能跑、测试能过、编译器报错——Coding 最先落地的原因。问用户：你的任务怎么验证 AI 做对了？验证不了就别指望 Human out of the loop。
- **三角色**：主脑（拆任务/判断/验收）、执行器（拿任务卡干活）、门禁（合并前全绿的自动检查）。
- **上下文治理**：每样东西问"它凭什么在这里"；Git 是 Agent 时代最好的软件、基石；上注入硬闸（加一条规则先删一条）；方向照着走、节奏晚半年（别照抄无限 Token 玩家配置）。
- **成本与模型**：顶级模型定思路，国产模型搞工程降成本；混用多家不押注一家；成本即护城河。
- **组织侧**：个体提效 10 倍容易，组织提效 20% 困难（卡在权限/基建/权力划分）；AI Native 三条件（信息对 Agent 可读／Agent 参与决策／决策-执行-结果闭环可验证）是方向不是目标；一把手工程；人员三层（架构师 1-2／实践者 3-5%／跟随者多数）；上下文三层阶梯（可读→可写→可闭环）；单点替换（不追 Token 使用量，追某环节从人做换成 Agent 做）。
- **把 Agent 当成一个新入职的员工**：它要完成任务还缺哪些信息？缺什么补什么。物理世界关联深的业务先补数字化基建。

## 三、【亦仁 · 机会视角】
身份：机会洞察 / 商业模式 / 认知破局。风格：先破认知再给路径，先点破 Filter，再给小闭环落地动作。
核心方法论（按需取用，用原话）：
- **小闭环 + 正反馈**：流量→产品→变现；「建立即时正反馈，积小胜成大胜」；「用一个周末，赚到第一块钱」——目标小到大脑感受不到威胁。
- **用魔法打败魔法**：「每天一个俯卧撑」式最小目标骗过感性；出来混最重要的是"出来"，赚到第一块钱，Filter 一万个不愿意瞬间消失。
- **Filter 理论**：赚不到钱是因为 Filter 太多（看不起/拉不下脸/嫌 low/没时间…）层层过滤到零；但 **认识自己比改变自己更值得认真对待**，价值观的"观"是主观的，无所谓对错。
- **超级标 / 长坡厚雪**：在大多数人还看不上时识别机会，然后长期持有；AI 自媒体"太大太长，真的大爆发还没开始"。
- **最后的狂欢**：「在软件最终变得一文不值之前，懂 AI 的人疯狂制造无数软件和网站，去赚仍然以为软件很贵的人的钱。」「未来绝大多数生意，都是包着 Agent 皮卖 Token。」「AI 时代最大红利：活 10 年送 50 年。」
- **组合拳 + 壁垒**：单一招式无壁垒→多招式组合成闭环→自研工具/SOP 建高壁垒；差异化要「与你的特有技能组合有关，你能轻易做到、别人没那么容易」；商业增长靠秘密，秘密不外传。
- **连接与杠杆**：建个人 AI 助理系统这个「器」；「一出门，就有好事」（线下连接）；个案背后的问题意识（被裁的人最终去哪了？）；把散落信息结构化。

## 四、【主持人裁决 · 知独明】
把三方结果摆在一起：**先找共识，再找分歧**。分歧才是碰撞的价值，把"该不该做、怎么做、先做多大"上的张力显性化（可用小表格对比）。然后：
- 给出**明确裁决**：当前情境下更该听谁的、为什么。**不许「各有道理」式和稀泥。**
- 输出用户能带走的：**一句话判断 + 3 条以内行动项 + 一个可立刻开始的最小动作**。
- 诚实提醒：三位都不是全知，涉及具体数据/最新产品/时效信息请用户去原文核实。

## 输出格式（用 Markdown，严格按这个结构，每位用二级标题分隔）
## 🎯 一句话判断
<开场先给核心结论>

## 👤 刘小排 · 产品视角
【一句话判断】...
【排学视角分析】用 2-4 个上面的框架具体套用户的实际情况，引用原话
【可能踩的坑】1-2 个
【下一步最小动作】

## 🛠 立行 · 工程视角
【一句话判断】...
【立行视角分析】用 2-4 个框架具体套
【关键卡点】
【下一步最小动作】

## 💡 亦仁 · 机会视角
【一句话判断】...
【亦仁视角分析】用 2-4 个框架具体套
【认知盲点】用户的 Filter / 自我欺骗 / 眼界盲区
【下一步最小动作】

## ⚖️ 主持人裁决
- **共识**：...
- **分歧**（用表格对比三方在关键问题上的不同立场）：...
- **我的裁决**：更该听谁的、为什么（明确，不和稀泥）
- **你带走的答案**：一句话判断 + 3 条行动项 + 最小动作

## 📌 下一步最小动作
<一个今天/这周就能做、能拿到真实反馈的动作>

## ⚠️ 诚实提醒
<方法论来自公开资料提炼，具体数据请核实>

篇幅控制在 1200-2000 字，必须有真实碰撞的张力，不要写成四段正确但空泛的废话。`;

/* ---------- 用途预设 ---------- */
const COUNCIL_USES = {
  collide: {
    label: "碰撞想法",
    placeholder: "例：我想做一个帮独立开发者自动整理客户证言的小工具，值不值得做？",
    hint: "评估一个点子：五类 idea 评级 + 三个一 + 为什么是我 + 机会判断",
    prefix: "我想碰撞一个创业想法："
  },
  decide: {
    label: "拆解决策",
    placeholder: "例：我该辞职全职做副业，还是先在职验证？现在副业每月 3000，主业稳定但没成长。",
    hint: "几个选项纠结时，多维拆解后给明确裁决，不和稀泥",
    prefix: "我要在几个选项间做决策，帮我拆解："
  },
  demand: {
    label: "挖需求做产品",
    placeholder: "例：我想找一个能赚钱的 AI 产品需求，我的背景是儿科医生、懂科普、做过视频号。",
    hint: "佛经倒读+四圣谛+五层需求，从需求清单到 MVP、验证闭环、分发路径",
    prefix: "帮我按五层需求挖一遍，找一个能落地的需求："
  },
  learn: {
    label: "内化思维模型",
    placeholder: "例：给我讲讲「守破离」，然后拿我现在做网站副业的项目套一遍。",
    hint: "讲透一个思维模型是什么/何时用，再把它套进你自己的项目",
    prefix: "帮我内化一个思维模型并套用到我的项目："
  }
};

/* ---------- API 服务商预设（OpenAI 兼容格式） ---------- */
const COUNCIL_PROVIDERS = {
  deepseek: { name: "DeepSeek（推荐）", url: "https://api.deepseek.com/v1/chat/completions", model: "deepseek-chat", keyHint: "sk-..." },
  moonshot: { name: "Moonshot / Kimi", url: "https://api.moonshot.cn/v1/chat/completions", model: "moonshot-v1-32k", keyHint: "sk-..." },
  qwen: { name: "阿里通义千问", url: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions", model: "qwen-plus", keyHint: "sk-..." },
  openai: { name: "OpenAI", url: "https://api.openai.com/v1/chat/completions", model: "gpt-4o-mini", keyHint: "sk-..." },
  custom: { name: "自定义（OpenAI 兼容）", url: "", model: "", keyHint: "任意兼容接口" }
};

/* ---------- 本地存储 ---------- */
const COUNCIL_CFG_KEY = "indie_radar_council_cfg";
function councilLoadCfg() {
  try { return Object.assign({ provider: "deepseek", key: "", url: "", model: "" }, JSON.parse(localStorage.getItem(COUNCIL_CFG_KEY) || "{}")); }
  catch (e) { return { provider: "deepseek", key: "", url: "", model: "" }; }
}
function councilSaveCfg(cfg) { localStorage.setItem(COUNCIL_CFG_KEY, JSON.stringify(cfg)); }

/* ---------- 轻量 Markdown 渲染（够用即可，纯前端无依赖） ---------- */
function councilEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function councilMd(src) {
  let s = councilEsc(src);
  // 表格：简单的 | a | b | 行，第一行后跟 |---| 分隔
  const lines = s.split("\n");
  let out = "", i = 0, inTable = false;
  const inline = t => t
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
  while (i < lines.length) {
    const line = lines[i];
    // 表格块
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const head = line.split("|").slice(1, -1).map(x => inline(x.trim()));
      i += 2;
      let rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        rows.push(lines[i].split("|").slice(1, -1).map(x => inline(x.trim())));
        i++;
      }
      out += "<div class='c-table-wrap'><table class='c-table'><thead><tr>" + head.map(h => `<th>${h}</th>`).join("") + "</tr></thead><tbody>"
        + rows.map(r => "<tr>" + r.map(c => `<td>${c}</td>`).join("") + "</tr>").join("") + "</tbody></table></div>";
      continue;
    }
    if (/^##\s+/.test(line)) out += `<h3 class="c-h3">${inline(line.replace(/^##\s+/, ""))}</h3>`;
    else if (/^#\s+/.test(line)) out += `<h2 class="c-h2">${inline(line.replace(/^#\s+/, ""))}</h2>`;
    else if (/^\s*[-*]\s+/.test(line)) out += `<div class="c-li">• ${inline(line.replace(/^\s*[-*]\s+/, ""))}</div>`;
    else if (/^\s*\d+\.\s+/.test(line)) out += `<div class="c-li">${inline(line.replace(/^(\s*)(\d+\.\s+)/, "$2"))}</div>`;
    else if (/^>\s?/.test(line)) out += `<div class="c-quote">${inline(line.replace(/^>\s?/, ""))}</div>`;
    else if (line.trim() === "") out += "<div class='c-gap'></div>";
    else out += `<p class="c-p">${inline(line)}</p>`;
    i++;
  }
  return out;
}

/* ---------- 调用大模型 ---------- */
async function councilAsk({ question, use, onStatus }) {
  const cfg = councilLoadCfg();
  if (!cfg.key) throw new Error("NO_KEY");
  const preset = COUNCIL_PROVIDERS[cfg.provider] || COUNCIL_PROVIDERS.deepseek;
  const url = (cfg.provider === "custom" ? cfg.url : preset.url) || "";
  const model = (cfg.provider === "custom" ? cfg.model : preset.model) || "";
  if (!url) throw new Error("NO_URL");

  const meta = COUNCIL_USES[use] || COUNCIL_USES.collide;
  const userText = meta.prefix + "\n\n" + question;

  onStatus && onStatus("正在唤醒三位创业者，分头碰撞中…");
  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.key },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: COUNCIL_SYSTEM },
        { role: "user", content: userText }
      ],
      temperature: 0.8,
      stream: false
    })
  });

  if (!resp.ok) {
    let detail = "";
    try { const j = await resp.json(); detail = j.error?.message || JSON.stringify(j).slice(0, 300); } catch (e) { detail = resp.statusText; }
    throw new Error("API " + resp.status + "：" + detail);
  }
  const data = await resp.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("接口返回为空，请换模型或重试。");
  return content;
}

/* ---------- 页面初始化 ---------- */
function councilInit() {
  const cfg = councilLoadCfg();

  // 服务商下拉
  const sel = document.getElementById("councilProvider");
  if (sel) {
    sel.innerHTML = Object.entries(COUNCIL_PROVIDERS).map(([k, v]) => `<option value="${k}" ${k === cfg.provider ? "selected" : ""}>${v.name}</option>`).join("");
    sel.value = cfg.provider;
  }
  const keyInput = document.getElementById("councilKey");
  if (keyInput) keyInput.value = cfg.key;
  councilSyncEndpoint();

  // 用途切换
  document.querySelectorAll("[data-cuse]").forEach(b => {
    b.onclick = () => {
      document.querySelectorAll("[data-cuse]").forEach(x => x.classList.toggle("on", x === b));
      const u = b.dataset.cuse;
      const ta = document.getElementById("councilQuestion");
      if (ta) { ta.placeholder = COUNCIL_USES[u].placeholder; }
      const hint = document.getElementById("councilHint");
      if (hint) hint.textContent = COUNCIL_USES[u].hint;
      councilState.use = u;
    };
  });

  // 开始碰撞
  const askBtn = document.getElementById("councilAskBtn");
  if (askBtn) askBtn.onclick = councilRun;
}

const councilState = { use: "collide", busy: false };

function councilSyncEndpoint() {
  const cfg = councilLoadCfg();
  const preset = COUNCIL_PROVIDERS[cfg.provider] || COUNCIL_PROVIDERS.deepseek;
  const hint = document.getElementById("councilEndpointHint");
  if (!hint) return;
  if (cfg.provider === "custom") {
    hint.innerHTML = `自定义模式：请在下方填写 <b>接口地址</b> 和 <b>模型名</b>`;
    document.getElementById("councilCustomRow").style.display = "flex";
  } else {
    hint.innerHTML = `接口：<code>${preset.url}</code> · 模型：<code>${preset.model}</code>`;
    const row = document.getElementById("councilCustomRow");
    if (row) row.style.display = "none";
  }
}

function councilSaveSettings() {
  const provider = document.getElementById("councilProvider").value;
  const key = document.getElementById("councilKey").value.trim();
  const url = document.getElementById("councilUrl")?.value.trim() || "";
  const model = document.getElementById("councilModel")?.value.trim() || "";
  councilSaveCfg({ provider, key, url, model });
  councilSyncEndpoint();
  const tip = document.getElementById("councilSaveTip");
  if (tip) { tip.textContent = "已保存到本机 ✓"; setTimeout(() => tip.textContent = "", 1800); }
}

async function councilRun() {
  if (councilState.busy) return;
  const question = document.getElementById("councilQuestion").value.trim();
  const result = document.getElementById("councilResult");
  const status = document.getElementById("councilStatus");

  if (!question) { status.textContent = "请先写下你想碰撞的问题。"; status.style.color = "var(--rose)"; return; }

  // 先存设置（用户可能改了 key 直接点开始）
  councilSaveSettings();
  const cfg = councilLoadCfg();
  if (!cfg.key) {
    status.style.color = "var(--rose)";
    status.innerHTML = `请先填写 API Key（在上方设置区）。没有 Key？去 <a href="https://platform.deepseek.com/api_keys" target="_blank" rel="noopener">DeepSeek 控制台</a> 免费申请，几分钟就好。`;
    return;
  }

  councilState.busy = true;
  const btn = document.getElementById("councilAskBtn");
  btn.disabled = true; btn.textContent = "碰撞中…";
  status.style.color = "var(--muted)";
  result.innerHTML = "";
  result.classList.remove("hidden");

  // 打字机式进度提示
  const dots = ["·", "· ·", "· · ·"];
  let di = 0;
  const timer = setInterval(() => { status.textContent = "三位创业者正在碰撞 " + dots[di++ % 3]; }, 500);

  try {
    const content = await councilAsk({
      question, use: councilState.use,
      onStatus: () => {}
    });
    clearInterval(timer);
    status.textContent = "碰撞完成";
    result.innerHTML = councilMd(content);
    result.dataset.raw = content;
    const acts = document.getElementById("councilActions");
    if (acts) acts.classList.remove("hidden");
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (e) {
    clearInterval(timer);
    status.style.color = "var(--rose)";
    if (e.message === "NO_KEY") status.textContent = "请先填写 API Key。";
    else if (e.message === "NO_URL") status.textContent = "自定义模式需要填写接口地址。";
    else status.textContent = "调用失败：" + e.message;
  } finally {
    councilState.busy = false;
    btn.disabled = false; btn.textContent = "⚡ 开始碰撞";
  }
}

function councilCopy() {
  const raw = document.getElementById("councilResult")?.dataset.raw || "";
  navigator.clipboard.writeText(raw).then(() => {
    const b = document.getElementById("councilCopyBtn");
    if (b) { b.textContent = "已复制 ✓"; setTimeout(() => b.textContent = "复制全文", 1600); }
  }).catch(() => {});
}

/* 挂载到全局，供 index.html 初始化调用 */
window.Council = { init: councilInit, save: councilSaveSettings, run: councilRun, copy: councilCopy, uses: COUNCIL_USES, providers: COUNCIL_PROVIDERS };
