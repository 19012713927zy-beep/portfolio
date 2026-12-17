/* ==========================================================================
   张誉的造物桌 · v4.0 交互与一案一策实证引擎
   - 8 件作品（4 大 AI PM 核心实战 + 4 件独立造物实验）
   - 内置真实亦垚创作工作台去 AI 味/跨平台硬检引擎（55 条毒词 + 18 字气口 + 3-gram + 一键初修）
   - 内置旅游工作台 Bad Case 破局对照 + 官网 V2.2 vs V4.0 架构对照 + Theme Cursor 4 套真光标试戴
   ========================================================================== */

(() => {
  const CURSOR_THEMES = {
    default: { label: "默认指针", url: null, previewIcon: "./media/cursors/desk-light-2x.png", hx: 0, hy: 0 },
    "league-of-legends": { label: "英雄联盟", url: "./media/cursors/league-of-legends-arrow.png", hx: 4, hy: 5 },
    valorant: { label: "瓦罗兰特", url: "./media/cursors/valorant-arrow.png", hx: 4, hy: 4 },
    "delta-force": { label: "三角洲行动", url: "./media/cursors/delta-force-arrow.png", hx: 5, hy: 4 },
    "honor-of-kings": { label: "王者荣耀", url: "./media/cursors/honor-of-kings-arrow.png", hx: 3, hy: 8 }
  };

  /* ------------------------------------------------------------------------
     1. 真实规则硬检引擎数据（同步自亦垚创作工作台 ai_cliche_blocklist.json & blocklist.json）
     ------------------------------------------------------------------------ */
  const AI_CLICHE_RULES = [
    { term: "焚诀", fix: "改法 / 几句话", cat: "中二营销词" },
    { term: "神器", fix: "好用的工具", cat: "中二营销词" },
    { term: "王炸", fix: "顺手的组合", cat: "中二营销词" },
    { term: "闭眼冲", fix: "直接用就行", cat: "中二营销词" },
    { term: "彻底颠覆", fix: "省事不少", cat: "中二营销词" },
    { term: "颠覆", fix: "大改 / 省事多了", cat: "中二营销词" },
    { term: "炸裂", fix: "差挺多", cat: "中二营销词" },
    { term: "保姆级", fix: "照着抄就能用", cat: "中二营销词" },
    { term: "狂揽", fix: "很多人都在用", cat: "中二营销词" },
    { term: "神级", fix: "挺实用", cat: "中二营销词" },
    { term: "直接起飞", fix: "快不少", cat: "中二营销词" },
    { term: "秒杀", fix: "比之前快多了", cat: "中二营销词" },
    { term: "核弹级", fix: "很关键", cat: "中二营销词" },
    { term: "赋能", fix: "帮上忙", cat: "职场公文黑话" },
    { term: "抓手", fix: "突破口 / 动作", cat: "职场公文黑话" },
    { term: "筹码攒实", fix: "把底气攒够", cat: "职场公文黑话" },
    { term: "攒实", fix: "攒够", cat: "职场公文黑话" },
    { term: "老板视角", fix: "站在领导角度", cat: "职场公文黑话" },
    { term: "具体举措", fix: "具体干了啥", cat: "职场公文黑话" },
    { term: "底层逻辑", fix: "背后的原因", cat: "职场公文黑话" },
    { term: "降维打击", fix: "拉很大差距", cat: "职场公文黑话" },
    { term: "颗粒度", fix: "细节", cat: "职场公文黑话" },
    { term: "心智", fix: "印象 / 想法", cat: "职场公文黑话" },
    { term: "闭环", fix: "做完 / 搞定", cat: "职场公文黑话" },
    { term: "方法论", fix: "做法 / 套路", cat: "职场公文黑话" },
    { term: "生态位", fix: "位置", cat: "职场公文黑话" },
    { term: "认知升级", fix: "想明白", cat: "职场公文黑话" },
    { term: "全链路", fix: "一整套流程", cat: "职场公文黑话" },
    { term: "不仅如此", fix: "而且 / 还有", cat: "AI 书面连接词" },
    { term: "总而言之", fix: "说白了", cat: "AI 书面连接词" },
    { term: "值得注意的是", fix: "顺便说一句", cat: "AI 书面连接词" },
    { term: "换句话说", fix: "意思就是", cat: "AI 书面连接词" },
    { term: "毋庸置疑", fix: "肯定", cat: "AI 书面连接词" },
    { term: "综上所述", fix: "所以", cat: "AI 书面连接词" },
    { term: "由此可见", fix: "你看", cat: "AI 书面连接词" },
    { term: "简而言之", fix: "说白了", cat: "AI 书面连接词" },
    { term: "归根结底", fix: "说到底", cat: "AI 书面连接词" },
    { term: "不可否认", fix: "确实", cat: "AI 书面连接词" },
    { term: "显而易见", fix: "一眼就能看出来", cat: "AI 书面连接词" },
    { term: "与此同时", fix: "顺手 / 同时", cat: "AI 书面连接词" },
    { term: "从而", fix: "这样就能", cat: "AI 书面连接词" },
    { term: "进而", fix: "接着", cat: "AI 书面连接词" },
    { term: "收起彩虹屁", fix: "不再光夸你", cat: "造作 AI 表述" },
    { term: "宛如", fix: "就像", cat: "造作 AI 表述" },
    { term: "犹如", fix: "就像", cat: "造作 AI 表述" },
    { term: "堪称", fix: "算是", cat: "造作 AI 表述" },
    { term: "不言而喻", fix: "很明显", cat: "造作 AI 表述" },
    { term: "令人震惊的是", fix: "有意思的是", cat: "造作 AI 表述" }
  ];

  const FORBIDDEN_WORDS = [
    "全网最强", "全网第一", "宇宙第一", "天花板", "碾压", "吊打",
    "私信领", "加微信", "公众号回复", "评论区扣1", "扣1领", "梯子", "翻墙", "科学上网"
  ];

  const XHS_BRANDS = [
    { label: "DeepSeek", re: /\bdeepseek\b/gi, fix: "常用大模型" },
    { label: "Claude", re: /\bclaude\b/gi, fix: "本地 AI 助手" },
    { label: "ChatGPT", re: /\bchatgpt\b/gi, fix: "对话模型" },
    { label: "OpenAI", re: /\bopenai\b/gi, fix: "海外模型" },
    { label: "WorkBuddy", re: /\bworkbuddy\b/gi, fix: "桌面助手" },
    { label: "ChatCut", re: /\bchatcut\b/gi, fix: "剪辑软件" },
    { label: "Kimi", re: /\bkimi\b/gi, fix: "长文工具" },
    { label: "即梦", re: /即梦/g, fix: "生图工具" },
    { label: "豆包", re: /豆包/g, fix: "常用助手" },
    { label: "剪映", re: /剪映/g, fix: "剪辑工具" }
  ];

  const MOTHER_REF = "很多人用人工智能写文案总觉得假其实不是模型不行而是你直接把一整段要求甩给它没有给具体边界和反例只要先建一份避坑清单把常见套话拦掉再按说话气口拆短读起来就自然多了";

  const EVAL_PRESETS = {
    ai: {
      label: "样例 A · 重度 AI 味稿",
      title: "全网最强AI写作神器保姆级教程！彻底颠覆你的全链路效率",
      script: "毋庸置疑，今天分享一个堪称王炸的保姆级AI写作神器。\n不仅如此，它还能从底层逻辑深度赋能你的全链路内容生产闭环。\n值得注意的是，很多能直接读本地文件的桌面AI工具往往在颗粒度上做不到降维打击。\n总而言之，这套方法论能帮你实现认知升级，建议闭眼冲，评论区扣1领完整提示词！"
    },
    xhs: {
      label: "样例 B · 跨平台差异稿",
      title: "用Claude和DeepSeek改写短视频稿，告别AI味太重的问题（附实测）",
      script: "如果你平时用 DeepSeek 或 Claude 写口播稿\n总觉得读起来有一股端着的说明书味\n我把最容易翻车的几十个套话写成了一份规则脚本\n跑一遍就能自动标红长句子和尴尬连接词\n发抖音可以直接写软件全称方便大家搜\n发小红书前记得把品牌词换掉避免被限流\n想知道具体怎么配规则的朋友直接加微信发你"
    },
    clean: {
      label: "样例 C · 达标真人口播",
      title: "AI写的稿总觉得假？用规则脚本先拦一遍",
      script: "很多人让 AI 写完口播稿\n张嘴一念总觉得怪怪的\n其实问题就出在三类词上\n第一类是营销号味太重的夸大词\n第二类是日常说话根本不用的公文黑话\n第三类是一口气念不完的超长定语\n所以我干脆把这些词做成一份拦截清单\n写完稿先跑一遍脚本自动标红\n一秒钟就知道哪几句得改成大白话\n你平时改 AI 稿最烦哪类词\n评论区聊聊"
    }
  };

  /* ------------------------------------------------------------------------
     2. 8 大完整作品数据（01-04 核心实战置顶 · 05-08 独立造物实验）
     ------------------------------------------------------------------------ */
  const WORKS = [
    {
      id: "travel-workbench",
      index: "01",
      name: "旅游营销工作台",
      category: "商业 AI 产品 · v0.10.2",
      year: "2026.10",
      status: "商业付费产品",
      accent: "#2B5288",
      trayThumb: "./media/trays/tray-06-travel.png",
      tagline: "面向亲子游、研学与旅行社的一站式桌面 AI 营销工作台——把多尺寸海报与 8 屏公众号长图收进稳定可控的商用交付流。",
      evidenceType: "travel-badcases",
      metrics: [
        { label: "产品版本", value: "桌面端 v0.10.2" },
        { label: "我的职责", value: "模板 / 规则 / Skill / 验收" },
        { label: "模板沉淀", value: "9 套图文与长图排法" },
        { label: "核心攻关", value: "防 AI 乱改实拍与二维码" }
      ],
      badcases: [
        {
          tab: "01 实拍人像与景区保真",
          badTitle: "常规文生图：实拍直接丢给模型重绘",
          badDesc: "把客户营地实拍照片直接喂给多模态生图模型一起出海报，极易出现人脸畸变、地标文字乱码、光影失真，商家完全不敢直接发公众号。",
          goodTitle: "我的方案：绿幕占位 + 确定性脚本原样贴回",
          goodDesc: "拆分“AI 创意层”与“确定性保真层”——生图阶段仅在版式指定区域输出纯绿幕占位框，后处理脚本自动扣绿并按原比例回贴客户高清实拍原图，兼顾排版美感与 100% 真实性。"
        },
        {
          tab: "02 报名二维码 100% 可扫",
          badTitle: "常规文生图：模型生成假二维码",
          badDesc: "大模型直接绘制的底部二维码必然发生像素扭曲，扫码失败率极高，活动物料发出去等于白发。",
          goodTitle: "我的方案：纯白合规区块 + 零损叠真码",
          goodDesc: "在 9 套模板规则中强制预留固定比例纯白底块，由确定性脚本直接叠加客户原图报名二维码并校验四周边距与对比度，确保张张 100% 扫码可用。"
        },
        {
          tab: "03 多文档冲突先停下追问",
          badTitle: "常规 Agent：带着前后矛盾硬生图",
          badDesc: "旅行社发来的 6 份 Word 行程与会议记录常有日期、人数、费用口径冲突，如果 Agent 闷头补全并直接出图，会造成严重的对外报价事故。",
          goodTitle: "我的方案：Human-in-the-loop 核对拦截",
          goodDesc: "如实机截图所示，Agent 在 1 分 51 秒梳理完 6 份零散资料后主动暂停，精准标出日期冲突与关键缺失项请人工拍板确认，彻底杜绝带着幻觉交付。"
        }
      ],
      media: [
        {
          type: "image",
          tone: "light",
          label: "工作台物料库实机",
          src: "./media/travel-materials.jpg",
          caption: "桌面软件真实界面：按活动维度集中管理 7 张多尺寸海报与公众号 8 屏长图，并一键联动底层 Codex / Agent 引擎。"
        },
        {
          type: "image",
          tone: "light",
          label: "冲突先停下追问",
          src: "./media/travel-verify.jpg",
          caption: "Human-in-the-loop 核对机制：1 分 51 秒梳理 6 份零散资料后，精准拦截日期冲突并列出缺失项，绝不带着幻觉出图。"
        },
        {
          type: "image",
          tone: "dark",
          label: "活动海报成品",
          src: "./media/travel-poster.jpg",
          caption: "官方示例活动《可可奇遇记》产出的横版宣传海报：兼顾主视觉情绪、卖点勾选清单与排版层级。"
        },
        {
          type: "image",
          tone: "light",
          label: "研学知识图文卡",
          src: "./media/travel-knowledge.jpg",
          caption: "同一份活动资料卡联动生成配套知识图文卡，保证公众号与小红书多渠道宣传口径一致。"
        }
      ],
      problem:
        "亲子游、研学营与中小旅行社每次筹备新活动，都需要从零散行程 Word、会议记录与实拍照片里反复整理信息，再找设计做海报与 8 屏公众号长图，耗时且沟通成本高；而直接用通用大模型生图又极易把真实营地照片画歪、把二维码画废。",
      solution:
        "深度参与核心公众号模块（nova-travel-article，兼容 WorkBuddy / Codex / Claude Code）的模板拆解、出图规则打磨、Skill/脚本迭代与效果验收；沉淀 9 套图文与长图双排法模板，用连续底图拼接消除长图断层，把高不确定性的 AI 生图收进可复现的商用流水线。",
      decisions: [
        {
          topic: "大模型总把实拍与二维码画废，为什么不靠“把 Prompt 写更长”解决？",
          avoid: "常规做法：不断堆砌负向提示词祈祷模型不要改人脸、不要改二维码，稳定性始终看运气。",
          pick: "我的取舍：承认文生图模型的确定性边界，拆分 AI 创意层与脚本保真层，用绿幕占位 + 纯白块贴真图把商用可用率拉到 100%。"
        },
        {
          topic: "如何把零散的个人改图经验转化为团队与研发可迭代的标准？",
          avoid: "常规做法：每次出图翻车就人工 PS 修一下，下次换新活动继续踩同一批坑。",
          pick: "我的取舍：建立 Bad Case 归因与 9 套双排法模板规则库，每发现一类排版断层或信息幻觉就反写进 Skill 规范与验收清单，推动版本迭代至 v0.10.2。"
        }
      ],
      pipelineHeading: "商业文旅物料四步可控交付链路",
      pipeline: [
        { step: "01", title: "多源资料整理核对", desc: "汇总 Word/实拍/要求，先做冲突与缺项拦截追问" },
        { step: "02", title: "9 套模板匹配分段", desc: "按图文/长图双排法规划屏数与连续底图节奏" },
        { step: "03", title: "创意层与保真层分离", desc: "AI 负责主视觉氛围，脚本回贴实拍图与真二维码" },
        { step: "04", title: "多渠道收口与归因", desc: "同源交付海报/长图/图文卡，持续沉淀 Bad Case" }
      ],
      links: []
    },
    {
      id: "yiyao-workbench",
      index: "02",
      name: "亦垚创作工作台",
      category: "AIGC 自动化与双层质检流水线",
      year: "2026.11 – 至今",
      status: "已跑通 12 期实拍成片",
      accent: "#0F766E",
      trayThumb: "",
      tagline: "基于 380+ 高赞口播样本搭建的 AIGC 生产与质检流水线——把主观“去 AI 味 / 防限流”拆解为可执行的规则硬检 + 独立模型盲审门禁。",
      evidenceType: "eval-sandbox",
      metrics: [
        { label: "语料底座", value: "380+ 高赞逐字稿" },
        { label: "实战落地", value: "跑通 12 期实拍成片" },
        { label: "规则门禁", value: "55 毒词 · 气口 · 查重" },
        { label: "双端效率", value: "1 次拍摄双端差异分装" }
      ],
      media: [],
      problem:
        "用大模型直接写短视频口播稿，普遍面临三大顽疾：一是满口“赋能/闭环/保姆级”等 AI 毒词，念出来像念说明书；二是把第三方软件全称或违禁引流词直接发小红书触发限流；三是依赖写稿模型“自己审自己”，极易球员兼裁判放过硬伤导致剪辑返工。",
      solution:
        "对比 Claude Code 与 Codex 在不同环节的稳定性与成本，搭通「爆款语料拆解 → 单母本抽骨换肉 → 确定性规则脚本硬检 → 独立只读模型口语盲审 → 画面/响度自动 QA」全链路，实现口播正文 0 品牌全称、一次拍摄自动分装小红书（严格脱敏）与抖音（放开全称）双版本。",
      decisions: [
        {
          topic: "为什么坚持“确定性规则脚本先行”，而不是直接全交给大模型打分？",
          avoid: "常规做法：让 LLM 自己判断“这篇稿子有没有 AI 味、会不会被限流”，结果漏检率高、每次标准飘忽不定。",
          pick: "我的取舍：把可穷举的硬红线（55 条 AI 毒词、嵌套长定语正则、18 字长气口、3-gram 重合率、双平台禁词）全部收进毫秒级确定性脚本，只有硬检 PASS 才放行进入模型盲审，成本降 80%+ 且零漏检。"
        },
        {
          topic: "如何防止同一段对话里的模型对自己的稿子“护短放水”？",
          avoid: "常规做法：在原写稿上下文里追问“请严格检查有没有问题”，模型往往敷衍夸两句就放行。",
          pick: "我的取舍：架构上隔离写稿与审稿上下文——另起全新只读盲审角色做「工位聊天测试」，挑出任意 1 句别扭表达即打回重写，彻底废除球员兼裁判。"
        }
      ],
      pipelineHeading: "规则 + 模型双层质检生产链路",
      pipeline: [
        { step: "01", title: "单母本结构拆解", desc: "从 380+ 真爆款逐字稿锁定单篇骨架，控 3-gram 防查重" },
        { step: "02", title: "规则脚本硬检", desc: "毫秒拦截 55 毒词、超长定语、>18 字气口与双端禁词" },
        { step: "03", title: "独立只读盲审", desc: "隔离上下文另起盲审官做口语自然度一票否决" },
        { step: "04", title: "音画 QA 与双端分装", desc: "自动检查字幕遮挡与音频响度，一次拍摄分装双平台" }
      ],
      links: []
    },
    {
      id: "website-v4",
      index: "03",
      name: "AI 品牌官网 V2.2→V4.0 架构重构",
      category: "现网诊断 · PRD · 双端可交互原型",
      year: "2026.12",
      status: "已进入 UI 与研发评审",
      accent: "#EA580C",
      trayThumb: "",
      tagline: "走查 PC / 移动双端现网定位 6 项核心卡点，化解 B/C 品牌锚点冲突，独立输出 V4.0 PRD、双端可交互原型与 11 条 QA 签收标准。",
      evidenceType: "site-compare",
      metrics: [
        { label: "现网诊断", value: "PC / 移动 6 项核心卡点" },
        { label: "架构定案", value: "旗舰主站 + 独立社区" },
        { label: "产研交付", value: "PRD + 双端原型 + 接口约定" },
        { label: "验收闭环", value: "11 条 QA 签收标准" }
      ],
      siteCompare: {
        old: [
          { title: "信息极度稀疏（5 屏仅 260 字）", desc: "整页高达 7,373px 却仅 1 个数据，缺少企业方案、真实案例与团队班底，发给合作方仍得另发 19 页 PDF。" },
          { title: "首屏 3–4 秒空动画 + 滚动劫持", desc: "强依赖滚轮精确位置淡入淡出，客户自行滑动极易停在半透明文字或重叠卡片的残缺画面。" },
          { title: "B / C 品牌锚点与线索严重混流", desc: "同一首页混排个人低价会员货架与企业定制服务，所有咨询入口指向同一企微码，既掉价又无法归因。" },
          { title: "/community 对未登录访客 307 拦截", desc: "陌生访客点击公开社区直接撞登录墙流失，移动端（390×844）更缺失导航抽屉无法直达板块。" }
        ],
        new: [
          { title: "定案「旗舰主站 + 独立社区子区」", desc: "逻辑与心智彻底分离、品牌域名统一承接：主站 100% 聚焦企业 AI 与增长（零低价卖课露出），C 端转化收口至独立社区页。" },
          { title: "取消滚动劫持，首屏 0 阻塞直出价值", desc: "对标 Linear / Dify 改用自然滚动 + 吸顶导航，首屏直接亮明核心定位、4 格信任指标与低摩擦双 CTA。" },
          { title: "双端活码分流 + 免登录精选试读", desc: "拆分商务诊断弹窗 A 与个人会员弹窗 B 实现线索自动归因；开放 5 篇精选代表作免登录直读全文。" },
          { title: "可落地的完整产研交付包", desc: "输出 V4.0 修订 PRD、双端可交互 HTML Demo、后台动态配置字段约定、路由 R1/R2 兼容方案与 11 条 QA 签收表。" }
        ]
      },
      media: [
        {
          type: "image",
          tone: "dark",
          label: "V4.0 旗舰主站首屏原型",
          src: "./media/site-v4-hero.jpg",
          caption: "V4.0 双端可交互原型实拍：顶部内置「主站 / 独立社区」双区预览切换，首屏 0 空动画直出定位、双 CTA 与 4 格信任指标。"
        },
        {
          type: "image",
          tone: "dark",
          label: "V4.0 双轮驱动支柱架构",
          src: "./media/site-v4-pillars.jpg",
          caption: "非对称双支柱信息架构：将「企业 AI 应用与业务落地」置为主轴，辅以「AI 知识传播与流量增长」及 6 格核心能力横带。"
        }
      ],
      problem:
        "现网官网长期处于“既想面向企业 CEO 展示高维 AI 工程能力，又在首页堆满个人课程转化”的定位撕裂状态，叠加 5 屏仅 260 字、3–4 秒首屏空动画、滚轮劫持错位与 `/community` 307 拦截等硬伤，对外传播和自然转化双重受损。",
      solution:
        "先完成 PC（1440×900）与移动（390×844）逐屏实机走查与 5 个标杆站（Linear / Dify 等）拆解；结合创始人对 B/C 品牌锚点冲突的反馈，拍板「旗舰主站 + 独立社区子区」双区架构，并补齐路由分流 R1/R2 方案、管理后台动态配置与 11 条 QA 签收标准，直接推进 UI 与研发评审。",
      decisions: [
        {
          topic: "如何兼顾企业高客单合作门面与个人付费社群拉新，又不割裂品牌域名？",
          avoid: "常规做法：要么把 C 端价格直接堆在官网首页拉低企业合作锚点，要么另买独立域名分散品牌流量。",
          pick: "我的取舍：同一域名下逻辑彻底隔离——主站 `/` 零低价露出，仅在顶栏与底部留 2 处克制入口导流至独立社区页，并给出 R1（同路由按登录态分流）与 R2（独立公开路由）供研发按排期二选一。"
        },
        {
          topic: "PM 在改版推进中，做到什么边界既能对齐共识又不越界抢 UI 设计师的活？",
          avoid: "常规做法：只交一份抽象文字文档导致团队脑补不一致，或者硬用粗糙前端页面当最终线上视觉。",
          pick: "我的取舍：用双端可交互 HTML Demo 把信息架构、跳转逻辑与双区边界 100% 跑通对齐，同时在 PRD 中明确“正式高保真视觉全权交由专职 UI 主导”，释放产研各自专业上限。"
        }
      ],
      pipelineHeading: "从现网诊断到产研评审的四步推进",
      pipeline: [
        { step: "01", title: "双端现网实机走查", desc: "实测 1440/390 断点，逐屏量化 6 项核心卡点与业务影响" },
        { step: "02", title: "标杆拆解与双区定案", desc: "对标 Linear/Dify，化解 B/C 品牌锚点冲突确立双区边界" },
        { step: "03", title: "PRD + 原型 + 接口约定", desc: "同步交付交互原型、R1/R2 路由方案与后台免发版配置项" },
        { step: "04", title: "11 条 QA 签收闭环", desc: "固化响应式、免登录试读、线索分流与兜底超时验收红线" }
      ],
      links: []
    },
    {
      id: "theme-cursor",
      index: "04",
      name: "Theme Cursor",
      category: "开源项目 · Codex Skill",
      year: "2026.10",
      status: "GitHub v1.1.0 开源",
      accent: "#2563EB",
      trayThumb: "./media/trays/tray-03-cursor.png",
      tagline: "四套游戏鼠标主题，加上一句话自制任意 IP 光标的开源 Agent Skill——支持直接在当前页面实时试戴。",
      showCursorTryBar: true,
      metrics: [
        { label: "开源版本", value: "GitHub v1.1.0" },
        { label: "成品交付", value: "4 套主题 · 48 动作图" },
        { label: "系统映射", value: "4 档 Retina · 29 映射" },
        { label: "质量门禁", value: "8 项脚本回归全绿" }
      ],
      media: [
        {
          type: "video",
          tone: "dark",
          label: "25s 真机演示视频",
          src: "./media/theme-cursor-demo.mp4",
          poster: "./media/theme-cursor-lol.jpg",
          caption: "25 秒 macOS 真机演示：四套游戏鼠标皮肤实时切换，展示指尖角色在不同系统交互状态下的动作细节。"
        },
        {
          type: "image",
          tone: "light",
          label: "英雄联盟小队",
          src: "./media/theme-cursor-lol.jpg",
          caption: "英雄联盟 12 角色动作体系：阿狸常驻指针、拉克丝文本输入、金克丝点击态、提莫禁用态语义一一对应。"
        },
        {
          type: "image",
          tone: "light",
          label: "瓦罗兰特小队",
          src: "./media/theme-cursor-val.jpg",
          caption: "瓦罗兰特特工指尖小队：按特工技能特征映射 macOS 系统光标动作，兼顾识别度与像素清晰度。"
        },
        {
          type: "image",
          tone: "light",
          label: "三角洲行动",
          src: "./media/theme-cursor-delta.jpg",
          caption: "三角洲行动战术小队：验证 `$theme-cursor` Skill 跨画风、跨游戏 IP 的快速迁移复用能力。"
        },
        {
          type: "image",
          tone: "light",
          label: "王者荣耀小队",
          src: "./media/theme-cursor-hok.jpg",
          caption: "王者荣耀人气皮肤小队：每套均打包独立 `.cape`、校验清单与一键恢复系统光标快照脚本。"
        }
      ],
      problem:
        "在 macOS 上定制一套真正好用的游戏角色鼠标皮肤门槛极高：不仅要设计 12 种语义动作图，还要逐一裁切 1x/2x/5x/10x 四档 Retina 分辨率、手工校准像素级点击热点坐标并打包进 Mousecape，普通玩家根本玩不转。",
      solution:
        "设计「成品包开箱即用 + Agent 一句话自制任意 IP」双路径：一方面先打磨并公开 4 套热门游戏成品包，另一方面把整条角色拆解、切图、热点标定、打包部署与失败回滚流程封装成开源 Codex Skill（$theme-cursor），让人人都能低门槛自制专属光标。",
      decisions: [
        {
          topic: "为什么不止做静态皮肤包，而要封装成开源 Agent Skill？",
          avoid: "常规做法：做完 4 套皮肤发个压缩包了事，用户想要别的动漫或游戏角色只能干等作者更新。",
          pick: "我的取舍：把最佳实践沉淀成结构化 Skill（角色语义映射规范 + 脚本工具链 + 验收清单），让能力从“4 个静态作品”升维为“无限题材生产工作流”。"
        },
        {
          topic: "如何防止 AI 生成的光标点不准、边缘糊、或把系统鼠标搞崩？",
          avoid: "常规做法：生完图直接硬套默认中心点，点击按钮经常偏几像素，卸不干净还把桌面搞乱。",
          pick: "我的取舍：固化像素级热点校准 + Mousecape 真机读回校验 + 8 项自动化回归脚本 + 覆盖前自动创建系统快照，确保一键无损恢复。"
        }
      ],
      pipelineHeading: "$theme-cursor 开源 Skill 四步流水线",
      pipeline: [
        { step: "01", title: "角色动作语义拆解", desc: "将 IP 角色特征精准映射到默认/点击/输入/等待等 12 态" },
        { step: "02", title: "透明抠图与四档切图", desc: "统一去底与居中规范，生成 Retina 多倍率清晰素材" },
        { step: "03", title: "热点标定与打包", desc: "逐状态写入精确 HotSpot 坐标，生成标准 `.cape` 包" },
        { step: "04", title: "真机读回与回归验收", desc: "自动跑通 8 项回归校验与快照备份，零风险部署" }
      ],
      links: [
        { label: "打开 GitHub 开源仓库 ↗", href: "https://github.com/19012713927zy-beep/theme-cursor", primary: true }
      ]
    },
    {
      id: "moots",
      index: "05",
      name: "Moots",
      category: "独立造物 · X 关系标注扩展",
      year: "2026.10",
      status: "v2.1.0 已交付",
      accent: "#7C5CFF",
      trayThumb: "./media/trays/tray-01-moots.png",
      tagline: "刷到谁，就知道是否互关。零额外网络请求、零入侵的 X 时间线轻标注扩展。",
      metrics: [
        { label: "角色定位", value: "独立产品 & 实现" },
        { label: "额外请求", value: "0 次主动抓取" },
        { label: "主题兼容", value: "浅色 / 暗蓝 / 纯黑" },
        { label: "数据存储", value: "100% 本地 IndexedDB" }
      ],
      media: [
        { type: "image", tone: "light", label: "浅色时间线", src: "./media/moots-light.png", caption: "在时间线、回复与引用卡片作者名旁轻标「互关」与「关注了你」，融入原生信息流层级。" },
        { type: "image", tone: "dark", label: "暗夜纯黑模式", src: "./media/moots-dark.png", caption: "自动侦测 X 的浅色、暗蓝与纯黑三套主题并切换徽章对比度，深夜刷推不刺眼。" },
        { type: "image", tone: "light", label: "扩展控制面板", src: "./media/moots-popup.png", caption: "极简弹窗仅保留实时状态、本机缓存规模与一键清空开关，不做多余配置项。" },
        { type: "image", tone: "dark", label: "产品视觉主图", src: "./media/moots-marquee.png", caption: "以紫绿双环叠加交集隐喻「双向互关」概念，同步用于商店主视觉。" }
      ],
      problem: "高频使用 X 与同行、读者互动时，想确认某条推文作者是否互关，总得悬停头像等卡片加载或点进主页再退回。这个微摩擦每天重复几十次，极易打断浏览心流。",
      solution: "做一枚几乎察觉不到存在感的轻标注扩展：正常刷首页、评论区或引用卡片时，在作者 handle 旁给出柔和的「互关」或「关注了你」小标；未建立关系的用户保持完全空白。",
      decisions: [
        {
          topic: "如何获取关系数据，同时绝对不碰账号风控？",
          avoid: "常规做法：后台静默调 X GraphQL 接口轮询拉取全量关注列表，易触发限流甚至封号。",
          pick: "我的取舍：100% 被动读流——只拦截解析 X 原本就已返回给当前页面的 JSON 响应字段，不主动发起任何额外请求。"
        },
        {
          topic: "如何在频繁改版的 X 前端里做到稳定渲染与不串样式？",
          avoid: "常规做法：直接向页面 DOM 注入全局 CSS 类名，极易与原站样式冲突或窄屏错位。",
          pick: "我的取舍：徽章封装在 Shadow DOM 内隔离样式，结合窄屏（280px–1000px）自动降级为微圆点态并做性能基准回归。"
        }
      ],
      pipelineHeading: "被动读流与零入侵渲染链路",
      pipeline: [
        { step: "01", title: "被动拦截响应", desc: "监听页面既有请求体，只读已下发的用户关系字段" },
        { step: "02", title: "本地索引落库", desc: "关系映射存入浏览器 IndexedDB，零云端上传" },
        { step: "03", title: "节点精准定位", desc: "MutationObserver 识别时间线与评论作者位" },
        { step: "04", title: "Shadow DOM 注入", desc: "按三套主题动态匹配徽章与窄屏回退态" }
      ],
      links: []
    },
    {
      id: "pindou",
      index: "06",
      name: "一格一豆",
      category: "独立造物 · 确定性算法工具",
      year: "2026.08",
      status: "纯浏览器零后端",
      accent: "#F26B21",
      trayThumb: "./media/trays/tray-02-pindou.png",
      tagline: "把一张图片，变成能直接照着拼的图纸。一次克制地拒绝滥用大模型的产品实践。",
      metrics: [
        { label: "角色定位", value: "独立产品 & 研发" },
        { label: "色卡覆盖", value: "173 种 Artkal 实色" },
        { label: "核心算法", value: "Oklab 感知色域" },
        { label: "部署架构", value: "0 后端 · 0 大模型" }
      ],
      media: [
        { type: "image", tone: "light", label: "工作台主界面", src: "./media/pindou-desktop.png", caption: "暖纸实体工作台美学：拖入任意图片后即时选择底板尺寸与颜色数量上限，所见即所拼。" },
        { type: "image", tone: "light", label: "29×29 图纸对照", src: "./media/pindou-pattern.jpg", caption: "原图、低像素采样与 29×29（841 颗 / 22 色）真实 Artkal 色号图纸同屏核对，避免转图偏色。" },
        { type: "image", tone: "light", label: "直接打印版图纸", src: "./media/pindou-print.jpg", caption: "同一份颜色矩阵驱动高清 PNG 与 A4 打印版，附带坐标标尺与逐色精确颗粒用量表。" }
      ],
      problem: "市面上的拼豆转图小工具普遍有三个硬伤：按 RGB 欧氏距离硬算色偏严重、色号跟真实豆子对不上、还要注册登录上传私人照片到服务器。",
      solution: "把「传图 → 裁切 → 实时预览 → 清点色号颗粒 → 导出/打印」收在单页纯前端里完成。照片全程不离开本地浏览器，3 秒输出可直接照拼的真实色号图纸。",
      decisions: [
        {
          topic: "为什么作为 AI 产品经理，这个项目反而坚决不用大模型？",
          avoid: "常规做法：套一层多模态图生图接口“AI 生成像素画”，生成慢、花钱，且像素不对齐网格、色号纯靠瞎编。",
          pick: "我的取舍：认清问题本质是「感知色域匹配 + 量化聚类」，纯浏览器内用 Oklab 色空间做确定性计算，更快、零成本、100% 可复现。"
        },
        {
          topic: "如何防止预览图、用量清单和打印稿三者数据打架？",
          avoid: "常规做法：预览画布、统计表与打印导出各自重算一遍，经常出现清单颗数和图纸格子对不上。",
          pick: "我的取舍：收敛为单一颜色矩阵真源（Single Matrix Source），全部视图消费同一份矩阵并内置「图例合计 = 非空格」自检。"
        }
      ],
      pipelineHeading: "纯前端确定性转图与出稿链路",
      pipeline: [
        { step: "01", title: "本地画布采样", desc: "支持 Cover / Contain 适配宽竖图，端侧零上传" },
        { step: "02", title: "Oklab 感知匹配", desc: "在人眼均匀色域中映射至 173 种 Artkal 实色" },
        { step: "03", title: "单矩阵收敛", desc: "按颜色上限合并微弱噪点色，生成唯一色号矩阵" },
        { step: "04", title: "多视图同步出稿", desc: "一份矩阵同步渲染预览、用量表、PNG 与打印版" }
      ],
      links: []
    },
    {
      id: "life-game",
      index: "07",
      name: "Life/Game",
      category: "独立造物 · 游戏化 PWA",
      year: "2026.09",
      status: "公网可直达体验",
      accent: "#148676",
      trayThumb: "./media/trays/tray-04-lifegame.png",
      tagline: "你走过的路，正在成为山河。一款水墨策略风、离线优先的游戏化人生管理应用。",
      metrics: [
        { label: "上线状态", value: "Firebase 公网在线" },
        { label: "核心玩法", value: "八域山河进度闭环" },
        { label: "架构模式", value: "离线优先 + 云同步" },
        { label: "工程验收", value: "46 项同步与单测" }
      ],
      media: [
        { type: "image", tone: "dark", label: "水墨山河设计真源", src: "./media/lifegame-master.jpg", caption: "开工写代码前锁定的《水墨八域山河》视觉真源：将长期习惯与任务具象化为逐步点亮的八方疆域。" },
        { type: "image", tone: "dark", label: "公网实机运行界面", src: "./media/lifegame-realm.jpg", caption: "已上线真实运行画面：支持记录今日行动、结算经验与星币、日/月复盘以及自我补给奖励兑换。" }
      ],
      problem: "传统待办清单勾完就消失，很难攒出长期推进的掌控感；现有游戏化 Todo 大多走高饱和像素风，缺少让人每天愿意打开静心规划的审美沉静感。",
      solution: "以东方青绿水墨与策略疆域为视觉隐喻，构建「今日行动 → 结算经验与星币 → 点亮八域山河 → 日/月复盘 → 补给兑换」闭环，以 PWA 部署公网桌面手机均可添加到主屏秒开。",
      decisions: [
        {
          topic: "如何在 AI 辅助开发下避免界面做歪成“千篇一律的通用后台”？",
          avoid: "常规做法：上来直接让 AI 写 React 组件和数据库，边写边凑样式，成品毫无气质。",
          pick: "我的取舍：坚持「视觉真源先行」工作法——先敲定 1 张完整高定水墨策略主视觉概念稿作为唯一基准，再按色盘、材质与排版 1:1 工程还原。"
        },
        {
          topic: "多设备使用且偶尔断网，怎么保证记录不丢、不互相覆盖？",
          avoid: "常规做法：纯依赖在线接口实时读写，断网白屏转圈；或直接暴力全量覆盖云端文档。",
          pick: "我的取舍：采用 IndexedDB 离线优先写入 + Firestore 增量同步模型，专门补齐 46 项单元与同步冲突边界测试保底。"
        }
      ],
      pipelineHeading: "个人成长正向反馈闭环",
      pipeline: [
        { step: "01", title: "定义行动与疆域", desc: "将学业、创作、体能等长期维度映射为八大疆域" },
        { step: "02", title: "完成结算经验星币", desc: "微小推进即时结算可视化成长数值与山河进度" },
        { step: "03", title: "日/月结构化复盘", desc: "沉淀有效动作与卡点记录，避免盲目打卡刷分" },
        { step: "04", title: "补给宝箱正向兑换", desc: "用攒下的星币心安理得兑换休息与娱乐奖励" }
      ],
      links: [
        { label: "直接打开线上版体验 ↗", href: "https://life-game-7bf81c77.web.app/", primary: true }
      ]
    },
    {
      id: "yunnan-darkroom",
      index: "08",
      name: "云南电子负片",
      category: "独立造物 · Three.js 交互实验",
      year: "2026.11",
      status: "双端 60fps 交互实验",
      accent: "#B8323E",
      trayThumb: "./media/trays/tray-05-yunnan.png",
      tagline: "把一次云南胶片旅行，做成红光暗房里的交互显影记忆。",
      metrics: [
        { label: "核心技术", value: "Three.js + GSAP" },
        { label: "叙事结构", value: "7 幕暗房显影仪式" },
        { label: "内容维度", value: "大理/沙溪/香格里拉/丽江" },
        { label: "体验标准", value: "0 报错双端实测" }
      ],
      media: [
        { type: "image", tone: "dark", label: "红光暗房 4 卷胶卷台", src: "./media/yunnan-rolls.jpg", caption: "进入暗房后的核心选卷台：大理、沙溪、香格里拉、丽江四卷 400 度胶卷排开，轻触即可拉出底片。" },
        { type: "image", tone: "dark", label: "红笔圈选底片小样", src: "./media/yunnan-contact.jpg", caption: "复刻真实胶片摄影师的接触印相表：用红笔手绘圈出想冲印的几格底片进入显影池。" },
        { type: "image", tone: "dark", label: "木夹晾绳翻面批注", src: "./media/yunnan-line.jpg", caption: "显影后的照片夹在暗房晾绳上随拖拽晃动，轻触翻面阅读当时的手写旅行短记。" },
        { type: "image", tone: "dark", label: "启程手写信纸", src: "./media/yunnan-letter.jpg", caption: "开篇第一幕以一封写给自己的信纸收起情绪，让浏览从“刷照片”变成安静的沉浸叙事。" }
      ],
      problem: "走完大理、沙溪、香格里拉和丽江后，几百张照片躺在手机相册里很快会被日常截图淹没。普通瀑布流网页浏览太快，很难留住一趟旅行当时的空气和情绪。",
      solution: "用红光暗房作为贯穿全站的物理隐喻，将浏览过程重构为 7 幕带阻尼与机械音效的仪式：拆信 → 选 4 卷胶卷 → 拉出底片检视 → 红笔圈选小样 → 暗房显影 → 晾绳翻面读手写短笺。",
      decisions: [
        {
          topic: "为什么砍掉传统相册网格，改用慢节奏的暗房物理交互？",
          avoid: "常规做法：做一个常规响应式相册墙，按日期罗列几十张图，打开 5 秒就划走。",
          pick: "我的取舍：主动克制照片数量、放大单次互动质感，专门打磨「网页能多接近实体触感」的体验上限。"
        },
        {
          topic: "如何在强视觉动效下保证桌面与手机端都顺滑不卡顿？",
          avoid: "常规做法：堆砌高开销全屏后处理滤镜与未压缩原图，移动端掉帧发热、布局错乱。",
          pick: "我的取舍：用 GSAP 精细编排阻尼时间轴、控制单幕渲染负载并建立桌面/移动双端 0 报错 QA 检查流。"
        }
      ],
      pipelineHeading: "红光暗房 4 段沉浸交互仪式",
      pipeline: [
        { step: "01", title: "启程信与选卷台", desc: "红光安全灯氛围入场，在 4 座城市 400 胶卷间任选" },
        { step: "02", title: "拉片与放大镜检视", desc: "带物理阻尼拉出胶片条，轻触单格预览正片光影" },
        { step: "03", title: "接触印相红笔圈选", desc: "在底片小样上用红笔圈出心仪帧，触发暗房显影" },
        { step: "04", title: "木夹晾绳翻面读记", desc: "照片悬于物理曲线晾绳，轻触翻转阅读背后短笺" }
      ],
      links: []
    }
  ];

  /* ------------------------------------------------------------------------
     3. DOM 引用与基础状态
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const ambientSpill = document.getElementById("ambientSpill");
  const activeCursorPill = document.getElementById("activeCursorPill");
  const activeCursorLabel = document.getElementById("activeCursorLabel");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const railDots = Array.from(document.querySelectorAll(".rail-dot"));
  const chapters = Array.from(document.querySelectorAll(".chapter-section"));

  const modal = document.getElementById("workModal");
  const sheetShell = document.getElementById("sheetShell");
  const sheetScroll = document.getElementById("sheetScroll");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const modalNextCaseCard = document.getElementById("modalNextCaseCard");
  const modalIndex = document.getElementById("modalIndex");
  const modalMiniTitle = document.getElementById("modalMiniTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalKicker = document.getElementById("modalKicker");
  const modalStatus = document.getElementById("modalStatus");
  const modalTitle = document.getElementById("modalTitle");
  const modalTagline = document.getElementById("modalTagline");
  const modalCtaRow = document.getElementById("modalCtaRow");
  const modalTrayWrap = document.getElementById("modalTrayWrap");
  const modalTrayThumb = document.getElementById("modalTrayThumb");
  const modalMetrics = document.getElementById("modalMetrics");
  const modalEvidenceSlot = document.getElementById("modalEvidenceSlot");
  const modalGallerySection = document.getElementById("modalGallerySection");
  const modalStageBox = document.getElementById("modalStageBox");
  const modalStageFrame = document.getElementById("modalStageFrame");
  const modalCaptionText = document.getElementById("modalCaptionText");
  const modalZoomBtn = document.getElementById("modalZoomBtn");
  const modalMediaTabs = document.getElementById("modalMediaTabs");
  const modalCursorBar = document.getElementById("modalCursorBar");
  const modalCursorBtns = document.getElementById("modalCursorBtns");
  const modalNarrative = document.getElementById("modalNarrative");
  const modalDecisions = document.getElementById("modalDecisions");
  const modalPipelineHeading = document.getElementById("modalPipelineHeading");
  const modalPipeline = document.getElementById("modalPipeline");
  const nextCaseTitle = document.getElementById("nextCaseTitle");
  const nextCaseSub = document.getElementById("nextCaseSub");
  const nextCaseThumb = document.getElementById("nextCaseThumb");

  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toastEl = document.getElementById("siteToast");

  let activeCursorKey = "default";
  let currentWorkIndex = 0;
  let currentMediaItem = null;
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeForNgram(s) {
    return String(s).replace(/[\s，。！？、：；“”"'（）()《》【】\[\]\-—….,!?;:\n\r]/g, "").toLowerCase();
  }

  function calc3GramOverlap(text, ref) {
    const a = normalizeForNgram(text);
    const b = normalizeForNgram(ref);
    if (a.length < 6 || b.length < 6) return 0;
    const setB = new Set();
    for (let i = 0; i <= b.length - 3; i++) setB.add(b.slice(i, i + 3));
    let hit = 0;
    const total = a.length - 2;
    for (let i = 0; i < total; i++) {
      if (setB.has(a.slice(i, i + 3))) hit++;
    }
    return Math.round((hit / total) * 100);
  }

  /* ------------------------------------------------------------------------
     4. 主题切换 & 章节滚动联动
     ------------------------------------------------------------------------ */
  function getTheme() {
    return htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setTheme(next) {
    htmlEl.setAttribute("data-theme", next);
    try { localStorage.setItem("zy-portfolio-theme", next); } catch {}
  }

  try {
    const saved = localStorage.getItem("zy-portfolio-theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
  } catch {}

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(getTheme() === "dark" ? "light" : "dark");
    });
  }

  function setActiveChapterUI(id) {
    navLinks.forEach((b) => b.classList.toggle("is-active", b.dataset.chapterTarget === id));
    railDots.forEach((b) => b.classList.toggle("is-active", b.dataset.chapterTarget === id));
  }

  function scrollToChapter(id) {
    const el = document.getElementById(`chapter-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveChapterUI(id);
  }

  document.addEventListener("click", (e) => {
    const chBtn = e.target.closest("[data-chapter-target]");
    if (chBtn) {
      scrollToChapter(chBtn.dataset.chapterTarget);
      return;
    }
    const workTrigger = e.target.closest("[data-work]");
    if (workTrigger && !e.target.closest("a")) {
      openWorkById(workTrigger.dataset.work);
      return;
    }
    const curBtn = e.target.closest("[data-cursor-theme]");
    if (curBtn) {
      applyCursorTheme(curBtn.dataset.cursorTheme);
    }
  });

  document.querySelectorAll(".flagship-card[data-work]").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openWorkById(card.dataset.work);
      }
    });
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapterUI(entry.target.dataset.chapter);
          }
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );
    chapters.forEach((c) => io.observe(c));
  }

  /* 卡片悬停环境光漫反射 */
  document.querySelectorAll("[data-spill]").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      if (!ambientSpill) return;
      const color = getTheme() === "dark" ? card.dataset.spillDark : card.dataset.spill;
      ambientSpill.style.background = `radial-gradient(circle, ${color} 0%, transparent 72%)`;
      ambientSpill.classList.add("is-active");
    });
    card.addEventListener("mouseleave", () => {
      if (ambientSpill) ambientSpill.classList.remove("is-active");
    });
  });

  /* ------------------------------------------------------------------------
     5. 背景建筑点阵（克制轻量化 60fps）
     ------------------------------------------------------------------------ */
  function initSubtleGridCanvas() {
    const canvas = document.getElementById("fieldCanvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0, height = 0, dpr = 1;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isDark = getTheme() === "dark";
      const step = width < 768 ? 44 : 52;
      ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.07)";
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    if (themeToggle) {
      themeToggle.addEventListener("click", () => requestAnimationFrame(draw));
    }
  }
  initSubtleGridCanvas();

  /* ------------------------------------------------------------------------
     6. 真实 .cape 游戏鼠标光标试戴引擎
     ------------------------------------------------------------------------ */
  function applyCursorTheme(themeKey) {
    const cfg = CURSOR_THEMES[themeKey] || CURSOR_THEMES.default;
    activeCursorKey = CURSOR_THEMES[themeKey] ? themeKey : "default";

    let styleEl = document.getElementById("dynamicCursorStyle");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "dynamicCursorStyle";
      document.head.appendChild(styleEl);
    }

    if (!cfg.url) {
      styleEl.textContent = "";
      document.body.classList.remove("has-custom-game-cursor");
      if (activeCursorPill) activeCursorPill.hidden = true;
    } else {
      document.body.classList.add("has-custom-game-cursor");
      styleEl.textContent = `
        html, body, button, a, .flagship-card, .maker-card, .cursor-chip, .dock-icon-btn, .film-thumb-btn, .next-case-card {
          cursor: url("${cfg.url}") ${cfg.hx} ${cfg.hy}, auto !important;
        }
      `;
      if (activeCursorPill && activeCursorLabel) {
        activeCursorLabel.textContent = `${cfg.label}光标`;
        activeCursorPill.hidden = false;
      }
      showToast(`已切换为「${cfg.label}」真实 .cape 光标`);
    }

    document.querySelectorAll("[data-cursor-theme]").forEach((btn) => {
      btn.classList.toggle("is-selected", btn.dataset.cursorTheme === activeCursorKey);
    });
  }

  if (activeCursorPill) {
    activeCursorPill.addEventListener("click", () => applyCursorTheme("default"));
  }

  /* ------------------------------------------------------------------------
     7. 一案一策专属实证模块渲染器
     ------------------------------------------------------------------------ */
  function renderEvidenceWidget(work) {
    modalEvidenceSlot.innerHTML = "";
    if (!work.evidenceType) {
      modalEvidenceSlot.hidden = true;
      return;
    }
    modalEvidenceSlot.hidden = false;

    if (work.evidenceType === "travel-badcases") {
      renderTravelBadcaseWidget(work);
    } else if (work.evidenceType === "eval-sandbox") {
      renderYiyaoEvalSandbox();
    } else if (work.evidenceType === "site-compare") {
      renderSiteCompareWidget(work);
    }
  }

  function renderTravelBadcaseWidget(work) {
    let activeIdx = 0;
    const render = () => {
      const item = work.badcases[activeIdx];
      modalEvidenceSlot.innerHTML = `
        <div class="ev-head">
          <div class="ev-title-wrap">
            <span class="ev-kicker">LIVE EVIDENCE · 商业 Bad Case 破局对照</span>
            <h3>如何攻克文生图乱改实拍、废二维码与资料冲突？</h3>
          </div>
          <div class="ev-tabs" role="tablist">
            ${work.badcases.map((bc, i) => `
              <button type="button" class="ev-tab-btn ${i === activeIdx ? "is-active" : ""}" data-bc-idx="${i}">
                ${escapeHtml(bc.tab)}
              </button>
            `).join("")}
          </div>
        </div>
        <div class="ev-compare-grid">
          <div class="ev-box">
            <span class="ev-box-label ev-box-label--bad">✕ 常规直出翻车</span>
            <h4>${escapeHtml(item.badTitle)}</h4>
            <p>${escapeHtml(item.badDesc)}</p>
          </div>
          <div class="ev-box">
            <span class="ev-box-label ev-box-label--good">✓ v0.10.2 商用解法</span>
            <h4>${escapeHtml(item.goodTitle)}</h4>
            <p>${escapeHtml(item.goodDesc)}</p>
          </div>
        </div>
      `;
      modalEvidenceSlot.querySelectorAll("[data-bc-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIdx = Number(btn.dataset.bcIdx);
          render();
        });
      });
    };
    render();
  }

  function renderSiteCompareWidget(work) {
    let mode = "old";
    const render = () => {
      const rows = work.siteCompare[mode];
      const isOld = mode === "old";
      modalEvidenceSlot.innerHTML = `
        <div class="ev-head">
          <div class="ev-title-wrap">
            <span class="ev-kicker">LIVE EVIDENCE · 现网走查 vs V4.0 架构重构</span>
            <h3>PC (1440×900) 与移动 (390×844) 双端诊断对照</h3>
          </div>
          <div class="ev-tabs">
            <button type="button" class="ev-tab-btn ${isOld ? "is-active" : ""}" data-cmp="old">V2.2 现网 6 项卡点</button>
            <button type="button" class="ev-tab-btn ${!isOld ? "is-active" : ""}" data-cmp="new">V4.0 架构与 QA 解法</button>
          </div>
        </div>
        <ul class="ev-list">
          ${rows.map((r) => `
            <li>
              <span class="ev-dot ${isOld ? "ev-dot--bad" : "ev-dot--good"}">${isOld ? "✕" : "✓"}</span>
              <div><strong>${escapeHtml(r.title)}：</strong>${escapeHtml(r.desc)}</div>
            </li>
          `).join("")}
        </ul>
      `;
      modalEvidenceSlot.querySelectorAll("[data-cmp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mode = btn.dataset.cmp;
          render();
        });
      });
    };
    render();
  }

  function renderYiyaoEvalSandbox() {
    let currentPlat = "xhs";
    let currentPreset = "ai";
    let lastFixed = null;

    modalEvidenceSlot.innerHTML = `
      <div class="ev-head">
        <div class="ev-title-wrap">
          <span class="ev-kicker">INTERACTIVE SANDBOX · 真实生产规则硬检引擎</span>
          <h3>现场试玩：去 AI 味 + 跨平台（小红书 / 抖音）合规质检台</h3>
        </div>
      </div>

      <div class="eval-toolbar">
        <div class="eval-group">
          <span class="eval-group-label">内置样例：</span>
          ${Object.entries(EVAL_PRESETS).map(([k, p]) => `
            <button type="button" class="ev-tab-btn ${k === currentPreset ? "is-active" : ""}" data-eval-preset="${k}">
              ${escapeHtml(p.label)}
            </button>
          `).join("")}
        </div>
        <div class="eval-group">
          <span class="eval-group-label">目标平台：</span>
          <button type="button" class="ev-tab-btn is-active" id="evalPlatXhs" data-eval-plat="xhs">小红书（严检品牌 &amp; ≤20字）</button>
          <button type="button" class="ev-tab-btn" id="evalPlatDy" data-eval-plat="dy">抖音（放行软件全称）</button>
        </div>
      </div>

      <div class="eval-grid">
        <div class="eval-panel">
          <div class="eval-field-head">
            <span>标题（支持自由编辑）</span>
            <span id="evalTitleCounter">0 / 20 字</span>
          </div>
          <input class="eval-input" id="evalTitleInput" type="text" />

          <div class="eval-field-head">
            <span>口播正文（每行一个气口）</span>
            <span id="evalBodyCounter">0 字 · 约 0 秒</span>
          </div>
          <textarea class="eval-textarea" id="evalScriptInput"></textarea>

          <div class="eval-actions">
            <button type="button" class="pill-link pill-link--dark" id="evalAutoFixBtn">⚡ 一键按规则初修</button>
            <button type="button" class="pill-link" id="evalClearBtn">清空重写</button>
          </div>

          <div class="eval-diff-box" id="evalDiffBox">
            <div class="eval-field-head">
              <span style="color:var(--accent-green)">✓ 规则初修建议已生成</span>
              <button type="button" class="anchor-chip" id="evalApplyFixBtn">覆盖回填并复检 →</button>
            </div>
            <pre class="eval-diff-pre" id="evalDiffPre"></pre>
          </div>
        </div>

        <div class="eval-panel">
          <div class="eval-banner state-block" id="evalBanner">
            <div>
              <div class="eval-score-row">
                <span class="eval-score-num" id="evalScore">0</span>
                <span class="eval-badge" id="evalBadge">READY</span>
              </div>
              <div class="eval-summary" id="evalSummary">实时运行 55 条 AI 毒词 + 平台禁词 + 气口校验</div>
            </div>
          </div>

          <div class="eval-stats">
            <div class="eval-stat"><strong id="evalStatBlock">0</strong><span>硬阻断</span></div>
            <div class="eval-stat"><strong id="evalStatWarn">0</strong><span>气口/定语</span></div>
            <div class="eval-stat"><strong id="evalStatMaxLine">0 字</strong><span>最长单行</span></div>
            <div class="eval-stat"><strong id="evalStatOverlap">0%</strong><span>3-gram 重合</span></div>
          </div>

          <div class="eval-field-head">
            <span>原文风险高亮</span>
            <span id="evalIssueCount">共 0 条</span>
          </div>
          <div class="eval-preview" id="evalPreview"></div>

          <div class="eval-issues" id="evalIssues"></div>
        </div>
      </div>
    `;

    const titleInput = document.getElementById("evalTitleInput");
    const scriptInput = document.getElementById("evalScriptInput");
    const titleCounter = document.getElementById("evalTitleCounter");
    const bodyCounter = document.getElementById("evalBodyCounter");
    const banner = document.getElementById("evalBanner");
    const scoreEl = document.getElementById("evalScore");
    const badgeEl = document.getElementById("evalBadge");
    const summaryEl = document.getElementById("evalSummary");
    const statBlock = document.getElementById("evalStatBlock");
    const statWarn = document.getElementById("evalStatWarn");
    const statMaxLine = document.getElementById("evalStatMaxLine");
    const statOverlap = document.getElementById("evalStatOverlap");
    const issueCount = document.getElementById("evalIssueCount");
    const previewEl = document.getElementById("evalPreview");
    const issuesEl = document.getElementById("evalIssues");
    const diffBox = document.getElementById("evalDiffBox");
    const diffPre = document.getElementById("evalDiffPre");

    function runAudit() {
      const title = titleInput.value || "";
      const script = scriptInput.value || "";
      const fullText = `${title}\n${script}`;
      const titleLen = title.trim().length;
      const maxTitle = currentPlat === "xhs" ? 20 : 30;
      titleCounter.textContent = `${titleLen} / ${maxTitle} 字`;

      const cleanChars = normalizeForNgram(script).length;
      bodyCounter.textContent = `${cleanChars} 有效字 · 约 ${Math.round(cleanChars / 4.2)} 秒`;

      const issues = [];
      const blockHighlights = new Set();

      if (currentPlat === "xhs" && titleLen > 20) {
        issues.push({ level: "block", title: `小红书标题超长（${titleLen} 字 > 20 字上限）`, fix: "删去括号补充词压进 18 字内。" });
      }

      FORBIDDEN_WORDS.forEach((w) => {
        if (fullText.includes(w)) {
          blockHighlights.add(w);
          issues.push({ level: "block", title: `高危禁词/引流词：「${w}」`, fix: "改为中性互动表达（如「评论区聊聊」）。" });
        }
      });

      if (currentPlat === "xhs") {
        XHS_BRANDS.forEach((b) => {
          const m = fullText.match(b.re);
          if (m) {
            m.forEach((hit) => blockHighlights.add(hit));
            issues.push({ level: "block", title: `小红书第三方品牌词拦截：「${b.label}」`, fix: `替换为「${b.fix}」（抖音端可保留原名）。` });
          }
        });
      }

      AI_CLICHE_RULES.forEach((rule) => {
        if (fullText.includes(rule.term)) {
          blockHighlights.add(rule.term);
          issues.push({ level: "block", title: `${rule.cat}：「${rule.term}」`, fix: `改口语：「${rule.fix}」` });
        }
      });

      const heavyRe = /[^，。！？、：；“”"'\n]{9,}的[^，。！？、：；“”"'\n]{1,6}(?:工具|方法|能力|清单|文档|方案|岗位|建议)/g;
      let hm;
      while ((hm = heavyRe.exec(script)) !== null) {
        issues.push({ level: "warn", title: `超长嵌套定语：「${hm[0]}」`, fix: "拆成两句短口语，避免说明书腔。" });
      }

      const lines = script.split(/\n+/).map((l) => l.trim()).filter(Boolean);
      let maxLineLen = 0;
      lines.forEach((line, idx) => {
        const len = normalizeForNgram(line).length;
        if (len > maxLineLen) maxLineLen = len;
        if (len > 18) {
          issues.push({ level: "warn", title: `第 ${idx + 1} 行气口过长（${len} 字 > 18 字）`, fix: "在停顿处断成两行防念喘。" });
        }
      });

      const overlap = calc3GramOverlap(script, MOTHER_REF);
      const blockCount = issues.filter((i) => i.level === "block").length;
      const warnCount = issues.filter((i) => i.level === "warn").length;
      let score = cleanChars === 0 && titleLen === 0 ? 0 : Math.max(8, Math.min(100, 100 - blockCount * 11 - warnCount * 5));

      banner.classList.remove("state-pass", "state-warn", "state-block");
      if (cleanChars === 0 && titleLen === 0) {
        banner.classList.add("state-warn");
        badgeEl.textContent = "READY";
        summaryEl.textContent = "输入任意口播稿，或点击上方内置样例立刻体验";
      } else if (blockCount > 0) {
        banner.classList.add("state-block");
        badgeEl.textContent = "BLOCK";
        summaryEl.textContent = `命中 ${blockCount} 项硬阻断，点击「一键按规则初修」看实时降噪`;
      } else if (warnCount > 0) {
        banner.classList.add("state-warn");
        badgeEl.textContent = "WARN";
        summaryEl.textContent = `0 硬阻断！仅余 ${warnCount} 处长气口/定语可微调`;
      } else {
        banner.classList.add("state-pass");
        badgeEl.textContent = "PASS";
        summaryEl.textContent = "0 阻断 / 0 提醒！达到直接进提词器开拍标准";
      }

      scoreEl.textContent = String(score);
      statBlock.textContent = String(blockCount);
      statWarn.textContent = String(warnCount);
      statMaxLine.textContent = `${maxLineLen} 字`;
      statOverlap.textContent = `${overlap}%`;
      issueCount.textContent = `共 ${issues.length} 条`;

      let html = escapeHtml(script || "（正文为空）");
      Array.from(blockHighlights).sort((a, b) => b.length - a.length).forEach((t) => {
        if (!t) return;
        const safe = escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        html = html.replace(new RegExp(safe, "g"), `<span class="hl-block">${escapeHtml(t)}</span>`);
      });

      const renderedLines = html.split("\n").map((ln, idx) => {
        const len = normalizeForNgram(lines[idx] || "").length;
        return len > 18 ? `<span class="hl-warn">[${len}字]</span> ${ln}` : ln;
      });
      previewEl.innerHTML = renderedLines.join("\n");

      if (issues.length === 0 && (cleanChars > 0 || titleLen > 0)) {
        issuesEl.innerHTML = `
          <div class="eval-issue-item">
            <span class="eval-tag eval-tag--pass">PASS</span>
            <div><strong>全部确定性规则通过</strong> — 0 AI 毒词、0 平台禁词、全行气口 ≤ 18 字，可直接进入盲审或双端分装。</div>
          </div>`;
      } else {
        issuesEl.innerHTML = issues.map((it) => `
          <div class="eval-issue-item">
            <span class="eval-tag ${it.level === "block" ? "eval-tag--block" : "eval-tag--warn"}">${it.level === "block" ? "阻断" : "提醒"}</span>
            <div><strong>${escapeHtml(it.title)}</strong> · ${escapeHtml(it.fix)}</div>
          </div>`).join("");
      }
    }

    function autoFix() {
      let title = titleInput.value || "";
      let script = scriptInput.value || "";
      if (!title.trim() && !script.trim()) return;

      [...AI_CLICHE_RULES].sort((a, b) => b.term.length - a.term.length).forEach((r) => {
        const rep = r.fix.split("/")[0].trim();
        title = title.split(r.term).join(rep);
        script = script.split(r.term).join(rep);
      });

      const forbidMap = {
        "全网最强": "很顺手的", "全网第一": "实用", "宇宙第一": "实用",
        "天花板": "很稳的", "碾压": "比之前快", "吊打": "比之前稳",
        "私信领": "评论区聊聊", "加微信": "评论区交流", "公众号回复": "评论区交流",
        "评论区扣1": "评论区聊聊", "扣1领": "评论区聊聊", "梯子": "网络", "翻墙": "访问", "科学上网": "访问"
      };
      Object.entries(forbidMap).forEach(([k, v]) => {
        title = title.split(k).join(v);
        script = script.split(k).join(v);
      });

      if (currentPlat === "xhs") {
        XHS_BRANDS.forEach((b) => {
          title = title.replace(b.re, b.fix);
          script = script.replace(b.re, b.fix);
        });
        title = title.replace(/（.*?）|\(.*?\)/g, "").trim();
        if (title.length > 20) title = title.slice(0, 19);
      }

      script = script.replace(/能(?:直接)?读本地文件的桌面\s*AI\s*工具/g, "电脑里能读文件夹的 AI");
      const splitLines = [];
      script.split(/\n+/).forEach((line) => {
        const clean = line.trim();
        if (!clean) return;
        if (normalizeForNgram(clean).length <= 18) {
          splitLines.push(clean);
        } else {
          clean.split(/[，。！？；,!?]+/).map((s) => s.trim()).filter(Boolean).forEach((p) => {
            if (p.length <= 18) splitLines.push(p);
            else for (let i = 0; i < p.length; i += 15) splitLines.push(p.slice(i, i + 15));
          });
        }
      });

      const fixedScript = splitLines.join("\n");
      lastFixed = { title, script: fixedScript };
      diffPre.textContent = `【初修标题】${title}\n\n【初修正文】\n${fixedScript}`;
      diffBox.classList.add("is-visible");
    }

    function loadPreset(key) {
      currentPreset = key;
      modalEvidenceSlot.querySelectorAll("[data-eval-preset]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.evalPreset === key);
      });
      titleInput.value = EVAL_PRESETS[key].title;
      scriptInput.value = EVAL_PRESETS[key].script;
      diffBox.classList.remove("is-visible");
      runAudit();
    }

    modalEvidenceSlot.querySelectorAll("[data-eval-preset]").forEach((btn) => {
      btn.addEventListener("click", () => loadPreset(btn.dataset.evalPreset));
    });

    modalEvidenceSlot.querySelectorAll("[data-eval-plat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPlat = btn.dataset.evalPlat;
        modalEvidenceSlot.querySelectorAll("[data-eval-plat]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.evalPlat === currentPlat);
        });
        runAudit();
      });
    });

    titleInput.addEventListener("input", runAudit);
    scriptInput.addEventListener("input", runAudit);
    document.getElementById("evalAutoFixBtn").addEventListener("click", autoFix);
    document.getElementById("evalClearBtn").addEventListener("click", () => {
      titleInput.value = "";
      scriptInput.value = "";
      diffBox.classList.remove("is-visible");
      runAudit();
    });
    document.getElementById("evalApplyFixBtn").addEventListener("click", () => {
      if (!lastFixed) return;
      titleInput.value = lastFixed.title;
      scriptInput.value = lastFixed.script;
      diffBox.classList.remove("is-visible");
      runAudit();
      showToast("已覆盖回填并完成复检！");
    });

    loadPreset("ai");
  }

  /* ------------------------------------------------------------------------
     8. 全高实证案例志渲染器
     ------------------------------------------------------------------------ */
  function renderMediaStage(work, mediaIdx) {
    const item = work.media[mediaIdx] || work.media[0];
    if (!item) return;
    currentMediaItem = item;
    modalStageFrame.innerHTML = "";

    const tone = item.tone === "dark" ? "dark" : "light";
    modalStageBox.classList.toggle("is-tone-light", tone === "light");
    modalStageBox.classList.toggle("is-tone-dark", tone === "dark");

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      if (item.poster) video.poster = item.poster;
      video.controls = true;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      modalStageFrame.appendChild(video);
      modalZoomBtn.hidden = true;
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = `${work.name} · ${item.label}`;
      img.className = "is-zoomable";
      img.addEventListener("click", () => openLightbox(item.src, `${work.name} · ${item.label} — ${item.caption || ""}`));
      modalStageFrame.appendChild(img);
      modalZoomBtn.hidden = false;
    }

    modalCaptionText.textContent = item.caption || item.label || "";
    modalMediaTabs.querySelectorAll(".film-thumb-btn").forEach((tab, idx) => {
      tab.classList.toggle("is-active", idx === mediaIdx);
    });
  }

  if (modalZoomBtn) {
    modalZoomBtn.addEventListener("click", () => {
      if (currentMediaItem && currentMediaItem.type !== "video") {
        const w = WORKS[currentWorkIndex];
        openLightbox(currentMediaItem.src, `${w.name} · ${currentMediaItem.label} — ${currentMediaItem.caption || ""}`);
      }
    });
  }

  function renderModalCursorBar(work) {
    if (!work.showCursorTryBar) {
      modalCursorBar.hidden = true;
      modalCursorBtns.innerHTML = "";
      return;
    }
    modalCursorBar.hidden = false;
    modalCursorBtns.innerHTML = "";
    Object.entries(CURSOR_THEMES).forEach(([key, cfg]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cursor-chip";
      btn.dataset.cursorTheme = key;
      if (key === activeCursorKey) btn.classList.add("is-selected");
      const iconSrc = cfg.url || cfg.previewIcon;
      if (iconSrc) {
        const icon = document.createElement("img");
        icon.src = iconSrc;
        icon.alt = "";
        icon.width = 16;
        icon.height = 16;
        btn.appendChild(icon);
      }
      const span = document.createElement("span");
      span.textContent = cfg.label;
      btn.appendChild(span);
      modalCursorBtns.appendChild(btn);
    });
  }

  function renderWorkModal(idx) {
    currentWorkIndex = (idx + WORKS.length) % WORKS.length;
    const work = WORKS[currentWorkIndex];
    const nextWork = WORKS[(currentWorkIndex + 1) % WORKS.length];

    if (sheetShell) sheetShell.style.setProperty("--case-accent", work.accent || "#2563EB");

    modalIndex.textContent = work.index;
    modalMiniTitle.textContent = work.name;
    modalCategory.textContent = work.category;
    modalKicker.textContent = `CASE ${work.index} · ${work.year}`;
    modalStatus.textContent = work.status || "已落地";
    modalTitle.textContent = work.name;
    modalTagline.textContent = work.tagline;

    if (work.trayThumb) {
      modalTrayWrap.hidden = false;
      modalTrayThumb.src = work.trayThumb;
    } else {
      modalTrayWrap.hidden = true;
      modalTrayThumb.removeAttribute("src");
    }

    modalCtaRow.innerHTML = "";
    (work.links || []).forEach((lnk) => {
      const a = document.createElement("a");
      a.href = lnk.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = lnk.primary ? "pill-link pill-link--dark" : "pill-link";
      a.textContent = lnk.label;
      modalCtaRow.appendChild(a);
    });

    modalMetrics.innerHTML = (work.metrics || []).map((m) => `
      <div class="metric-cell">
        <span class="metric-cell-label">${escapeHtml(m.label)}</span>
        <span class="metric-cell-val">${escapeHtml(m.value)}</span>
      </div>`).join("");

    renderEvidenceWidget(work);

    if (work.media && work.media.length > 0) {
      modalGallerySection.hidden = false;
      modalMediaTabs.innerHTML = "";
      if (work.media.length > 1) {
        work.media.forEach((m, mIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "film-thumb-btn" + (mIdx === 0 ? " is-active" : "");
          btn.innerHTML = `
            <span class="film-thumb-preview">
              <img src="${escapeHtml(m.type === "video" ? (m.poster || "") : m.src)}" alt="" />
              ${m.type === "video" ? '<span class="film-play-dot">▶</span>' : ""}
            </span>
            <span class="film-thumb-label">${escapeHtml(m.label)}</span>
          `;
          btn.addEventListener("click", () => renderMediaStage(work, mIdx));
          modalMediaTabs.appendChild(btn);
        });
      }
      renderMediaStage(work, 0);
      renderModalCursorBar(work);
    } else {
      modalGallerySection.hidden = true;
      modalStageFrame.innerHTML = "";
      modalMediaTabs.innerHTML = "";
      modalCursorBar.hidden = true;
    }

    modalNarrative.innerHTML = [
      { num: "01 / PROBLEM", title: "场景与真实痛点", body: work.problem },
      { num: "02 / APPROACH", title: "产品思路与闭环", body: work.solution }
    ].map((col) => `
      <div class="narrative-col">
        <span class="case-block-num">${col.num}</span>
        <h3>${col.title}</h3>
        <p>${escapeHtml(col.body)}</p>
      </div>`).join("");

    modalDecisions.innerHTML = (work.decisions || []).map((dec) => `
      <article class="decision-card">
        <h4 class="decision-topic">${escapeHtml(dec.topic)}</h4>
        <div class="decision-compare">
          <div class="decision-row">
            <span class="decision-badge decision-badge--avoid">避坑</span>
            <span>${escapeHtml(dec.avoid.replace(/^常规做法：/, ""))}</span>
          </div>
          <div class="decision-row">
            <span class="decision-badge decision-badge--pick">取舍</span>
            <span>${escapeHtml(dec.pick.replace(/^我的取舍：/, ""))}</span>
          </div>
        </div>
      </article>`).join("");

    modalPipelineHeading.textContent = work.pipelineHeading || "核心产品链路";
    modalPipeline.innerHTML = (work.pipeline || []).map((st) => `
      <div class="pipeline-step">
        <span class="pipeline-step-num">${escapeHtml(st.step)}</span>
        <strong class="pipeline-step-title">${escapeHtml(st.title)}</strong>
        <p class="pipeline-step-desc">${escapeHtml(st.desc)}</p>
      </div>`).join("");

    nextCaseTitle.textContent = `${nextWork.index} · ${nextWork.name}`;
    nextCaseSub.textContent = nextWork.tagline;
    if (nextWork.trayThumb) {
      nextCaseThumb.hidden = false;
      nextCaseThumb.src = nextWork.trayThumb;
    } else {
      nextCaseThumb.hidden = true;
      nextCaseThumb.removeAttribute("src");
    }

    if (sheetScroll) {
      sheetScroll.scrollTop = 0;
      requestAnimationFrame(() => { sheetScroll.scrollTop = 0; });
    }
  }

  function openWorkById(id) {
    const idx = WORKS.findIndex((w) => w.id === id);
    if (idx < 0) return;
    modal.hidden = false;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    renderWorkModal(idx);
  }

  function closeWorkModal() {
    modalStageFrame.querySelectorAll("video").forEach((v) => v.pause());
    modal.hidden = true;
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
  }

  modalPrevBtn.addEventListener("click", () => renderWorkModal(currentWorkIndex - 1));
  modalNextBtn.addEventListener("click", () => renderWorkModal(currentWorkIndex + 1));
  modalNextCaseCard.addEventListener("click", () => renderWorkModal(currentWorkIndex + 1));
  modalCloseBtn.addEventListener("click", closeWorkModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeWorkModal(); });

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      else if (!modal.hidden) closeWorkModal();
      return;
    }
    if (!modal.hidden && lightbox.hidden) {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") renderWorkModal(currentWorkIndex - 1);
      if (e.key === "ArrowRight") renderWorkModal(currentWorkIndex + 1);
      return;
    }
    if (modal.hidden && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === "1") scrollToChapter("flagship");
      if (e.key === "2") scrollToChapter("maker");
      if (e.key === "3") scrollToChapter("practice");
      if (e.key === "4") scrollToChapter("about");
    }
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "已复制";
        showToast("已复制邮箱 3538209774@qq.com");
        setTimeout(() => { copyEmailBtn.textContent = "复制"; }, 1800);
      } catch {
        showToast("请手动复制：3538209774@qq.com");
      }
    });
  }
})();
