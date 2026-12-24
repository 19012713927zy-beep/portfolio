/* ==========================================================================
   张誉的造物桌 · v3.3 交互与高定案例志引擎
   - 6 份旗舰级 AI 产品经理深度案例志（指标带 + 自适应无黑边画廊 + 决策取舍 + 4 步链路）
   - 连续活光场 + 全自动斜向光学波阵面 + 精密建筑磁力点阵 + 轻快跟手滚动
   - 60fps 精密光学自适应鼠标指针（与 Theme Cursor 4 套真 .cape 光标无缝互斥）
   ========================================================================== */

(() => {
  const CURSOR_THEMES = {
    default: { label: "造物桌指针", url: null, previewIcon: "./media/cursors/desk-light-2x.png", hx: 0, hy: 0 },
    "league-of-legends": { label: "英雄联盟", url: "./media/cursors/league-of-legends-arrow.png", hx: 4, hy: 5 },
    valorant: { label: "瓦罗兰特", url: "./media/cursors/valorant-arrow.png", hx: 4, hy: 4 },
    "delta-force": { label: "三角洲行动", url: "./media/cursors/delta-force-arrow.png", hx: 5, hy: 4 },
    "honor-of-kings": { label: "王者荣耀", url: "./media/cursors/honor-of-kings-arrow.png", hx: 3, hy: 8 }
  };

  /* 真实规则硬检引擎常量（同步自亦垚创作工作台 ai_cliche_blocklist.json & blocklist.json） */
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

  const WORKS = [
    {
      id: "travel-workbench",
      index: "01",
      name: "文旅营销工作台",
      category: "团队商业产品 · v0.10.2 · 运营实习参与",
      year: "2026.10",
      status: "商业付费产品",
      accent: "#2B5288",
      trayThumb: "./media/trays/tray-01-travel.png",
      tagline: "面向亲子游与研学商家的付费产品。我作为新岛 AI 运营实习生参与拆解 9 套图文与长图模板，核验照片比例、报名码留白与长图接缝，将合影失真与跨屏色差归类反馈研发，并参与入门手册、安装包分发、客户权限配置与实操带教。",
      evidenceType: "travel-badcases",
      evidencePosition: "after-gallery",
      metrics: [
        { label: "项目归属", value: "新岛团队商业产品 v0.10.2" },
        { label: "我的参与", value: "模板拆解 / 验收 / 冷启动带教" },
        { label: "模板沉淀", value: "9 套公众号图文与长图模板" },
        { label: "架构核心", value: "模型画底图 × 脚本贴原件" }
      ],
      badcases: [
        {
          tab: "01 实拍人像保真",
          badTitle: "常规直出：实拍喂给模型一起重绘",
          badDesc: "把客户真实营地合影直接塞给多模态文生图，人脸极易畸变、营地招牌文字乱码，商家完全不敢直接发公众号。",
          goodTitle: "v0.10.2 方案：绿幕占位 + 脚本原样回贴",
          goodDesc: "拆分「AI 创意层」与「确定性保真层」：生图阶段只在构图框预留纯绿幕占位，后处理脚本按原比例抠绿回贴高清实拍原图，兼顾视觉质感与实拍原件保真。"
        },
        {
          tab: "02 报名码清晰可扫",
          badTitle: "常规直出：大模型直接画底部二维码",
          badDesc: "文生图模型生成的二维码几乎必然像素扭曲、扫码失败，整条活动推文发出去无法完成报名转化。",
          goodTitle: "v0.10.2 方案：纯白合规区块 + 零损叠真码",
          goodDesc: "在 9 套双排法模板中硬性预留纯白留白位，由确定性脚本直接叠加客户原图报名二维码并校核四周边距与对比度。"
        },
        {
          tab: "03 资料冲突停下追问",
          badTitle: "常规 Agent：带着矛盾口径硬出图",
          badDesc: "商家丢来的多份零散活动资料（行程表、会议记录等）常有日期、人数、费用前后冲突，Agent 闷头补全直接出图会引发严重报价事故。",
          goodTitle: "v0.10.2 方案：Human-in-the-loop 暂停核对",
          goodDesc: "1 分 51 秒梳理完 6 份零散资料后主动停下，精准列出日期矛盾与关键缺失项请商家确认，显著降低带着口径矛盾直接交付的风险。"
        }
      ],
      media: [
        { type: "image", tone: "light", label: "冲突先停下追问", src: "./media/travel-verify.jpg", caption: "Human-in-the-loop 核对机制（西双版纳活动示例）：系统用 1 分 51 秒梳理 6 份活动资料，检出 21 项待核对内容并优先请商家确认 3 件事（其中两份资料行程日期存在冲突：10/16–21 vs 10/13–17），输入框展示人工拟确认口径。" },
        { type: "image", tone: "light", label: "工作台物料库实机", src: "./media/travel-materials.jpg", caption: "桌面软件真实界面：按活动维度集中管理 7 张多尺寸海报与公众号 8 屏长图，一键联动底层 Codex / Agent 引擎。" },
        { type: "image", tone: "dark", label: "活动海报成品", src: "./media/travel-poster.jpg", caption: "官方示例活动《可可奇遇记》（另一独立活动示例）产出的横版宣传海报：兼顾主视觉情绪、卖点勾选清单与清晰排版层级。" },
        { type: "image", tone: "light", label: "研学知识图文卡", src: "./media/travel-knowledge.jpg", caption: "同一份活动资料卡联动生成小红书/公众号配套知识图文卡，确保多渠道宣传口径一致。" }
      ],
      editorial: {
        layout: "split",
        quote: "商用 AI 产品的分水岭，从来不是「模型能不能画出惊艳样张」，而是「面对杂乱的真实客户资料时，能不能稳定守住人脸保真、报名码可扫与报价口径一致」。",
        quoteCite: "PRODUCT RETROSPECTIVE · NOVA-TRAVEL-ARTICLE V0.10.2",
        chapters: [
          {
            kicker: "01 / 业务现场的真实死穴",
            title: "为什么把 Prompt 写更长，救不了旅行社的商用长图？",
            body: "亲子游、研学营与中小旅行社每筹备一场新活动，都要从零散的行程 Word、会议记录与实拍照片里反复扒信息，再找外包设计做多尺寸海报和 8 屏公众号长图。早期直接套通用大模型生图，很快撞上三堵墙：人脸和真实景区被模型重绘失真、底部报名二维码扫不出来、多张长图拼接出现生硬色差断层。靠不断加长负向提示词只能碰运气，根本无法稳定收费交付。"
          },
          {
            kicker: "02 / 架构破局与模板沉淀",
            title: "拆分「AI 创意层」与「确定性保真层」，把翻车经验反写进 Skill",
            body: "我深度参与核心公众号模块（nova-travel-article，兼容 WorkBuddy / Codex / Claude Code）的模板拆解、规则打磨、Skill/脚本迭代与效果验收。我们把整条链路拆成两半：AI 专注负责画面情绪、插画风格与文案结构，所有关乎商用的硬要素（真实实拍图、真二维码、连续底图无缝衔接）全部交给确定性脚本规则兜底；同时沉淀 9 套图文/长图双排法模板，每发现一类 Bad Case 就归因写进规则与验收单，推动研发持续迭代至 v0.10.2。"
          }
        ],
        sidebarTitle: "DELIVERY NOTES · 关键工程沉淀",
        sidebarItems: [
          { title: "9 套双排法模板库", desc: "覆盖亲子营、研学课与景区长图，支持连续底图无缝过渡" },
          { title: "Human-in-the-loop 门禁", desc: "资料冲突先暂停追问 3 个关键项，确认后再批量出图" },
          { title: "多宿主 Agent 兼容", desc: "规则与 Skill 同步兼容 WorkBuddy / Codex / Claude Code" }
        ]
      },
      decisions: [
        {
          topic: "大模型总把实拍与二维码画废，为什么果断放弃继续卷 Prompt？",
          avoid: "常规做法：不断堆砌负向提示词祈祷模型不要改人脸、不要改二维码，商用稳定性始终看运气。",
          pick: "我的取舍：承认生成模型的确定性边界，用绿幕占位 + 纯白块贴真图把高风险商用交付从碰运气变为确定性可控。"
        },
        {
          topic: "如何防止零散的 Bad Case 修复停留在人工 PS，无法沉淀到下一版？",
          avoid: "常规做法：每次出图翻车就手工修一下发走，换个活动继续踩同一批排版与幻觉坑。",
          pick: "我的取舍：将错例按原因归类反馈研发，把高频错位与口径冲突反写进模板规则与验收清单。"
        }
      ],
      pipelineHeading: "从零散资料到商用长图的安全交付链路",
      pipeline: [
        { step: "01", title: "多源资料结构化", desc: "梳理 Word 行程、纪要与实拍库，生成标准活动资料卡" },
        { step: "02", title: "冲突拦截追问", desc: "检出日期/口径矛盾与缺项，先停下请人工核对确认" },
        { step: "03", title: "9 套模板连续出图", desc: "按双排法生成连续底图，预留绿幕与纯白合规位" },
        { step: "04", title: "确定性保真合成", desc: "原样回贴实拍与真二维码，同源交付多渠道物料" }
      ],
      links: []
    },
    {
      id: "yiyao-workbench",
      index: "02",
      name: "亦垚 · AI 自媒体创作工作台",
      category: "个人独立产品 · 自动选题 / Eval / 数据跟踪",
      year: "2026.11 – 至今",
      status: "累计 12 期实拍 · 四屏迭代",
      accent: "#0F766E",
      trayThumb: "./media/trays/tray-02-yiyao.png",
      tagline: "我在独立完成 12 期 AI 短视频的过程中，把反复出现的选题、改稿、质检与复盘问题沉淀为 Python 无头流水线 + 四屏 Web 创作工作台。下方可直接测试规则层，也能看到规则在哪些边界语境下会误判。",
      evidenceType: "eval-sandbox",
      evidencePosition: "before-gallery",
      metrics: [
        { label: "自动选题", value: "跨 4 个本地来源检索" },
        { label: "双层 Eval", value: "规则门禁 + 离线盲审" },
        { label: "实战落地", value: "个人累计完成 12 期实拍" },
        { label: "数据闭环", value: "4 维回填与人工复盘" }
      ],
      media: [],
      editorial: {
        layout: "two-col",
        quote: "把自媒体做成可复现的工程系统，核心不是让模型一键生成文案，而是把「多源选题 → 双层 Eval 门禁 → 4 维数据归因复盘」接成一条可核查的闭环。",
        quoteCite: "CREATOR WORKBENCH · SCOUT × EVAL × TELEMETRY",
        cols: [
          {
            kicker: "01 / 多源自动选题雷达 + 逐句人机协作",
            title: "从「跨 4 源本地检索」到「逐条采纳防覆盖 + 双层 Eval」",
            body: "工作台采用 L1 事实底座 + L2 无头 CLI 引擎（8 大原语）+ L3 四屏 Web 驾驶舱架构。前端「真源雷达」可跨 4 个本地语料源（含逐字稿库、案例解析库等）按相关性、逐字稿可用性与互动数据自动排序建档；写稿阶段约定模型逐句输出原文、改法与理由并标明 AI 新增内容，支持作者逐条采纳/拒绝/批注且原文改动时防覆盖新稿。前置规则脚本（本地生产词库 55 词，上方沙盒精选内嵌 48 词）先拦截套话、超长气口与 3-gram 重复，再由隔离上下文只读模型离线复核语境与口语自然度。"
          },
          {
            kicker: "02 / 5 项成片独立盲审 + 4 维数据复盘排查",
            title: "换片旧报告自动失效，用真实 4 维数据拆分排查封面与开场",
            body: "交付阶段建立节奏、画面安全区、证据真实性、音频与平台规则 5 项独立盲审标准，要求逐项给出结论与非空证据；审核报告与当前成片版本绑定，换片后旧结论自动失效，作者自查不能替代独立审片。个人累计完成 12 期实拍，围绕双端分发规则沉淀 Python 发前检查脚本（回归自测拦截全部 5 项预设错误）。发布后回填播放、封面点击率（CTR）、5 秒留存与互动 4 维数据，结合真实反差案例（低点击高停留 vs 高点击低停留）拆开排查封面信息与开场钩子。"
          }
        ]
      },
      decisions: [
        {
          topic: "为什么坚持“规则脚本先行 + 独立 LLM-as-Judge 兜底”两层门禁，而不是全交给 LLM？",
          avoid: "常规做法：把整篇稿子丢给大模型问“有没有违禁词和 AI 味”，成本高、漏检多且每次打分飘忽不定。",
          pick: "我的取舍：规则层快速定位可枚举的确定性硬伤；涉及引号引用、物理字面义与隐性夸大的语境问题，再交给隔离上下文独立模型复核，兼顾精度与成本。"
        },
        {
          topic: "为什么把“发布后 4 维数据复盘”沉淀成下期晨拍提词检查项？",
          avoid: "常规做法：数据复盘只写在零散表格里，下次开拍全靠记忆，同样的低留存坑反复踩。",
          pick: "我的取舍：数据回填后生成排查建议，经人工筛选后沉淀为下一次拍摄的结构化检查项（next_shoot_fixes）挂在提词器顶部，把复盘结论落到下一次拍摄动作。"
        }
      ],
      pipelineHeading: "多源检索 × 双层 Eval × 5 项盲审 × 4 维数据复盘",
      pipeline: [
        { step: "01", title: "多源自动选题立项", desc: "跨 4 个本地来源检索，按相关性、逐字稿可用性与互动数据排序" },
        { step: "02", title: "逐句协作 + 双层 Eval", desc: "逐条采纳防覆盖，本地 55 词规则前置硬检 + 隔离上下文离线盲审" },
        { step: "03", title: "5 项盲审与双端分装", desc: "证据绑定成片版本（换片失效），发前脚本校验双端平台硬限" },
        { step: "04", title: "4 维数据复盘排查", desc: "回填播放 / CTR / 5 秒留存 / 互动，拆分排查封面与开场假设" }
      ],
      links: []
    },
    {
      id: "theme-cursor",
      index: "03",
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
        { type: "video", tone: "dark", label: "25s 真机演示视频", src: "./media/theme-cursor-demo.mp4", poster: "./media/theme-cursor-lol.jpg", caption: "25 秒 macOS 真机演示：四套游戏鼠标皮肤实时切换，直观展示指尖角色在不同交互状态下的动作细节。" },
        { type: "image", tone: "light", label: "英雄联盟小队", src: "./media/theme-cursor-lol.jpg", caption: "英雄联盟 12 角色动作体系：阿狸常驻指针、拉克丝文本输入、金克丝点击态、提莫禁用态语义一一对应。" },
        { type: "image", tone: "light", label: "瓦罗兰特小队", src: "./media/theme-cursor-val.jpg", caption: "瓦罗兰特特工指尖小队：按特工技能特征映射 macOS 系统光标动作，兼顾识别度与像素清晰度。" },
        { type: "image", tone: "light", label: "三角洲行动", src: "./media/theme-cursor-delta.jpg", caption: "三角洲行动战术小队：验证同一套 `$theme-cursor` Skill 跨画风、跨游戏 IP 的快速复用能力。" },
        { type: "image", tone: "light", label: "王者荣耀小队", src: "./media/theme-cursor-hok.jpg", caption: "王者荣耀人气皮肤小队：每套成品包均含独立 `.cape`、预览图、使用说明与校验记录；通过 Skill 部署时自动保存原系统光标快照支持恢复。" }
      ],
      editorial: {
        layout: "split",
        quote: "如果只做 4 套皮肤压缩包，它只是一个静态美术作品；把整条语义拆解、热点校准与失败回滚抽象成开源 Skill，它就变成了人人都能跑通的无限 IP 生成器。",
        quoteCite: "OPEN-SOURCE AGENT SKILL · GITHUB V1.1.0",
        chapters: [
          {
            kicker: "01 / 双路径产品定义",
            title: "既让普通玩家导入成品即可使用，又让极客一句话生成任意角色",
            body: "在 macOS 上定制一套真正好用的角色鼠标皮肤门槛极高：不仅要设计 12 种系统语义动作图，还要逐一裁切 1x/2x/5x/10x 四档 Retina 分辨率、手工校准几十个像素级点击热点坐标（HotSpot）并打包进 Mousecape。我设计了「开箱即用成品包 + AI 一句话自制」双路径：一方面先手工打磨并公开 LOL、瓦罗兰特、三角洲、王者荣耀 4 套高完成度主题（48 张动作图、29 条系统映射），另一方面把整条流程封装成开源 Codex Skill（$theme-cursor）。"
          },
          {
            kicker: "02 / 工程化与防翻车验收",
            title: "怎么保证 AI 做出的系统光标点得准、边缘不糊、还不把桌面搞崩？",
            body: "鼠标指针是操作系统最高频的交互锚点，热点偏 3 像素就会点歪按钮，卸载不干净更会吓退普通用户。我在 Skill 里强制固化了像素级热点标定规则与 Mousecape 真机读回校验；通用部署脚本在 v1.0.0 发布前通过 8 项自动化回归测试，并在每次部署前自动保存原系统光标快照支持一键恢复（尚未覆盖全部 macOS 版本与注销后重登场景），最终打包发布 GitHub v1.1.0。"
          }
        ],
        sidebarTitle: "SKILL CAPABILITIES · 工程规格",
        sidebarItems: [
          { title: "12 态角色语义规范", desc: "默认/点击/输入/等待/禁用等状态精准匹配角色技能特征" },
          { title: "4 档 Retina 切图", desc: "1x / 2x / 5x / 10x 自动居中去底，高分屏边缘锐利" },
          { title: "8 项回归 + 快照回滚", desc: "v1.0.0 前跑通部署回归，覆盖前自动备份系统光标快照" }
        ]
      },
      decisions: [
        {
          topic: "为什么不止做静态皮肤包，而要额外封装成开源 Agent Skill？",
          avoid: "常规做法：做完 4 套皮肤发个网盘链接，用户想要其他动漫或游戏 IP 只能等作者手工更新。",
          pick: "我的取舍：把最佳实践沉淀成结构化 Skill 与工具链，让产品价值从「4 个作品」升维为「无限题材工作流」。"
        },
        {
          topic: "如何在 AI 生图不稳定时守住像素级点击手感？",
          avoid: "常规做法：生完图直接硬套默认中心点，点击按钮经常偏移几像素。",
          pick: "我的取舍：引入逐状态热点校准规范 + Mousecape 真机读回 + 8 项回归校验门禁，不合格直接拦截。"
        }
      ],
      pipelineHeading: "$theme-cursor 开源 Skill 四步流水线",
      pipeline: [
        { step: "01", title: "角色动作语义拆解", desc: "将 IP 角色特征精准映射到默认/点击/输入/等待等 12 态" },
        { step: "02", title: "透明抠图与四档切图", desc: "统一去底与居中规范，生成 Retina 多倍率清晰素材" },
        { step: "03", title: "热点标定与打包", desc: "逐状态写入精确 HotSpot 坐标，生成标准 `.cape` 包" },
        { step: "04", title: "真机读回与回归验收", desc: "Mousecape 真机读回 + 部署快照备份（v1.0.0 前跑通 8 项回归）" }
      ],
      links: [
        { label: "打开 GitHub 开源仓库 ↗", href: "https://github.com/19012713927zy-beep/theme-cursor", primary: true }
      ]
    },
    {
      id: "website-v4",
      index: "04",
      name: "B/C 商业门面解耦 · 官网 V4.0",
      category: "商业转化架构 · PRD · 研发权衡",
      year: "2026.12",
      status: "已进入 UI 与研发评审",
      accent: "#EA580C",
      trayThumb: "./media/trays/tray-04-website.png",
      tagline: "不是「换一套好看的落地页皮肤」，而是一次在单一域名下解决「高客单 ToB 品牌锚点 vs 低客单 ToC 流量转化」冲突的商业信息架构重构。",
      evidenceType: "site-compare",
      evidencePosition: "before-gallery",
      metrics: [
        { label: "核心命题", value: "B / C 双客群转化解耦" },
        { label: "现网归因", value: "双端 6 项体验与转化卡点" },
        { label: "工程权衡", value: "R1/R2 路由 + 免发版配置" },
        { label: "验收标准", value: "初版 11 条 / 评审 7 组" }
      ],
      siteCompare: {
        old: [
          { title: "【V3.0 初版】B/C 商业心智冲突", desc: "初版把企业定制交付与个人社群卖课混排在同一首页，发给企业 CEO 时低价锚点拉低品牌调性，促成 24 小时推倒重做 V4.0 双区架构。" },
          { title: "【现网走查】线索零归因", desc: "全站共用同一企微入口，无法区分 B 端商务咨询与 C 端个人线索来源。" },
          { title: "【现网走查】首屏内容稀薄 + 3–4s 空动画", desc: "实机走查发现全页高 7,373px 却仅约 260 字和 1 个核心数据，对外介绍仍不得不另发 19 页 PDF。" },
          { title: "【现网走查】强滚轮劫持引发残影重叠", desc: "PC 端在 y=5100/6800 处出现文字残影与顶栏重叠，严重影响商务浏览体验。" },
          { title: "【现网走查】/community 307 强登录墙 + 移动端缺导航", desc: "未登录访客访问社区一律 307 强跳登录、零公开试读；移动端（390×844）缺失导航入口，微信转发无法直达核心业务。" },
          { title: "【现网走查】内容强耦合代码", desc: "首屏指标、企业案例与课程信息写死在前端，每次调整都必须依赖研发发版。" }
        ],
        new: [
          { title: "同域名双区解耦：「旗舰主站 + 独立社区子区」", desc: "逻辑与心智彻底分离、域名权重不分散——主站 / 100% 聚焦企业 AI 与增长（零低价卖课露出），C 端拉新与试读收口至独立社区页，双方仅留 2 处克制互跳。" },
          { title: "数据驱动转化路径重构（0 阻塞首屏 + 双活码分流方案）", desc: "取消滚轮劫持改用自然滚动，首屏直出定位、4 格信任背书与双 CTA；拆分商务诊断弹窗 A（PRD 将留资 3 秒内推送飞书群卡片列为验收要求）与个人咨询弹窗 B，设计 B/C 双线索来源标识（当前已交付原型并进入 UI 与研发评审）。" },
          { title: "面向旧登录守卫的 R1 / R2 双工程落地方案", desc: "尊重现网 /community 技术债，方案阶段给前后端提供二选一路径：R1（同路由按登录态双态渲染，URL 最优）或 R2（零改动旧守卫，新建公开路由承接，排期最省），并开放 5 篇代表作免登录直读。" },
          { title: "后台 6 项免发版配置 + 验收标准设计", desc: "定义 /admin 动态配置字段与 1.5s 接口超时降级兜底；初版 PRD 拆解 11 条验收用例（后续飞书评审稿收敛为 7 组），交付双端可交互 HTML 原型并划清「高保真视觉由专职 UI 主导」边界。" }
        ]
      },
      media: [
        { type: "image", tone: "dark", label: "V4.0 旗舰主站首屏原型", src: "./media/site-v4-hero.jpg", caption: "V4.0 双端可交互原型实拍：顶部内置「主站 / 独立社区」双区切换，首屏 0 空动画直出企业定位与双 CTA（注：图为提交评审的公司官网原型，其中公司品牌展示指标如 1,000+ 并非本人会员运营统计依据，本人运营以 608 名付费会员与 108 份登记表为准）。" },
        { type: "image", tone: "dark", label: "V4.0 双轮驱动支柱架构", src: "./media/site-v4-pillars.jpg", caption: "非对称双支柱信息架构：将「企业 AI 应用与业务落地」置为主轴，辅以「AI 知识传播与流量增长」与 6 格核心能力横带，替代 19 页线下 PDF 介绍。" }
      ],
      editorial: {
        layout: "split",
        quote: "官网改版如果只停留在「排版更好看」，价值极低；真正考验 PM 的，是在同一域名下用信息架构化解 B/C 商业冲突，并给出让研发愿意立刻接手落地的低成本工程方案。",
        quoteCite: "COMMERCIAL IA & ENGINEERING TRADEOFFS · V4.0",
        chapters: [
          {
            kicker: "01 / 从「做视觉改版」升级为「解商业化冲突」",
            title: "面对创始人关于 B/C 锚点污染的质疑，24 小时推倒重定双区模型",
            body: "很多人会把官网需求当成“把首页做漂亮”，但我先结合此前落地的「官网 3 天目标探索内测」与《登岛指南》10 处入口收口经验，在 PC（1440×900）和移动（390×844）逐屏实机走查，用 6 项现网与初版硬证据立住改版必要性。初版 V3.0 解决了可读性，却把个人社群与企业服务混排在首页；收到创始人「发给企业 CEO 时露出低价卖课会严重拉低商务锚点」的反馈后，我没有修修补补，而是直接推倒升级 V4.0——确立「旗舰主站（纯 ToB 与增长背书，零低价露出）+ 独立社区子区（免登录 5 篇试读 + ToC 转化）」的双区解耦架构，让两套生意互不污染。"
          },
          {
            kicker: "02 / 不画大饼：用研发听得懂的工程方案推动评审落地",
            title: "兼顾历史路由技术债、后台免发版配置与 PM / UI 协作边界",
            body: "好 PRD 的标准是研发看完能直接排期、QA 看完能直接验收。方案阶段针对现网 `/community` 已有登录守卫的历史约束，我主动给出 R1（同路由按登录态分流）与 R2（零改动旧守卫、另起公开路由）两套成本对照方案交研发拍板；初版 PRD 同步明确管理后台 6 项免发版动态配置、1.5s 接口超时降级兜底与 11 条 QA 验收用例（后续飞书评审稿收敛为 7 组），以及商务留资 3 秒内推送飞书群机器人的验收要求。最后，我用双端可交互 HTML Demo 锁死信息架构与跳转状态，同时明确「正式高保真视觉全权交由专职 UI 主导」，当前方案已进入 UI 与研发评审阶段。"
          }
        ],
        sidebarTitle: "KEY PRODUCT DELIVERABLES · 产研交付包",
        sidebarItems: [
          { title: "B/C 双区路由与互跳红线", desc: "主站零低价露出 + 仅 2 处克制互跳 + 双活码线索来源标识" },
          { title: "R1 / R2 研发成本二选一", desc: "方案阶段兼顾 URL 直觉与历史登录守卫零侵入，降低排期阻力" },
          { title: "免发版配置 + 验收标准设计", desc: "6 项动态配置、1.5s 兜底降级与初版 11 条 / 评审 7 组验收用例" }
        ]
      },
      decisions: [
        {
          topic: "企业高客单合作与个人社群拉新存在严重价格锚点冲突，为什么不另买一个新域名？",
          avoid: "常规做法：把个人会员价直接堆在官网首页拉低商务调性，或者另买独立域名拆散品牌资产与搜索权重。",
          pick: "我的取舍：同域名下逻辑与心智彻底隔离——主站 `/` 纯粹服务企业与 IP 合作，C 端转化独立收口至社区子页，配合双活码实现精准归因。"
        },
        {
          topic: "如何避免 PM 输出可交互原型后，反被研发嫌“改动太大”或被 UI 嫌“越界画图”？",
          avoid: "常规做法：只给一页模糊需求文档让产研各自脑补，或者把粗糙自制 HTML 硬塞给团队当线上终稿。",
          pick: "我的取舍：对研发提供 R1/R2 路由排期选项与明确接口降级约定；对 UI 明确 HTML Demo 只锁结构与状态、视觉表现全权由 UI 主导。"
        }
      ],
      pipelineHeading: "商业诊断 → 双区解耦 → 工程权衡 → 评审收口",
      pipeline: [
        { step: "01", title: "双端现网证据走查", desc: "实测 1440/390 断点，梳理体验与转化断层" },
        { step: "02", title: "B/C 商业架构解耦", desc: "响应创始人反馈，定案「旗舰主站 + 独立社区子区」" },
        { step: "03", title: "工程与配置规格化", desc: "输出 R1/R2 路由选项、6 项免发版配置与双端原型" },
        { step: "04", title: "验收标准设计收口", desc: "初版 11 条 / 评审 7 组用例覆盖免登录试读、线索推送与超时兜底" }
      ],
      links: []
    },
    {
      id: "life-game",
      index: "05",
      name: "Life/Game",
      category: "独立造物 · 水墨策略 PWA",
      year: "2026.09",
      status: "公网可直达体验",
      accent: "#148676",
      trayThumb: "./media/trays/tray-05-lifegame.png",
      tagline: "你走过的路，正在成为山河。一款东方水墨策略风、离线优先的游戏化人生管理应用。",
      hidePipeline: true,
      metrics: [
        { label: "上线状态", value: "Firebase 公网在线" },
        { label: "核心玩法", value: "八域山河进度闭环" },
        { label: "架构模式", value: "离线优先 + 冲突保护" },
        { label: "历史验收", value: "46 项单元与同步测试" }
      ],
      media: [
        { type: "image", tone: "dark", label: "公网实机运行界面", src: "./media/lifegame-realm.jpg", caption: "已上线真实运行画面：支持记录今日行动、结算经验与星币、日/月复盘以及自我补给奖励兑换。" },
        { type: "image", tone: "dark", label: "水墨山河设计真源", src: "./media/lifegame-master.jpg", caption: "开工写代码前锁定的《水墨八域山河》视觉真源：将长期习惯与任务具象化为逐步点亮的八方疆域。" }
      ],
      editorial: {
        layout: "essay",
        quote: "传统待办清单勾完一项就消失了，攒不出掌控感；我想要一款每天打开时让人安静下来、能亲眼看见自己把生活走成一片山河的工具。",
        quoteCite: "MAKER ESSAY · VISUAL SOURCE FIRST",
        lead: "做 Life/Game 的起点很简单：市面上多数游戏化 Todo 都走高饱和像素风，新鲜三天就觉得喧闹幼稚。于是我决定把「东方青绿水墨」和「策略疆域点亮」结合起来，给自己造一款愿意长期打开的 PWA 应用。",
        paragraphs: [
          "在 AI 辅助编码的时代，写出一堆能跑的页面非常容易，难的是不把它做成千篇一律的通用 SaaS 后台。我在这个项目里跑通了「视觉真源先行」的工作法——写第一行代码前，先打磨锁定 1 张水墨策略主视觉概念稿作为美学标尺，再沿用水墨色盘、疆域结构与印章式微交互完成工程实现。",
          "功能上刻意克制，只保留「今日行动 → 结算经验与星币 → 点亮八域山河 → 日/月结构化复盘 → 补给宝箱兑换」一条正向闭环。底层采用 IndexedDB 本地优先写入与登录后 Firestore 增量同步；针对两台设备同时修改同日复盘的情况，同步模型检测版本冲突（STALE_REVIEW）并保留原记录防止静默覆盖，历史验收覆盖 46 项单元与同步模型测试，已部署至 Firebase 公网可用。"
        ]
      },
      decisions: [
        {
          topic: "AI Coding 时代怎么防止自己做出的应用充满“通用模板味”？",
          avoid: "常规做法：上来直接让 AI 写 React 页面和数据库，边写边凑样式，成品毫无独特气质。",
          pick: "我的取舍：先立 1 张完整水墨视觉真源图作为美学标尺，再沿用其色盘、疆域结构与微交互推进工程实现。"
        },
        {
          topic: "多设备切换且偶尔断网，怎么处理同日复盘的编辑冲突？",
          avoid: "常规做法：纯依赖在线接口实时读写，断网就白屏转圈，或后提交直接静默覆盖云端旧记录。",
          pick: "我的取舍：IndexedDB 本地优先 + 登录后增量同步；双端编辑同日复盘时检测版本冲突（STALE_REVIEW）并保留原记录，历史验收覆盖 46 项单元与同步模型测试。"
        }
      ],
      links: [
        { label: "直接打开线上版体验 ↗", href: "https://life-game-7bf81c77.web.app/", primary: true }
      ]
    },
    {
      id: "pindou",
      index: "06",
      name: "一格一豆",
      category: "独立造物 · 确定性算法工具",
      year: "2026.08",
      status: "纯浏览器零后端",
      accent: "#F26B21",
      trayThumb: "./media/trays/tray-06-pindou.png",
      tagline: "把一张照片转成 29×29 拼豆图纸（示例 22 色 / 841 颗豆子），预览、用量清单与打印稿来自同一份颜色矩阵，用确定性算法守住网格与色号可核算。",
      hidePipeline: true,
      metrics: [
        { label: "角色定位", value: "独立产品 & 研发" },
        { label: "色卡覆盖", value: "173 种 Artkal 实色" },
        { label: "核心算法", value: "Oklab 感知色域" },
        { label: "部署架构", value: "0 后端 · 0 大模型" }
      ],
      media: [
        { type: "image", tone: "light", label: "工作台主界面", src: "./media/pindou-desktop.png", caption: "暖纸实体工作台美学：拖入任意图片后即时选择底板尺寸与颜色上限，所见即所拼。" },
        { type: "image", tone: "light", label: "29×29 图纸对照", src: "./media/pindou-pattern.jpg", caption: "原图、低像素采样与 29×29（841 颗 / 22 色）真实 Artkal 色号图纸同屏核对。" },
        { type: "image", tone: "light", label: "直接打印版图纸", src: "./media/pindou-print.jpg", caption: "同一份颜色矩阵驱动高清 PNG 与 A4 打印版，附带坐标标尺与逐色颗粒用量表（屏幕 RGB 为近似匹配，数字验收版尚未完成实体拼制）。" }
      ],
      editorial: {
        layout: "essay",
        quote: "判断一个 AI 产品经理是否成熟，不仅看他多会用大模型，更看他在什么场景下能果断选择确定性算法，确保结果可复现、可核算。",
        quoteCite: "MAKER ESSAY · DETERMINISTIC FIRST",
        lead: "陪朋友手工拼豆时发现，常见转图小工具容易出现三个痛点：按 RGB 欧氏距离硬算容易偏色、色号跟手里买的真实豆子对不上、还要强制注册把私人照片传到陌生服务器。",
        paragraphs: [
          "当时很多人第一反应是「接个多模态模型 AI 生成像素画」。但我拆解后发现，这个问题的本质是「人眼感知色域匹配 + 量化聚类」——网格、色号和颗数必须精确可复现、可核算。最终我砍掉后端与大模型，在纯浏览器内用 Oklab 感知色空间直接映射 173 种 Artkal S-5mm 真实豆色，照片不离开本机，直接输出可对照的网格图纸。",
          "工程上也解决了一个高频小坑：很多工具预览画布、色号清单和打印稿各算各的，导致买豆颗数对不上格子。我把全站收敛为单一颜色矩阵真源（Single Matrix Source），预览、颗粒统计、PNG 与 A4 打印全部消费同一份矩阵，并内置「图例合计 = 非空格」自动校验。"
        ]
      },
      decisions: [
        {
          topic: "为什么坚决不用大模型“AI 生成像素画”？",
          avoid: "常规做法：套多模态图生图接口蹭 AI 热点，生成慢、花钱且网格与真实豆色难以对齐。",
          pick: "我的取舍：纯端侧 Oklab 确定性算法，0 后端成本、网格与色号可复现可核算。"
        },
        {
          topic: "如何保证预览图、颗粒清单与打印稿三者零误差？",
          avoid: "常规做法：三个视图各自采样计算，经常出现颗粒总数与实际格子打架。",
          pick: "我的取舍：单一颜色矩阵真源驱动全部输出视图，内置总数恒等校验。"
        }
      ],
      links: []
    },
    {
      id: "moots",
      index: "07",
      name: "Moots",
      category: "延伸造物 · X 关系标注扩展",
      year: "2026.10",
      status: "v2.1.0 已交付",
      accent: "#7C5CFF",
      trayThumb: "./media/trays/tray-01-moots.png",
      tagline: "刷到谁，就知道是否互关。零额外网络请求、零入侵的 X 时间线轻标注扩展。",
      hidePipeline: true,
      metrics: [
        { label: "角色定位", value: "独立产品 & 实现" },
        { label: "额外请求", value: "0 次主动抓取" },
        { label: "主题兼容", value: "浅色 / 暗蓝 / 纯黑" },
        { label: "数据存储", value: "100% 本地 IndexedDB" }
      ],
      media: [
        { type: "image", tone: "light", label: "浅色时间线", src: "./media/moots-light.png", caption: "使用模拟信息流展示真实扩展 UI：在作者名旁轻标「互关」与「关注了你」，自然融入 X 原生信息流层级。" },
        { type: "image", tone: "dark", label: "暗夜纯黑模式", src: "./media/moots-dark.png", caption: "自动侦测浅色、暗蓝与纯黑三套主题并切换徽章对比度，深夜刷推不出现刺眼白块。" },
        { type: "image", tone: "light", label: "扩展控制面板", src: "./media/moots-popup.png", caption: "极简弹窗仅保留标签显示开关与一键清空本机数据（说明已注明关闭显示仅隐藏标签，不暂停被动本地记录）。" },
        { type: "image", tone: "dark", label: "产品视觉主图", src: "./media/moots-marquee.png", caption: "以紫绿双环交集隐喻「双向互关」概念，同步用于扩展商店主视觉。" }
      ],
      editorial: {
        layout: "essay",
        quote: "最好的工具扩展，应该像空气一样融入原站——平时几乎察觉不到存在，但在你需要确认关系的那半秒，答案已经安静地躺在那里。",
        quoteCite: "MAKER ESSAY · ZERO-INTRUSION EXTENSION",
        lead: "高频在 X 上与同行和读者互动时，遇到一条熟面孔评论，想确认彼此是不是互关，总得悬停头像等卡片加载甚至点进主页再退回。这个微摩擦每天重复几十次，极易打断浏览心流。",
        paragraphs: [
          "为了减少不必要的接口请求，Moots 采用被动读流设计：不主动后台轮询关注列表，仅监听解析当前页面已返回的 JSON 关系字段，离线存入本地 IndexedDB，无云端上传、0 额外主动抓取；当关系字段信息不足时不显示标签，避免误标。",
          "在高频改版的 X 前端里，直接注入全局 CSS 极易串样式。我把所有标注徽章封装进 Shadow DOM 做完全样式隔离，适配浅色/暗蓝/纯黑三套主题，并在可用空间不足时按状态缩减或隐藏，防止挤压原站排版。"
        ]
      },
      decisions: [
        {
          topic: "如何获取用户关系数据，同时避免额外主动抓取？",
          avoid: "常规做法：后台静默调接口轮询拉取全量关注列表，易增加额外请求与账号风险。",
          pick: "我的取舍：被动读流，仅解析页面已返回的关系字段，0 次主动抓取，信息不足时不显示标签。"
        },
        {
          topic: "如何在频繁改版的第三方网页里保持样式稳定？",
          avoid: "常规做法：向原站 DOM 注入全局样式类，改版即错位或污染原站 UI。",
          pick: "我的取舍：Shadow DOM 强隔离 + 三套主题自动侦测 + 空间不足按状态缩减或隐藏。"
        }
      ],
      links: []
    },
    {
      id: "yunnan-darkroom",
      index: "08",
      name: "云南电子负片",
      category: "延伸造物 · Three.js 暗房实验",
      year: "2026.11",
      status: "双端交互实验",
      accent: "#B8323E",
      trayThumb: "./media/trays/tray-05-yunnan.png",
      tagline: "把一次云南胶片旅行，做成红光暗房里的 7 幕交互显影记忆。",
      hidePipeline: true,
      metrics: [
        { label: "核心技术", value: "Three.js + GSAP" },
        { label: "叙事结构", value: "7 幕暗房显影仪式" },
        { label: "内容维度", value: "大理/沙溪/香格里拉/丽江" },
        { label: "体验定位", value: "桌面 / 移动交互实验" }
      ],
      media: [
        { type: "image", tone: "dark", label: "启程手写信纸", src: "./media/yunnan-letter.jpg", caption: "开篇第一幕以一封启程信收起情绪，让浏览从“刷图”变成安静的沉浸叙事。" },
        { type: "image", tone: "dark", label: "红光暗房 4 卷胶卷台", src: "./media/yunnan-rolls.jpg", caption: "进入暗房后的核心选卷台：大理、沙溪、香格里拉、丽江四卷 400 度胶卷排开，轻触拉出底片。" },
        { type: "image", tone: "dark", label: "红笔圈选底片小样", src: "./media/yunnan-contact.jpg", caption: "复刻真实胶片摄影师的 Contact Sheet：用红笔手绘圈出心仪底片进入暗房显影池。" },
        { type: "image", tone: "dark", label: "木夹晾绳翻面批注", src: "./media/yunnan-line.jpg", caption: "显影照片夹在物理曲线晾绳上随拖拽轻微晃动，轻触翻面查看照片背面批注交互演示。" }
      ],
      editorial: {
        layout: "essay",
        quote: "数字时代的相册滑动太快了，我想借红光暗房的物理阻尼，帮一趟好不容易走完的旅行重新找回一点停顿感。",
        quoteCite: "MAKER ESSAY · TACTILE WEB EXPERIMENT",
        lead: "走完大理、沙溪、香格里拉和丽江后，几百张照片躺在手机相册里很快就会被日常截图淹没。普通的瀑布流网页打开五秒就会被划走，留不住当时山里的空气和情绪。",
        paragraphs: [
          "我用红光暗房作为贯穿全站的物理隐喻，把看照片重构为 7 幕带阻尼和细微机械音效的仪式：拆开启程信 → 选 4 座城市 400 度胶卷 → 拉出底片条检视 → 在接触印相表上用红笔圈选想冲印的帧 → 显影 → 在木夹晾绳上拖拽晃动并翻面查看背面批注。",
          "这个项目也是我专门用来探索「网页能多接近实体触感」的审美实验：主动克制照片数量，用 GSAP 精细编排物理时间轴，并结合 WebGL 降级逻辑兼顾桌面与移动端交互体验。"
        ]
      },
      decisions: [
        {
          topic: "为什么砍掉高效率的瀑布流网格，改用慢节奏暗房交互？",
          avoid: "常规做法：做一个常规响应式相册墙罗列几十张图，效率高但毫无情绪停留。",
          pick: "我的取舍：反效率地放大单次实体触感，用选卷、拉片、圈选与翻面创造专属记忆点。"
        },
        {
          topic: "强动效页面如何避免在手机端掉帧卡顿？",
          avoid: "常规做法：堆砌重型全屏 WebGL 滤镜与未压缩原图，移动端直接发热错位。",
          pick: "我的取舍：精细编排 GSAP 时间轴、按单幕控制渲染负载，并为 WebGL 提供降级兜底。"
        }
      ],
      links: []
    }
  ];

  const VIEW_META_LABELS = {
    works: "01 / 03 · TRAY 01—06",
    practice: "02 / 03 · PRACTICE",
    about: "03 / 03 · PROFILE"
  };

  let currentChapter = "works";
  let currentWorkIndex = 0;
  let currentMediaItem = null;
  let activeCursorKey = "default";
  let activeFieldRgb = null;
  let hoveredWorkCode = null;

  // DOM 引用
  const rootEl = document.documentElement;
  const chapterSections = Array.from(document.querySelectorAll(".chapter-section[data-chapter]"));
  const navTabs = Array.from(document.querySelectorAll(".nav-link[data-chapter-target]"));
  const railDots = Array.from(document.querySelectorAll(".rail-dot[data-chapter-target]"));
  const viewIndexMeta = document.getElementById("viewIndexMeta");
  const liveCoordsMeta = document.getElementById("liveCoordsMeta");

  const traysStage = document.getElementById("traysStage");
  const trayItems = Array.from(document.querySelectorAll(".tray-item"));
  const ambientSpill = document.getElementById("ambientSpill");
  const fieldCanvas = document.getElementById("fieldCanvas");
  const themeToggle = document.getElementById("themeToggle");
  const activeCursorPill = document.getElementById("activeCursorPill");
  const activeCursorLabel = document.getElementById("activeCursorLabel");

  const practiceRows = Array.from(document.querySelectorAll("[data-practice-row]"));

  // 高定案例志 DOM 引用
  const modal = document.getElementById("workModal");
  const sheetShell = document.getElementById("sheetShell");
  const sheetScroll = document.getElementById("sheetScroll");
  const modalIndex = document.getElementById("modalIndex");
  const modalMiniTitle = document.getElementById("modalMiniTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalKicker = document.getElementById("modalKicker");
  const modalStatus = document.getElementById("modalStatus");
  const modalTitle = document.getElementById("modalTitle");
  const modalTagline = document.getElementById("modalTagline");
  const modalTrayThumb = document.getElementById("modalTrayThumb");
  const modalCtaRow = document.getElementById("modalCtaRow");
  const modalMetrics = document.getElementById("modalMetrics");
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
  const modalNextCaseCard = document.getElementById("modalNextCaseCard");
  const nextCaseTitle = document.getElementById("nextCaseTitle");
  const nextCaseSub = document.getElementById("nextCaseSub");
  const nextCaseThumb = document.getElementById("nextCaseThumb");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const copyEmailBtn = document.getElementById("copyEmailBtn");

  /* ------------------------------------------------------------------------
     1. 轻快跟手自然滚动章节联动（顶栏、右侧进度轨、键盘 1/2/3）
     ------------------------------------------------------------------------ */
  function setActiveChapterUI(chapterId, updateHash = true) {
    currentChapter = chapterId;
    chapterSections.forEach((sec) => {
      sec.classList.toggle("is-in-view", sec.dataset.chapter === chapterId);
    });
    navTabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.chapterTarget === chapterId);
    });
    railDots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.chapterTarget === chapterId);
    });
    if (viewIndexMeta) {
      viewIndexMeta.textContent = VIEW_META_LABELS[chapterId] || "01 / 03 · TRAY 01—06";
    }
    if (chapterId !== "works") {
      if (traysStage) traysStage.classList.remove("has-hover");
      trayItems.forEach((t) => t.classList.remove("is-hovered"));
      if (ambientSpill) ambientSpill.classList.remove("is-lit");
      activeFieldRgb = null;
      hoveredWorkCode = null;
    }
    if (updateHash) {
      try {
        history.replaceState(null, "", `#${chapterId}`);
      } catch {}
    }
  }

  function scrollToChapter(chapterId, instant = false) {
    const el = document.getElementById(`chapter-${chapterId}`);
    if (!el) return;
    el.scrollIntoView({ behavior: instant ? "instant" : "smooth", block: "start" });
    setActiveChapterUI(chapterId, true);
  }

  if ("IntersectionObserver" in window && chapterSections.length) {
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best && best.target.dataset.chapter) {
          setActiveChapterUI(best.target.dataset.chapter, true);
        }
      },
      { rootMargin: "-18% 0px -32% 0px", threshold: [0.2, 0.45, 0.7] }
    );
    chapterSections.forEach((sec) => chapterObserver.observe(sec));
  }

  document.addEventListener("click", (e) => {
    const chapterBtn = e.target.closest("[data-chapter-target]");
    if (chapterBtn) {
      scrollToChapter(chapterBtn.dataset.chapterTarget);
      return;
    }
    const cursorBtn = e.target.closest("[data-cursor-theme]");
    if (cursorBtn) {
      applyCursorTheme(cursorBtn.dataset.cursorTheme);
      return;
    }
    const workTrigger = e.target.closest("[data-work]");
    if (workTrigger) {
      openWorkById(workTrigger.dataset.work);
    }
  });

  const initHash = (window.location.hash || "").replace("#", "");
  if (["works", "practice", "about"].includes(initHash)) {
    requestAnimationFrame(() => scrollToChapter(initHash, true));
  }
  window.addEventListener("hashchange", () => {
    const h = (window.location.hash || "").replace("#", "");
    if (["works", "practice", "about"].includes(h) && h !== currentChapter) {
      scrollToChapter(h, false);
    }
  });

  // 实践手风琴
  practiceRows.forEach((row) => {
    const trigger = row.querySelector(".editorial-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const willOpen = !row.classList.contains("is-open");
      practiceRows.forEach((r) => {
        r.classList.remove("is-open");
        const t = r.querySelector(".editorial-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        row.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. 白昼冰瓷画廊 ↔ 暗夜哑光博物馆 灯光切换 + 实体托盘漫反射与聚焦
     ------------------------------------------------------------------------ */
  function getTheme() {
    return rootEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setTheme(next) {
    const mode = next === "dark" ? "dark" : "light";
    rootEl.setAttribute("data-theme", mode);
    try {
      localStorage.setItem("zy-desk-theme", mode);
    } catch {}
  }

  try {
    const saved = localStorage.getItem("zy-desk-theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
  } catch {}

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(getTheme() === "dark" ? "light" : "dark");
    });
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hexToRgb(hex) {
    if (!hex) return null;
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return null;
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }

  trayItems.forEach((item) => {
    const tilt = item.querySelector(".tray-tilt");
    const accent = item.dataset.accent;
    if (accent) item.style.setProperty("--tray-accent", accent);

    const activateSpill = () => {
      if (traysStage) traysStage.classList.add("has-hover");
      item.classList.add("is-hovered");
      activeFieldRgb = hexToRgb(accent);
      const workObj = WORKS.find((w) => w.id === item.dataset.work);
      hoveredWorkCode = workObj ? `FOCUS · ${workObj.index} ${workObj.name.toUpperCase()}` : null;
      if (liveCoordsMeta && hoveredWorkCode) liveCoordsMeta.textContent = hoveredWorkCode;

      if (ambientSpill) {
        const rect = item.getBoundingClientRect();
        const cx = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
        const cy = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
        const color = getTheme() === "dark" ? item.dataset.spillDark : item.dataset.spill;
        ambientSpill.style.setProperty("--spill-x", `${cx.toFixed(1)}%`);
        ambientSpill.style.setProperty("--spill-y", `${cy.toFixed(1)}%`);
        ambientSpill.style.setProperty("--spill-color", color || "rgba(37,99,235,0.18)");
        ambientSpill.classList.add("is-lit");
      }
    };

    const clearSpill = () => {
      item.classList.remove("is-hovered");
      if (traysStage) traysStage.classList.remove("has-hover");
      if (ambientSpill) ambientSpill.classList.remove("is-lit");
      activeFieldRgb = null;
      hoveredWorkCode = null;
      if (liveCoordsMeta) liveCoordsMeta.textContent = "INTERACTIVE";
      if (tilt) {
        tilt.style.setProperty("--rx", "0deg");
        tilt.style.setProperty("--ry", "0deg");
      }
    };

    item.addEventListener("pointerenter", activateSpill);
    item.addEventListener("focus", activateSpill);
    item.addEventListener("pointerleave", clearSpill);
    item.addEventListener("blur", clearSpill);

    if (!prefersReducedMotion && tilt) {
      item.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = item.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tilt.style.setProperty("--rx", `${(-y * 7.5).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(x * 8.5).toFixed(2)}deg`);
      });
    }
  });

  /* ------------------------------------------------------------------------
     3. 60fps 全自动斜向光学波阵面 + 建筑磁力点阵 + 轻触涟漪画布
     ------------------------------------------------------------------------ */
  function initMagneticField() {
    if (!fieldCanvas) return;
    const ctx = fieldCanvas.getContext("2d");
    if (!ctx) return;

    const SPACING = 42;
    const RADIUS = 200;
    const pointer = { targetX: -9999, targetY: -9999, x: -9999, y: -9999, active: false, energy: 0 };
    const ripples = [];

    window.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, .sheet-shell, .lightbox, .monolith-card, .editorial-list")) return;
      ripples.push({ x: e.clientX, y: e.clientY, born: performance.now() });
      if (ripples.length > 3) ripples.shift();
    });

    let width = 0;
    let height = 0;
    let dpr = 1;
    const startTs = performance.now();

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      fieldCanvas.width = Math.round(width * dpr);
      fieldCanvas.height = Math.round(height * dpr);
      fieldCanvas.style.width = `${width}px`;
      fieldCanvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion) drawFrame(performance.now());
    }

    window.addEventListener("resize", resize, { passive: true });

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        pointer.targetX = e.clientX;
        pointer.targetY = e.clientY;
        if (!pointer.active) {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;
        }
        if (liveCoordsMeta && !hoveredWorkCode) {
          const nx = (e.clientX / Math.max(width, 1)).toFixed(2);
          const ny = (e.clientY / Math.max(height, 1)).toFixed(2);
          liveCoordsMeta.textContent = `X ${nx} · Y ${ny}`;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "pointerleave",
      () => {
        pointer.active = false;
        if (liveCoordsMeta && !hoveredWorkCode) liveCoordsMeta.textContent = "INTERACTIVE";
      },
      { passive: true }
    );

    function drawFrame(now) {
      const dark = getTheme() === "dark";
      const t = Math.max(0, (now - startTs) * 0.001);

      const targetEnergy = pointer.active ? 1 : 0;
      pointer.energy += (targetEnergy - pointer.energy) * 0.08;
      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.13;
        pointer.y += (pointer.targetY - pointer.y) * 0.13;
      }

      ctx.clearRect(0, 0, width, height);

      const accentRgb = activeFieldRgb || (dark ? [130, 174, 255] : [64, 112, 224]);
      const baseRgb = dark ? [220, 228, 248] : [20, 26, 40];

      const autoPalette = dark
        ? [[98, 138, 245], [142, 108, 246], [42, 178, 164], [224, 114, 62]]
        : [[62, 112, 232], [126, 94, 236], [24, 148, 132], [232, 114, 52]];
      const palLen = autoPalette.length;
      const colorPhase = (t * 0.095) % palLen;
      const cIdxA = ((Math.floor(colorPhase) % palLen) + palLen) % palLen;
      const cIdxB = (cIdxA + 1) % palLen;
      const cMix = colorPhase - Math.floor(colorPhase);
      const autoRgb = [
        Math.round(autoPalette[cIdxA][0] + (autoPalette[cIdxB][0] - autoPalette[cIdxA][0]) * cMix),
        Math.round(autoPalette[cIdxA][1] + (autoPalette[cIdxB][1] - autoPalette[cIdxA][1]) * cMix),
        Math.round(autoPalette[cIdxA][2] + (autoPalette[cIdxB][2] - autoPalette[cIdxA][2]) * cMix)
      ];

      const autoIdleFactor = activeFieldRgb ? 0.35 : 1;
      const orbitX = width * (0.5 + 0.31 * Math.sin(t * 0.28));
      const orbitY = height * (0.44 + 0.16 * Math.cos(t * 0.36));
      const orbitR = Math.min(width, height) * 0.45;
      const orbitGrad = ctx.createRadialGradient(orbitX, orbitY, 0, orbitX, orbitY, orbitR);
      const orbitAlpha = (dark ? 0.105 : 0.08) * autoIdleFactor;
      orbitGrad.addColorStop(0, `rgba(${autoRgb[0]}, ${autoRgb[1]}, ${autoRgb[2]}, ${orbitAlpha.toFixed(4)})`);
      orbitGrad.addColorStop(0.55, `rgba(${autoRgb[0]}, ${autoRgb[1]}, ${autoRgb[2]}, ${(orbitAlpha * 0.34).toFixed(4)})`);
      orbitGrad.addColorStop(1, `rgba(${autoRgb[0]}, ${autoRgb[1]}, ${autoRgb[2]}, 0)`);
      ctx.fillStyle = orbitGrad;
      ctx.fillRect(orbitX - orbitR, orbitY - orbitR, orbitR * 2, orbitR * 2);

      const wavePeriod = 7.8;
      const waveProgress = ((t + 2.2) % wavePeriod) / wavePeriod;
      const diagMax = width * 0.85 + height * 0.55;
      const waveCenter = -190 + waveProgress * (diagMax + 380);
      const waveWidth = 195;

      if (pointer.energy > 0.02) {
        const torchR = 230;
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, torchR);
        const coreAlpha = (dark ? 0.085 : 0.055) * pointer.energy;
        grad.addColorStop(0, `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${coreAlpha.toFixed(4)})`);
        grad.addColorStop(0.55, `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(coreAlpha * 0.35).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(pointer.x - torchR, pointer.y - torchR, torchR * 2, torchR * 2);
      }

      const RIPPLE_LIFE = 1150;
      const RIPPLE_MAX_R = 260;
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].born > RIPPLE_LIFE) ripples.splice(i, 1);
      }

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) * 0.5;
      const offsetY = (height - (rows - 1) * SPACING) * 0.5;

      for (let r = 0; r < rows; r++) {
        const gy = offsetY + r * SPACING;
        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * SPACING;
          const isCross = (c % 4 === 1) && (r % 4 === 1);
          const breathe = Math.sin(t * 0.95 + gx * 0.008 + gy * 0.006) * 0.026;

          let dx = 0;
          let dy = 0;
          let mouseInf = 0;

          const diagPos = gx * 0.85 + gy * 0.55;
          const waveDist = Math.abs(diagPos - waveCenter);
          let waveInf = 0;
          if (waveDist < waveWidth) {
            const norm = 1 - waveDist / waveWidth;
            waveInf = norm * norm * 0.78;
            dy -= waveInf * 4.2;
            dx += waveInf * 1.8;
          }

          if (pointer.energy > 0.01) {
            const vx = pointer.x - gx;
            const vy = pointer.y - gy;
            const distSq = vx * vx + vy * vy;
            if (distSq < RADIUS * RADIUS) {
              const dist = Math.sqrt(distSq) || 1;
              const f = 1 - dist / RADIUS;
              mouseInf = f * f * pointer.energy;
              const pull = mouseInf * 6.2;
              dx += (vx / dist) * pull;
              dy += (vy / dist) * pull;
            }
          }

          let rippleInf = 0;
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const progress = (now - rp.born) / RIPPLE_LIFE;
            const waveR = progress * RIPPLE_MAX_R;
            const rx = gx - rp.x;
            const ry = gy - rp.y;
            const d = Math.sqrt(rx * rx + ry * ry) || 1;
            const band = Math.abs(d - waveR);
            if (band < 48) {
              const strength = (1 - band / 48) * (1 - progress) * 0.72;
              dx += (rx / d) * strength * 5.2;
              dy += (ry / d) * strength * 5.2;
              rippleInf = Math.max(rippleInf, strength * 0.7);
            }
          }

          const influence = Math.min(1, Math.max(mouseInf, waveInf * 0.85, rippleInf));
          const colorSource = mouseInf > waveInf * 0.8 ? accentRgb : autoRgb;

          const px = gx + dx;
          const py = gy + dy;
          const rr = Math.round(baseRgb[0] + (colorSource[0] - baseRgb[0]) * influence);
          const gg = Math.round(baseRgb[1] + (colorSource[1] - baseRgb[1]) * influence);
          const bb = Math.round(baseRgb[2] + (colorSource[2] - baseRgb[2]) * influence);

          if (isCross) {
            const alpha = Math.max(0.055, (dark ? 0.19 : 0.16) + breathe + influence * (dark ? 0.56 : 0.50));
            const arm = 2.6 + influence * 2.2;
            const angle = influence * (Math.PI / 4);
            ctx.save();
            ctx.translate(px, py);
            if (angle > 0.01) ctx.rotate(angle);
            ctx.strokeStyle = `rgba(${rr}, ${gg}, ${bb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-arm, 0);
            ctx.lineTo(arm, 0);
            ctx.moveTo(0, -arm);
            ctx.lineTo(0, arm);
            ctx.stroke();
            ctx.restore();
          } else {
            const alpha = Math.max(0.045, (dark ? 0.13 : 0.115) + breathe + influence * (dark ? 0.52 : 0.46));
            const rad = 0.85 + influence * 1.25;
            ctx.fillStyle = `rgba(${rr}, ${gg}, ${bb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(px, py, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    function loop(now) {
      if (!document.hidden && !document.body.classList.contains("modal-open")) {
        drawFrame(now);
      }
      requestAnimationFrame(loop);
    }

    resize();
    if (!prefersReducedMotion) {
      requestAnimationFrame(loop);
    } else {
      drawFrame(performance.now());
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        requestAnimationFrame(() => drawFrame(performance.now()));
      });
    }
  }

  initMagneticField();

  /* ------------------------------------------------------------------------
     4. 60fps 精密光学自适应自定义指针
     ------------------------------------------------------------------------ */
  function initOpticalCursor() {
    const canHoverFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cursorRoot = document.getElementById("opticalCursor");
    const coreEl = document.getElementById("cursorCore");
    const ringEl = document.getElementById("cursorRing");
    const ringAccentEl = document.getElementById("cursorRingAccent");
    const ringLabelEl = document.getElementById("cursorRingLabel");
    if (!canHoverFine || !cursorRoot || !coreEl || !ringEl) return;

    document.body.classList.add("has-optical-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let pressed = false;
    let mode = "default";

    function setCursorMode(nextMode, opts = {}) {
      mode = nextMode;
      cursorRoot.classList.toggle("is-interactive", nextMode === "interactive");
      cursorRoot.classList.toggle("is-tray", nextMode === "tray");
      if (nextMode === "tray") {
        if (ringLabelEl) ringLabelEl.textContent = opts.label || "查看";
        if (ringAccentEl) ringAccentEl.style.setProperty("--cursor-accent", opts.accent || "#2563EB");
      }
    }

    function detectTarget(el) {
      if (!el || !(el instanceof Element)) {
        setCursorMode("default");
        return;
      }
      const tray = el.closest(".tray-item");
      if (tray) {
        const idx = tray.dataset.index ? `${tray.dataset.index} ` : "";
        setCursorMode("tray", { label: `${idx}查看`, accent: tray.dataset.accent || "#2563EB" });
        return;
      }
      const zoomable = el.closest(".gallery-frame img.is-zoomable");
      if (zoomable) {
        setCursorMode("tray", { label: "1:1 放大", accent: "#2563EB" });
        return;
      }
      const interactive = el.closest("a, button, .film-thumb-btn, .cursor-chip, video");
      if (interactive) {
        setCursorMode("interactive");
        return;
      }
      setCursorMode("default");
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!visible) {
          ringX = targetX;
          ringY = targetY;
          visible = true;
          document.body.classList.add("cursor-visible");
        }
        detectTarget(e.target);
      },
      { passive: true }
    );

    window.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      pressed = true;
      cursorRoot.classList.add("is-pressed");

      if (!document.body.classList.contains("has-custom-game-cursor")) {
        const pulse = document.createElement("span");
        pulse.className = "cursor-click-pulse";
        pulse.style.left = `${e.clientX}px`;
        pulse.style.top = `${e.clientY}px`;
        const c = activeFieldRgb
          ? `rgba(${activeFieldRgb[0]}, ${activeFieldRgb[1]}, ${activeFieldRgb[2]}, 0.55)`
          : getTheme() === "dark"
            ? "rgba(255, 255, 255, 0.42)"
            : "rgba(37, 99, 235, 0.42)";
        pulse.style.setProperty("--cursor-pulse-color", c);
        document.body.appendChild(pulse);
        setTimeout(() => pulse.remove(), 600);
      }
    });

    window.addEventListener("pointerup", () => {
      pressed = false;
      cursorRoot.classList.remove("is-pressed");
    });

    document.addEventListener("mouseleave", () => {
      visible = false;
      document.body.classList.remove("cursor-visible");
    });

    const syncUnderPointer = () => {
      if (!visible) return;
      detectTarget(document.elementFromPoint(targetX, targetY));
    };

    window.addEventListener("scroll", syncUnderPointer, { passive: true });
    if (sheetScroll) sheetScroll.addEventListener("scroll", syncUnderPointer, { passive: true });
    window.addEventListener("modal-opened", () => setCursorMode("default"));

    function animateCursor() {
      if (visible && !document.body.classList.contains("has-custom-game-cursor")) {
        const dx = targetX - ringX;
        const dy = targetY - ringY;
        ringX += dx * 0.17;
        ringY += dy * 0.17;

        const pressScale = pressed ? 0.88 : 1;
        if (mode === "default" && !prefersReducedMotion) {
          const speed = Math.min(Math.hypot(dx, dy), 46);
          if (speed > 1.8) {
            const stretch = (speed / 46) * 0.16;
            const angle = Math.atan2(dy, dx) * (180 / Math.PI);
            const sx = ((1 + stretch) * pressScale).toFixed(3);
            const sy = ((1 - stretch * 0.45) * pressScale).toFixed(3);
            ringEl.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${sx}, ${sy})`;
          } else {
            ringEl.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) scale(${pressScale})`;
          }
        } else {
          ringEl.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) scale(${pressScale})`;
        }
      }
      requestAnimationFrame(animateCursor);
    }

    requestAnimationFrame(animateCursor);
  }

  initOpticalCursor();

  /* ------------------------------------------------------------------------
     5. 真实 .cape 游戏鼠标光标全站实时试戴引擎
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
        html, body, button, a, .tray-item, .cursor-chip, .dock-icon-btn, .film-thumb-btn, .editorial-trigger, .next-case-card, .gallery-frame img.is-zoomable {
          cursor: url("${cfg.url}") ${cfg.hx} ${cfg.hy}, auto !important;
        }
      `;
      if (activeCursorPill && activeCursorLabel) {
        activeCursorLabel.textContent = `${cfg.label}光标`;
        activeCursorPill.hidden = false;
      }
    }

    document.querySelectorAll("[data-cursor-theme]").forEach((btn) => {
      btn.classList.toggle("is-selected", btn.dataset.cursorTheme === activeCursorKey);
    });
  }

  if (activeCursorPill) {
    activeCursorPill.addEventListener("click", () => applyCursorTheme("default"));
  }

  /* ------------------------------------------------------------------------
     6. 差异化杂志级案例志 + 一案一策专属实证渲染引擎（v3.4）
     ------------------------------------------------------------------------ */
  const modalEvidenceSlot = document.getElementById("modalEvidenceSlot");
  const modalGallerySection = document.getElementById("modalGallerySection");
  const modalPipelineBlock = document.getElementById("modalPipelineBlock");
  const siteToast = document.getElementById("siteToast");
  let toastTimer = null;

  function showToast(msg) {
    if (!siteToast) return;
    siteToast.textContent = msg;
    siteToast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => siteToast.classList.remove("is-show"), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeForNgram(s) {
    return (String(s).match(/[\u4e00-\u9fa5a-z0-9]/gi) || []).join("").toLowerCase();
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

  function renderEvidenceWidget(work) {
    if (!modalEvidenceSlot) return;
    modalEvidenceSlot.innerHTML = "";
    if (!work.evidenceType) {
      modalEvidenceSlot.hidden = true;
      return;
    }
    modalEvidenceSlot.hidden = false;

    // 决定实证模块摆在画廊前还是画廊后（打破千篇一律的顺序）
    if (modalGallerySection && modalEvidenceSlot.parentNode) {
      if (work.evidencePosition === "after-gallery") {
        modalGallerySection.after(modalEvidenceSlot);
      } else {
        modalGallerySection.before(modalEvidenceSlot);
      }
    }

    if (work.evidenceType === "travel-badcases") {
      let activeIdx = 0;
      const draw = () => {
        const item = work.badcases[activeIdx];
        modalEvidenceSlot.innerHTML = `
          <div class="ev-head">
            <div class="ev-title-wrap">
              <span class="ev-kicker">LIVE EVIDENCE · 商业 Bad Case 破局对照</span>
              <h3>三道商用死穴：常规文生图 vs v0.10.2 解法</h3>
            </div>
            <div class="ev-tabs" role="tablist">
              ${work.badcases.map((bc, i) => `
                <button type="button" class="ev-tab-btn ${i === activeIdx ? "is-active" : ""}" data-bc-idx="${i}">
                  ${escapeHtml(bc.tab)}
                </button>`).join("")}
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
          btn.addEventListener("click", () => { activeIdx = Number(btn.dataset.bcIdx); draw(); });
        });
      };
      draw();
    } else if (work.evidenceType === "site-compare") {
      let mode = "old";
      const draw = () => {
        const rows = work.siteCompare[mode];
        const isOld = mode === "old";
        modalEvidenceSlot.innerHTML = `
          <div class="ev-head">
            <div class="ev-title-wrap">
              <span class="ev-kicker">LIVE EVIDENCE · 现网实测 vs V4.0 双区架构</span>
              <h3>PC (1440×900) 与移动 (390×844) 诊断对照</h3>
            </div>
            <div class="ev-tabs">
              <button type="button" class="ev-tab-btn ${isOld ? "is-active" : ""}" data-cmp="old">双端现网走查与 V3.0 问题（6 项）</button>
              <button type="button" class="ev-tab-btn ${!isOld ? "is-active" : ""}" data-cmp="new">V4.0 架构与验收设计</button>
            </div>
          </div>
          <ul class="ev-list">
            ${rows.map((r) => `
              <li>
                <span class="ev-dot ${isOld ? "ev-dot--bad" : "ev-dot--good"}">${isOld ? "✕" : "✓"}</span>
                <div><strong>${escapeHtml(r.title)}：</strong>${escapeHtml(r.desc)}</div>
              </li>`).join("")}
          </ul>
        `;
        modalEvidenceSlot.querySelectorAll("[data-cmp]").forEach((btn) => {
          btn.addEventListener("click", () => { mode = btn.dataset.cmp; draw(); });
        });
      };
      draw();
    } else if (work.evidenceType === "eval-sandbox") {
      renderYiyaoEvalSandbox();
    }
  }

  function renderYiyaoEvalSandbox() {
    let currentPlat = "xhs";
    let currentPreset = "ai";
    let lastFixed = null;

    modalEvidenceSlot.innerHTML = `
      <div class="ev-head">
        <div class="ev-title-wrap">
          <span class="ev-kicker">INTERACTIVE SANDBOX · 确定性规则层现场演示</span>
          <h3>现场试玩：去 AI 味 + 跨平台（小红书 / 抖音）规则质检台</h3>
        </div>
      </div>

      <div class="eval-scope-bar">
        <strong>演示范围说明：</strong>网页端仅运行确定性规则层（精选 <strong>48 条</strong>口播词表 / 本地完整库 55 词 + 平台禁词 + 气口与内置参考稿 3-gram 校验），<strong>不含</strong>离线独立模型语义复核；不输出误导性百分制满分，仅反馈规则命中分级与修改建议。
      </div>

      <div class="eval-toolbar">
        <div class="eval-group">
          <span class="eval-group-label">内置样例：</span>
          ${Object.entries(EVAL_PRESETS).map(([k, p]) => `
            <button type="button" class="ev-tab-btn ${k === currentPreset ? "is-active" : ""}" data-eval-preset="${k}">
              ${escapeHtml(p.label)}
            </button>`).join("")}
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
            <button type="button" class="pill-link pill-link--dark" id="evalAutoFixBtn">📋 生成安全修改建议</button>
            <button type="button" class="pill-link" id="evalClearBtn">清空重写</button>
          </div>

          <div class="eval-diff-box" id="evalDiffBox">
            <div class="eval-field-head">
              <span style="color:#059669">✓ 修改建议已生成</span>
              <button type="button" class="eval-apply-btn" id="evalApplyFixBtn">应用安全替换 →</button>
            </div>
            <pre class="eval-diff-pre" id="evalDiffPre"></pre>
          </div>
        </div>

        <div class="eval-panel">
          <div class="eval-banner state-block" id="evalBanner">
            <div class="eval-score-row">
              <span class="eval-score-num" id="evalScore">等待输入</span>
              <span class="eval-badge" id="evalBadge">READY</span>
            </div>
            <div class="eval-summary" id="evalSummary">输入任意口播稿，或点击上方内置样例立刻体验确定性规则检查</div>
          </div>

          <div class="eval-stats">
            <div class="eval-stat"><strong id="evalStatBlock">0</strong><span>硬阻断</span></div>
            <div class="eval-stat"><strong id="evalStatWarn">0</strong><span>复核/气口</span></div>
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

      <div class="eval-boundary-box">
        <div class="eval-boundary-head">
          <div>
            <span class="ev-kicker">EVAL BOUNDARY STRESS TEST · 规则误报（FP）vs 漏报（FN）边界拆解</span>
            <h4>为什么纯词表不能单打独斗？8 句构造边界测试揭示双层 Eval 的必要性</h4>
          </div>
          <div class="eval-boundary-pills">
            <span class="eb-pill eb-pill--ok">命中 3</span>
            <span class="eb-pill eb-pill--fp">误报 FP 3</span>
            <span class="eb-pill eb-pill--fn">漏报 FN 1</span>
            <span class="eb-pill eb-pill--tn">放行 1</span>
          </div>
        </div>
        <p class="eval-boundary-note">
          针对「拦截夸大宣传与空泛行话、放行正常引用与字面义」评测假设，对上方真实词表做 8 句对抗边界压力测试（注：构造边界样本，非线上大盘准确率）：
        </p>
        <div class="eval-boundary-table-wrap">
          <table class="eval-boundary-table">
            <thead>
              <tr>
                <th>边界测试样例</th>
                <th>预期判罚</th>
                <th>纯词表实际结果</th>
                <th>错误归因与架构解法</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>「请把“神器”两个字删掉。」</td>
                <td>放行</td>
                <td><span class="eval-tag eval-tag--warn">误报 FP</span> 命中“神器”</td>
                <td>提及/引号引用语境，交由 LLM-as-Judge 识别语义后降级提示</td>
              </tr>
              <tr>
                <td>「杯子遇热突然炸裂。」 / 「机械臂的抓手已换。」</td>
                <td>放行</td>
                <td><span class="eval-tag eval-tag--warn">误报 FP ×2</span> 命中“炸裂/抓手”</td>
                <td>物理字面义歧义词不硬阻断，改标黄提示 + 上下文二次判分</td>
              </tr>
              <tr>
                <td>「这是全宇宙最好用的工具。」</td>
                <td>拦截</td>
                <td><span class="eval-tag eval-tag--block">漏报 FN</span> 未命中词表</td>
                <td>无固定词的隐性夸大，靠隔离上下文独立盲审（Rubric 打分）兜底</td>
              </tr>
              <tr>
                <td>「这款软件就是神器 / 太炸裂 / 增长抓手」×3 + 「把两列合并」×1</td>
                <td>3 拦 / 1 放</td>
                <td><span class="eval-tag eval-tag--pass">全部准确</span></td>
                <td>规则层快速定位可枚举词条，为后续隔离上下文独立模型复核减负</td>
              </tr>
            </tbody>
          </table>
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

    // 语境敏感或容易被机械替换破坏原意的词条：检查时仍如实提示，但绝不盲目自动替换
    const MANUAL_ONLY_TERMS = new Set(["神器", "炸裂", "抓手", "梯子", "翻墙", "科学上网", "王炸", "保姆级", "全链路", "降维打击", "方法论", "认知升级", "闭眼冲"]);

    function invalidateStaleFix(reasonToast) {
      if (!lastFixed) return;
      const titleNow = titleInput.value || "";
      const scriptNow = scriptInput.value || "";
      if (
        titleNow !== lastFixed.sourceTitle ||
        scriptNow !== lastFixed.sourceScript ||
        currentPlat !== lastFixed.sourcePlatform
      ) {
        lastFixed = null;
        diffBox.classList.remove("is-visible");
        if (reasonToast) showToast(reasonToast);
      }
    }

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

      if (cleanChars === 0 && (titleLen > 0 || script.trim().length > 0)) {
        issues.push({ level: "warn", title: "缺少有效中文/英文正文", fix: "请输入包含有效文字的口播正文后再执行规则检查（纯符号或表情不予通过）。" });
      }
      if (currentPlat === "xhs" && titleLen > 20) {
        issues.push({ level: "block", title: `小红书标题超长（${titleLen} 字 > 20 字上限）`, fix: "删去括号补充词压进 20 字内。" });
      } else if (currentPlat === "dy" && titleLen > 30) {
        issues.push({ level: "block", title: `抖音标题超长（${titleLen} 字 > 30 字上限）`, fix: "精简冗长修饰词压进 30 字内。" });
      }

      // 长词优先掩码去重，避免「彻底颠覆」「评论区扣1领」同位重复计数
      let maskedForbid = fullText;
      [...FORBIDDEN_WORDS].sort((a, b) => b.length - a.length).forEach((w) => {
        if (maskedForbid.includes(w)) {
          blockHighlights.add(w);
          maskedForbid = maskedForbid.split(w).join("□".repeat(w.length));
          const isManual = MANUAL_ONLY_TERMS.has(w);
          issues.push({
            level: "block",
            title: `高危禁词/引流词：「${w}」`,
            fix: isManual ? "语境敏感词：请人工确认是否为正常字面义，必要时自行改写（不做机械替换）。" : "改为中性互动表达（如「评论区聊聊」）。"
          });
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
      let maskedCliche = fullText;
      [...AI_CLICHE_RULES].sort((a, b) => b.term.length - a.term.length).forEach((rule) => {
        if (maskedCliche.includes(rule.term)) {
          blockHighlights.add(rule.term);
          maskedCliche = maskedCliche.split(rule.term).join("□".repeat(rule.term.length));
          const isManual = MANUAL_ONLY_TERMS.has(rule.term);
          issues.push({
            level: "block",
            title: `${rule.cat}：「${rule.term}」`,
            fix: isManual ? `参考改法「${rule.fix}」（语境敏感，请人工按句意改写，不做机械替换）。` : `建议改口语：「${rule.fix}」`
          });
        }
      });

      const heavyRe = /[^，。！？、：；“”"'\n]{9,}的[^，。！？、：；“”"'\n]{1,6}(?:工具|方法|能力|清单|文档|方案|岗位|建议)/g;
      let hm;
      while ((hm = heavyRe.exec(script)) !== null) {
        issues.push({ level: "warn", title: `超长嵌套定语：「${hm[0]}」`, fix: "拆成两句短口语，避免说明书腔。" });
      }

      const rawLines = script.split("\n");
      let maxLineLen = 0;
      rawLines.forEach((rawLine, idx) => {
        const len = normalizeForNgram(rawLine).length;
        if (len > maxLineLen) maxLineLen = len;
        if (len > 18) {
          issues.push({ level: "warn", title: `第 ${idx + 1} 行气口过长（${len} 字 > 18 字）`, fix: "请在自然停顿处手动换行防念喘。" });
        }
      });

      const overlap = calc3GramOverlap(script, MOTHER_REF);
      if (overlap > 55) {
        issues.push({ level: "block", title: `3-gram 与内置参考稿重合率过高（${overlap}% > 55%）`, fix: "请按自身经历重写原句，避免 ASR 查重风险。" });
      } else if (overlap > 40) {
        issues.push({ level: "warn", title: `3-gram 重合率偏高（${overlap}%）`, fix: "建议替换高频句式以拉开差异。" });
      }

      const blockCount = issues.filter((i) => i.level === "block").length;
      const warnCount = issues.filter((i) => i.level === "warn").length;

      banner.classList.remove("state-pass", "state-warn", "state-block");
      if (cleanChars === 0 && titleLen === 0 && script.trim().length === 0) {
        banner.classList.add("state-warn");
        scoreEl.textContent = "等待输入";
        badgeEl.textContent = "READY";
        summaryEl.textContent = "输入任意口播稿，或点击上方内置样例立刻体验";
      } else if (cleanChars === 0) {
        banner.classList.add("state-warn");
        scoreEl.textContent = "正文不足";
        badgeEl.textContent = "REVIEW";
        summaryEl.textContent = "请输入包含有效文字的口播正文后再执行规则检查（纯符号/仅填标题不予放行）";
      } else if (blockCount > 0) {
        banner.classList.add("state-block");
        scoreEl.textContent = `命中 ${blockCount} 项阻断`;
        badgeEl.textContent = "BLOCK";
        summaryEl.textContent = "命中硬阻断词条或平台格式红线；可点击「生成安全修改建议」查看低风险替换与人工确认清单";
      } else if (warnCount > 0) {
        banner.classList.add("state-warn");
        scoreEl.textContent = `需人工复核（${warnCount} 项）`;
        badgeEl.textContent = "REVIEW";
        summaryEl.textContent = "0 项硬阻断；仍有长气口、长定语或重合提醒，请按语境手动微调";
      } else {
        banner.classList.add("state-pass");
        scoreEl.textContent = "当前规则未命中";
        badgeEl.textContent = "CLEAR";
        summaryEl.textContent = "当前 48 条演示规则与平台格式未命中问题；隐性夸大与语境自然度仍需离线独立模型复核";
      }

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
        const len = normalizeForNgram(rawLines[idx] || "").length;
        return len > 18 ? `<span class="hl-warn">[${len}字]</span> ${ln}` : ln;
      });
      previewEl.innerHTML = renderedLines.join("\n");

      if (issues.length === 0 && cleanChars > 0) {
        issuesEl.innerHTML = `
          <div class="eval-issue-item">
            <span class="eval-tag eval-tag--pass">CLEAR</span>
            <div><strong>确定性规则层未命中风险</strong> — 当前 48 条词表、平台限字、18 字气口与参考稿 3-gram 均在阈值内，下一步交由离线独立模型复核语境与隐性夸大。</div>
          </div>`;
      } else {
        issuesEl.innerHTML = issues.map((it) => `
          <div class="eval-issue-item">
            <span class="eval-tag ${it.level === "block" ? "eval-tag--block" : "eval-tag--warn"}">${it.level === "block" ? "阻断" : "复核"}</span>
            <div><strong>${escapeHtml(it.title)}</strong> · ${escapeHtml(it.fix)}</div>
          </div>`).join("");
      }
    }

    function autoFix() {
      const sourceTitle = titleInput.value || "";
      const sourceScript = scriptInput.value || "";
      if (!sourceTitle.trim() && !sourceScript.trim()) return;

      let title = sourceTitle;
      let script = sourceScript;
      const manualConfirmTerms = [];
      const safeApplied = [];

      // 1. 仅对低歧义书面连接词/套话执行自动替换；语境敏感或容易改坏病句的词条保留原词，交人工改写
      [...AI_CLICHE_RULES].sort((a, b) => b.term.length - a.term.length).forEach((r) => {
        const rep = r.fix.split("/")[0].trim();
        const hitTitle = title.includes(r.term);
        const hitScript = script.includes(r.term);
        if (!hitTitle && !hitScript) return;
        if (MANUAL_ONLY_TERMS.has(r.term)) {
          manualConfirmTerms.push(`「${r.term}」→ 参考：${r.fix}`);
        } else {
          if (hitTitle) title = title.split(r.term).join(rep);
          if (hitScript) script = script.split(r.term).join(rep);
          safeApplied.push(`${r.term}→${rep}`);
        }
      });

      // 2. 明确引流/夸大词安全替换，梯子/翻墙等语境敏感词保留人工确认
      const safeForbidMap = {
        "全网最强": "很顺手的", "全网第一": "实用", "宇宙第一": "实用",
        "天花板": "很稳的", "碾压": "比之前快", "吊打": "比之前稳",
        "私信领": "评论区聊聊", "加微信": "评论区交流", "公众号回复": "评论区交流",
        "评论区扣1": "评论区聊聊", "扣1领": "评论区聊聊"
      };
      FORBIDDEN_WORDS.forEach((w) => {
        if (!title.includes(w) && !script.includes(w)) return;
        if (MANUAL_ONLY_TERMS.has(w)) {
          manualConfirmTerms.push(`「${w}」→ 需人工核实语境后自行改写`);
        }
      });
      Object.entries(safeForbidMap).sort((a, b) => b[0].length - a[0].length).forEach(([k, v]) => {
        if (title.includes(k) || script.includes(k)) {
          title = title.split(k).join(v);
          script = script.split(k).join(v);
          safeApplied.push(`${k}→${v}`);
        }
      });

      // 3. 小红书品牌词安全替换为自然代称；标题不做硬截断、不做样例特化硬编码
      const maxTitle = currentPlat === "xhs" ? 20 : 30;
      if (currentPlat === "xhs") {
        XHS_BRANDS.forEach((b) => {
          if (b.re.test(title) || b.re.test(script)) {
            b.re.lastIndex = 0;
            title = title.replace(b.re, b.fix);
            b.re.lastIndex = 0;
            script = script.replace(b.re, b.fix);
            safeApplied.push(`${b.label}→${b.fix}`);
          }
        });
        title = title.replace(/（.*?）|\(.*?\)/g, "").trim();
      }
      const titleNeedsManualTrim = title.trim().length > maxTitle;

      // 4. 气口断行仅按自然标点拆分，严禁按固定字数硬切半词
      const splitLines = [];
      let stillLongLines = 0;
      script.split(/\n+/).forEach((line) => {
        const clean = line.trim();
        if (!clean) return;
        if (normalizeForNgram(clean).length <= 18) {
          splitLines.push(clean);
        } else {
          const parts = clean.split(/[，。！？；,!?]+/).map((s) => s.trim()).filter(Boolean);
          parts.forEach((p) => {
            if (normalizeForNgram(p).length > 18) stillLongLines++;
            splitLines.push(p);
          });
        }
      });
      const fixedScript = splitLines.join("\n");
      lastFixed = {
        title,
        script: fixedScript,
        sourceTitle,
        sourceScript,
        sourcePlatform: currentPlat
      };

      const notes = [];
      if (safeApplied.length > 0) {
        notes.push(`✓ 已生成低风险替换（${safeApplied.length} 处）：${safeApplied.slice(0, 6).join("、")}${safeApplied.length > 6 ? " 等" : ""}`);
      }
      if (manualConfirmTerms.length > 0) {
        notes.push(`⚠ 需人工按语境改写（已保留原词防造病句）：\n  - ${Array.from(new Set(manualConfirmTerms)).join("\n  - ")}`);
      }
      if (titleNeedsManualTrim) {
        notes.push(`⚠ 标题当前 ${title.trim().length} 字（上限 ${maxTitle} 字），不做机械截断，请手动精简`);
      }
      if (stillLongLines > 0) {
        notes.push(`⚠ 仍有 ${stillLongLines} 句无标点长句超过 18 字，不做硬切半词，请在自然停顿处手动换行`);
      }
      if (notes.length === 0) {
        notes.push("当前未发现需要替换的低风险词条。");
      }
      diffPre.textContent = `${notes.join("\n")}\n\n【应用低风险替换后的参考稿】\n标题：${title}\n\n${fixedScript}`;
      diffBox.classList.add("is-visible");
    }

    function loadPreset(key) {
      currentPreset = key;
      modalEvidenceSlot.querySelectorAll("[data-eval-preset]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.evalPreset === key);
      });
      titleInput.value = EVAL_PRESETS[key].title;
      scriptInput.value = EVAL_PRESETS[key].script;
      lastFixed = null;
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
        invalidateStaleFix("目标平台已切换，旧初修建议已失效");
        runAudit();
      });
    });

    titleInput.addEventListener("input", () => {
      invalidateStaleFix();
      runAudit();
    });
    scriptInput.addEventListener("input", () => {
      invalidateStaleFix();
      runAudit();
    });
    document.getElementById("evalAutoFixBtn").addEventListener("click", autoFix);
    document.getElementById("evalClearBtn").addEventListener("click", () => {
      titleInput.value = "";
      scriptInput.value = "";
      lastFixed = null;
      diffBox.classList.remove("is-visible");
      runAudit();
    });
    document.getElementById("evalApplyFixBtn").addEventListener("click", () => {
      if (!lastFixed) return;
      if (
        (titleInput.value || "") !== lastFixed.sourceTitle ||
        (scriptInput.value || "") !== lastFixed.sourceScript ||
        currentPlat !== lastFixed.sourcePlatform
      ) {
        lastFixed = null;
        diffBox.classList.remove("is-visible");
        showToast("原文或平台已改动，旧建议已失效防覆盖，请重新点击初修");
        return;
      }
      titleInput.value = lastFixed.title;
      scriptInput.value = lastFixed.script;
      lastFixed = null;
      diffBox.classList.remove("is-visible");
      runAudit();
      showToast("已覆盖回填并完成复检！");
    });

    loadPreset("ai");
  }

  function renderEditorialBody(work) {
    modalNarrative.innerHTML = "";
    const ed = work.editorial;
    if (!ed) return;

    const quoteHtml = ed.quote
      ? `<blockquote class="editorial-pullquote"><p>“${escapeHtml(ed.quote)}”</p>${ed.quoteCite ? `<cite>${escapeHtml(ed.quoteCite)}</cite>` : ""}</blockquote>`
      : "";

    if (ed.layout === "split") {
      modalNarrative.innerHTML = `
        ${quoteHtml}
        <div class="editorial-split">
          <div class="editorial-chapters">
            ${(ed.chapters || []).map((ch) => `
              <article class="editorial-chapter">
                <span class="case-block-num">${escapeHtml(ch.kicker)}</span>
                <h3>${escapeHtml(ch.title)}</h3>
                <p>${escapeHtml(ch.body)}</p>
              </article>`).join("")}
          </div>
          <aside class="editorial-sidebar">
            <h4>${escapeHtml(ed.sidebarTitle || "KEY HIGHLIGHTS")}</h4>
            <ul>
              ${(ed.sidebarItems || []).map((it) => `
                <li><strong>${escapeHtml(it.title)}</strong>${escapeHtml(it.desc)}</li>`).join("")}
            </ul>
          </aside>
        </div>
      `;
    } else if (ed.layout === "two-col") {
      modalNarrative.innerHTML = `
        ${quoteHtml}
        <div class="editorial-two-col">
          ${(ed.cols || []).map((col) => `
            <article class="editorial-col-card">
              <span class="case-block-num">${escapeHtml(col.kicker)}</span>
              <h3>${escapeHtml(col.title)}</h3>
              <p>${escapeHtml(col.body)}</p>
            </article>`).join("")}
        </div>
      `;
    } else if (ed.layout === "essay") {
      modalNarrative.innerHTML = `
        ${quoteHtml}
        <div class="editorial-essay">
          <p class="editorial-essay-lead">${escapeHtml(ed.lead || "")}</p>
          ${(ed.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        </div>
      `;
    }
  }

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
      video.setAttribute("aria-label", item.label || work.name);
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
    const isCoarsePointer = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const cursorLabelEl = document.getElementById("modalCursorLabel");
    modalCursorBar.hidden = false;
    modalCursorBtns.innerHTML = "";
    if (isCoarsePointer) {
      if (cursorLabelEl) {
        cursorLabelEl.textContent = "当前为触屏设备：请观看上方 25 秒 macOS 真机视频体验 4 套主题完整动作，桌面端可实时试戴默认指针。";
      }
      return;
    }
    if (cursorLabelEl) {
      cursorLabelEl.textContent = "网页试戴 4 套主题默认指针（完整 12 态动作见上方真机演示）：";
    }
    Object.entries(CURSOR_THEMES).forEach(([key, cfg]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cursor-chip" + (key === "default" ? " cursor-chip--reset" : "");
      btn.dataset.cursorTheme = key;
      if (key === activeCursorKey) btn.classList.add("is-selected");
      const iconSrc = cfg.url || cfg.previewIcon;
      if (iconSrc) {
        const icon = document.createElement("img");
        icon.src = iconSrc;
        icon.alt = "";
        icon.width = 18;
        icon.height = 18;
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

    if (sheetShell) {
      sheetShell.style.setProperty("--case-accent", work.accent || "#2563EB");
    }

    modalIndex.textContent = work.index;
    modalMiniTitle.textContent = work.name;
    modalCategory.textContent = work.category;
    modalKicker.textContent = `CASE ${work.index} · ${work.year}`;
    modalStatus.textContent = work.status || "已落地";
    modalTitle.textContent = work.name;
    modalTagline.textContent = work.tagline;
    modalTrayThumb.src = work.trayThumb;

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

    modalMetrics.innerHTML = "";
    (work.metrics || []).forEach((m) => {
      const cell = document.createElement("div");
      cell.className = "metric-cell";
      cell.innerHTML = `<span class="metric-cell-label"></span><span class="metric-cell-val"></span>`;
      cell.querySelector(".metric-cell-label").textContent = m.label;
      cell.querySelector(".metric-cell-val").textContent = m.value;
      modalMetrics.appendChild(cell);
    });

    // 画廊按需展示（例如亦垚工作台主打实时可交互质检台，不放假截图）
    if (work.media && work.media.length > 0) {
      if (modalGallerySection) modalGallerySection.hidden = false;
      modalMediaTabs.innerHTML = "";
      if (work.media.length > 1) {
        work.media.forEach((m, mIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "film-thumb-btn" + (mIdx === 0 ? " is-active" : "");

          const prev = document.createElement("span");
          prev.className = "film-thumb-preview";
          const thumbImg = document.createElement("img");
          thumbImg.src = m.type === "video" ? (m.poster || "") : m.src;
          thumbImg.alt = "";
          prev.appendChild(thumbImg);
          if (m.type === "video") {
            const play = document.createElement("span");
            play.className = "film-play-dot";
            play.textContent = "▶";
            prev.appendChild(play);
          }

          const lbl = document.createElement("span");
          lbl.className = "film-thumb-label";
          lbl.textContent = m.label;

          btn.appendChild(prev);
          btn.appendChild(lbl);
          btn.addEventListener("click", () => renderMediaStage(work, mIdx));
          modalMediaTabs.appendChild(btn);
        });
      }
      renderMediaStage(work, 0);
      renderModalCursorBar(work);
    } else {
      if (modalGallerySection) modalGallerySection.hidden = true;
      modalStageFrame.innerHTML = "";
      modalMediaTabs.innerHTML = "";
      modalCursorBar.hidden = true;
    }

    renderEvidenceWidget(work);
    renderEditorialBody(work);

    // 关键取舍
    modalDecisions.innerHTML = "";
    (work.decisions || []).forEach((dec) => {
      const card = document.createElement("article");
      card.className = "decision-card";

      const topic = document.createElement("h4");
      topic.className = "decision-topic";
      topic.textContent = dec.topic;

      const cmp = document.createElement("div");
      cmp.className = "decision-compare";

      const avoidRow = document.createElement("div");
      avoidRow.className = "decision-row decision-row--avoid";
      avoidRow.innerHTML = `<span class="decision-badge decision-badge--avoid">避坑</span><span class="decision-text"></span>`;
      avoidRow.querySelector(".decision-text").textContent = dec.avoid.replace(/^常规做法：/, "");

      const pickRow = document.createElement("div");
      pickRow.className = "decision-row decision-row--pick";
      pickRow.innerHTML = `<span class="decision-badge decision-badge--pick">取舍</span><span class="decision-text"></span>`;
      pickRow.querySelector(".decision-text").textContent = dec.pick.replace(/^我的取舍：/, "");

      cmp.append(avoidRow, pickRow);
      card.append(topic, cmp);
      modalDecisions.appendChild(card);
    });

    // 系统工作流按需显示（独立造物随笔不强塞企业 4 步流程图，打破模板感）
    if (work.hidePipeline || !work.pipeline || work.pipeline.length === 0) {
      if (modalPipelineBlock) modalPipelineBlock.hidden = true;
    } else {
      if (modalPipelineBlock) modalPipelineBlock.hidden = false;
      modalPipelineHeading.textContent = work.pipelineHeading || "核心产品链路";
      modalPipeline.innerHTML = "";
      work.pipeline.forEach((st) => {
        const el = document.createElement("div");
        el.className = "pipeline-step";
        el.innerHTML = `<span class="pipeline-step-num"></span><strong class="pipeline-step-title"></strong><p class="pipeline-step-desc"></p>`;
        el.querySelector(".pipeline-step-num").textContent = st.step;
        el.querySelector(".pipeline-step-title").textContent = st.title;
        el.querySelector(".pipeline-step-desc").textContent = st.desc;
        modalPipeline.appendChild(el);
      });
    }

    nextCaseTitle.textContent = `${nextWork.index} · ${nextWork.name}`;
    nextCaseSub.textContent = nextWork.tagline;
    nextCaseThumb.src = nextWork.trayThumb;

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
    window.dispatchEvent(new Event("modal-opened"));
  }

  function closeWorkModal() {
    modalStageFrame.querySelectorAll("video").forEach((v) => v.pause());
    modal.hidden = true;
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
  }

  modalPrevBtn.addEventListener("click", () => renderWorkModal(currentWorkIndex - 1));
  modalNextBtn.addEventListener("click", () => renderWorkModal(currentWorkIndex + 1));
  if (modalNextCaseCard) {
    modalNextCaseCard.addEventListener("click", () => renderWorkModal(currentWorkIndex + 1));
  }
  modalCloseBtn.addEventListener("click", closeWorkModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeWorkModal();
  });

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
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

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
      if (e.key === "1") scrollToChapter("works");
      if (e.key === "2") scrollToChapter("practice");
      if (e.key === "3") scrollToChapter("about");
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
        copyEmailBtn.textContent = "请手动复制";
        setTimeout(() => { copyEmailBtn.textContent = "复制"; }, 1800);
      }
    });
  }
})();
