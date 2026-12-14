/* ============================================================
   我存的好文 · 用户发来的有用长文，全文原样保存 + 我的分层提炼
   字段：id / title / titleCn / author / source / srcurl / when /
        tags / readMin / oneLine / mine{why,points[],forYou} /
        sections[{h,t}]  —— t 为原文，段落之间空一行
   新文章插数组最前，历史不删。主文件通过 <script src="saved-data.js"> 读取。
   ============================================================ */
window.SAVED_DATE = "2026-12-14";
window.SAVED = [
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
