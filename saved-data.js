/* ============================================================
   我存的好文 · 用户发来的有用长文，全文原样保存 + 我的分层提炼
   字段：id / title / titleCn / author / source / srcurl / when /
        tags / readMin / oneLine / mine{why,points[],forYou} /
        sections[{h,t}]  —— t 为原文，段落之间空一行
   新文章插数组最前，历史不删。主文件通过 <script src="saved-data.js"> 读取。
   ============================================================ */
window.SAVED_DATE = "2026-12-21";
window.SAVED = [
  {
    id:"saved-a7s-builder",
    title:"别人卖$299的AI建站模板，我今天免费开源了",
    titleCn:"别人卖$299的AI建站模板，我今天免费开源了",
    author:"刘小排（刘小排r）",
    source:"微信公众号 · 刘小排r（用户 2026-12-21 转发，并说「我也要做」）",
    srcurl:"https://mp.weixin.qq.com/s/4BVg8aS6kbI4XI4yC8TJyg",
    when:"2026-12-21",
    tags:["A7s Builder","AI建站底座","MIT开源","Cloudflare全家桶","Codex盲审","账务系统","独立开发","变现案例"],
    readMin:"约 18 分钟",
    oneLine:"把跑过上千万月活的生产系统抽成 MIT 开源底座，配 AI Agent 一下午建站、学生不到一周收近 300 美元——技术脏活被压平后，剩下的全是「为什么是你」。",
    mine:{
      why:"这篇正好戳在你反复卡住的那一步。你做过 10 个仓库、最用心的 child-growth-web 上了线却没变现，自己总结缺的是「从需求倒着找」；作者把话说得更狠——登录、账本、支付、并发这些脏活被开源底座和 AI 压成一下午的活儿之后，你终于没法再拿「技术太难」当借口，剩下的全部精力都得回答「为什么是我」。他学生临江仙的案例更是给你打了个样：一个德州扑克 AI 教练站，一个下午上线，不到一周收近 300 美元，成本一手牌约七厘人民币。你要做的不是再造一个模板，而是用这套底座把你早就想做的窄工具真正收上钱。",
      points:[
        "真实生产系统 vs 演示站的分水岭，全在没人爱写的脏活里：只剩 1 积分时用户连点两下并发查余额，账本扣成负数；支付回调重发两遍白送一倍积分；买 100 用 30 申请全额退款，剩下 70 照样白嫖；离职员工旧标签页和旧 API Key 还能继续花团队钱。作者拿 299 美元收费模板去年那次六把核心密钥从 /sign-in 源码直接被 curl 扒下来的事故举例——漂亮演示站和每天真金白银过账的生产系统完全是两回事。",
        "最值得偷的方法论：让 AI 写完再在同一个聊天框问「有没有漏洞」等于让考生自己判满分。他走的是「从多个千万月活产品人肉抽底盘 → 独立 Bot 调度 GPT-6.3-Codex 当红队做跨模型只读盲审 → 修完打回再审」，死磕 16 轮。第一轮就拦下 4 个发布阻断和 15 个重要漏洞（注销后旧订阅续费回调还发积分）；到第 10、16 轮已经在模拟同毫秒两条冲突回调乱序到达，本地真库跑 3,701 次签名回调投递、62,461 次库层实核。开源后给自家 Bot 立规矩：日常审社区 PR 最多 1 轮，只卡 P0 和阻塞项——别把活人审疯了。",
        "架构上三件事可直接抄：① 账务规则全压数据库层，43 张 D1 应用表里商业账务占 37 张表 + 26 个库层触发器，余额不够直接 RAISE(ABORT)，45 秒租约防重复下单，退款自动收回未用积分；② 锁死纯 Cloudflare 全家桶（Workers/D1/R2/Queues/Containers/Email/Turnstile），全程官方 cf CLI 禁掉 wrangler，还内置终身生效的 AGENTS.md 防新窗口把 wrangler.toml 塞回来；③ 按产品形态自动选架构，跑代码/分析数据的 Agent 才配沙箱，无限画布类不必，套壳类完全不用——START.md 让 AI 先问清需求再自动挑模块，10 个物理模块按需 --add，不冲掉你爆改过的首页。",
        "学生案例的运营细节比技术更耐看：Cloudflare 授权页默认勾了 477 项权限，Codex 立刻叫停改走官方 cf CLI 压到 5 项；一手牌 AI 深度拆解真实成本 0.001041 美元，重看命中缓存不扣二次分；半小时本地预览嫌首页廉价，没动主线代码，让 Codex 出三版高保真静态 HTML 挑方向，改成深墨绿配黑卡的扑克质感；上线前跑 277 项本地测试 + 84 项正式站检查 + 74 项 SEO 检查全过。开源 84 小时拿到 173 Star、72 Fork、15 个版本、16 个社区 PR。",
        "他把商业模式说得很直白：不装圣人，账就一句——「用 A7s Builder 做出产品，用 A7s Analytics 看懂增长」。底座免费，上线顺手接高免费额度的统计，等你月流量上 million 级再买付费套餐。你先赚到钱，我再赚你后面的服务费。这是值得学的正循环设计：免费层不是慈善，是获客成本。",
        "用法极简：把「请先读 https://builder.a7s.ai/start.md，然后问我想做什么产品。先在我本地做一版能跑的给我试。」这句话发给编程 Agent，它自己读 1,400 多行自包含手册、查本机环境、对齐需求边界，免 Docker 免模型密钥，几分钟出本地可交互预览。想法没钉死时 START.md 还埋了「AI 刘小排」免费产品顾问小程序码。",
        "最后那句收尾要抄下来：跑完整个流程后作者学生回头算，花时间最久的根本不在写代码和接支付，全耗在「写最初的需求文档」和「磨首页第一屏」。这条对你尤其真——你之前的项目往往不是死在技术上，是死在需求没钉死 + 首页没磨对。"
      ],
      forYou:"你已经说了「我也要做」，那就别停在收藏。给你一条最短路径：① 先别 clone 代码，直接把那句话发给 Agent 跑本地预览，确认这套底座在你这台 Windows 机器上能起来；② 产品别从零想，用你最熟的场域——clearsmoke-web（戒烟精灵养成）当年就是「健康但非医疗 + 习惯/戒瘾打卡」的正中靶心，这次给它加一个能收钱的单点：比如「 relapse 复盘 AI 教练」或「个性化戒断进度报告」，参考 Muckless 的打法（一个窄痛点 + 一次付费深拆解 + 缓存复用）；③ 首页第一屏从一开始就让 Agent 出三版高保真 HTML 挑方向，别等半小时预览出来再嫌廉价；④ 支付和账务直接用底座的 37 张表 + 26 个触发器，别自己写。要不要我现在就按第 ① 步在你机器上把 START.md 拉下来、检查环境、跑一版本地预览？"
    },
    sections:[
      {
        h:"引言 · 免费开源一套卖 299 美元的全栈 AI 建站底座",
        t:`哈喽，大家好，我是刘小排。

前几天我推了自己做的网站统计工具 A7s Analytics（a7s.ai），今天轮到它的另一半正式登场了：A7s Builder。

先交代它是什么：一套面向编程 Agent 的全栈 AI 产品建站底座，底层直接从我自己多个产品里提炼出来，其中单一个 Raphael AI 就跑着 300 万月活，几个产品加起来跑过上千万月活，按 MIT 协议免费开源，拿去做收费商业产品就行。

官网在 https://builder.a7s.ai/zh/ ，

开源仓库在 https://github.com/A7s-AI/a7s-builder （请大家帮忙点一个star）。

海外类似的全栈商业模板，便宜的一套卖 299 美元，贵一点的甚至卖到上千美元。今天我直接 MIT 免费开源了。

其实我刚才这个说法可能有点太谦虚了。

因为那些做出 299 美元模板卖给你的人，他们自己并做不出来 Raphael AI 这种几百万月活的工具，所以他们 299 美元的模板到底靠不靠谱，是要打一个问号的。`
      },
      {
        h:"一 · 299 美元买的模板，可能是个草台班子",
        t:`这话不是凭空挑刺。

去年，市面上有一个非常流行、卖 299 美元的收费建站模板，突然爆出了一次大规模安全事故。

那天有位朋友急匆匆给我发微信提醒，我点开一看直接看乐了：这套收费模板的登录和注册页面写漏了配置，随便在终端敲一条 curl 命令去扫目标网站的 /sign-in 路径，直接就能从网页源码里把 google_client_secret、github_client_secret、stripe_secret_key、r2_secret_key、resend_api_key、kie_api_key 这六把服务端核心密钥全扒下来。

朋友知道我有网站也用了这套别人的商业Starter，就赶紧私聊我，让我尽快修复，并且在微信里甩了四个字：草台班子。

等模板作者匆忙把漏洞补上的时候，群里已经有倒霉的站长被连夜刷掉了好几千美元。

我不点名这是哪家产品，这个漏洞去年也早就修掉了。我把这张聊天记录翻出来，只想讲一个大家平时很容易忽略的现实。

写一个看着漂亮的演示站，和扛住几百万真实用户、每天真金白银过账的生产系统，完全是两回事。

很多卖商业模板的人，自己压根没操盘过大规模真产品，平时录宣传视频全走最顺利的那一条路。可你真花 299 美元买回去挂上收款按钮，死的全在那些没人爱写的脏活里：只剩 1 个积分，用户手快连点两下并发查余额，账本直接扣成负数；支付平台网络抖动重发了两遍回调，白白多送一倍积分；用户买 100 积分用了 30 分申请全额退款，剩下 70 分照样白嫖；团队把离职员工踢出去了，对方的旧浏览器标签页和旧 API Key 还能继续花团队钱。

别说卖 299 美元的模板，很多人自己拿 Codex 从零「许愿式编程」搓网站，也全栽在这一关。首页半小时就能搓出来，真敢打开收款链接，后台分分钟乱成一锅粥。`
      },
      {
        h:"二 · 从千万月活底盘提炼，再人肉配 Codex 死磕 16 轮盲审",
        t:`现在满大街都在吹「AI 写生产代码」，但 90% 的玩法根本经不起推敲。

很多人让 AI 写完代码，顺手在同一个聊天框里问一句：「帮我检查下有没有安全漏洞和 Bug？」

AI 照例顺着夸你两句「架构清晰、逻辑严谨、边界处理到位」，你美滋滋就敢推上生产环境收美元了。这跟让考生自己给自己判满分有什么区别？

我做 A7s Builder 没走「拍脑袋让 AI 从零现搓」那条路。

第一步，先把我自己手上多个产品里能提炼出来的基础架构一点点抽出来做底盘。这些产品加起来跑过月活上千万真实用户，像登录、积分账本、并发扣费、回调对账、私有存储这些脏活，早就在真实大流量里撞过无数次南墙、踩平过无数个坑。

底盘提炼成型之后，我上了人肉把关 + GPT-6.3-Codex 深度审核的双重保险。核心架构边界和账务逻辑我自己人肉逐块盯死，同时拉了另一个独立 Bot，调度 GPT-6.3-Codex（GPT-6.3 Astra xhigh） 当红队死对头，对整个代码仓做跨模型独立只读盲审。

前几天写 GPT-6.3 Astra 的时候我刚吐槽过，GPT 家族天生爱挑刺、怕担责、满嘴免责声明，拿来写公众号文章烦死人，拿来做代码红队简直是天选之子。

第一轮盲审报告砸回来，当场亮了红灯：拦下 4 个发布阻断、15 个重要漏洞。比如用户刚注销账号，几秒后旧订阅的续费回调正好撞进来，系统居然还顺手给已注销账号发了积分；老数据库往新版本升级时，人工调正负分直接撞上了旧表的检查约束。

修完打回再审，不放行就继续修。就这么死磕了整整 16 轮独立盲审。

审到第 10 轮、第 16 轮的时候，连我自己都看愣了：它已经开始疯狂模拟「同一毫秒内收到两条互相冲突的订阅续费回调、并且网络乱序到达」的极端竞态，在本地真实数据库里一口气跑了 3,701 次签名回调投递、62,461 次库层实核，硬是把 72 种事件全排列全压成了零孤行、零外键报错。

抠到最后连我都有点受不了。正式开源之后，我专门给自家 Bot 立了条新规矩：以后日常审社区 PR，Codex 最多只审 1 轮，只卡 P0 和阻塞项，别把提交代码的活人给审疯了。

把这 16 轮抠出来的硬东西落到架构上，主要就是三件事。

第一，账务规则全压进数据库层，绝不指望应用代码自觉。

跨模式一共 43 张 D1 应用表，单是商业账务模块就有 37 张表和 26 个库层触发器，其中 5 个触发器直接管积分。余额不够，数据库层直接 RAISE(ABORT) 拦死；结账有 45 秒租约防重复下单；整包全额退款自动收回没用完的积分，已经消耗掉的部分标出来转站主人工复核；移出团队成员时，触发器同步重置会话并吊销团队密钥。

第二，底座锁死纯 Cloudflare 全家桶，全程官方 cf CLI，彻底禁掉 wrangler。

以前搭个出海站，Vercel、Supabase、AWS S3、Resend 外加一台任务机，光伺候五家平台的账号和环境变量就够喝一壶。A7s Builder 只要你手里有一个 Cloudflare 账号，Workers、D1 数据库、私有 R2 存储、Queues 异步队列、Containers 视频渲染与代码沙箱、Cloudflare Email、Turnstile 无感防刷全部打通。

至于为什么彻底禁掉 wrangler，因为 Cloudflare 新发布的官方 cf CLI 覆盖三千多个完整 API，默认返回 JSON 还自带 cf cli search，天生就是给 AI Agent 干活设计的。生成出来的项目还内置一份终身生效的 AGENTS.md，防止第二天你新开窗口时，Agent 照着旧记忆把 wrangler.toml 塞回来把架构改散。

第三，避免大炮打蚊子，按产品形态自动适配最合适的架构。

做 AI 产品最容易犯的毛病就是大炮打蚊子，不管做什么，上来就把全套重型组件全堆到脸上，结果开发慢、运维重、云账单白花钱。不同的应用，本来就该配不同的技术架构选项和技术栈。

举三个最直观的例子：如果你要做一个能跑代码、能分析数据的 Agent 产品，那必须用到隔离沙箱；如果你要做一个类似无限画布的 AIGC Agent 产品，像 Lovart 那样，就不一定需要沙箱；如果你做的是套壳类 AIGC 产品，那肯定完全不用沙箱。

要把这种架构选型决策做对，需要不少一线工程积累，很多新手和小白用户未必有这个背景知识来判断，也不知道该勾选哪些模块。所以我认真打磨了这份 START.md，让 AI 用自然语言先问清楚你的需求，再自动帮你挑出最合适、不臃肿的技术架构和模块组合。

底层一共拆成 10 个物理模块，第一版先轻装跑通核心流程，真有客户要买会员、建团队或者补沙箱了，再用 --add 按需增量装进去，绝不会把你辛辛苦苦爆改好的首页 src/routes/index.tsx 冲掉。后台开个开关，还能吐出 /agent.md、REST 接口和流式 HTTP /mcp，让外部 Agent 拿用户授权后直接代下单、查进度、扣积分，超时重试共用 taskKey 也不会扣两遍。`
      },
      {
        h:"三 · 还没正式发文章，学生已经靠它收了近 300 美元",
        t:`12 月 14 日晚上我把 A7s Builder 推上 GitHub，15 日在公众号悄悄发了一篇一百多字的内测短文，压根还没正式推广。

这三天半里跑出来的真实结果，比我自己吹一百句都管用。

最让我开心的一个案例，来自我的学生临江仙。他昨天发了一篇一万六千多字、带 56 张实拍截图的详细实战文章（并且公众号文章都是复制到我的风格😂）：《拿刘小排的开源模板一下午做个站，不到一周收了近 $300（全流程复盘）》。

他平时常和朋友打德州扑克，觉得市面上专业的 GTO 软件又贵又只扔一堆冷冰冰的概率表，从不解释「为什么这手牌要加注」。于是他备好 26,194 个真实策略节点的数据，拿 A7s Builder 配 Codex 和 GPT-6.3 Astra，做了个叫 Muckless（muckless.com）的德州扑克 AI 教练网站。

从备好需求文档到网站完整上线，他只花了一个下午；发布不到一周，已经收到近 300 美元真钱。

他的实操复盘里有两个细节很耐看。

一个是权限和成本。上云授权时，Cloudflare 浏览器默认页一次勾了 477 项权限，连账单和 DNS 改动全在里面。Codex 扫了一眼立刻叫停，改走官方 cf CLI 重新发起最小范围申请，把权限硬压成了只要 5 项。接通大模型后，他实测跑完一手牌的 AI 深度拆解，真实成本只有 0.001041 美元，差不多七厘人民币，同一手牌重看直接命中缓存不扣二次分。

另一个是很多人最担心的「模板感」。临江仙半小时跑完第一版本地预览时，他自己也嫌首页显得廉价，而且把三个免费工具全摆在首屏，淹没了真正收费的 AI 拆解卖点。

他没动主线代码，直接让 Codex 出了三版高保真静态 HTML 挑方向，几轮微调之后，把首屏改成了下面右边这个深墨绿配黑卡的扑克质感。两张图并排看，谁能看出来底子是同一套开源模板？

Muckless 第一版本地预览（初稿）爆改后正式上线首屏（muckless.com）

上线同步私有仓库前，他顺手跑完了一轮全量验收：277 项本地自动化测试、84 项正式站检查、74 项 SEO 网址检查全部通过，Cloudflare 生产流量 100% 承接。

更让我惊喜的，是仓库里自己长出来的社区活力。

临江仙在测大模型时撞过一个线上小坑：Cloudflare Worker 默认缺一个 redirect 兼容开关。他刚记进问题清单，转头就发现开源仓已经修好了。

出手填坑的，是社区里冒出来的一位神人开发者 @netlogs。

这老哥一边拿 A7s Builder 做自己的真产品，一边顺手把碰到的每一个生产细节全提成了高质量 PR 扔回主仓。短短两天，他一个人就干进了 11 个 PR，从支付跳回早于回调时的自动轮询、账单门户返回保留当前语言，到直接撑起 v1.1.0 里程碑的 Google One Tap、多语 SEO 路径、博客正文按需加载和静态资源一年强缓存。

再加上帮着修 Windows 兼容的 @jidekaixin2dian、修独立版 pnpm 的 @dao1oad 等几位开发者，开源才 84 个小时，还没发过一篇正经推广文章，仓库已经拿了 173 个 Star、72 个 Fork、连发 15 个版本，收到 16 个社区 PR 并合入了 13 个，也被 awesome-cloudflare、awesome-tanstack-start 等 10 个高星开源目录主动收了进去。

买闭源付费模板，你撞了坑只能干等作者什么时候想起来修；MIT 开源把代码摊在阳光下，大家真拿去做生意，坑是全社区一起帮你填的。`
      },
      {
        h:"四 · 怎么选，以及我凭什么免费开源",
        t:`聊到选型，海外主流商业模板整体价位普遍在 200 到 1,500 美元之间。我挑海外最知名、卖得也最贵的 Supastarter（249 到 1,499 美元） 做个直接的 1v1 对照，大家一眼就能看明白各自适合什么场景。

界限我直接说透：如果你团队已经铁了心沿用 Next.js、自建 Kubernetes 和 PostgreSQL，别硬套 A7s Builder，选 Supastarter 这种 Next.js 商业方案更顺手。

顺带说一句，如果你现在已经是 ShipAny 或者 MkSaaS 的付费用户，其实完全可以继续用原版，他们俩的代码质量也挺高的，没必要为了换而换。A7s Builder 是给还没买过模板、或者想直接跑在纯 Cloudflare 体系上用 Agent 干活的朋友，多一个免费开源的硬底座。

那花这么多功夫打磨、连磕 16 轮红队盲审的工程底盘，我直接 MIT 免费送，图什么？

我就不装什么无私奉献的圣人了，这笔商业账极其简单，就一句话：

用 A7s Builder 做出产品，用 A7s Analytics 看懂增长。

建站只是上半场，产品上线后最难的是知道用户从哪来、在哪一步掉头走了、哪篇帖子或哪个 AI 助手带来了真付款。A7s Builder 里已经把 A7s Analytics 的第一方代理、支付收入归因和本机 pnpm growth draft 改版工作流全接顺了。

你在我这儿免费拿底座把产品做出来，上线顺手接上免费额度很高的 A7s Analytics 看数据；等哪天你的产品跑爆了、月流量上到百万千万级，自然会来买 A7s Analytics 的付费套餐。你先赚到钱，我再赚你后面的服务费，这才是能做十年的正经生意。`
      },
      {
        h:"五 · 复制一句话就能试",
        t:`这套模板和传统脚手架最大的区别在于用法。你不用先 clone 一大坨代码啃半天文档，只要把官网首屏这句话复制给你的编程 Agent：

「请先读 https://builder.a7s.ai/start.md ，然后问我想做什么产品。先在我本地做一版能跑的给我试。」

Agent 会自己读完这份 1,400 多行的自包含启动手册，检查你的本机环境、和你对齐需求边界，免 Docker、免模型密钥，几分钟先在你自己电脑上跑出一个免费可交互的本地预览版。

如果你脑子里还比较模糊，连做什么产品都没拿准，也照样能发过去。我们在 START.md 里顺手埋了个小彩蛋，Agent 发现你想法还没钉死时，会弹出「AI 刘小排」免费产品顾问的小程序码，陪你先免费抠清具体用户和痛点再动手。

我其实觉得，我这套 Starter 是不需要教程的。把 start.md 直接发给你的 Agent，你的 Agent 自己就能一步步指导你把产品做出来。不过，如果你对自己的技术实力不太放心，想先看一遍完整实操心里才有底，不妨把我学生临江仙的这篇文章《拿刘小排的开源模板一下午做个站，不到一周收了近 $300（全流程复盘）》直接当成详细教程来看，照着里面的 56 张实拍截图走一遍就全明白了。

不想折腾本机环境的，打开官网 https://builder.a7s.ai/zh/ 也能免登录直接点着试站内三个交互案例（动画 MV 工作室、视频博主报价助手、电商对账助手），先看看这套底座能跑出什么成色。

工具组合上，我现在手头最稳的搭配依然是 GPT-6.3 Astra 配 Codex 或者 Orca（Claude Code 和 Antigravity 也完全兼容）。这次开源后三天半连发 15 个版本，仓库里的 Issue 响应、PR 复测和发版流，很大一部分其实就是我搭的两个 Orca Bot 在后面盯着跑的。

最后借临江仙复盘里最打动我的一段话收个尾。

跑完整个从想法到收美元的流程后，他回头一算，花时间最久的压根不在写代码和接支付上，全耗在了「写最初的需求文档」和「磨首页第一屏」。

当登录、账本、支付、部署这些工程脏活被开源底座和 AI 压成一下午的活儿之后，你终于没法再拿「技术太难」当借口了。剩下的全部精力，都得拿去正面回答那个最要命的问题：

「为什么是我？」

官网地址：https://builder.a7s.ai/zh/

开源仓库（MIT）：https://github.com/A7s-AI/a7s-builder

Agent 启动手册：https://builder.a7s.ai/start.md

东西全摊在这儿了，免费开源，拿去用就行。用顺手了或者踩到什么新坑，直接去 GitHub 仓库提 Issue 或 PR，我们一起把它磨得更趁手。

如果你用A7s Builder做出来了满意的产品，欢迎把截图和网址发到评论区！

AI这么厉害，我们就别袖手旁边了，加入我，成为Builder，亲手做出属于你的产品代表作，才算没有辜负这个时代！

期待你的大作！`
      }
    ]
  },
  {
    id:"saved-dan-deepwork",
    title:"The deep work routine that changed my life (1 hour every morning)",
    titleCn:"改变我人生的深度工作习惯：每天早上 1 小时",
    author:"Dan Koe（@thedankoe）",
    source:"Dan Koe Newsletter / X（用户 2026-12-14 转发）",
    srcurl:"https://x.com/thedankoe",
    when:"2026-12-14",
    tags:["深度工作","每天一小时","杠杆","毕生事业","工匠","自雇","注意力"],
    readMin:"约 22 分钟",
    oneLine:"每天早起 1 小时，只做一件最有杠杆的事，坚持一年＝365 小时——你以为的「没时间」，其实是把时间全花在别人的梦想上。",
    mine:{
      why:"这是 Dan Koe 三篇里最贴你执行层的一篇。前两篇解决「改身份」「做什么」，这篇回答「每天到底怎么安排」。你的历史项目多次停在 5 月、做着做着没兴趣——作者给的解药正是这篇的核心：每天 1 小时只对准一件有意义的项目，靠积累而非爆发。他还直接戳破「人人都能造软件」的幻觉：能造不代表该造，专注一件事才是杠杆。",
      points:[
        "全篇最关键的数字账：每天 1 小时 × 6-12 个月＝365 小时。作者靠每天 2-4 小时做出近 500 万粉丝、约 1000 万美元个人品牌收入、4 本书。他说自己做员工时也只有 1-2 小时——所以「没时间」不是借口，是你没把那 1 小时用在自己的项目上。",
        "「忙碌＝低地位」的历史翻转很有意思：亚里士多德、塞内卡都说忙碌是 Obligation（奴役的标志），闲暇才是有地位和智慧的象征。作者预言钟摆会再次摆回——整天黏在电脑前跟 Claude 来回发消息，会慢慢被看成低地位；留给思考、策略和创造的时间才是真稀缺品。这条对你尤其提醒：别把「我今天跟 AI 聊了很久」当成进展。",
        "「人人都能造任何东西」被他称为「这个时代最大的干扰」。他的反问很硬：人们连饭都不自己做、Uber Eats 花得离谱，你真觉得他们会自己造软件？造一个替代 10-20 美元订阅的工具，不如专注一个每小时能赚 1000 美元的杠杆动作。对你就是：窄工具要造，但别陷在「什么都能造」里不停换方向。",
        "杠杆的算账要记牢：一篇 X 文章 2.6 亿浏览 × 1% 点产品页 × 1% 买 150 美元＝390 万美元。更现实的版本是——持续发帖做到每月几十万曝光，把帖子/落地页/报价的转化率调到「还行」的 2.5%，钱就多到花不完。产品（睡觉时也在卖）＋流量（持续带来曝光），两者都要对准你的毕生事业。",
        "那 1 小时具体干什么，作者给了极简答案：没产品就在这 1 小时里造一个；有了产品就开始写内容。他还引 Jordan Peterson、Huberman——他们不注册成「内容创作者」，只是把痴迷的东西分享出来，内容是用来抓住注意力的载体。",
        "收尾那句可以直接抄当每日开场问：开始工作前先问自己「今天只做一件事，哪件能让我离目标最远？」——大概你从没问过。这就是把第 1 小时锁定在最高杠杆任务上的开关。"
      ],
      forYou:"把三篇连起来就是一条完整链路：fixlife 用早上协议写出反愿景定方向 → lost20s 用 30 分钟练习圈出品牌/内容/产品起点 → 这篇给出每天的节奏：早起 1 小时只做那个起点项目，没产品先造产品，有产品就写内容拉流量。落到你身上：你那些停在 5 月的项目，不是能力问题，是没把「每天 1 小时、一个项目、一年」当成铁律。建议明天就试——早起先问那句「今天只做哪件事」，把 1 小时锁给你的窄工具，做完再碰别的。音频已配，通勤/散步时听，不用盯屏幕。"
    },
    sections:[
      {
        h:"引言 · 如果你能为别人的梦想每天干 8 小时，就能为自己每天干 1 小时",
        t:`The deep work routine that changed my life (1 hour every morning)
改变我生活的深度工作习惯（每天早上1小时）

If you can spend 8 hours building someone else's dream, you can spend 1 hour building your own.
But how you use that 1 hour determines everything.
If you were to focus on the one thing that leads to the most progress toward your ideal life, for 1 hour a day, first thing in the morning when your mind is clear and distractions are minimal, for 6-12 months, that's 365 potential hours invested in the life you want. You can do far more than you think in that amount of time.
For most of my life, I worked 2-4 hours a day.
I feel like influencers flexing their millions put a sour taste in people's mouth, but for the sake of results, I'll flex a bit. Those 2-4 hours are exactly how I built an audience that's closing in on 5 million followers across all platforms, and I've made just around $10m from my personal brand alone, not my other companies. That's the time I used to put out posts, articles, newsletters, YouTube videos and podcasts. That's also how I wrote 2 books with 2 more on the way - no AI writing involved.
And when I had a 9-5 job, I didn't have 12 hours a day to make my side business a success. I had 1-2 hours, and a few more on the weekend.
If you want the stupid simple deep work routine, go ahead and skip to the last section of this letter.
But if you have a greater attention span than a goldfish, and understand that the "actionable advice" you crave so bad means nothing without context, I would encourage you to read every section. Bookmark this if you are short on time and set a reminder to come back to it.
You are free to skip to the later sections, but if you have a greater attention span than a goldfish, I would encourage you to read every section. Bookmark this if you are short on time and set a reminder to come back to it.
Let's discuss why busy people end up on the bottom, why pursuing anything but your life's work is a waste of time - especially as jobs go extinct slowly then all at once, and finally, how to structure your day not only for maximum productivity, but for maximum leverage.
Enjoy.`
      },
      {
        h:"I · 人类历史上大部分时间，最忙的人地位最低",
        t:`I – For most of human history, the busiest people were the lowest status.
Aristotle said we work so that we can have leisure, and that without it no one becomes wise.
Seneca said that the busiest people were often the least accomplished, because they spent their days on everything except their own lives.
Leisure used to be a mark of status while busyness was a mark of obligation. Busyness belonged to slaves, serfs, and laborers who worked from sunrise to sundown.
At some point in the last century, that flipped.
"I'm so busy" became a badge of honor, even when most people knew they were working on nothing meaningful, with nothing to show except time invested in someone else's vision.
I believe that this flip will happen again.
Soon, it will be seen (more than it already is) as low status to be glued to your computer, sending messages back and forth to Claude all day. We all have big dreams and aspirations, but it requires a certain level of creativity to achieve those dreams without 12 hours of "hard work" as your main strategy.
Time for thinking, strategizing, and creativity will be the mark of high status. In many cases, it will be reserved for the rich.
Now, when I say I worked 2-4 hours a day above, that was somewhat of a lie.
As a writer, if you were to add up the time I spend walking, reading, learning, thinking, and even sleeping... I "work" 24 hours a day. Because all of those activities fuel the quality of my writing, and one hour of writing a day can reach millions of people, and if a fraction of those people purchase from me or my business, I can make millions of dollars. Some people can't wrap their head around this, because their income is tied to their time spent doing labor. They do not earn from the creative ability of their mind, which will only become more and more of a requirement in the future.
This is mostly why we're building Eden. It is where you grow your audience and build a digital business. It's where you sell your products, save all your ideas and bookmarks, and turn those unique ideas into content. If that content gets traction, then you promote your work and get paid for it. There's a 30 day sprint that walks you through all of this. It's a measly $5.
这也是我们建造伊甸园的主要原因。这里是你扩大受众并打造数字业务的地方。这里是你销售产品、保存所有创意和书签，并将这些独特创意转化为内容的地方。如果这些内容获得关注，你就能推广你的作品并获得报酬。有一个为期30天的冲刺流程，会带你完成所有这些流程。就5美元而已。`
      },
      {
        h:"II · 历史上的常态是自雇，上班只是暂时的反常",
        t:`II - The historical normal is to be self-employed, working a job was a temporary glitch.
二、历史上的常态是自雇，工作只是暂时的障碍。

Specialization is in fact only a fancy form of slavery wherein the 'expert' is fooled into accepting his slavery by making him feel that in return he is in a socially and culturally preferred, ergo, highly secure, lifelong position.
– Buckminster Fuller
专业化实际上只是一种花哨的奴隶形式，"专家"被欺骗接受奴役，让他觉得自己作为回报是一个社会和文化上更受欢迎、因此高度安全、终身的地位。
——巴克敏斯特·富勒

During Industrialization, everything became a factory.
工业化期间，一切都变成了工厂。
Schools included.
学校也包括在内。
The sole purpose of a school system is to prepare children for the jobs of its time, and the jobs at the time were factory jobs - and I can't help but wonder how education is going to look when the jobs of our time drastically change, or just become meaningless. I believe we are heading into a Second Renaissance, but I'll save that for later.
学校系统的唯一目的就是让孩子们为当时的工作做好准备，而当时的工作岗位还是工厂工作——我不禁想知道，当我们这个时代的工作发生剧烈变化，甚至变得毫无意义时，教育会变成什么样子。我相信我们正走向第二次文艺复兴，但这话留到以后再说。
Bells marked the start and end of the day. Kids are grouped by age, like batches. Subjects are split up, like an assembly line. Grades and tests were quality checks. Students were rewarded for doing what they were told, on someone else's schedule, toward someone else's goal.
铃声标志着一天的开始和结束。孩子们按年龄分组，就像分批一样。科目被分割开来，就像流水线一样。成绩和测试就是质量检查。学生们因为按照别人的时间安排、朝着别人的目标去做被吩咐的事而获得奖励。
Everyone reading this likely went through this system.
读这篇文章的人很可能都经历过这个系统。
And since the mind is shaped through conditioning, and our identity latches onto that which provides us security and comfort, we are all in some way unconsciously tied to a style of work that was only an experiment.
而且，既然心灵是通过条件反射塑造的，我们的身份认同紧紧抓住能提供安全和舒适的东西，我们都在某种程度上无意识地与一种仅仅是实验的工作方式捆绑在一起。
The modern concept of a job is only 100-200 years old. Homo sapiens are 300k years old. Working 9-5, being paid a wage, and having your worth attached to your title is not normal, and it definitely isn't beneficial to how our brains are wired. Life quickly becomes mechanical.
现代对工作的概念只有100到200年的历史。智人已有30万年历史。朝九晚五工作，拿工资，把你的价值挂在头衔上，这并不正常，更绝对不利于我们的大脑结构。生活很快就变得机械化。
Work used to mean owning your work.
工作过去意味着拥有自己的作品。
In 1800, most Americans were farmers, farm workers, or ran a family business. The word "job" meant one piece of work until the late 1700s. It did not mean 40+ years of your life.
1800年，大多数美国人是农民、农场工人或经营家族企业。直到18世纪末，"工作"一词一直指一件工作。它并不意味着你人生中40多年的时间。
The Renaissance ideal was the "universal man" who did many things well. Craftsmen worked under a guild, progressing from apprentice to journeyman to master. "Masterpiece" first meant the work you made to prove you were a master.
文艺复兴的理想是"全才"，即把很多事情都做好的人。工匠们在行会下工作，从学徒到熟练工再到大师。"杰作"最初指的是你为了证明自己是大师而创作的作品。
I believe history is repeating itself, as it always does, and we are entering the era of the craftsman. A craftsman's worth was determined by how they used their tools. Today a laptop, the internet, and AI are cheap tools anyone can own. The craft they pursue, their vision for their work, and obsession over the details is what makes the difference. Anyone can build anything, but attention is finite, so only those who treat their work as their life's work, pouring their heart and soul into what they do will rise above.
我相信历史正在重演，就像往常一样，我们正步入工匠时代。工匠的价值取决于他们如何使用工具。如今，笔记本电脑、互联网和人工智能都是任何人都能拥有的廉价工具。他们所追求的技艺、对工作的愿景以及对细节的执着，才是造成差异的关键。任何人都能创造任何东西，但注意力是有限的，所以只有那些把自己的工作当作毕生事业、倾注心血投入的人，才能脱颖而出。
In The Third Wave, Alvin Toffler had a similar theory.
在《第三波》中，阿尔文·托夫勒提出了类似的理论。
He called it the Electronic Cottage, which he saw as the third wave of work.
他称之为"电子小屋"，视之为第三波工作潮流。
The first wave was farming, people mostly made what they used. The second wave was the factory, which split people into producers and consumers. The third wave is information and computers, where work moves back home. We once again become creators.
第一波是农业，人们大多自己制作所用的东西。第二波是工厂，把人分成了生产者和消费者。第三波是信息和计算机，工作回归家庭。我们再一次成为创造者。
His argument is that a lot of work was "cottage industry," where families spun, wove, and made goods at home. The factory pulled work out of the home and into one big building. He predicted that computers would reverse that and bring work home again (I'm sitting in my office, in my underwear, at 10:09 am, writing this, by the way).
他的论点是，很多工作属于"家庭手工业"，家庭在家里纺纱、织布、制作商品。工厂把工作从家里拉出来，搬进一栋大楼里。他预言电脑会扭转这一趋势，让工作重新回家（顺便说一句，我现在穿着内裤坐在办公室里，上午10:09写这篇文章）。
During the First Wave most people consumed what they themselves produced. They were neither producers nor consumers in the usual sense. They were instead what might be called prosumers.
在第一波时期，大多数人消费的是自己生产的东西。他们既不是通常意义上的生产者，也不是消费者。他们更像是所谓的"生产消费者"（prosumer）。
I believe that's what a creator is. Not a content creator per se, although social media is where a creator would find their audience in today's world, until social media is replaced with another form of media.
我相信这就是创造者的本质。严格来说不是内容创作者，尽管在当今世界，社交媒体是创作者找到受众的地方，直到社交媒体被另一种媒介形式取代。
A friend I have online sells cotton apparel because he is against polyester clothing. I can get my apparel from him. Another online friend teaches philosophy, I can get my education from him. Another sells software. Another sells and ships baked goods. So on and so forth. I can pursue my interests and find a wedge in a digital tribe that I can contribute best to - we call this a "niche." The creator economy has had its ups and downs, but at the end of the day, I see it as a digital society where we can learn, earn, create, and contribute to each other's lives. That is the modern renaissance lifestyle.
我有个网友卖棉质服装，因为他反对涤纶衣物。我可以从他那里买衣服。另一个网友教哲学，我可以从他那里接受教育。还有一个卖软件。另一个卖并配送烘焙食品。诸如此类。我可以追求自己的兴趣，在一个数字部落里找到一个我能贡献最多的切入点——我们称之为"利基market"。创作者经济有起有落，但归根结底，我把它看作一个数字社会，在这里我们可以学习、赚钱、创造，并为彼此的生活做贡献。这就是现代文艺复兴式的生活方式。
Marshal McLuhan called this the global village where our specialist and fragmented civilization begins to retribalize.
麦克卢汉称之为"地球村"，我们这个专业化、支离破碎的文明在这里开始重新部落化。
If you have any desire to pursue your interests, do what you want with your life, and become adaptable enough to not have to worry about job loss:
如果你有任何追求兴趣的愿望，按自己的想法过日子，并变得足够适应力强，不必担心失业：`
      },
      {
        h:"III · 我恳求你，把毕生事业全部押上",
        t:`III – I'm begging you to go all in on your life's work
III——我恳求你全力以赴，投入你毕生的事业

There are almost 7B people on this planet. Someday, I hope, there will be almost 7B companies.
– Naval Ravikant
这个星球上几乎有70亿人口。我希望有一天，公司也将接近70亿家。
——纳瓦尔·拉维坎特

If you are up to date with tech and AI, you've probably heard something like this:
如果你关注科技和人工智能，大概听过类似这样的话：
Software is dead. Info is dead. Companies are dead. Everything is dead. Everyone is just going to build their own software and get the information they need with AI.
软件已死。信息已死。公司已死。一切都死了。每个人都会用AI自己造软件、获取所需信息。
So what do you do when it feels worthless to even start?
那么，当一切看起来连开始都毫无意义时，你该怎么办？
First, everything is not dead. Social media is great at keeping you complacent.
首先，一切并没有死去。社交媒体非常擅长让你自满。
Jake Paul, of all people, has pivoted to the info space - look at his business YouTube channel, because frankly they are still the best way for creators to monetize, even when AI has all information (hint: if someone doesn't know what to ask AI, and they don't know what good advice looks like, then they won't get the information they need - humans will be proxies for education and information for people who resonate with their point of view.)
就连杰克·保罗都转向了信息领域——看看他的商业YouTube频道，因为坦白说，即使AI掌握了所有信息，它们依然是创作者变现的最佳途径（提示：如果有人不知道该问AI什么，也不懂什么是好建议，那他们就得不到需要的信息——人类会成为教育和信息的代理人，服务于那些与他们观点共鸣的人。）
Second, considering people don't even cook their own food and pay far too much for Uber Eats, I highly doubt they will build their own software. Building a tool to replace a $10-20 subscription instead of focusing on one lever-moving action that makes $1000 an hour is foolish.
其次，考虑到人们连饭都不自己做，还为Uber Eats付了过多钱，我非常怀疑他们会自己造软件。造一个替代10-20美元订阅的工具，而不是专注一个每小时能赚1000美元的杠杆动作，是愚蠢的。
Plus, I would rather pay someone who's made it their life's work to create the best, say, content scheduling app than build one myself (although that's what I built), there aren't going to be 1000 content schedulers in the future. I would rather pay the craftsman who is going to obsess over the details, because obsessing over the details myself would just distract me from moving my own priorities forward.
而且，比如说内容排期应用，我宁愿付钱给一个把做最好的排期应用当作毕生事业的人，也不愿自己造一个（虽然那正是我造的）。未来不会有1000个内容排期工具。我宁愿付钱给那个会执着于细节的工匠，因为我自己纠结细节只会分散我推进自己优先事项的注意力。
"Anyone can build anything" is the greatest distraction of our time when we are all painfully aware that long-term focus on one meaningful goal with high potential payoff is what leads to the greatest result and most fulfillment. The future isn't everyone building everything, but everyone building their one thing and trading with each other. A global village.
当我们都痛苦地意识到——长期专注于一个有意义、潜在回报高的目标，才能带来最大的成就和最大的满足——"人人都能造任何东西"就成了我们这个时代最大的干扰。未来不是人人都造一切，而是人人造好自己的那一件，然后彼此交易。一个地球村。
In that case, the best course of action is to discover what your life's work is, and use the tools available to you to build it and spread it to an audience of people who resonate with your mission.
既然如此，最好的做法就是发现你的毕生事业是什么，用手头的工具把它造出来，传播给那些与你的使命产生共鸣的受众。
Your "life's work" is work that allows you, specifically, to unleash the full creative ability of your mind, so that you have a vessel for your potential and contribute to humanity at your fullest.
你的"毕生事业"，是那样一种工作：它让你—— specifically 你本人——能够释放头脑全部的创造力，让你有一个承载潜能的容器，并尽你所能地贡献于人类。
It is difficult to label exactly what your life's work is. It isn't something you need to name. People get hung up on knowing exactly what they do as their life's work. This isn't a job. It's not a set string of tasks. It's a path in the unknown. It is a way of life where your learning, thinking, and acting are in harmony, and you are contributing to yourself and the world in a way only you can.
要精确给你的毕生事业贴标签很难。它也不需要你去命名。人们总纠结于确切知道自己的毕生事业是什么。这不是一份工作。不是一串固定的任务。它是一条通往未知的路。是一种生活方式——你的学习、思考、行动和谐一致，你以只有你能做到的方式，为自己和世界做贡献。
That means the work you choose must be something you have a deep interest in, and allows for near-infinite upward movement.
这意味着你选择的工作必须是你有深厚兴趣的事，并且允许近乎无限地向上发展。
In other words, you'll probably have to become an entrepreneur of some form.
换句话说，你多半得成为某种形式的创业者。
Because with a "job," as we define it today, there tends to be a low skill ceiling. You reach a point where you've learned enough to coast, the work becomes repetitive and mundane, and you get bored with no freedom to grow into your next shell, until even that shell becomes too constrained, so you overindulge in degenerative activities.
因为像我们今天定义的"工作"，技能天花板往往很低。你会到一个阶段，学到的东西足够你混日子，工作变得重复而平庸，你开始无聊，又没有自由成长到下一个"外壳"里，直到连那个外壳都太受限，于是你过度沉溺于堕落性的消遣。
The question then is:
那么问题来了：
How do you find the thing that you, specifically, were meant to do?
你如何找到那件——specifically 你本人——注定要做的事？
And how do you turn that into your work so that you can comfortably survive and reap the meaning that comes from impacting others?
你又如何把它变成你的工作，让你能体面地生存，并收获影响他人所带来的意义？`
      },
      {
        h:"IV · 每天一小时、一个项目、一个未来愿景（含落地做法）",
        t:`IV – One hour a day. One meaningful project. One vision for the future.
四——每天一小时。一个有意义的项目。一个未来的愿景。

Code and media are permissionless leverage. They're the leverage behind the newly rich. You can create software and media that works for you while you sleep.
– Naval Ravikant (again)
代码和媒体是无需许可的杠杆。它们是新富背后的杠杆。你可以创造出在你睡觉时也为你工作的软件和媒体。
——纳瓦尔·拉维坎特（ again ）

To tie this all together:
把这些串起来：
Non-busyness is the new mark of status, and it is required for true creative thinking
不忙碌是新的身份标志，也是真正创造性思维的必要条件
The pendulum is swinging back to self-employment and entrepreneurship being the norm, take advantage early
钟摆正在摆回，自雇和创业重新成为常态——尽早利用这一点
If you want to compete, you must pursue your life's work - you must dedicate yourself to one thing, avoid distractions, not try to build everything, and focus on quality and craftsmanship - or else you will be bucketed in with everyone else producing slop
如果你想竞争，就必须追求你的毕生事业——专注一件事、避免干扰、不要什么都想造、专注于质量和工艺——否则你就会被归进那群批量制造垃圾的人里
All of these things are arguing the importance of one thing - leverage.
所有这些都在论证一件事的重要性——杠杆。
Leverage is getting more of a result per hour of effort, because something other than your time keeps doing the work after you stop.
杠杆，就是每小时努力换来更多结果，因为在你停下之后，有别的东西替你继续工作。
Creative thinking, entrepreneurship (freedom of work), and experience are necessary pre-requisites to leverage. It is the only way to compete in a world of 'everyone can do anything.' Committing to anything but your life's work is a death sentence.
创造性思维、创业（工作自由）和经验是利用杠杆的必要前提。在"人人都能做任何事"的世界里，这是唯一的竞争方式。把精力投入毕生事业以外的任何事，都是死刑。
At a job, the employee mindset you adopt conditions your mind to be anti-leverage. And most people have this way of thinking deeply ingrained in them.
在一份工作里，你采取的员工心态会把你的大脑训练成"反杠杆"的。而大多数人都深深植根了这种思维方式。
Most people need to be told what to do. They have difficulty accepting that anything can be figured out through the process of trial and error - that's how the world as we know it came to be, and people did in fact do incredible things before there were instruction manuals for doing them.
大多数人需要别人告诉他们该做什么。他们难以接受：任何事都能通过反复试错弄明白——我们所知的世界正是这样形成的，早在有说明书之前，人们确实做出了惊人的事。
Most people can't dissociate time from money. They see a task's worth as flat, because as long as they show up for 40 hours a week, they'll get a paycheck. They cannot fathom that there is some way to make an entire months worth of their income in an hour, if they simply focused only on the tasks with the highest leverage.
大多数人无法把时间和金钱脱钩。他们把任务的价值看成平的，因为只要每周露面40小时，就能拿到薪水。他们无法想象：如果只专注杠杆最高的任务，有一种方法能在一小时内赚到一整个月的收入。
As an example, I can publish an X article, and that article can somehow amass a freakish 260 million views, and 1% of those people visit a product page, and 1% of them purchase that product for $150, that's $3.9 million.
举个例子，我发一篇X文章，这篇文章竟然累积了惊人的2.6亿次浏览，其中1%的人访问产品页，1%的人花150美元购买该产品——那就是390万美元。
But those are crazy numbers.
但这些数字太夸张了。
What if you post consistently, to the point of generating a few hundred thousand impressions a month (not that hard to do, if you learn and actually try and don't quit after 2 weeks - it takes longer than 2 weeks to get good at something silly), and you understand that you can tweak the post, the landing page, and the offer to increase conversions to an "okay" 2.5%, then that's more money than you'd know what to do with.
但如果你持续发帖，做到每月几十万次曝光（其实并不难——只要你去学、真的去试、别两周就放弃——要把一件傻事做好，花的时间可不止两周），并且你明白可以调整帖子、落地页和报价，把转化率提高到"还行"的2.5%，那赚到的钱多到你都不知道怎么花。
That's leverage.
这就是杠杆。
You have posts that generate traffic, and you have a product that sells while you sleep. Both are in alignment with your life's work.
你有带来流量的帖子，也有在你睡觉时仍在销售的产品。两者都与你的毕生事业一致。
It's like dating. If you (the product) are valuable, but you don't put yourself in front of men/women (traffic), then you aren't going to get a date. It's obvious. If you (the product) aren't valuable, and you put yourself in front of a ton of men/women (traffic) then you probably won't get a date either, at least not one that you want.
这就像约会。如果你（产品）有价值，却不把自己放到异性面前（流量），你就不会有约会。显而易见。如果你（产品）没价值，却把自己放到一大堆异性面前（流量），你大概也约不到——至少约不到你想要的。
Outside of finding what your life's work is, those are quite literally the only things that matter. Improving what you offer - a product or service - and iterating on your posts, ads, sponsorships or whatever else you use to generate traffic. For someone who doesn't have capital to invest or a proven offer, your best bet is organic posts on social media.
除了找到你的毕生事业之外，这些字面上就是唯一重要的事：改进你提供的东西——产品或服务——并不断迭代你的帖子、广告、赞助或任何用来获取流量的方式。对没有资本可投、也没有经过验证的报价的人来说，最好的选择就是社交媒体上的自然发帖。
I made this Life's Work Finder AI that interviews you to find your life's work, then tells you what your content topics could be, and what first product you could sell, then helps you set it all up in Eden to start posting and selling.
我做了一个"毕生事业发现者 AI"，它会采访你、找出你的毕生事业，然后告诉你内容主题可以是什么、第一个可以卖的产品是什么，再帮你在 Eden 里搭好一切，开始发帖和销售。
Translating this - what do you actually do?
翻译过来——你到底该怎么做？
Block out 1 hour a day.
每天划出1小时。
Work on 1 meaningful project.
投入1个有意义的项目。
Aim for 1 vision for your future.
瞄准1个关于未来的愿景。
Take it 1 day at a time, for 1 year.
一天一天来，坚持1年。
1 hour of deep work is better than 0 hours, and you can drastically change your life in 365 hours.
1小时深度工作胜过0小时，365小时足以彻底改变你的人生。
Then, increase to 2 hours, maybe even 3. You'll have other work to do as well, but I'm more worried about focusing on executing the highest priority, highest leverage task first thing in the morning to ensure it gets done.
然后增加到2小时，甚至3小时。你还有其他工作要做，但我更担心的是：把最高优先级、最高杠杆的任务放在早晨第一件事去做，确保它完成。
Because when was the last time you asked yourself, before you started working, if I were to do one thing today, what would take me the furthest to my goal?
因为，你上一次在开工前问自己"如果今天只做一件事，什么最能推进我的目标"是什么时候？
Probably never.
大概从来没有。
So what do you do during that one hour?
那这一小时里你做什么？
If you don't have a product, build one during that hour.
如果你还没有产品，就用这一小时造一个。
Once you have the product, start writing content.
一旦有了产品，就开始写内容。
That's how businesses are built right now.
现在的企业就是这么建起来的。
Look at Jordan Peterson, Andrew Huberman, and the rest. They probably don't register themselves as "content creators" or "personal brands." They have a deep obsession with their interests, they share their learnings and worldview with the world in hopes of helping people.
看看乔丹·彼得森、安德鲁·休伯曼这些人。他们大概不会把自己注册成"内容创作者"或"个人品牌"。他们对自己的兴趣有极深的痴迷，把所学和世界观分享给世界，希望帮助别人。
They use content as the way to capture attention, because that's where the attention is right now. It doesn't matter if you don't like social media - good luck building a business with the newspaper or radio as your distribution.
他们用内容来抓取注意力，因为注意力现在就在那儿。你不喜欢社交媒体也没关系——想用报纸或广播作为分发渠道来建立生意，祝你好运。
I'll write more on this in future articles.
我会在以后的文章里多写这部分。
For now, you can find more of my writing here, use Eden to grow your audience and start an online business here, and use the Life's Work Finder to implement everything we talked about here.
目前，你可以在这里找到我更多的文章，用Eden扩大受众、开始线上生意，用"毕生事业发现者"来落实我们聊的一切。
– Dan
——丹
1:32 AM · Nov 26, 2026 · 190万 浏览`
      }
    ]
  },
  {
    id:"saved-dan-lost20s",
    title:"I'm 30. If you feel lost in your 20s, read this",
    titleCn:"我30岁了。如果你20多岁感到迷茫，读这篇",
    author:"Dan Koe（@thedankoe）",
    source:"Dan Koe Newsletter / X（用户 2026-12-14 转发）",
    srcurl:"https://x.com/thedankoe",
    when:"2026-12-14",
    tags:["迷茫","技能","创业","做中学","身份认同","无限游戏","个人品牌"],
    readMin:"约 20 分钟",
    oneLine:"别再问「该学什么技能」——迷茫就是既没探索也没投入；出路是现在就造一个自己的东西，在造的过程里该学的自然会来。",
    mine:{
      why:"跟上一篇是同一个作者、同一个内核，但角度更贴你：上一篇讲「先改身份」，这篇直接回答你反复纠结的「我该学什么技能、做什么方向」。作者的答案很硬——技能是学不完也保不住的，唯一稳妥的是「快速学会任何技能并造出别人觉得有价值的东西」的能力。这正好解释了你的卡点：你过去几次都是先想学什么、准备什么，而不是先动手做个什么。",
      points:[
        "最实用的一条：学习顺序是反的。别先买课学完 Photoshop 所有功能再创作——先选一个要做的东西，卡住了再查教程、再问 AI。作者用吉他举例：别人花一个月学 A 和弦是什么，你已经把它用在一首歌里了。对你就是：别先纠结学哪套技术栈，先定一个要做的窄工具，边做边学。",
        "James Marcia 的四象限解释了「迷茫」到底是什么：扩散（没探索也没投入）＝真迷茫；早闭（没探索就投入）＝接受了父母/公司给的路；延缓（探索但不投入）＝课程地狱、教程看完一个又一个，就是不上手；成就（探索后投入）＝选了就做。作者说（做自己的东西）能让你同时完成探索和投入——这跟我们雷达里 Levels「70 个产品成 4 个」、Niko「单站跑通漏斗」是同一件事的不同说法。",
        "「什么技能值钱」是伪命题——五年前高薪的技能今天可能 AI 免费做了。值钱的标准随技术、文化、机会不断变化。真正不过时的能力：捕捉注意力、营销、销售、品牌，以及「快速学会并造出来」。这跟你健康方向的判断一致：你的壁垒不是某项技术，是医学背景 + 窄场景的判断力。",
        "第 III 节的四象限很适合你自照：旁观者（只看不做）、齿轮（融入但没差异化，任何人都可替代＝大多数工作）、隐士（有差异化但没人看见＝饥饿的艺术家）、建造者（既造出只有你能造的，又放到需要的人面前）。作者说「该学什么技能」是烂问题，因为技能只会让你成为更好的齿轮或更有才的隐士。你有医学背景＝差异化素材，缺的是把它放到人前——这正是独立雷达在帮你补的。",
        "他给了一个 30 分钟的练习（文末）：分别写「为什么选你（品牌）／谁会认识你（内容）／你为他们造什么（产品）」三组问题，实在想不出就把每组第一个答案圈起来——那就是起点。我建议你真拿出 30 分钟写一遍，写完发给我，我帮你对着案例库筛一遍可行性。",
        "「对的事不是选出来的，是反复选错试出来的，直到你找到那件拉都拉不走的事。」这句跟我们之前存的 Niko 单站深耕、Levels 试 70 个完全咬合——别在起点追求选对，追求快速试完一个再试下一个。"
      ],
      forYou:"跟上一篇连起来看，两篇正好接成一条链：上一篇（反愿景/身份）解决「我是谁、我要摆脱什么」，这篇解决「那我到底做什么、怎么边做边学」。落到你身上就是三步：① 用上一篇的早上协议写下你受够了什么样的生活（反愿景）；② 用这篇文末 30 分钟练习圈出你的品牌/内容/产品起点——你的医学背景是现成的差异化；③ 拿这个起点去雷达「抱怨→方向」找具体需求，用路飞那套 7 步 SOP 做出来。一个提醒：作者说「唯一出路是创业」是他的立场，别把它当唯一真理；但对「做着做着没兴趣」的你，他开的药——先动手造、在造里面找意义——是对症的。"
    },
    sections:[
      {
        h:"引言 · 未来没有稳定这回事，其实一直都没有",
        t:`DAN KOE

@thedankoe
I'm 30. If you feel lost in your 20s, read this
In the near future...
There will be no stable career.
There will be no guaranteed job.
There will be no one "profitable skill" you can learn.
There will be no certain business model, product, or service you can offer.
Actually... I take that back. That's already how it is. That's always how it has been.
We were sold a lie that things were supposed to be certain. That we were just supposed to go to school, get a job, and everything would turn out just fine. And we ate it up.
The greatest trap is to believe that you will ever reach a point where you've made it, where you can call it quits and coast for the rest of your life. Because if you understand entropy - that everything falls apart unless you keep putting energy into it - you understand that "stagnation equals death" isn't just a fortune cookie quote. It is the reality that the moment you stop moving, learning, and engaging in the process of trial and error, your mind and life start to fall into chaos.
But this isn't anything new. It's simply exaggerated because AI is forcing a change in the way humans act in the world.
In your 20s (or at any age, because the world is making everyone feel as uncertain as they were in their 20s), the main questions on your mind revolve around what you plan to do for the rest of your life.
What skills do you learn?
What work do you do for money?
How do you spend your time, now that you don't have parents to support you or school as a buffer period before you enter the real world?
I believe this is one of my most important letters.
But many of you won't feel that way, because your mind will fight against you in the practice we run through near the end.
All I ask is that you set aside time to internalize what I'm saying here, and stick through the deep uncertainty you will face when we attempt to figure out what you should do with your future.

Promo:
If you have a personal brand, or have been thinking about starting one but:
Don't know what to talk about that gets people to follow you
Feel like you're saying the same thing as everyone else
Don't have unlimited ideas to post about - that help you become an authority
I'm doing a workshop with Paul Musso who grew from zero to 26,000 by talking about his interests, and recently quit his job. He's going to teach the method behind his growth in 2 days. Enroll before then if interested.`
      },
      {
        h:"I · 迷茫就去做点东西，哪怕不是你的「热情」",
        t:`I – If you feel lost, build something. Even if it's not your "passion."

The way people learn something new is backwards.
Let's take Photoshop, as an outdated example.
The "normal" way to learn would be to buy a course, or go to YouTube, or take an entire college design course for 3 months, and proceed to learn every single feature, tool, and functionality inside of Photoshop before you even create an image.
Then, when it's time to create something, you have no idea what to do. This is when you actually start learning. You have a project you are building, you hit a roadblock, then you look up a specific tutorial on how to overcome it, or you ask AI to tell you how to do it, or to just do it for you.
But if you were to start building or creating first, you would learn much faster.
Like learning the guitar.
You can study music theory and learn every note or chord, or you can choose a song you want to play, then figure out how to play the first note, then the second and so on. By the time person A has spent a month learning what an A chord is, you've already used it in a song.
The best way to learn is by choosing something to build, then learning whatever is necessary to build it. That is how you survive any uncertain landscape.
In the future, it doesn't matter what skill you learn. It matters if you can learn any skill, fast, and build something that is perceived as valuable considering the state of technology, culture, and present opportunities.
The same goes for jobs or how you plan to survive.
Most people still have it backwards. The worst thing you can do is be trained into a position set by another person who is in control of the direction of what is being built. The second they decide to pivot, which they will, because they also need to survive, and the survival state of consciousness trumps being a good person, your livelihood is at stake.
If Eden were to somehow be made irrelevant, I'd be very unhappy, but we would pivot fast, and I have a firm belief that we'd get to a few million a year in the span of a month or so. Of course, I have the experience that allows this, but you can only gain that experience by building something, failing, pivoting, and persisting, so you might want to start building something now. The cop-out reaction to this is to assume that everyone else also didn't start from zero.
As an aside, I put everything I've learned from building a $10m one-person business into this PDF. You can take it, just make sure you build something as you learn.
In your 20s, there's a reason you feel lost.
In the 1960s, a psychologist named James Marcia interviewed college students about their careers and beliefs. He found that who you become comes down to exploration (trying things, questioning the path you were handed) and commitment (choosing something and going all in).
You feel lost because you fall into one of the first 3 buckets.
Diffusion - you haven't explored, and you haven't committed. This is what feeling lost actually is.
Foreclosure - you committed without exploring. You took the path your parents, school, or a company handed you. This is the person trained into a position.
Moratorium - you're exploring, but you won't commit. This is the person asking what skill to learn. Course after course. Video after video. Tutorial hell.
Achievement - you explored, then committed. You chose something and built it.
Building something of your own - not chasing the degree or job your parents or society expect you to chase - is how you explore and commit at the same time. You commit to a project, and the project forces you to try things you never would have thought to try otherwise. If it fails, it doesn't really matter, because what else would you be doing with your time?
To the point, stop worrying about what skill to learn that will magically secure your future. That's never how any of this worked. Focus on building something that is valuable, and learn the skills necessary to make it real, get it in front of people, and get them to care.
The problem then is that what is considered valuable always changes. A skill that paid well five years ago might be something AI does for free today.`
      },
      {
        h:"II · 不造自己的东西，人生默认滑向无意义",
        t:`II – If you don't build your own thing, life defaults to meaninglessness.

First, the experience usually occurs when we confront tasks we have a chance of completing. Second, we must be able to concentrate on what we are doing. Third and fourth, the concentration is usually possible because the task undertaken has clear goals and provides immediate feedback. Fifth, one acts with a deep but effortless involvement that removes from awareness the worries and frustrations of everyday life. Sixth, enjoyable experiences allow people to exercise a sense of control over their actions. Seventh, concern for the self disappears, yet paradoxically the sense of self emerges stronger after the flow experience is over. Finally, the sense of the duration of time is altered; hours pass by in minutes, and minutes can stretch out to seem like hours.

– Mihaly Csikszentmihalyi
Chaos is the mind's natural state.
With no task, or nothing to work on, attention starts to wander in the direction of stress and worry.
The brain does this on purpose. It evolved to scan for threats to keep you from resting too long. And when you think about it, bad outcomes vastly outnumber good ones, so a wandering mind tends to find its way to bad outcomes.
When you think about your health, the bad outcomes include heart disease, what foods aren't going to cause cancer (because according to social media, every food, even the healthy ones, causes cancer now), or becoming frail in your old age. The good outcomes, on the other end, are mostly just: good health. The same goes for business. Your mind can wander to all possible bad outcomes, but the main good outcome is: financial success.
The antidote to this scattered, wandering attention is flow.
The flow state, according to Mihaly Csikszentmihalyi, represents order in the mind. It's when attention gets pulled together and thoughts, feelings, and intentions all point at one goal. No attention is left over for worry, and your concept of self seems to disappear. The flow state is regarded as one of, if not the most enjoyable state of consciousness.
One path to a good life, in that case, is to increase both the length and frequency of flow in your life, and decrease time spent doing nothing. Therefore, having something to build is one viable route to achieving that, because it requires self-generated goals, not assigned goals.
Please do not confuse "doing nothing" with "rest." Rest is not doing nothing. Rest is a goal that can be focused on, and is a useful counterbalance to work, especially in today's world where overwork is worn as a badge of honor. Letting yourself and your life go by not choosing an advantageous life direction is what leads to an overwhelming amount of internal chaos.
Now, what are the requirements for reaching the flow state of consciousness?
When a goal's level of challenge is too high for your skill level, you get anxious. This leads to anomie, or that you don't know what's worth your energy.
This is where the "learn first" person lives as we talked about above.
They don't know what's worth aiming at, so every goal feels too big to start.
When a goal's level of challenge is too low for your skill level, you get bored. This leads to alienation, or that you know what you want but can't put energy into it.
This is where the notion of hating your job comes into play. Because at a job, there comes a point where the repetitive string of tasks you perform every day becomes too easy for you. It no longer challenges your skill set. So you begin to live in this state of boredom, with no self-generated goal, and again, your mind begins to fall into chaos - and you think you can't do anything about it, because your survival depends on your ability to make an income, and you believe you don't have enough time on your hands to acquire new skills and create your own work through building something of your own.
In Csikszentmihalyi's "beeper" studies, people carried pagers that went off at random times throughout the day. Each time it went off, they wrote down what they were doing and how they felt.
The results found that people were in flow more when they were at work than when they were at leisure. Leisure gave their mind time to wander, worry, and stress about negative outcomes. However, at work, they still wished they were doing something else, because they were not doing work they found meaningful.
The secret, and it almost seems too obvious to say, is to build something you find meaningful, and find a way to turn it into your full-time work, so that you control what you work on, how long you work, and when you work.
Put differently, the only way out of feeling lost and hopeless is by committing to entrepreneurship. It is the only path that gives you control of this skill to challenge match, allowing you to seemingly control the amount of flow or enjoyment in your life. Of course, life is more complex than that, but from a broad lens, I believe this is the case.
But that doesn't mean entrepreneurship isn't chaotic, or that you will always feel incredible. You won't. The difference between a job and entrepreneurship is that you can actually do something about the chaos. That's the entire point of it. Entrepreneurship is the art of solving problems, and if you don't perceive the chaos in your life as a problem that can be solved, then you aren't doing it right.
That still leaves the question, how in the world do we decide what to build?`
      },
      {
        h:"III · 怎么想清楚这辈子做什么（那种感觉不会消失）",
        t:`III – How to figure out what to do with your life (the feeling never goes away)

My worst fear is staying the same for the rest of my life.
Waking up (because if you look around, everyone is asleep, all you have to be is a little awake to be successful) at 40 and not knowing where the time went.
Opening my eyes in the morning and immediately blasting them with blue light and hundreds of opinions from random strangers on the internet before you even have time to think for yourself.
Yet we all fall into it so easily.
I believe that humans have two fundamental drives that lead to reaching their potential.
Most people suppress these drives, or don't even notice them.
The ones who are curious about them, curious about their potential, can't stop thinking about it. It keeps them up at night. That's why they're obsessed with finding out what "the best skill to learn" is.
The first drive is differentiation, or becoming unique.
The second drive is integration, or contributing to something greater than yourself.
It's reflected in our biology and nature. You started as one cell that split into many identical cells, but then went on to split further and differentiate into unique heart, lung, nerve, bone, and skin cells. At the same moment, those cells integrate into organs and systems that talk to each other through nerves, blood, and hormones.
You only become a living being if both happen, and many people today resemble walking corpses.
Look at the graphic again.
The Spectator does neither. They consume all day and build nothing. This is the worst place to be.
The Cog integrates without differentiating. They're part of something bigger, but anyone could replace them. That's most jobs.
The Hermit differentiates without integrating. They make something unique, but nobody ever sees it. This is the starving artist.
The Builder does both. They make something only they could make, and they put it in front of the people who need it.
This is why "what skill should I learn" is a poor question to ask. A skill alone makes you a better Cog or a more talented Hermit.
Building is the one activity that feeds both drives at once.
Every creative project (a YouTube channel, a newsletter, a digital product) makes you more you.
Every person who gets value from it (a reader, a student, a customer) makes you part of something greater than yourself.
This is why we find games so immersive. You can easily lose weeks, months, or even years leveling up your character in a game, because the requirements for flow are all there. A game has stakes (what's on the line), a clear goal, immediate feedback, and a challenge that rises right as your skill does.
So, the problem isn't that you lack discipline or focus. You have plenty. The problem is that you don't see reality as a game, because you've been a non-player character in the game society laid out for you.
I'll just be plain with you.
You need to start a business. I do not care if you think business is an icky word, or that it's all about selling, or whatever other unexamined belief you have about it. And frankly, there will always be something that humans find valuable and worth paying for, even as AI is continuing to advance and change the value landscape rapidly. If you run a business, you can adapt and pivot with any change. If you have a job at a business that is adapting and pivoting, because your skill set is no longer valuable, you will then be forced to find another job or finally commit to creating your own.
By the way, starting a business does not mean starting a $1 billion dollar company. Not even close. Your business could make ten thousand, twenty thousand, six figures, or as far as you want to take it - because you have the ability to set a higher goal, then acquire the resources and learn the skills necessary to achieve that goal.
Business is a skill you learn by doing. It has three components.
Business = who knows you + what you make or do for them + why they choose you.
Who knows you = content = integration. Sharing your ideas is how you become part of something bigger than yourself.
Why they choose you = differentiation. Your story, your taste, your point of view. The part no one can copy.
What you make or do for them = product = a way to continue doing it as your main focus. Your most transformational knowledge turned into a product they pay for. This is how you get paid, so you can maximize and have a sense of control over your quality of life.
You don't need to complicate it more than that. We live in 2026. Almost 2027. You know you don't need startup capital. You know there's no barrier to entry. You know that social media to attract people is free (outside of time and an investment in your own education). You know that digital products are free to make. And you have no justifiable reason to say "it's saturated" or "there's too many people doing the same thing" when the entire point of brand is to differentiate yourself.
你不需要把事情弄得更复杂。我们生活在 2026 年。快到 2027 年了。你知道你不需要启动资金。你知道这里没有进入门槛。你知道社交媒体吸引人是免费的（除了时间和对自己教育的投入）。你知道数字产品制作是免费的。而当品牌的全部意义就是让自己与众不同时，你没有任何正当理由说「市场饱和了」或者「太多人在做同样的事」。
James Carse wrote about two kinds of games.
A finite game is played to win. An infinite game is played to keep playing.
A job is a finite game. There's a title to earn, a raise to win, and an end date someone else controls.
Entrepreneurship is the bigger game a job is played inside. You can take a job to learn a skill, fund your first project, or meet the right people.
The problem occurs when the job becomes the whole game.
Now, I want you to pull out a notebook. Set a timer for 30 minutes.
Your mind will fight you here. It will tell you that you don't know enough yet. That's the moratorium talking. Write anyway.
Part 1 – Why they'd choose you (brand)
What have you been obsessed with for years, even when nobody paid you for it?
What problem have you solved for yourself that other people still struggle with?
Who were you 2 years ago, and what did that person need?
Part 2 – Who would know you (content)
Who is a few steps behind you on the same path?
Where do those people spend their time online?
What would you want them to say about you a year from now?
Part 3 – What you'd make for them (product)
What's the smallest thing you could make that moves them one step forward? A post, a guide, a template, a tool, etc.
What would you have to learn to make it?
What would make it hard enough to keep you interested?
Now, I want you to take the three questions from each part and combine them into one sentence that describes your business.
If you need to force it, circle the first answer from each part. Boom, that's the starting point of your business. You take your obsession, teach it to those a few steps behind you by posting content on social media, and build a guide, template, or tool that they can pay for.
Now you have plenty of future-proof skills to learn along the way. The ones that don't get replaced like capturing attention, marketing, sales, and branding.
Remember, you're going to question whether or not you're doing the right thing, or whether or not it's going to fail.
That's normal, but also not how this works.
Because the "right thing" isn't chosen, it's discovered by choosing the wrong thing, over and over, until you find the one thing you can't pull yourself away from. A job does not allow for this discovery. Only building one thing, then the next, and the next does. That is the infinite game.
Welcome to the unknown. The most meaningful place to be.
– Dan
P.S. The personal brand workshop with Paul Musso is in 2 days,`
      }
    ]
  },
  {
    id:"saved-dan-fixlife",
    title:"How to fix your entire life in 1 day",
    titleCn:"如何在一天之内重启你的人生",
    author:"Dan Koe",
    source:"Dan Koe Newsletter（用户 2026-12-14 转发）",
    srcurl:"",
    when:"2026-12-14",
    tags:["行为改变","身份认同","反愿景","自律","人生设计","心理"],
    readMin:"约 25 分钟",
    oneLine:"你没到达想去的地方，是因为你还不是那个会到达那里的人——真正的改变不是改行动，是先改身份。",
    mine:{
      why:"你反复说过一个卡点：项目做着做着就没兴趣了。这篇正好讲到病根上——过去你每次都从「改行动」入手（下个决心、定计划、逼自己自律），而作者说那是第二顺序、最不重要的一层。真正要先动的是身份：「我是那种会把这东西做完的人吗？」行动是身份的副产品。这不是鸡汤，他把链条拆得很细，还给了可当天执行的协议。",
      points:[
        "第 I 节最关键一句：想要某个结果，就必须在到达之前先过上能产生那个结果的生活。想减肥的人说「等我瘦下来再享受生活」——这句话就暴露了他到不了。对照你：想做成独立开发的人，得先过上「每天出摊、发布、看数据」的生活，而不是「等有灵感了再开工」。",
        "第 II 节讲「所有行为都有目标」。拖延不是缺自律，是你在无意识地保护自己——怕做完拿出去被评判。quit 不掉那份没前途的工作，不是没勇气，是在追求「安全」。你做着做着没兴趣，也可能是项目一旦做出来就要面对市场检验，潜意识里更想待在「还在准备」的安全区。这层值得你自己对着想想。",
        "第 III 节给了一个身份回路：目标→透过目标看世界→只注意相关信息→行动→反馈→重复成自动→变成「我是这种人」→捍卫这个身份。要打断的是第 6、7 步之间。人一旦把「我是做着做着就放弃的人」写进身份，就会自我捍卫。",
        "第 VI 节的「一天协议」是全文最实用的部分，明天就能做：早上写反愿景（anti-vision，你最不想过的生活），白天定时打断自动驾驶，晚上收敛成方向。注意他特意说：别把这份思考外包给 AI——这条我持保留意见，见下面 forYou。",
        "第 VII 节把人生拆成游戏的六件套：反愿景=赌注、愿景=怎么赢、一年目标=任务、一个月项目=Boss战、每日杠杆=日常任务、限制=规则。这套可以直接套到你任何一个独立开发项目上。",
        "第 V 节控制论那段是给工程师的：智力=得到你想要的东西=能朝目标行动、感知、对比、再行动。低智力的标志是撞墙就撤、不从错误里学。对你就是：一个站没跑通就换下一个，和留下来排查漏斗，是两种智力。这跟 Niko 单站深耕那条心法完全对上了。"
      ],
      forYou:"两条提醒。① 第 VI 节说「别把思考外包给 AI」——我部分不同意：挖反愿景这种要诚实的活，你确实得自己写，我替代不了；但把你的答案整理成结构、对照你的历史项目找出重复模式、定期拿问题打断你，这些正是我最该干的。你负责诚实，我负责整理和提醒。② 这篇偏「心理层」，是正确的地基但不直接给你选题。它跟你真正有用的组合是：早上用它的协议定方向 → 白天用我们雷达里的「抱怨→方向」找具体需求 → 用路飞那套 7 步 SOP 把它做出来。三层刚好接上。"
    },
    sections:[
      {
        h:"引言 · 为什么新年决心没用",
        t:`How to fix your entire life in 1 day

If you're anything like me, you think new years resolutions are stupid.

Because most people go about changing their lives in the completely wrong way. They create these resolutions because everyone else does – we create a superficial meaning out of status games – but they don't meet the requirements for true change, which goes a lot deeper than convincing yourself you're going to be more disciplined or productive this year.

If you're one of these people, I'm not here to talk down on you (I tend to be a bit harsh in my writing). I've quit 10x more goals than I've achieved. I think that should be the case for most people. But the fact that people try to change their lives and utterly fail almost every time holds true.

However, as much as I think new years resolutions are stupid, it's always wise to reflect on the life you hate so you can launch yourself toward something that much better, as we will discuss.

So whether you want to start the business, transform your body, or take the risk toward a more meaningful life without quitting after 2 weeks, I want to share 7 ideas you probably haven't heard before on behavior change, psychology, and productivity so you can do just that in 2026.

This will be comprehensive.

This isn't one of those letters that you read through and forget about.

This is something you will want to bookmark, take notes on, and set aside time to think about.

The protocol at the end (to dig deep into your psyche and uncover what you truly want in life) will take about a full day to complete, with effects that last far longer than that.

Let's begin.`
      },
      {
        h:"I · 你不是因为「没变成那个人」，才到不了想去的地方",
        t:`I – You aren't where you want to be because you aren't the person who would be there

When it comes to setting big goals, people tend to focus on one of the two requirements for success:

Changing your actions to make progress toward the goal (least important, second order)
Changing who you are so that your behavior naturally follows (most important, first order)

Most people set a surface-level goal, hype themselves up to remain disciplined for the first few weeks, then go back to their old ways without much struggle, because they were trying to build a great life on a rotting foundation.

If this doesn't make sense, let's run through an example.

Think of somebody successful. It can be a bodybuilder with a great physique, a founder/CEO worth hundreds of millions, or a charismatic dude who can chat up a group without a shred of anxiety entering his mind.

Do you think the bodybuilder has to "grind" to eat healthy? Does the CEO have to discipline themselves to show up and lead the team? To you, it may seem like that on the surface, but the truth is that they can't see themselves living any other way. The bodybuilder has to grind to eat unhealthily. The CEO has to force themself to lie in bed past their alarm clock, and they hate every second of it (there is nuance here, just entertain me for a second).

To some people, my own lifestyle seems a bit extreme and disciplined. To me, it's natural, and I don't say that to contrast it with any other kind of lifestyle. I simply enjoy living this way. When my mom tells me that I should take a break, go out, and have some fun... I hold my tongue from telling her, "If I weren't having fun, why would I be doing what I'm doing?"

This next sentence may sound simple, but it is baffling how many people don't get it.

If you want a specific outcome in life, you must have the lifestyle that creates that outcome long before you reach it.

If someone says they want to lose 30 pounds, I often don't believe them. Not because I don't think they are capable, but because there are too many times when that same person says, "I can't wait until I'm done losing weight so I can start to enjoy life again." I hate to break it to you, but if you don't adopt the lifestyle that led to you losing the weight, for life, and find a reason with a higher gravitational pull than the one tying you to your previous ways, then you will go straight back to where you started, and you can unhappily say that you wasted the resource you will never get back: time.

When you truly change yourself, all of your habits that don't move the needle toward your goal become disgusting, because you have a deep and profound awareness of what kind of life those actions compound into. You are okay with your current standards because you are not fully aware of what they are or what they lead to. We will discuss how to uncover this, but we need to build up to that.

You say you want to change. You say you want to "become financially free" and "get healthy," but your actions show otherwise for a reason. And it goes a lot deeper than you think.`
      },
      {
        h:"II · 你不是因为「其实不想」，才到不了想去的地方",
        t:`II – You aren't where you want to be because you don't want to be there

Trust only movement. Life happens at the level of events, not of words. Trust movement.

– Alfred Adler

If you want to change who you are, you must understand how the mind works so that you can start to reprogram it.

The first step to understanding the mind is to understand that all behavior is goal-oriented. It's teleological. When you think about it, this is kinda obvious, but when we dig into it, most people don't want to hear it.

You take a step forward because you want to reach a certain location.
You scratch your nose because you want to make the itch go away.

Those ones are clear, but most of the time, your goals are unconscious. You may not realize that when you sit on the couch in the middle of the day, you are trying to burn time before your next responsibility, as one simple example.

On an even more unconscious and complex level, you pursue goals that can harm you, but you justify your actions in a way that is socially acceptable and doesn't make you seem like a loser.

As an example, if you can't stop procrastinating your work, you may justify it with the fact that you "lack discipline," but in reality, you are attempting to achieve a goal like you always are. In this case, that goal could be to protect yourself from the judgment that comes from finishing and sharing your work.

If you say you want to quit your dead-end job, but stay in it without any real reason, you may start to think you don't have enough courage, or that you were never really a "risk taker," but the truth is that you are pursuing the goal of safety, predictability, and an excuse to not look like a failure to everyone else in your life who sees working a dead-end job as a sign of success.

The lesson here is that real change requires changing your goals.

I don't mean setting some surface-level goal because the act of doing that serves an unconscious goal that is actually harming you. That's been ran through enough in the productivity space. I mean changing your point of view. Because that's what a goal is. A goal is a projection into the future that acts as a lens of perception which allows you to notice information, ideas, and resources that aid in you achieving that goal.

Now let's dig a bit deeper, because if you don't understand this, it only becomes more difficult to get out.

I send out letters like these 1-2x a week. If you don't want to miss them, join here. You can also read my book free, other letters, etc.`
      },
      {
        h:"III · 你不是因为「害怕到达」，才到不了想去的地方",
        t:`III – You aren't where you want to be because you're afraid to be there

The important thing for you to remember is that it does not matter in the least how you got the idea or where it came from. You may never have met a professional hypnotist. You may never have been formally hypnotized. But if you have accepted an idea - from yourself, your teachers, your parents, friends, advertisements, from any other source - and further, if you are firmly convinced that idea is true, it has the same power over you as the hypnotist's words have over the hypnotized subject.

– Maxwell Maltz

Here's how you've become who you are today, and how you will become who you will be tomorrow. This is the anatomy of identity:

You want to achieve a goal
You perceive reality through the lens of that goal
You only notice "important" information and ideas that allows you to achieve that goal (learning)
You act toward that goal and receive feedback that you are progressing toward it
You repeat that behavior until it becomes automatic and unconscious (conditioning)
That behavior becomes a part of who you think you are ("I am the type of person who...")
You defend your identity to maintain psychological consistency
Your identity shapes new goals, restarting the cycle, and if that identity is disadvantageous toward a good life, this gets bad very quick

The unfortunate reality is that you must break the cycle between steps 6 and 7, but this process starts when you are a child.

You have the goal of survival.
You are dependent on your parents to teach you how to survive. You had to conform. And since the way most people teach is through reward and punishment, unless you adopt their beliefs and values, you will be punished. You don't actually think for yourself until you see through this.

But your parents have also gone through this process throughout their entire lives. That's where it can get dangerous. Your parents, unless they broke the pattern themselves, were conditioned by the culturally accepted ideas of success from the Industrial age. They also carry the best and worst conditioning from their parents and their parents' parents.

To take it a layer deeper, once you fulfill your physical survival needs (which is quite easy to do in today's world, you're practically born into safety), you start to survive on the conceptual or ideological level. You may not try to protect and reproduce your body, but you absolutely protect and reproduce your mind. It's not difficult to see the war of ideas on the internet, and the participants are individual and group identities.

When your body feels threatened, you go into fight or flight.
When your identity feels threatened, the same thing happens.

If you are heavily identified with a political ideology (by the process we talked about just before), you will feel threatened when someone challenges your beliefs. You literally feel the stress. You feel, emotionally, like you were just slapped in the face. Since most people don't analyze their emotions for truth, you tend to get stuck in echo chambers and double down on claims that harm yourself and others.

If you were raised in a religious household, and did not think for yourself, you will fight and attack others who threaten your psychological safety within that little bubble.

The same thing happens when you unconsciously see yourself as a lawyer, a gamer, or somebody else who would not take the actions to achieve a better life.`
      },
      {
        h:"IV · 你想要的生活，存在于某个特定的心智层级",
        t:`IV – The life you want lies within a specific level of mind

The mind evolves through predictable stages over time.

When you're born, you're like a little survival sponge that absorbs whatever beliefs you can (which are heavily dictated by your culture) so that you can feel safe and secure. And if you don't be careful, your mind may crystalize and it may make it difficult to live a meaningful life.

This has been documented enough in models like Maslow's Hierarchy, Greuter's stages of ego development, Spiral Dynamics, and Integral Theory, each building off of one another, but it's also not difficult to observe in society.

I've talked about these many times, and synthesized them into my own Human 3.0 model with various AI prompts to uncover your level of development and a path forward (open in a tab to read after if you'd like), but here's the 80/20 of the 9 stages of ego development as a refresher (because repetition helps reveal things you didn't notice before, and there are new people reading these letters):

Impulsive — No separation between impulse and action. Black and white thinking. I.e. A toddler hits when angry because the feeling and the behavior are the same thing.
Self-Protective — The world is dangerous and you learn to look out for yourself. I.e. A kid learns to hide report cards, lie about chores, and figure out what adults want to hear.
Conformist — You are your group and its rules feel like reality itself. I.e. Someone who genuinely cannot fathom why anyone would vote differently than their family or group.
Self-Aware — You notice you have an inner life that doesn't match the exterior. I.e. Sitting in church and realizing you're not sure you believe what everyone around you seems to believe, but not knowing what to do with that feeling yet.
Conscientious — You build your own system of principles and hold yourself accountable to them. I.e. Leaving your family's religion after careful study and adopting a personal philosophy you can defend, or building a career plan with clear milestones because you believe the right effort yields the right results.
Individualist — You see that your principles were shaped by context and start holding them more loosely. I.e. Realizing your political views have more to do with where you grew up than objective truth, or noticing that your ambitious career goals were really about earning your father's approval.
Strategist — You work with systems while aware of your own involvement in them. I.e. Leading an organization while actively questioning your own blind spots, or engaging in politics knowing your perspective is partial and shaped by bias you can't fully see.
Construct-Aware — You see all frameworks, including your identity, as useful fictions. I.e. Holding your spiritual beliefs with metaphorically not literally, knowing the map is not the territory, or watching yourself play the role of "founder" or "thought leader" with a kind of gentle amusement.
Unitive — Separation between self and life dissolves. I.e. Work, rest, and play feel like the same thing. There's no one left who needs to become something, just presence responding to what arises.

For most people reading this, I would assume you hover between 4 and 8, which is a huge gap. Those closer to 8 are reading this are doing so to either learn something or pass time in a non-destructive way. Those closer to 4 are really looking for a change. You feel like you are meant for more, but you can't make sense of everything yet, because there's obviously a lot at play.

The good thing is, it doesn't really matter what stage you are in, because moving through any of them follows a pattern.`
      },
      {
        h:"V · 智力，就是得到你想要的东西的能力",
        t:`V – Intelligence is the ability to get what you want out of life

The only real test of intelligence is if you get what you want out of life.

– Naval Ravikant

There is a formula for success.
One ingredient is agency.
One ingredient is opportunity (which many people like to mistake as "privilege" - because they the other ingredients).
The last ingredient is intelligence.

If you have high agency but low opportunity, it doesn't matter how likely you are to act toward a goal, because it isn't a goal that will bear much fruit.
If you have opportunity and agency but low intelligence, then you will never be fully able to benefit from that opportunity.

First, we've talked about agency before here. In terms of opportunity, I can't tell you to change your physical location, but if you don't see the abundance of digital opportunity right in front of you, I don't know what to tell you.

With that said, I want to focus on what intelligence is in the context of these two other ingredients and this letter. For that, we look to cybernetics.

Cybernetics comes from the greek word kybernetikos which means "to steer" or "good at steering."
It's also known as "the art of getting what you want."

So, if Naval's definition of intelligence is getting what you want out of life, understanding cybernetics helps you do that much faster.

Cybernetics illustrates the properties of intelligent systems.
To have a goal.
Act toward that goal.
Sense where you are.
Compare it to the goal.
And act again based on that feedback.

You can judge intelligence based on the system's ability to iterate and persist with trial and error.
A ship blown off course that corrects toward its destination. A thermostat sensing a change in heat and turning on. The pancreas excreting insulin after blood glucose spikes.

What does this have to do with getting what you want out of life?
Everything.

Acting, sensing, comparing, and understanding the system from a meta-perspective is fundamental to high intelligence (with the definition we are using here).

High intelligence is the ability to iterate, persist, and understand the big picture. The mark of low intelligence is the inability to learn from your mistakes.

Low-intelligence people get stuck on problems rather than solving them. They hit a roadblock and quit. Like a writer who fails to build a readership and quits because they lack the ability to try new things, experiment, and figure out a process that works for them (to think that there isn't an effective process you can create is verifiably false, no matter your limiting beliefs, hence being low intelligence.)

High intelligence is realizing any problem can be solved on a large enough timescale. The reality is that you can achieve any goal you set your mind to.

Intelligence is realizing that there is a series of choices you can make which lead to achieving the goal you want. You understand that ideas are hierarchical and that you can't go from papyrus to Google docs in one fell swoop. Even if that goal is impossible right now, you simply don't have the resources – which may be invented over the next few years – to achieve that thing.

When I talk about "goals," and as I will continue repeating, I am not speaking from the typical lens of self-help, although that's a helpful lens to adopt at times.

I am speaking from the lens of teleology or the Greek kosmos – that everything serves a purpose. That everything is a part of a greater whole.

Goals determine how you see the world.
Goals determine what you consider "success" or "failure."
You can try to "enjoy the journey," but if you pursue the wrong goal, you will not enjoy it.

Your mind is the operating system for reality.
That system is composed of goals.
For most people, those goals are assigned to them. Programmed like lines of code in your psyche.
Go to school. Get the job. Get offended. Play victim. Retire at 65.
A known path that doesn't work.

To become more intelligent, you must:
Reject the known path
Dive into the unknown
Set new, higher goals to expand your mind
Embrace the chaos and allow for growth
Study the generalized principles of nature
Become a deep generalist

I understand this may not be the traditional definition of intelligence, but that sequence of steps leads to an extraordinary level of connections in your brain, leading to what we would observe as an intelligent person. Pair that with agency and you've got a winner.

That leads us into the next section perfectly.`
      },
      {
        h:"VI · 如何在一天之内启动全新的人生（完整协议）",
        t:`VI – How to launch into a completely new life (in 1 day)

The best periods of my life always came after a period of getting absolutely fed up with the lack of progress I was making.

How do you dig into your mind?
How do you become aware of your conditioning?
How do you reach profound insights and truths that change the trajectory of your life?

Through the simple, but often painful act of questioning.
Something that so few people do, and you can tell by how they speak or give their thoughts on a specific topic. Questioning is thinking, and very few people do it.

I want to give you a comprehensive protocol that you can use every year to reset your life and launch into a season of intense progress. This protocol helps you ask the right questions.

These questions will cover the macro to the micro: where you want to be, what you need to do to get there, and what you can do immediately to start moving the needle toward that reality.

This will require one full day to complete, so I recommend you follow along with the exact protocol. You will need a pen, paper, and an open mind.

When I observe patterns in people who successfully flip their identity, it happens fast after a build up of tension. Specifically, I've noticed 3 phases that people tend to go through.

Dissonance – They feel like they don't belong in their current life, and become sufficiently fed up with their lack of progress.
Uncertainty – They don't know what comes next, so they either experiment or get lost and feel worse.
Discovery – They discover what they want to pursue and make 6 years of progress in 6 months.

So, our goal with this protocol is to help you reach the point of dissonance, navigate through uncertainty, and discover what it truly is that you want to achieve, so much so that the clarity is overwhelming and distractions no longer hold their weight.

This protocol is structured so that it can be completed in one day. In the morning, you do a psychological excavation to uncover your own hidden motives. During the day, you prompt yourself with interrupts to keep you out of autopilot and contemplate your life. At night, you synthesize the insights into a direction you will start to move in tomorrow.

I cannot guarantee that this will work for everyone, because I cannot guarantee that everyone reading this is in the right chapter of their own story that would make these points impactful. You can't place the climax at the start of the book and expect it to be interesting.

Part 1) Morning – Psychological Excavation – Vision & Anti-Vision

First we must create a new frame, or lens of perception, for your mind to operate from.
This is like creating a new shell, leaving your old one, and slowly growing into it over time. It won't feel like it fits at first. That's a good thing.

Set aside 15-30 minutes (the length of one YouTube video... you can do it) to think about and answer these questions. Do not attempt to outsource this contemplation to AI. I want you to break past the limiter that is on your mind. If you can't answer these immediately, come back to them later.

What is the dull and persistent dissatisfaction you've learned to live with? Not the deep suffering but what you've learned to tolerate. (If you don't hate it, you will tolerate it)
What do you complain about repeatedly but never actually change? Write down the three complaints you've voiced most often in the past year.
For each complaint: What would someone who watched your behavior (not your words) conclude that you actually want?
What truth about your current life would be unbearable to admit to someone you deeply respect?

Those questions are meant to make you aware of the pain in your current life. Now, we need to turn those into what I call an "anti-vision," which is a brutal awareness of the life you do not want to live. That way, you can use that negative energy to aim your efforts in a positive direction and act from a place of intrinsic motivation.

If absolutely nothing changes for the next five years, describe an average Tuesday. Where do you wake up? What does your body feel like? What's the first thing you think about? Who's around you? What do you do between 9am and 6pm? How do you feel at 10pm?
Now do it but for ten years. What have you missed? What opportunities closed? Who gave up on you? What do people say about you when you're not in the room?
You're at the end of your life. You lived the safe version. You never broke the pattern. What was the cost? What did you never let yourself feel, try, or become?
Who in your life is already living the future you just described? Someone five, ten, twenty years ahead on the same trajectory? What do you feel when you think about becoming them?
What identity would you have to give up to actually change? ("I am the type of person who...") What would it cost you socially to no longer be that person?
What is the most embarrassing reason you haven't changed? The one that makes you sound weak, scared, or lazy rather than reasonable?
If your current behavior is a form of self-protection, what exactly are you protecting? And what is that protection costing you?

If you answered those truthfully, and if you are in the right chapter of your life, you will feel a deep sense of dis-ease and possibly disgust for how you are currently living. Now, we need to orient that energy in a positive direction. We need to create a minimum viable vision, because your vision is like a product. It starts out unclear, but with time and experience, it grows stronger and more potent.

Forget practicality for a minute. If you could snap your fingers and be living a different life in three years, not what's realistic, what you actually want? What does an average Tuesday look like? Same level of detail as question 5.
What would you have to believe about yourself for that life to feel natural rather than forced? Write the identity statement: "I am the type of person who..."
What is one thing you would do this week if you were already that person?

Answer all of those first thing in the morning tomorrow.

Part 2) Throughout The Day – Interrupting Autopilot – Breaking Unconscious Patterns

These journaling exercises are cute, but we want real change.
Frankly, that's not going to happen if you don't break the current unconscious patterns that are keeping you the same.

Throughout the day, I want you to contemplate on everything you journaled in part one. Beyond that, I don't want you to forget to contemplate. Please take this seriously. You aren't going to change by doing the same thing for the rest of your life. You need to consciously force a pattern break.

Take the time right now to create reminders or calendar events in your phone. Include the question in the reminder or event so that you can immediately start thinking about it.
The more random and non-conflicting with your schedule there are, the better.

11:00am: What am I avoiding right now by doing what I'm doing?
1:30pm: If someone filmed the last two hours, what would they conclude I want from my life?
3:15pm: Am I moving toward the life I hate or the life I want?
5:00pm: What's the most important thing I'm pretending isn't important?
7:30pm: What did I do today out of identity protection rather than genuine desire? (Hint: it's most things you do)
9:00pm: When did I feel most alive today? When did I feel most dead?

To add a bit more fuel to the fire, schedule these questions during times where you are either commuting, walking, or lying around.

What would change if I stopped needing people to see me as [the identity you wrote in question 10]?
Where in my life am I trading aliveness for safety?
What's the smallest version of the person I want to become that I could be tomorrow?

Part 3) Evening – Synthesizing Insight – Entering A Season Of Progress

If you followed that process, I would be surprised if you didn't have at least one profound insight that could alter the course of your life. Now, we need to make those known, integrate them into who we are, and act on them to begin solidifying our journey to a new level of mind.
如果你遵循了这个过程，我会很惊讶你没有至少一个深刻的领悟，足以改变你的人生轨迹。现在，我们需要让这些想法被认识，将它们融入我们的自我，并付诸行动，开始巩固我们迈向新思维层次的旅程。

After today, what feels most true about why you've been stuck?
What is the actual enemy? Name it clearly. Not circumstances. Not other people. The internal pattern or belief that has been running the show.
Write a single sentence that captures what you refuse to let your life become. This is your anti-vision compressed. It should make you feel something when you read it.
Write a single sentence that captures what you're building toward, knowing it will evolve. This is your vision MVP.

Lastly, we need to create goals.
Again, these aren't goals that you set for the sake of achievement, because goals are just projections. They are unreliable and make you feel bound to something that will inevitably change. Instead, think of goals as a point of view. A lens that you can exchange to enter the right state of mind to perform the action that will lead away from the life you don't want. Do not worry about some kind of finish line, because as we will find, it doesn't exist. Enjoyment is found in progress.

One-year lens: What would have to be true in one year for you to know you've broken the old pattern? One concrete thing.
一年视角： 一年内需要发生什么，你才能知道自己打破了旧有模式？有一件具体的事情。
One-month lens: What would have to be true in one month for the one-year lens to remain possible?
一个月的镜头： 一个月内需要发生什么，才能让一年的镜头继续存在？
Daily lens: What are 2-3 actions you can timeblock tomorrow that the person you're becoming would simply do?
每日视角： 明天你可以选择 2-3 个行动，而你正在成为的那个人会直接做的？

That was a lot.
Hopefully it was helpful.
But we have one last piece to lock it all in.
Stick with me.`
      },
      {
        h:"VII · 把人生变成一场电子游戏",
        t:`VII – Turn Your Life Into A Video Game

The optimal state of inner experience is one in which there is order in consciousness. This happens when psychic energy—or attention—is invested in realistic goals, and when skills match the opportunities for action. The pursuit of a goal brings order in awareness because a person must concentrate attention on the task at hand and momentarily forget everything else.

– Mihaly Csikszentmihalyi

You now have all of the components that lead to a good life.
Now, it may be helpful to organize all of your insights into one coherent plan. Pull out a new page and write down these 6 components:

Anti-vision – What is the bane of my existence, or the life I never want to experience again?
反视觉 ——我存在的祸根是什么，或者说我再也不想经历的生活是什么？
Vision – What is the ideal life that I think I want and can improve as I work toward it?
愿景 ——我认为自己想要的理想生活是什么，并且在努力实现它的过程中可以改善？
1 year goal – What will my life look like in 1 year time, and is that closer to the life I want?
一年目标 ——一年后我的生活会是什么样子？那离我想要的生活更接近吗？
1 month project – What do I need to learn? What skills do I need to acquire? What can I build that will move me closer to the one year goal?
一个月项目 ——我需要学习什么？我需要掌握哪些技能？我能打造什么，让我更接近一年目标？
Daily levers – What are the priority, needle-moving tasks that bring my project closer to completion?
每日杠杆 ——有哪些优先级、推动推进任务，能让我的项目更接近完成？
Constraints – What am I not willing to sacrifice to achieve my vision from the ground up?
限制 ——为了从零开始实现我的愿景，我不愿意牺牲什么？

Why is this so powerful?
Because these components literally create your own little world. If you are meant to pursue this hierarchy of goals at this stage of your life, you will have no other option but to become obsessed. You will feel the pull to something greater. You will not see anything else as an option.

You turn your life into a video game.
Because games are the poster child for obsession, enjoyment, and flow states. They have all the components that lead to focus and clarity, so if we reverse engineer what those components are, we can live in a state of deeper enjoyment, less distractions, and more success.

Your vision is how you win. At least until the game evolves.
你的愿景决定了你获胜的方式。至少在游戏进化之前是这样。
Your anti-vision is what's at stake. What happens if you lose or give up.
你的反视力才是关键所在。如果你输了或者放弃了怎么办？
Your 1 year goal is the mission. This is your sole priority in life.
你的一年目标就是使命 。这是你人生中唯一的优先事项。
Your 1 month project is the boss fight. How you gain XP and acquire loot.
你一个月的项目就是 Boss 战 。你如何获得经验和获得战利品。
Your daily levers are the quests. The daily process that unlocks new opportunities.
你每天的杠杆就是任务 。每天的过程开启新机遇。
Your constraints are the rules. The limitations that encourage creativity.
你的限制就是规则 。那些鼓励创造力的局限。

All of these act as a concentric set of circles, like a forcefield, that guard your mind from distractions and shiny objects.
所有这些都像一组同心圆，像力场一样，保护你的心智免受干扰和闪亮物体的干扰。

The more you play the game, the stronger this force becomes, and soon enough it becomes who you are, and you wouldn't have it any other way.
你玩得越久，这股力量就越强大，很快它就成为了你，而你也不会想要别的样子。

– Dan`
      }
    ]
  }
];
