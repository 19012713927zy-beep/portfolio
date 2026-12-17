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

  const WORKS = [
    {
      id: "moots",
      index: "01",
      name: "Moots",
      category: "浏览器扩展 · X 关系标注",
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
        {
          type: "image",
          tone: "light",
          label: "浅色时间线",
          src: "./media/moots-light.png",
          caption: "在时间线、回复与引用卡片作者名旁轻标「互关」与「关注了你」，融入 X 原生信息流层级，不打断浏览节奏。"
        },
        {
          type: "image",
          tone: "dark",
          label: "暗夜纯黑模式",
          src: "./media/moots-dark.png",
          caption: "自动侦测 X 的浅色、暗蓝与纯黑三套主题并切换徽章对比度，深夜刷推也不刺眼、不出现白底色块。"
        },
        {
          type: "image",
          tone: "light",
          label: "扩展控制面板",
          src: "./media/moots-popup.png",
          caption: "极简弹窗仅保留实时状态、本机缓存规模与一键清空开关，不做多余配置项和账号绑定。"
        },
        {
          type: "image",
          tone: "dark",
          label: "产品视觉主图",
          src: "./media/moots-marquee.png",
          caption: "以紫绿双环叠加交集隐喻「双向互关」概念，同步用于浏览器扩展商店主视觉。"
        }
      ],
      problem:
        "高频使用 X 与同行、读者互动时，遇到一条熟面孔推文或新评论，想确认彼此是不是互关，总得把鼠标停在头像上等悬浮卡加载，甚至点进对方主页再退回来。这个不起眼的微摩擦每天重复几十次，极易打断浏览心流。",
      solution:
        "做一枚几乎察觉不到存在感的轻标注扩展：只要你正常刷首页、看评论区或浏览引用卡片，Moots 就会在作者 handle 旁给出柔和的「互关」或「关注了你」小标；未建立关系的用户保持完全空白，绝不制造视觉噪音。",
      decisions: [
        {
          topic: "如何获取关系数据，同时绝对不碰账号风控？",
          avoid: "常规做法：后台静默调 X GraphQL 接口轮询拉取全量关注列表，易触发限流甚至封号。",
          pick: "我的取舍：100% 被动读流——只拦截解析 X 原本就已返回给当前页面的 JSON 响应里的关系字段，不主动发起任何额外请求。"
        },
        {
          topic: "如何在频繁改版的 X 前端里做到稳定渲染与不串样式？",
          avoid: "常规做法：直接向 X 页面 DOM 注入全局 CSS 类名，极易与原站样式冲突或窄屏错位。",
          pick: "我的取舍：徽章组件封装在 Shadow DOM 内隔离样式，结合窄屏（280px–1000px）自动降级为微圆点态并做性能基准回归。"
        }
      ],
      pipelineHeading: "被动读流与零入侵渲染链路",
      pipeline: [
        { step: "01", title: "被动拦截响应", desc: "监听页面既有请求体，只读已下发的用户关系字段" },
        { step: "02", title: "本地索引落库", desc: "关系映射存入浏览器 IndexedDB，零云端上传" },
        { step: "03", title: "节点精准定位", desc: "MutationObserver 识别时间线、评论与引用卡片作者位" },
        { step: "04", title: "Shadow DOM 注入", desc: "按浅色/暗蓝/纯黑主题动态匹配徽章与窄屏回退" }
      ],
      links: []
    },
    {
      id: "pindou",
      index: "02",
      name: "一格一豆",
      category: "纯前端工具 · 确定性算法",
      year: "2026.08",
      status: "纯浏览器零后端",
      accent: "#F26B21",
      trayThumb: "./media/trays/tray-02-pindou.png",
      tagline: "把一张图片，变成能直接拿在手里照着拼的图纸。一次克制地拒绝滥用大模型的产品实践。",
      metrics: [
        { label: "角色定位", value: "独立产品 & 研发" },
        { label: "色卡覆盖", value: "173 种 Artkal 实色" },
        { label: "核心算法", value: "Oklab 感知色域" },
        { label: "部署架构", value: "0 后端 · 0 大模型" }
      ],
      media: [
        {
          type: "image",
          tone: "light",
          label: "工作台主界面",
          src: "./media/pindou-desktop.png",
          caption: "暖纸实体工作台美学：拖入任意图片后即时选择底板尺寸与颜色数量上限，所见即所拼。"
        },
        {
          type: "image",
          tone: "light",
          label: "29×29 图纸对照",
          src: "./media/pindou-pattern.jpg",
          caption: "原图、低像素采样与 29×29（841 颗 / 22 色）真实 Artkal 色号图纸同屏核对，避免转图偏色。"
        },
        {
          type: "image",
          tone: "light",
          label: "直接打印版图纸",
          src: "./media/pindou-print.jpg",
          caption: "同一份颜色矩阵驱动高清 PNG 与 A4 直接打印版，附带坐标标尺与逐色精确颗粒用量表。"
        }
      ],
      problem:
        "陪朋友手工拼豆时发现，市面上的转图小工具普遍有三个硬伤：一是按 RGB 欧氏距离硬算颜色，肉眼看着色偏很严重；二是生成的图纸色号跟手头买的真实豆子对不上；三是还要注册登录、把私人照片传到陌生服务器。",
      solution:
        "用极简暖纸手账体验把「传图 → 裁切适配 → 实时预览 → 清点色号颗粒 → 导出/打印」收在单页纯前端里完成。照片全程不离开本地浏览器，3 秒输出一份标好行列坐标、真实色号编码和精确颗数的可直接照拼图纸。",
      decisions: [
        {
          topic: "为什么作为 AI 产品经理，这个项目反而坚决不用大模型？",
          avoid: "常规做法：套一层多模态图生图接口“AI 生成像素画”，生成慢、花钱，且输出像素不对齐网格、色号纯靠瞎编。",
          pick: "我的取舍：认清问题本质是「感知色域匹配 + 量化聚类」，纯浏览器内用 Oklab 色空间做确定性计算，更快、零成本、100% 可复现。"
        },
        {
          topic: "如何防止预览图、用量清单和打印稿三者数据打架？",
          avoid: "常规做法：预览画布、统计表与打印导出各自重算一遍，经常出现清单颗数和图纸格子对不上。",
          pick: "我的取舍：收敛为单一颜色矩阵真源（Single Matrix Source），预览、统计清单、PNG 导出与打印排版全部消费同一份矩阵，内置「图例合计 = 非空格」自检。"
        }
      ],
      pipelineHeading: "纯前端确定性转图与出稿链路",
      pipeline: [
        { step: "01", title: "本地画布采样", desc: "支持 Cover / Contain 适配宽图与竖图，纯端侧零上传" },
        { step: "02", title: "Oklab 感知匹配", desc: "在人眼均匀色域中映射至 173 种 Artkal S-5mm 实色" },
        { step: "03", title: "单矩阵收敛", desc: "按颜色上限合并微弱噪点色，生成唯一色号坐标矩阵" },
        { step: "04", title: "多视图同步出稿", desc: "一份矩阵同步渲染预览、用量表、高清 PNG 与打印版" }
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
      tagline: "四套游戏鼠标主题，加上一句话自制任意 IP 光标的开源 Agent Skill。",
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
          label: "真机演示视频",
          src: "./media/theme-cursor-demo.mp4",
          poster: "./media/theme-cursor-lol.jpg",
          caption: "25 秒 macOS 真机演示：四套游戏鼠标皮肤实时切换，直观展示指尖角色在不同交互状态下的动作细节。"
        },
        {
          type: "image",
          tone: "light",
          label: "英雄联盟小队",
          src: "./media/theme-cursor-lol.jpg",
          caption: "英雄联盟 12 角色动作体系：阿狸常驻指针、拉克丝文本输入、金克丝点击态、提莫禁用态等语义一一对应。"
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
          caption: "三角洲行动战术小队：验证同一套 `$theme-cursor` Skill 跨不同画风与游戏 IP 的快速复用能力。"
        },
        {
          type: "image",
          tone: "light",
          label: "王者荣耀小队",
          src: "./media/theme-cursor-hok.jpg",
          caption: "王者荣耀人气皮肤小队：每套均打包独立 `.cape`、校验清单与一键恢复系统光标脚本。"
        }
      ],
      problem:
        "在 macOS 上定制一套真正好用的游戏角色鼠标皮肤门槛极高：不仅要设计 12 种语义动作图，还要逐一裁切 1x/2x/5x/10x 四档 Retina 分辨率、手工校准几十个像素级点击热点坐标并打包进 Mousecape，普通玩家根本玩不转。",
      solution:
        "我设计了「成品包开箱即用 + Agent 一句话自制任意 IP」双路径：一方面先手工打磨并公开 4 套热门游戏成品主题包，另一方面把整条设计、切图、热点标定、打包部署与失败回滚流程封装成开源 Codex Skill（$theme-cursor），让人人都能低门槛定制自己的专属光标。",
      decisions: [
        {
          topic: "为什么不止做静态皮肤包，而要封装成 Agent Skill？",
          avoid: "常规做法：做完 4 套皮肤发个网盘压缩包了事，用户想要别的角色或动漫 IP 只能干等作者更新。",
          pick: "我的取舍：把最佳实践沉淀成结构化 Skill（角色语义映射规范 + 脚本工具链 + 验收清单），让能力从“4 个固定作品”升级为“无限题材生成工作流”。"
        },
        {
          topic: "如何防止 AI 生成的光标点不准、边缘糊、或者把系统鼠标搞坏？",
          avoid: "常规做法：生完图直接硬套默认中心点，结果点击按钮经常偏几像素，卸不干净还把桌面搞崩。",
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
      id: "life-game",
      index: "04",
      name: "Life/Game",
      category: "游戏化 PWA · 已上线公网",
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
        {
          type: "image",
          tone: "dark",
          label: "水墨山河设计真源",
          src: "./media/lifegame-master.jpg",
          caption: "开工写代码前先锁定的《水墨八域山河》视觉真源：将长期习惯与任务具象化为逐步点亮的八方疆域。"
        },
        {
          type: "image",
          tone: "dark",
          label: "公网实机运行界面",
          src: "./media/lifegame-realm.jpg",
          caption: "已部署上线的真实运行画面：支持记录今日行动、结算经验与星币、日/月复盘以及自我补给奖励兑换。"
        }
      ],
      problem:
        "传统待办清单勾完一项就消失了，很难攒出长期推进的掌控感；而市面上现有的游戏化 Todo 应用大多走高饱和像素风，时间一长容易显得幼稚杂乱，缺少让人每天愿意打开静心规划的审美沉静感。",
      solution:
        "以东方青绿水墨与策略疆域为视觉隐喻，构建「今日行动 → 结算经验与星币 → 点亮八域山河 → 日/月复盘 → 补给宝箱兑换」完整个人成长闭环。作为渐进式 Web 应用（PWA）部署公网，桌面与手机均可添加到主屏像原生 App 一样秒开。",
      decisions: [
        {
          topic: "如何在 AI 辅助开发下避免界面做歪成“千篇一律的通用后台”？",
          avoid: "常规做法：上来直接让 AI 写 React 组件和数据库，边写边凑样式，成品视觉毫无气质。",
          pick: "我的取舍：坚持「视觉真源先行」工作法——先敲定 1 张完整高定水墨策略主视觉概念稿作为唯一基准，再按色盘、材质与排版 1:1 工程还原。"
        },
        {
          topic: "多设备使用且偶尔断网，怎么保证记录不丢、不互相覆盖？",
          avoid: "常规做法：纯依赖在线接口实时读写，断网白屏转圈；或直接暴力全量覆盖云端文档。",
          pick: "我的取舍：采用 IndexedDB 离线优先写入 + Google / Firestore 增量同步模型，专门补齐 46 项单元与同步冲突边界测试保底。"
        }
      ],
      pipelineHeading: "个人成长正向反馈闭环",
      pipeline: [
        { step: "01", title: "定义行动与疆域", desc: "将学业、创作、体能等长期维度映射为八大疆域" },
        { step: "02", title: "完成结算经验星币", desc: "每项微小推进即时结算可视化成长数值与山河进度" },
        { step: "03", title: "日/月结构化复盘", desc: "沉淀有效动作与卡点记录，避免盲目打卡刷分" },
        { step: "04", title: "补给宝箱正向兑换", desc: "用攒下的星币心安理得兑换休息与娱乐奖励" }
      ],
      links: [
        { label: "直接打开线上版体验 ↗", href: "https://life-game-7bf81c77.web.app/", primary: true }
      ]
    },
    {
      id: "yunnan-darkroom",
      index: "05",
      name: "云南电子负片",
      category: "Three.js / GSAP 交互实验",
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
        {
          type: "image",
          tone: "dark",
          label: "红光暗房 4 卷胶卷台",
          src: "./media/yunnan-rolls.jpg",
          caption: "进入暗房后的核心选卷台：大理、沙溪、香格里拉、丽江四卷 400 度胶卷排开，轻触任意一卷即可拉出底片。"
        },
        {
          type: "image",
          tone: "dark",
          label: "红笔圈选底片小样",
          src: "./media/yunnan-contact.jpg",
          caption: "复刻真实胶片摄影师的 Contact Sheet（接触印相表）：用红笔手绘圈出想冲印的几格底片进入显影池。"
        },
        {
          type: "image",
          tone: "dark",
          label: "木夹晾绳翻面批注",
          src: "./media/yunnan-line.jpg",
          caption: "显影后的照片夹在暗房晾绳上随拖拽轻微晃动，轻触任意一张可丝滑翻面阅读当时的手写旅行短记。"
        },
        {
          type: "image",
          tone: "dark",
          label: "启程手写信纸",
          src: "./media/yunnan-letter.jpg",
          caption: "开篇第一幕以一封写给自己的信纸收起情绪，让整段浏览从“刷照片”变成一次安静的沉浸叙事。"
        }
      ],
      problem:
        "走完大理、沙溪、香格里拉和丽江后，几百张照片躺在手机相册里很快就会被日常截图淹没。普通的瀑布流相册网页浏览太快、缺少停顿感，很难留住一趟旅行当时的空气和情绪。",
      solution:
        "用红光暗房作为贯穿全站的物理隐喻，将浏览过程重构为 7 幕带真实阻尼与细微机械音效的仪式：拆信 → 选 4 卷胶卷 → 拉出底片检视 → 在小样表上红笔圈选 → 暗房显影 → 木夹晾绳拖拽翻面看背面手写批注。",
      decisions: [
        {
          topic: "为什么砍掉传统相册网格，改用慢节奏的暗房物理交互？",
          avoid: "常规做法：做一个常规响应式相册墙，按日期罗列几十张图，打开 5 秒就划走。",
          pick: "我的取舍：主动克制照片数量、放大单次互动质感——通过选卷、拉片、圈选与翻面创造参与感，专门打磨「网页能多接近实体触感」的体验上限。"
        },
        {
          topic: "如何在强视觉动效下保证桌面与手机端都顺滑不卡顿？",
          avoid: "常规做法：堆砌高开销全屏后处理滤镜与未压缩原图，移动端掉帧发热、布局错乱。",
          pick: "我的取舍：用 GSAP 精细编排阻尼时间轴、控制单幕渲染负载并建立桌面/移动双端 FPS 与控制台 0 报错 QA 检查流。"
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
    },
    {
      id: "travel-workbench",
      index: "06",
      name: "旅游营销工作台",
      category: "商业 AI 产品 · v0.10.2",
      year: "2026.10",
      status: "商业付费产品",
      accent: "#2B5288",
      trayThumb: "./media/trays/tray-06-travel.png",
      tagline: "给亲子游、研学与旅行社用的一站式桌面 AI 营销工作台——一场活动的全部宣传物料，一个工作台收口交付。",
      metrics: [
        { label: "当前版本", value: "桌面端 v0.10.2" },
        { label: "我的职责", value: "模板 / 规则 / Skill / 验收" },
        { label: "模板沉淀", value: "9 套图文与长图排法" },
        { label: "核心攻关", value: "防 AI 乱改实拍与二维码" }
      ],
      media: [
        {
          type: "image",
          tone: "light",
          label: "工作台物料库实机",
          src: "./media/travel-materials.jpg",
          caption: "桌面软件真实界面：按活动维度集中管理全部海报（7 张多尺寸）与公众号 8 屏长图，并一键联动底层 Codex / Agent 引擎。"
        },
        {
          type: "image",
          tone: "light",
          label: "冲突先停下追问",
          src: "./media/travel-verify.jpg",
          caption: "Human-in-the-loop 核对机制：1 分 51 秒梳理完 6 份零散 Word 资料后，精准拦截前后日期冲突并列出关键缺失项，绝不带着幻觉瞎出图。"
        },
        {
          type: "image",
          tone: "dark",
          label: "活动海报成品",
          src: "./media/travel-poster.jpg",
          caption: "官方示例活动《可可奇遇记》一键产出的横版宣传海报：兼顾主视觉情绪、卖点勾选清单与排版层级。"
        },
        {
          type: "image",
          tone: "light",
          label: "研学知识图文卡",
          src: "./media/travel-knowledge.jpg",
          caption: "同一份活动资料卡联动生成小红书/公众号配套知识图文卡，保证多渠道内容口径完全一致。"
        }
      ],
      problem:
        "亲子游、研学营与中小旅行社每次筹备新活动，都需要从零散的行程 Word、会议记录与实拍照片里反复整理信息，再找设计做多尺寸海报和 8 屏公众号长图，通常耗时长、沟通成本高，而直接用通用大模型生图又极易把真实营地照片画歪、把报名二维码画废。",
      solution:
        "深度参与核心公众号模块（nova-travel-article，兼容 WorkBuddy / Codex / Claude Code）的模板拆解、出图规则打磨、Skill/脚本迭代与效果验收；沉淀 9 套图文与长图双排法模板，将零散资料整理、冲突核对、长图分段生成与实拍保真贴图收进稳定可控的商业交付流程。",
      decisions: [
        {
          topic: "大模型老是把客户实拍人像、真实风景和二维码改面目全非，怎么破局？",
          avoid: "常规做法：让文生图模型把实拍图和二维码一起重绘进海报，人脸容易畸变、二维码扫不出来，根本无法商用。",
          pick: "我的取舍：拆分“AI 创意层”与“确定性保真层”——推动落地「连续底图拼接 + 绿幕占位原样贴实拍 + 纯白块贴真二维码」规范，兼顾视觉质感与 100% 商用可用。"
        },
        {
          topic: "客户给的多份活动资料经常前后矛盾、缺价格缺年龄，怎么防 AI 胡编？",
          avoid: "常规做法：直接把乱糟糟的附件丢给模型一键生成推文，模型顺手编造错误出发日期或价格引发客诉。",
          pick: "我的取舍：在生成物料前设立强制「资料卡结构化 + 冲突暂停追问（Human-in-the-loop）」门禁——信息对不上就先停下问清关键 3 项，确认无误再批量出图。"
        }
      ],
      pipelineHeading: "从零散资料到商用长图的安全交付链路",
      pipeline: [
        { step: "01", title: "零散资料结构化", desc: "自动梳理行程表、会议纪要与照片库，生成标准活动资料卡" },
        { step: "02", title: "冲突拦截追问", desc: "检出前后日期/价格矛盾与缺项，先停下确认零幻觉" },
        { step: "03", title: "9 套模板底图生成", desc: "按双排法模板输出分段连续底图，预留绿幕与纯白位" },
        { step: "04", title: "实拍与二维码保真合成", desc: "原样贴入真实活动照与可扫二维码，持续 Bad Case 验收" }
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
     6. 全高沉浸式高定案例志渲染器
     ------------------------------------------------------------------------ */
  function renderMediaStage(work, mediaIdx) {
    const item = work.media[mediaIdx] || work.media[0];
    currentMediaItem = item;
    modalStageFrame.innerHTML = "";

    // 根据素材明暗自动匹配浅灰画廊台座 / 深曜石影院台座（彻底消除黑边 letterbox）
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
    modalCursorBar.hidden = false;
    modalCursorBtns.innerHTML = "";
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

    // 吸顶栏 + 卷首
    modalIndex.textContent = work.index;
    modalMiniTitle.textContent = work.name;
    modalCategory.textContent = work.category;
    modalKicker.textContent = `CASE ${work.index} · ${work.year}`;
    modalStatus.textContent = work.status || "已落地";
    modalTitle.textContent = work.name;
    modalTagline.textContent = work.tagline;
    modalTrayThumb.src = work.trayThumb;

    // 行动按钮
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

    // 4 格关键指标带
    modalMetrics.innerHTML = "";
    (work.metrics || []).forEach((m) => {
      const cell = document.createElement("div");
      cell.className = "metric-cell";
      cell.innerHTML = `<span class="metric-cell-label"></span><span class="metric-cell-val"></span>`;
      cell.querySelector(".metric-cell-label").textContent = m.label;
      cell.querySelector(".metric-cell-val").textContent = m.value;
      modalMetrics.appendChild(cell);
    });

    // 带真实小图预览的胶片切换条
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

    // 痛点 × 解法两栏编辑排印
    modalNarrative.innerHTML = "";
    [
      { num: "01 / PROBLEM", title: "场景与真实痛点", body: work.problem },
      { num: "02 / APPROACH", title: "产品思路与闭环", body: work.solution }
    ].forEach((col) => {
      const div = document.createElement("div");
      div.className = "narrative-col";
      const k = document.createElement("span");
      k.className = "case-block-num";
      k.textContent = col.num;
      const h = document.createElement("h3");
      h.textContent = col.title;
      const p = document.createElement("p");
      p.textContent = col.body;
      div.append(k, h, p);
      modalNarrative.appendChild(div);
    });

    // 关键产品决策与取舍（常规做法 → 我的取舍）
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

    // 4 步核心工作流条
    modalPipelineHeading.textContent = work.pipelineHeading || "核心产品链路";
    modalPipeline.innerHTML = "";
    (work.pipeline || []).forEach((st) => {
      const el = document.createElement("div");
      el.className = "pipeline-step";
      el.innerHTML = `<span class="pipeline-step-num"></span><strong class="pipeline-step-title"></strong><p class="pipeline-step-desc"></p>`;
      el.querySelector(".pipeline-step-num").textContent = st.step;
      el.querySelector(".pipeline-step-title").textContent = st.title;
      el.querySelector(".pipeline-step-desc").textContent = st.desc;
      modalPipeline.appendChild(el);
    });

    // 底部下一件作品衔接卡
    nextCaseTitle.textContent = `${nextWork.index} · ${nextWork.name}`;
    nextCaseSub.textContent = nextWork.tagline;
    nextCaseThumb.src = nextWork.trayThumb;

    // 切换作品时立刻滚回案例志顶部
    if (sheetScroll) {
      sheetScroll.scrollTop = 0;
      requestAnimationFrame(() => {
        sheetScroll.scrollTop = 0;
      });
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
        setTimeout(() => { copyEmailBtn.textContent = "复制"; }, 1800);
      } catch {
        copyEmailBtn.textContent = "请手动复制";
        setTimeout(() => { copyEmailBtn.textContent = "复制"; }, 1800);
      }
    });
  }
})();
