---
title: "我如何用 Claude Code 构建应用"
subtitle: "从 3D 圣诞滑雪游戏 Shred The Halls 出发，拆解 10 条让 Claude Code 自主闭环干大活的实战心法"
description: "Addy Osmani 以自制 3D 滑雪游戏 Shred The Halls 为例，系统分享了用 Claude Code（终端、桌面端、本地与云端）构建应用的 10 条实战技巧：大胆提出完整目标、搭建自动验证与 /goal 闭环、用 Artifact 拍板设计、让子智能体互相质疑、引入 TLA+ 形式化建模，以及打造专属自动化工作流。"
date: 2026-12-15
category: "AI 与工程"
tags: ["Claude Code", "AI Agent", "AI 编程", "工程实践", "TLA+", "译文"]
featured: false
coverImage: "/images/posts/how-i-use-claude-code-to-build-apps/00-cover.png"
readingTime: "16 分钟阅读"
wordCount: 6959
originalAuthor: "Addy Osmani (@addyosmani)"
sourceUrl: "https://x.com/addyosmani/status/2132737146096353512"
---

> **原文**：[How I use Claude Code to build apps](https://x.com/addyosmani/status/2132737146096353512)  
> **作者**：Addy Osmani（[@addyosmani](https://x.com/addyosmani)） · 发布于 2026-12-15

![我如何用 Claude Code 构建应用：封面图](/images/posts/how-i-use-claude-code-to-build-apps/00-cover.png)

**核心速览（TL;DR）：胆子放大一点。挑一个你觉得对 Claude 来说「太大了」的任务，一口气把全部需求交给它。接着，给 Claude 一套能自我验证的手段——比如让它亲自把应用跑起来试玩一遍。每当 Claude 卡住时，反问一句「它缺了什么？」并补上那块拼图，好让它下一次在没有你介入的情况下走得更远。**

我刚刚用 Claude Code 做了一款圣诞主题的 3D 单板滑雪游戏，名叫 **[Shred The Halls](https://claude.ai/artifact/ACwVjAUcdEe4EzqNKdE4YD)**。我想借这个机会，带你完整走一遍我用 Claude 构建应用的其中一种工作方式，希望能给你带来一些实用的启发。

<video controls playsinline preload="metadata" poster="/images/posts/how-i-use-claude-code-to-build-apps/00-trailer-poster.jpg" style="width: 100%; border-radius: 0.75rem; display: block; margin: 1.5rem 0;">
  <source src="/images/posts/how-i-use-claude-code-to-build-apps/00-trailer.mp4" type="video/mp4" />
</video>

在这款游戏里，你将扮演 Claude Code 的吉祥物 Clawd，从阳光明媚的山顶俯冲而下：飞跃行进中的列车、在冰洞的栏杆上酷炫滑行，最终降落在极光笼罩的圣诞村庄里——所有这一切，全都运行在一个普通的浏览器标签页中。

![Clawd 正在空中施展 Clawdcopter 特技：左侧是真实的 Claude Code 界面，右侧是真实的游戏实机画面](/images/posts/how-i-use-claude-code-to-build-apps/01-clawdcopter-ui.jpg)

*图注：正在空中施展「Clawdcopter」特技的 Clawd。左侧屏幕是真实的 Claude Code，右侧是真实的游戏实机画面。*

对我而言，这个项目最酷的部分在于：**Claude 赋予了自己「亲自玩这款游戏」的能力。** 这是我整个[验证（verification）](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)闭环中的核心一环。

为了写这篇文章，它一口气从山顶往下滑了 36 趟，总共只花了大约 10 秒钟，并且自己发现了这样一个平衡性漏洞：四名滑雪角色里，有两位只要全程死按「上方向键」就能直接赢下比赛。放在平时，这种问题得我自己玩出来，再发第二条消息去让它改。

如果一个会话每五分钟就需要你发一次提示词，你最多只能同时跑两三个；但如果一天只需要你介入一两次，你就能同时跑几十个。所以每当我不得不亲自下场干预时，我都会问自己一句：**「Claude 刚才到底缺了什么？」**，然后尽力在下一次运行前把那块能力补上。

下面是我整理的 10 条实战技巧，覆盖终端与桌面端、本地与云端环境。我会全程拿这个业余小项目举例，因为里面的每一个细节都可以毫无保留地公开分享。我们团队里每个人的工作流都略有不同，你可以按需挑出对自己最有帮助的部分。

---

## 1. 胆子放大，一口气要下整个成品

大多数人向 Claude 提出的需求，往往只发挥了它真实能力的冰山一角。

我之前也写过关于[对 Agent 更有野心](https://x.com/addyosmani/status/2128026328871952420)的思考。早年模型还比较弱的时候，大家摸索出了「把任务切碎成小块」的习惯，结果这个习惯一直延续到了今天。《Shred The Halls》包含四名角色、三种模式和长达三公里的雪山赛道，但与其来来回回拉扯 50 轮对话，我更倾向于一上来就给出这样一段开场白：

```text
帮我做一款 3D 圣诞单板滑雪游戏，让我扮演 Clawd 滑雪。
从阳光灿烂的山顶出发，终点是极光下的小镇。刻滑的手感要足够快，大跳台飞跃的感觉要足够震撼。它必须能在我手机上流畅游玩。你自己先试玩一遍，然后给我剪一条游戏预告片。

记住，我对这款游戏的细节和品质有极高的标准。我希望音效和配乐都极其出彩。
```

注意到没有？整段话里**一个框架名、一个物理引擎名都没提**。

这段提示词只描述了**游玩的体感**，而所谓体感，本质上是由无数微小决策堆叠出来的。当你冲上最大的跳台腾空时，游戏时间会放缓到大约半速、镜头缓缓拉远、背景音乐也随之变得低沉闷响。只要你把自己的审美优先级讲清楚，Claude 自己就能做出这类恰到好处的细节决策。这套方法放到一个十年的老代码库里同样适用：

```text
结账页在廉价安卓机上感觉很卡。查清楚原因，在不改动支付 API 的前提下把耗时压到 2 秒以内。优化前和优化后各发我一段录屏对比。
```

我非常喜欢在提示词里顺手要一段**录屏**，因为这会逼着 Claude 必须亲自把应用跑起来并真正操作它。

拿《Shred The Halls》的预告片来说，它调用的就是真实游戏里的物理系统和渲染引擎——所以如果不能真的飞跃那列火车，它就压根录不出飞跃火车的镜头。

我也建议你试着提出超出你预期上限的要求。做《Shred The Halls》时，我告诉 Claude：等你做完初版之后，我要你把游戏整体质感再拔高 5 到 10 倍。面对那些你觉得「已经挺不错，但或许还能封神」的项目，不妨这样试一试：

```text
这个页面现在已经挺快了，但我觉得肯定还有我们漏掉的 10 倍提速空间。去找出来。别改应用的核心功能，把优化前后的耗时数据对比发给我。
```

如果一时半会儿写不出那第一段话怎么办？让 Claude 先来**采访你**，再由它帮你把回答整理成规格说明。那些你一时间答不上来的问题，恰恰是动工之前最值得先想明白的地方。

*注：真正顶级的游戏离不开有意识的创作投入——角色、世界观与关卡设计都是如此，尤其是当你希望玩家愿意反复游玩时。上面的方法与精心设计并不冲突，只是取决于你愿意在前期投入多少时间去打磨最终品质。*

---

## 2. 只跟一个 Claude 对话，让它去调度其他 Claude

当你开始构建更复杂的系统时，把它放进一个 Claude **[Project（项目）](https://code.claude.com/docs/en/claude-projects)**里。Project 本质上是一个与「协调者（coordinator）」保持长期沟通的对话窗口：协调者会把具体任务派发给多条独立线程（threads），每条线程都是一个完整的 Claude Code 会话，默认运行在独立的云端机器上；协调者负责阅读各条线程的汇报，同时始终在线随时响应你。

这让你可以用更「发散、随性」的方式推进工作。举个例子：你试玩了几把游戏，顺手发现了几个问题（比如雪崩场景掉帧卡顿、极光太暗），又冒出一个新念头（想跟自己的「幽灵影子」竞速），你完全可以把这些全都塞进同一条消息发出去。过一会儿你又发现村庄里的烟花也会掉帧，直接丢给协调者就行——它会自己判断该把这条反馈转交给哪条已经在干活的线程。

![Claude Code 桌面端 Project 界面：一条消息拆分为四个线程，后续烟花掉帧反馈被协调者自动路由到已有的粒子性能排查线程](/images/posts/how-i-use-claude-code-to-build-apps/02-projects-coordinator.jpg)

*图注：一条消息被拆分成四条并行线程，而后续的追问被自动路由到了已经掌握相关上下文的那条线程里。*

你可以通过 Project 的指令，提前规定 Claude 什么时候才该来打断你：

```text
如果是容易撤销的改动，直接拍板并告诉我你做了什么决定就行。
如果要修改存档格式，或者准备合并分支，先问我并说明你推荐哪个方案。凡是触及同一批文件的任务（比如滑板物理引擎），统一留在同一条线程里处理。边做边提交并推送，每次都给我留一个可以直接试玩的版本。
```

[Projects](https://x.com/ClaudeDevs/status/2108621476538781878) 目前在桌面端、网页端和移动端都已上线。而在终端里，你也可以让单个会话扮演类似的角色：「你是编排者（orchestrator）。把每项子任务交给一个运行在独立 git worktree 里的后台子智能体，并负责验收它们交回来的结果。」

---

## 3. 从一开始就把应用设计成「Claude 自己能用」的样子

如果整篇文章你只打算带走一条建议，请带走这一条。《Shred The Halls》内置了固定种子的随机数（seeded randomness）、可单步推进的时钟（steppable clock），以及从 AI 对手身上复刻过来的自动驾驶仪（autopilot）。这意味着 Claude 可以把任意角色放到雪山上的任意坐标，并精准暂停在任意一帧画面上。

![三个直达特定关卡坐标的深度链接状态卡片：Cocoa Express Gap（1,070m）、Crystal Cavern（1,925m）与 Santa's Leap（2,530m）](/images/posts/how-i-use-claude-code-to-build-apps/03-deep-link-states.jpg)

*图注：为了检查「Santa's Leap（圣诞老人之跃）」跳台，Claude 直接跳过前 2.5 公里的赛道。*

它甚至可以在完全不渲染画面的情况下无头运行游戏，从而在短短 10 秒钟内跑完 36 局——相当于人类连续滑上一小时的量。这使得它能够用三种不同操作方式，把所有角色与模式的排列组合通通测个遍：

![Claude 自动试玩三种操作模式的成绩汇总表：全自动驾驶、只按上方向键与完全不操作](/images/posts/how-i-use-claude-code-to-build-apps/04-playtest-table.png)

放到你自己的业务应用里，这对应的可能是：预置好测试数据的种子数据库、专用测试账号，以及能直接跳转到任意冷门页面状态的深链接（deep link）。**在做下一个新功能之前，先让 Claude 帮你把这些基础设施建起来**，往后每一场会话都会从中受益。在桌面端，Claude 可以直接在内置的 Browser 面板里验证改动；在终端里，试试 `/verify`。

为了把启动与验证应用的步骤沉淀成固定套路，可以创建一个[名为 `verify` 的 Skill](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)，放进 `.claude/skills/` 目录里。对这款滑雪游戏而言，Skill 里写明了如何启动本地服务、选择角色并直接跳到「Santa's Leap」跳台。这样一来，Claude 在提交改动前就会自觉调用 `verify` 技能做自检。

一旦 Claude 拥有了「量化观测」的能力，你就能直接给它下达一个明确的目标：

```text
/goal 任何角色都不能仅靠按住上方向键赢得比赛，同时自动驾驶仪操控全部四名角色时依然都能获胜。不允许修改滑板操控手感或测试脚本本身。每一轮打印排行榜。如果 25 轮后仍未达成则停止。
```

设置了 [`/goal`](https://code.claude.com/docs/en/goal) 之后，每轮结束时都会有第二个模型出场验收，一旦目标尚未达成，就会把 Claude 打回去继续改。注意，这个验收模型只能看到对话内容本身，所以一定要让 Claude 把实测证据打印在输出里；同时务必写清楚「哪些东西绝对不能改」，因为模型最容易钻的空子，就是把比赛改成谁也赢不了。

此外，**绝对不要让 Claude 修改用来评判它的测试**。如果一段改动可以顺手篡改评判自己的标尺，那这把标尺就已经彻底失效了。

![Claude 自动化测试游戏的三步验证闭环：留入口、跑全组合、看赛果并用 /goal 迭代](/images/posts/how-i-use-claude-code-to-build-apps/05-verification-loop.png)

---

## 4. 用 Artifact 来拍板设计决策

光看一份文字开发计划，我根本没法判断镜头应该跟在 Clawd 身后 3.4 米还是 7 米。但只要让我踏上滑雪板试滑五秒钟，答案立刻揭晓。

所以每当遇到关乎「品味与手感」的选择题，我都会让它生成一个 **[Artifact](https://code.claude.com/docs/en/artifacts)**——也就是 Claude 直接从终端或桌面端发布出来的一个私密可交互网页链接：

```text
给我做一个包含极光森林三个机位视角的 Artifact。把你刚才靠猜定下来的参数全部做成滑动条，再加一个按钮，能把我调好的最终参数一键复制成提示词。
```

有些 Artifact 可以长期维护，让 Claude 随着开发进度自动更新；另一些则是阅后即焚的一次性小工具，专门用来帮你快速拍板。

![交互式相机对比 Artifact：同一瞬间并排展示追随、广角、近景三种视角，底部配有距离、高度、视野滑动条与一键复制提示词按钮](/images/posts/how-i-use-claude-code-to-build-apps/06-camera-artifact.jpg)

*图注：专为单个决策打造的一次性小工具——同一局、同一瞬间的三种游戏镜头视角并排对比。*

我的同事 Felix Rieseberg 在[重做个人网站](https://felixrieseberg.com/made-by-mechanical-means/)时，一口气刷了大约 25 版原型，又针对其中最喜欢的几版各要了 5 个变体。整个项目前后跑了大约 60 条线程，而他绝大部分操作竟然都是在手机上完成的。

当然，**游戏最终还是得你自己上手玩**。Claude 可以用数据告诉你「按住一个键就能跑赢雪崩」，但究竟这是「太简单没意思」，还是「对圣诞节清晨的五岁小朋友来说刚刚好」，只有你自己能做决定。

如果你正在从零打造一款全新应用，可以先让它做一个能点着走完核心页面的交互原型页，调到你真正满意为止，再让 Claude 照着这版原型去写正式代码。

---

## 5. 让子智能体互相「吵架」

我并不需要给 Agent 搭一套复杂的企业组织架构图。Claude 自己就很擅长拆分任务，很多时候单枪匹马就足以搞定——这篇文章里的整套自动化试玩测试，全是在一个没有启用任何子智能体的单一会话里跑完的。当你确实需要动用多个 Agent 时，真正要琢磨的是**该给每一个分身喂多少信息**：

- **顺手做的支线任务：给足全部上下文。** 在终端里，`/subtask` 会启动一个知晓当前对话全部来龙去脉的子智能体，干完活后把结果带回来；或者，如果你想顺路试一个更陡峭的 U 型池，用 `/fork` 直接把当前对话克隆进一条新会话。
- **代码审查或找茬：几乎什么都别告诉它。** 一个全新的子智能体完全不知道你的代码「理论上为什么应该能跑通」，所以直接把成品丢给它，让它想办法把应用搞崩。一个从未看过我开发对话的 Claude，一眼就发现：按 `V` 键切到广角镜头后，暂停菜单里显示的依然是「追随镜头（Chase camera）」。针对代码 Diff，`/code-review` 能帮你自动做这件事。不过切记别让它无休止地循环下去——我们自己有个 PR 曾在一夜之间经历了[超过 50 轮](https://claude.dev/blog/solving-code-review-at-anthropic/)审查与修复，直到作者早上醒来才手动叫停。如果跑了三轮还在不断冒出新问题，就该退后一步重新审视整体方案了。
- **大规模地毯式排查：每人只分一小块切片。** 只要说一句「使用 workflow（工作流）」，Claude 就会[写一段编排脚本](https://code.claude.com/docs/en/workflows)去批量调度 Agent，确保山脚下的小镇获得和山顶同等程度的关注。（Pro 用户记得在 `/config` 里开启 Dynamic workflows。）

```text
用一个 workflow 对雪山的全部 9 个区域做压力测试：头朝下着陆、侧身撞击栏杆、在半空中按暂停。把每一条发现的问题都派给一个新的独立 Agent，让它专门尝试证伪。最终只输出能够稳定复现的缺陷。
```

**最后那两句话千万别删**——否则你整个下午都要耗在人工核实一堆「听起来头头是道、其实压根不存在」的疑似 Bug 报告上了。

![子智能体上下文分配策略图：支线任务给全量上下文、代码审查隔离上下文、全面扫描切片编排并交叉证伪](/images/posts/how-i-use-claude-code-to-build-apps/07-subagent-context.png)

---

## 6. 把 TLA+ 对准你的状态机

有些极其刁钻的 Bug，只有在一种谁也没试过的特定事件排列顺序下才会触发。

借助 **TLA+**，你可以把系统的所有状态抽象成形式化模型，再由模型检测器穷举每一种可能的事件时序。我们大多数人平时根本没时间从头学 TLA+，但现在你可以直接让 Claude 替你写。

Claude Code 的缔造者 Boris Cherny 之前就用形式化证明语言 Lean 对 Claude Agent SDK 做过类似尝试——短短几条提示词，直接[挖出了 16 个包含 Bug 修复的 PR](https://x.com/bcherny/status/2102543349102338309)。

为了写这篇文章，我让 Claude 用 TLA+ 扫描了一遍《Shred The Halls》。它敏锐地察觉到「冲过终点」与「保存分数」之间存在时间差，于是写了一个 18 行的模型，并定下一条不变式规则：**每一局完赛的成绩都必须算数。** 结果模型检测器只用了四步就击穿了这条规则。

![Claude Code 终端运行 TLA+ 模型检测的实机截图：4 步反例定位到冲线庆祝期间暂停重开导致 496,682 分归零的缺陷并完成验证修复](/images/posts/how-i-use-claude-code-to-build-apps/08-tla-terminal.png)

真相是这样的：玩家冲过终点线后，游戏会播放三秒钟的庆祝动画，动画结束后才把分数写入存档。如果玩家恰好在这三秒内按下暂停并点击「重新开始（Restart）」，成绩就会被直接抹掉。Claude 在真实浏览器里复现了这一幕：它打出了 **496,682 分**夺冠，最终个人最佳记录却显示为 **0**。

![TLA+ 发现的丢分时序对比图：正常流程三秒庆祝后保存 496,682 分，若中途暂停重开则跳过保存导致最佳成绩为 0](/images/posts/how-i-use-claude-code-to-build-apps/09-tla-timeline.png)

这个 Bug 修起来只要改一行代码。前面跑完的那 36 局自动化试玩测试一次都没撞上它，因为自动驾驶仪从来不会「急着重开」。如果你正在写自动保存、重试机制或数据同步这类逻辑，强烈建议试试这句提示词：

```text
用 TLA+ 为这套同步逻辑建模，并用通俗英文列出所有不变式规则。把检测器找到的每一个反例都在真实代码里复现出来，确认复现后再动手修复。
```

遇到**事件顺序类问题**用 TLA+；如果想证明某个性质对**所有输入**都恒成立（例如连击倍率绝不超过 10，或者退款金额绝不超过实付金额），则可以用 Lean。不管用哪一种，你测试的终究是代码的抽象模型，模型本身也可能写错——所以务必亲眼读一遍不变式规则，并要求在真实实现里复现。

如果你暂时不想折腾 TLA+，**[基于属性的测试（property tests）](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)**同样是让 Agent 保持诚实的利器。写下一条你认为绝不应该失败的断言（「完赛成绩永远有效」），然后用 `fast-check` 或 `Hypothesis` 这类库自动生成成千上万组随机操作序列（包括中途暂停与重开）去疯狂尝试推翻它。

---

## 7. 合上笔记本电脑，走人

《Shred The Halls》的预告片一共有 17 个镜头、1,400 帧画面，逐帧渲染而成。这种活根本没必要让人守在屏幕前干等——这篇文章里跑的所有试玩测试，其实全都是在云端完成的。

**[云端会话（cloud sessions）](https://claude.dev/blog/claude-code-in-the-cloud/)**最迷人的地方在于：哪怕你合上电脑，它依然在后台继续干活，你随时随地都能回复它。我特别喜欢出门溜达时还能掏出手机继续打磨这款游戏。只要你还在对刚刚产出的东西做实时反馈，就继续聊；一旦你已经明确「做成什么样就算完工」，直接把它甩到云端去跑就行。

![Claude Code 桌面端分屏界面：左侧菜单点击「Continue in cloud」将本地调优好的会话无缝移交云端渲染预告片，右侧展示游戏实机画面](/images/posts/how-i-use-claude-code-to-build-apps/10-continue-in-cloud.jpg)

*图注：在本地把刻滑手感调顺手，然后一键把渲染预告片的活丢给云端。*

只要保持电脑处于唤醒状态，你甚至也能在离开座位后继续遥控本地开发环境：

![终端与桌面端在云端移交、手机远程启动本地会话及防休眠配置上的功能对照表](/images/posts/how-i-use-claude-code-to-build-apps/11-cloud-local-table.png)

![Claude 桌面端 Settings -> Code 配置页截图：开启手机远程启动本地会话与工作期间防止电脑休眠开关](/images/posts/how-i-use-claude-code-to-build-apps/12-desktop-settings.jpg)

一旦你的本机完成连接，就可以在同一个项目里无缝混用本地与云端两种环境。比如，某个任务需要连公司 VPN，或者需要用本机模拟器验证触屏手势，你只需指定把那条线程派回你自己的电脑上执行。

离开电脑之前，切记先**保护好 `main` 分支**并配置好自动模式（auto mode）。云端项目线程不会自动应用你本地仓库里的 hooks 或权限规则，因此务必把必过的检查写进 CI，并尽量缩减共享出去的密钥数量。入门配置可以参考官方的 Claude Code [最佳实践](https://code.claude.com/docs/en/best-practices)。

对于本地会话，你可以更进一步：为所有「一旦做错就无法挽回」的操作（比如清空未提交改动）加上**[拒绝规则（deny rules）](https://code.claude.com/docs/en/permissions)**。Claude Code 甚至会在自动模式介入之前就优先拦截这些规则。

---

## 8. 把本地会话当成「收件箱」来管

有些场景，还是跑在本地最香。在没有 GPU 的云端会话里，《Shred The Halls》渲染一帧要花 1 到 3 秒——拿来截静态图够用了，但完全看不出雪崩场景跑起来到底顺不顺滑。

在终端里，运行 `claude agents` 就能看到[所有后台会话的总览清单](https://code.claude.com/docs/en/agent-view)。你还可以直接敲入一个新任务启动会话，它会自动切进一个全新的 git worktree 再开始改代码。

![终端运行 claude agents 命令后的后台会话收件箱视图：按待审查、待输入、进行中与已完成清晰分组](/images/posts/how-i-use-claude-code-to-build-apps/13-claude-agents-cli.png)

在[桌面端应用](https://code.claude.com/docs/en/desktop)里，Claude 甚至可以读取你的其他本地会话并给它们发消息。你可以直接问其中一个会话：「我手里哪些会话现在正等我回复？另外『幽灵骑手』和『对手节奏』这两个改动会不会产生代码冲突？」随后按住 `Option` 点击对应会话（Windows 和 Linux 下按住 `Alt`），就能在分屏视图里并排打开它。

![Claude Code 桌面端分屏协作视图：左侧 Aurora 会话汇总待处理事项与代码冲突预警，右侧直接并排打开等待确认操控方式的 iOS touch 会话](/images/posts/how-i-use-claude-code-to-build-apps/14-desktop-split-view.jpg)

*图注：左侧的 Aurora 会话回答完状态排查问题，右侧顺手分屏打开同样在等我拍板的 `iOS touch` 会话。*

再分享几个能大幅提升本地多会话体验的实用小技巧：

- 把本地开发用的 `.env` 文件写进 `.worktreeinclude`，这样每次创建[新 worktree](https://code.claude.com/docs/en/worktrees) 时会自动带上环境变量。
- 让 Claude 为每个 worktree 分配独立端口和独立数据库，免得一个会话跑去兴冲冲地验收另一个会话里的雪崩代码。
- 把 `worktree.baseRef` 设为 `"head"`，让新建的 worktree 基于你本地尚未推送的最新提交拉出来，而不是远端默认分支。
- 如果是在你充分信任的仓库里，前台终端会话收尾时可以直接运行 `/ship`。Claude 会自动[创建 PR](https://code.claude.com/docs/en/ship-command)、自我审查，并一路死磕修复 CI 报错和评审意见，直到完全就绪等你点击合并。

不过，对于任何高风险改动，以及将来会被其他代码效仿的架构范式，我依然坚持要[由人类亲自阅读代码](https://claude.dev/blog/solving-code-review-at-anthropic/)，或至少结合 Claude 给出的实证完成核验。

![按改动风险分级的人工审查矩阵：改动风险越高，越需要人类介入](/images/posts/how-i-use-claude-code-to-build-apps/15-risk-review-matrix.png)

---

## 9. 放手让它自动压缩上下文

对话越聊越长时，Claude 会自动把历史记录浓缩成一段摘要，然后继续干活。在当前的 1M Token 上下文模型上，这一机制默认在[约 400k Token 附近触发](https://code.claude.com/docs/en/model-config#compaction-near-400k-on-a-1m-model)，我的建议是**别去乱动它，顺其自然就好**。

摘要的天然短板在于会丢失一部分细节——尽管绝大多数时候这并无大碍。真正该问自己的问题是：**如果现在开一个全新的会话，光靠磁盘上的文件，它能不能顺利接手？** 我歪打正着测试过一次：负责试玩《Shred The Halls》的那个会话手里只有游戏源码、没有任何历史聊天记录，结果几分钟之内就顺利滑起来了。

它唯一没法从代码里还原出来的，是**背后的决策原因**。这款游戏的存档键名叫做 `clawdmus`，但代码里没人写清楚为什么叫这个名字——如果你出于洁癖把它「清理」成和游戏标题一致的新名字，所有老玩家辛苦解锁的滑板就会瞬间清零。由于根目录下的 `CLAUDE.md` 在每次上下文压缩后都会被重新加载，我习惯在里面留这样几句嘱咐：

```text
执行长任务时，维护一份 NOTES.md，记录目标、我们拍板的决定及原因、哪些方案走不通，以及下一步计划。每次上下文压缩后先去读一遍它。
绝对不要重命名 clawdmus 存档键名，已有玩家的存档全都依赖它。
```

这份笔记在你把任务切到云端，或者过完周末周一回来继续干活时同样救命。想从源头上避免把上下文聊乱，插嘴问旁枝末节时用 `/btw`，走偏路了直接用 `/rewind` 回滚，别在错误分支里跟它来回争论。你也可以在手动压缩时告诉 Claude 接下来要干什么：`/compact 保留刻滑手感和镜头决策，下一步要剪预告片`。

有时候弯路走得太远，已经不值得修修补补了。这时候我干脆把半成品全扔掉——让 Claude 把这一趟踩出来的经验教训总结落盘，然后带着一段写得更好的开场白，重开一个干净的新会话。

---

## 10. 让 Claude 亲自打造你的专属工具

每当你心里冒出「要是 Claude Code 能顺手多干一件事就好了」的念头，直接把想法描述出来，[让它给你写一个 Mod（扩展模块）](https://claude.dev/blog/getting-started-with-claude-code-mods/)。Mod 在终端和桌面端都能运行。

举两个我自己的例子：我让 Claude 写了 **Blast Radius（爆炸半径）**，每当要执行危险命令时自动暂停，把影响范围清清楚楚列给我看；还写了 **Token Weather（Token 天气预报）**，实时预报当前上下文窗口的占用趋势。（没错，我知道上一条才说过「放手让它压缩」，但我就是喜欢上山滑雪前先瞄一眼天气预报。）

![Claude Code 终端底部运行自定义扩展 Token Weather 的截图：上方三个后台子智能体并发攻破雪崩模式，下方实时展示上下文占用率与近期增长趋势](/images/posts/how-i-use-claude-code-to-build-apps/16-token-weather.png)

*图注：提示词输入框上方的「Token Weather」状态栏。三个子智能体正在并发测试雪崩模式，它们的工作过程完全不会污染主会话上下文。*

只要一件事你发现自己在重复做，就把它自动化。同一个毛病你纠正了两遍？写成一条 Lint 规则。某个 Bug 从你眼皮底下溜过去了？先问一句「当初该靠哪项检查拦住它」，然后让 Claude 在修 Bug 的同时顺手把那条检查加上。同一段提示词你总是在反复发送？直接设成定时任务（scheduled task），连第一句都省得自己发了。下面就是我给《Shred The Halls》安排的夜间「雪道巡逻队」：

```text
/schedule 每天晚上，用全部角色在所有模式下试玩一遍 Shred The Halls。如果出现任何角色卡死，或者高分未能正常保存的情况，自动开一个附带复现步骤与修复方案的 PR。否则直接结束。
```

Claude 并不可能每次都把修复写得十全十美。如果你早上醒来看到一个你不敢直接合并的 PR，就把 Claude 这次漏掉的背景信息补进上面那段提示词里，好让它明晚变得更聪明。每逢新模型发布时，顺手跑一遍 `/doctor prompt-audit`，把配置里那些已经过时的旧规矩清理干净。

---

## 今晚就试一把

**胆子放大点！** 挑出那个你一直拖着没敢动手的「大活」。

给它写一段讲清楚预期体验的开场白，顺手要一条演示视频，然后安心去睡觉。等到明天早上醒来，想想你准备发出的第二条消息是什么，再反过来问问 Claude：**「你当初缺了什么，才能靠自己一路走到这一步？」**

![Pangram 文本检测徽章：本文 97% 为人类撰写，3% 为 AI，0% 为 AI 辅助](/images/posts/how-i-use-claude-code-to-build-apps/17-pangram-badge.png)
