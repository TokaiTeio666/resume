/* ==========================================================================
   梁朗浩 · GitHub Pages 个人展示与定制简历中心交互脚本
   支持多岗位方向切换（URL Hash 深链）、高清双页简历阅读器、隐私防爬联系方式与海岸主题切换
   ========================================================================== */

(function () {
  "use strict";

  const RESUMES = [
    {
      slug: "agent",
      shortTitle: "AI Agent & FDE",
      cardTitle: "AI Agent / AI FDE 实习",
      roleSubtitle: "AI Agent 研发 / AI FDE（前线部署工程师 · 2028 届）",
      fileName: "梁朗浩-AI-Agent与FDE实习-2026.12.31.pdf",
      updated: "2026-12-31",
      pages: 2,
      focus: "Multi-Agent 路由拆解 · Human-in-the-Loop 高危写护栏 · 多租户三路混合检索与引用闭包 · 异步 Coding Agent",
      coreProjects: ["mylife", "codepilot-agent"]
    },
    {
      slug: "infra",
      shortTitle: "AI Infra",
      cardTitle: "AI Infra 研发实习",
      roleSubtitle: "推理服务平台 / AI 网关 / 向量检索系统（2028 届）",
      fileName: "梁朗浩-AI-Infra实习-2026.12.31.pdf",
      updated: "2026-12-31",
      pages: 2,
      focus: "vLLM KV-Cache 感知调度 · 三级 Lua 并发租约与流式容错 · C++17 4KiB 页对齐 Vamana 磁盘向量引擎",
      coreProjects: ["InferMesh", "agent-aware"]
    },
    {
      slug: "pm",
      shortTitle: "AI 产品经理",
      cardTitle: "AI 产品经理实习",
      roleSubtitle: "Agent 平台 / 智能知识库 / 效率与中台工具（2028 届）",
      fileName: "梁朗浩-AI产品经理实习-2026.12.31.pdf",
      updated: "2026-12-31",
      pages: 2,
      focus: "跨平台 SOP 抽象与人机协同信任机制 · 双轨 Eval 五维门禁 · 0→1 AI SaaS 单元经济护栏 · 鸿蒙跨端 L0–L3 隐私路由",
      coreProjects: ["mylife", "SemaLink"]
    },
    {
      slug: "backend",
      shortTitle: "后端与全栈",
      cardTitle: "全栈 / 后端开发实习",
      roleSubtitle: "高并发微服务 / 分布式系统 / 全栈交付（2028 届）",
      fileName: "梁朗浩-后端全栈开发实习-2026.12.24.pdf",
      updated: "2026-12-24",
      pages: 2,
      focus: "Go/Java 微服务并发聚合 · 多级缓存与 BitMap 布隆过滤器 · Kafka 秒杀削峰 · etcd 选主与 PG Fencing 分布式调度",
      coreProjects: ["Sun-life", "tick-scheduler"]
    }
  ];

  const TRACK_HERO = {
    all: {
      roleBanner: "AI Agent & FDE · AI Infra · AI 产品经理 · 后端全栈（2028 届实习）",
      summary:
        "华南师范大学（211 / 双一流）人工智能学院软件工程本科在读。经历影石 Insta360 与小红书两段核心业务实习，兼具高并发中台底座、生产级 Agent 编排评测、LLM 推理网关与磁盘向量引擎研发，以及从用户痛点洞察到全栈 MVP 落地的 0→1 闭环能力。",
      defaultResume: "agent",
      metrics: [
        { value: "2 段", label: "影石 Insta360 & 小红书实习" },
        { value: "7 个", label: "开源 AI / Infra / 分布式项目" },
        { value: "-40% / 100ms", label: "运营提效与核心链路时延优化" },
        { value: "国三 · 双省一", label: "机器人及 AI 大赛 / 数学建模" }
      ]
    },
    agent: {
      roleBanner: "求职意向：AI Agent 研发 / AI FDE（前线部署工程师）实习",
      summary:
        "深耕生产级 Multi-Agent 编排、Human-in-the-Loop 高危写护栏、多租户混合检索 RAG 防幻觉闭环与异步软件工程 Coding Agent。擅长打通「业务痛点拆解 → 安全工具网关 → 双轨评测门禁 → 前后端一体交付」全链路。",
      defaultResume: "agent",
      metrics: [
        { value: "-40%", label: "影石跨平台运营单次耗时降低" },
        { value: "G0–G9", label: "十道确定性门禁 + [n] 引用闭包" },
        { value: "39 张表", label: "PG ENABLE + FORCE RLS 隔离" },
        { value: "306 项", label: "自动化测试与 FX 双轨评测" }
      ]
    },
    infra: {
      roleBanner: "求职意向：AI Infra 研发实习（推理服务平台 / AI 网关 / 向量检索系统）",
      summary:
        "聚焦分布式 LLM Serving 控制/数据面网关（vLLM KV-Cache 感知路由、Lua 三级并发租约、SSE 流式主备容错）与严苛内存预算下的 C++17 磁盘页对齐 ANN 向量检索引擎（4KiB Packed Vamana + PQ ADC + LSM 组提交）。",
      defaultResume: "infra",
      metrics: [
        { value: "-68.3%", label: "异构压测平均 TTFT 降幅（P95 -88.1%）" },
        { value: "753.7 tok/s", label: "RTX 4070 双副本 vLLM 持续吞吐" },
        { value: "878.5 QPS", label: "磁盘 Vamana 单线程检索（P99 2ms）" },
        { value: "580 次 0 错", label: "主模 100% 故障注入平滑降级" }
      ]
    },
    pm: {
      roleBanner: "求职意向：AI 产品经理实习（Agent 平台 / 智能知识库 / 效率与中台工具）",
      summary:
        "人工智能学院软件工程科班背景，经历影石中台运营 Agent 与小红书亿级社区审核体验两段实习。擅长设计「概率生成 + 确定性规则兜底」产品机制、五维 Bad Case 评测门禁与 SaaS 成本护栏，能通过 Vibe Coding 独立交付生产级 MVP。",
      defaultResume: "pm",
      metrics: [
        { value: "-40%", label: "影石一句自然语言重构跨端操作" },
        { value: "-20%", label: "小红书精细化字段管控目标降客诉" },
        { value: "99%", label: "多维动态频控覆盖跨端重复举报" },
        { value: "≥85% / 1.5s", label: "鸿蒙双真机 Top-1 寻址与首屏 P95" }
      ]
    },
    backend: {
      roleBanner: "求职意向：全栈 / 后端开发实习（高并发微服务 / 分布式系统）",
      summary:
        "扎实掌握 Go / Python / Java 后端生态与 Next.js 全栈开发。具备多级缓存防穿透/击穿/雪崩、自研 Redis BitMap 布隆过滤器、Kafka 异步削峰死信治理、etcd 租约选主及 PostgreSQL Fencing Token 分布式一致性实战经验。",
      defaultResume: "backend",
      metrics: [
        { value: "10,494 QPS", label: "多级缓存详情吞吐（PG 回源降至 7 次）" },
        { value: "~10,000 QPS", label: "1000 并发 Lua + Kafka 秒杀零超卖" },
        { value: "1,266 exec/s", label: "5 万到期任务物化（P99 4.96ms）" },
        { value: "1.21s", label: "etcd Leader 强杀后新任期接管" }
      ]
    }
  };

  const INTERNSHIPS = [
    {
      company: "影石 Insta360",
      dept: "中台部",
      period: "2026.07 – 至今",
      archFlow: [
        "意图 × 平台路由",
        "预演试算校验",
        "Human-in-the-Loop 差异确认",
        "唯一索引 / CAS 幂等写",
        "Kafka 异步解耦 & LangSmith 五维门禁"
      ],
      kpis: [
        "单次运营耗时 -40%",
        "10+ 核心中台写接口",
        "日均万级调用",
        "goroutine + errgroup 并行聚合",
        "五维黄金回归集"
      ],
      perspectives: {
        agent: {
          label: "AI Agent & FDE 视角",
          context:
            "负责将跨境电商中台核心读写能力安全接入 Multi-Agent 编排体系，主导写操作权限安全边界与评测回归门禁建设，同时参与微服务查询聚合、消息解耦与生产容器化运维交付。",
          bullets: [
            "<strong>Multi-Agent 编排与意图分派：</strong>将中台数十个写接口按「改价 / 核价 / 建货提需 / N+3 发货」等业务域拆分为专职子 Agent，调度层按意图与目标平台精准分派，单 Agent 挂载工具收敛至个位数以降低上下文噪声与选错率；将跨平台逐步点击改为一句自然语言指令，单次操作耗时降低约 40%。",
            "<strong>高危写操作护栏与评测闭环：</strong>面向生产写接口设计「预演校验 → 差异确认（Human-in-the-Loop）→ 幂等执行」统一协议，入参强校验、沿用调用人身份穿透鉴权并做工具级权限收敛；全链路 Trace 接入 LangSmith，将线上 bad case 按路由 / 工具 / 参数 / 平台 / 权限五维归因沉淀黄金回归集作为发布门禁。",
            "<strong>多域上下文查询聚合：</strong>开发商品 SKU / 价格 / 库存等上下文与后台查询接口，将下游多服务串行调用改为 goroutine + errgroup 并行聚合，配并发上限与超时降级；DB 侧批量 IN 查询消除 N+1、热点数据进 Redis 缓存，支撑 Agent 工具与独立站毫秒级取数。",
            "<strong>幂等写接口与异步解耦：</strong>累计交付 10+ 个中台核心写接口（以对接亚马逊 SP-API 改价与发货建单为主），创建类接口以业务单号 + 唯一索引保证幂等，状态流转采用带前置状态条件的 CAS 更新；跨服务后续动作经 Kafka 异步解耦（业务键去重 + 手动提交 offset + 死信兜底），日均承接万级调用。",
            "<strong>容器化交付与现场排障：</strong>负责生产环境各服务容器化部署、发布与回滚；日常跟进业务反馈、日志排查与资源巡检，独立定位接口变慢、消费堆积与工具调用异常。"
          ]
        },
        infra: {
          label: "AI Infra 视角",
          context:
            "参与统一电商微服务中台高并发查询聚合、异步消息解耦与幂等写底座研发，负责生产环境容器化部署运维与性能排障，并建设业务 Agent 网关接入与全链路可观测门禁。",
          bullets: [
            "<strong>高并发查询聚合与缓存治理：</strong>负责商品 SKU / 价格 / 库存等核心读接口优化，将下游多服务串行 RPC 改造为 goroutine + errgroup 并行聚合，实施并发度上限控制与超时降级；DB 侧批量 IN 消除 N+1，热点数据下沉 Redis 缓存，单次多域聚合替代前端多次串行请求。",
            "<strong>消息队列异步解耦与可靠消费：</strong>参与通用微服务底座搭建（日均承接万级调用），跨服务后续链路经 Kafka 异步解耦；消费端按业务键幂等去重、处理落盘后再手动提交 offset，异常消息按策略重试后转入死信 Topic，保障至少一次投递下业务零重复生效。",
            "<strong>业务写底座与并发状态机：</strong>设计并交付 10+ 个核心中台写接口（对接亚马逊 SP-API 改价与发货建单等），创建类接口以业务单号 + 唯一索引保障幂等，状态流转采用带前置状态条件的原子更新，根治高并发重复提交下的状态错乱。",
            "<strong>Agent 网关化接入与可观测门禁：</strong>将数十个写接口按领域拆分为 Multi-Agent 工具集，统一封装「预演校验 → 差异确认 → 幂等执行」安全执行层与调用人权限穿透校验；全链路 Trace 接入 LangSmith，按五类故障归因建立自动化回归集门禁，操作耗时降约 40%。",
            "<strong>生产容器化运维与故障定位：</strong>负责各微服务生产环境容器化部署、变更发布与快速回滚；承担日常日志巡检与资源水位监控，配合定位并解决慢接口抖动、消费积压等线上稳定性问题。"
          ]
        },
        pm: {
          label: "AI 产品经理视角",
          context:
            "深度参与跨境电商中台标准化能力抽象及对话式运营 Agent 的痛点调研、人机协同交互与安全机制设计、评测门禁搭建及上线交付闭环。",
          bullets: [
            "<strong>业务痛点梳理与中台能力标准化：</strong>跟访多平台运营日常作业流，梳理亚马逊 SP-API 等渠道规则差异，将分散在各业务线的改价、核价、建货提需、N+3 发货等 10+ 类高频操作抽象为统一中台标准能力与状态流转模型，日均支撑万级业务调用。",
            "<strong>Multi-Agent 边界拆解与体验重构：</strong>针对单 Agent 挂载数十个工具导致意图识别混乱、参数填错率高的痛点，推动按业务动作拆分为专职子 Agent 并由顶层路由按「意图 × 平台」分派，单 Agent 工具数收敛至个位数；将跨平台多步表单点按重构为“一句自然语言指令”，核心操作平均耗时降低约 40%。",
            "<strong>高风险写操作信任机制（Human-in-the-Loop）：</strong>针对电商改价、建单发货“零容错”顾虑，设计「预演试算校验 → 变更前后差异卡片确认 → 幂等执行」三步人机协同闭环，沿用操作人颗粒度权限并前置拦截异常入参，兼顾自动化效率与生产数据安全感。",
            "<strong>Bad Case 五维归因与评测门禁建设：</strong>基于 LangSmith 搭建全链路对话与工具调用追踪看板，建立「意图路由 / 工具选择 / 参数抽取 / 平台规则 / 权限边界」五维归因标准并沉淀黄金回归集，确立为策略与 Prompt 迭代的上线门禁。",
            "<strong>跨职能推进与线上持续运营：</strong>对接业务方完成需求澄清、PRD 与接口规范输出，协同推进容器化灰度上线、异常案例复盘与慢链路体验优化，保障日常运营与大促排产稳定闭环。"
          ]
        },
        backend: {
          label: "后端与全栈视角",
          context:
            "参与电商中台的微服务研发，负责高并发查询聚合、幂等业务写接口与 Kafka 消息异步解耦，并将中台能力接入业务 Agent，承担容器化部署与日常运维。",
          bullets: [
            "<strong>中台微服务与消息队列：</strong>将多业务线、多平台重复实现的通用能力沉淀为统一服务与接口，日均承接万级调用；跨服务后续处理通过 Kafka 异步解耦，消费端按业务键去重、处理成功后再提交 offset，失败重试后转入死信主题，保证重复投递不重复生效。",
            "<strong>查询接口与并行聚合：</strong>开发商品 SKU / 价格 / 库存等查询接口，将下游多服务串行调用改为 goroutine + errgroup 并行聚合，配并发上限与超时降级；DB 侧批量 IN 查询消除 N+1，热点数据进 Redis 缓存，单次响应替代前端多次串行请求。",
            "<strong>幂等业务写接口：</strong>累计负责 10+ 个中台写操作接口（创建、修改、状态流转）的设计与开发，覆盖亚马逊 SP-API 改价与发货建单等核心操作；创建类接口以业务单号 + 唯一索引保证幂等，状态变更采用带前置状态条件的更新。",
            "<strong>Agent 搭建与质量闭环：</strong>将数十个写接口按动作拆成 Multi-Agent 并收敛单 Agent 工具至个位数；统一「预演校验 → 差异确认 → 幂等执行」协议，全链路 trace 接入 LangSmith 沉淀五维回归集，操作耗时降约 40%。",
            "<strong>服务器容器化运维：</strong>负责生产环境各服务的容器化部署、发布与回滚；日常负责日志排查与资源巡检，配合定位接口变慢、消费堆积等问题。"
          ]
        }
      }
    },
    {
      company: "小红书",
      dept: "用户满意中心",
      period: "2025.12 – 2026.05",
      archFlow: [
        "异构报文场景识别",
        "模块化注册中心热插拔",
        "可配置字段过滤",
        "AI 证据双模型标准化",
        "Redis + Apollo 跨端频控"
      ],
      kpis: [
        "175ms → 100ms 通用响应时延",
        "新数据源 0 延迟劣化",
        "释放研发人力 4.5 人日",
        "目标降低客诉 20%",
        "覆盖 99% 跨端重复举报"
      ],
      perspectives: {
        agent: {
          label: "AI Agent & FDE 视角",
          context:
            "主导审核违规详情页（2500+ 行单体）三层解耦与 AI 审查证据协议重构，并参与用户审核体验平台的“BOLD AI”智能客服消息触达与跨端频控系统建设。",
          subprojects: [
            {
              title: "项目一：审核违规详情页架构重构 — 提升可维护性与 AI 证据处理效能",
              bullets: [
                "<strong>重构 AI 证据处理体系：</strong>统一多组上下游协议，将零散审查证据抽象归类为「内容标注」与「ID 请求」两大标准场景，通过元数据保留内容特征、分 Handler 解耦处理 ID，实现可复用场景下 0 代码开发。",
                "<strong>智能场景识别与上下文构建：</strong>解析上游多系统报文，设计配置驱动规则引擎实现多维场景自动识别与精简上下文组装，支持默认降级策略，降低重构接入成本 0.5 人日。",
                "<strong>模块化减负与字段管控：</strong>垂直拆分业务逻辑并定义模块注册中心支持热插拔，释放研发人力 4 人日并显著减轻下游 AI 审查上下文负担；设计可配置字段过滤器支持实时删改，目标降低客诉量 20%。",
                "<strong>性能与稳定性优化：</strong>建立模块独立监控，通过配置化同步/异步策略与熔断降级优化多中台 RPC 调用，消除同步阻塞与 N+1 查询，确保新数据源主链路 0 延迟影响，通用时延由 175ms 降至 100ms。"
              ]
            },
            {
              title: "项目二：用户审核体验平台建设 — 智能客服触达与跨端频控",
              bullets: [
                "<strong>智能客服幂等触达：</strong>监听消息队列处置事件，结合数据库持久化与 Redis 原子计数实现“BOLD AI”智能客服消息幂等下发，支持模板化信函与历史消息查询，快速闭环线上客诉。",
                "<strong>跨端频控与申诉联调：</strong>设计基于 Redis 原子计数与 Apollo 动态配置的频控系统，多维 Key 校验覆盖 99% 跨端重复举报并实现拦截与文案解耦；主导 App 申诉链路与 CDN 及笔记中台 SDK 联调，针对“问一问”新场景设计统一后缀动态分表路由。"
              ]
            }
          ]
        },
        infra: {
          label: "AI Infra 视角",
          context:
            "设计「场景识别 → 模块化处理 → 字段过滤」三层解耦架构主导高并发 RPC 熔断治理与时延优化，并构建分布式跨端频控、幂等事件管道与动态分表路由底座。",
          subprojects: [
            {
              title: "项目一：审核违规详情页架构重构 — RPC 熔断治理与协议标准化",
              bullets: [
                "<strong>高并发 RPC 稳定性与时延治理：</strong>为各业务模块建立独立监控指标，通过配置化同步/异步调度与熔断降级机制治理下游多中台 RPC（笔记中台、用户中心、处置中心），消除同步阻塞与 N+1 查询，新数据源接入主链路 0 延迟劣化，通用响应时延由 175ms 降至 100ms。",
                "<strong>模块化热插拔与 AI 上下文压缩：</strong>垂直拆分 2500+ 行单体逻辑，定义标准接口契约与模块注册中心支持配置化动态编排与热插拔，释放研发人力 4 人日并压缩下游 AI 审查上下文体积。",
                "<strong>规则引擎与标准证据协议：</strong>设计配置驱动规则引擎与默认降级策略（降接入成本 0.5 人日）；收敛异构证据协议为内容标注与 ID 请求两类标准模型，可复用场景 0 代码开发；可配置字段过滤器目标降低客诉 20%。"
              ]
            },
            {
              title: "项目二：用户审核体验平台建设 — 分布式频控、幂等管道与动态路由",
              bullets: [
                "<strong>跨端分布式频控引擎：</strong>基于 Redis 原子计数与 Apollo 热配置设计多维 Key 频控系统，覆盖 99% 跨端重复举报并发场景，实现限流判定内核与提示文案解耦，显著提升审核算力利用率。",
                "<strong>幂等事件管道与动态分表：</strong>结合消息队列、DB 持久化与 Redis 原子计数实现“BOLD AI”客服消息幂等处理；主导 App 申诉与 CDN 签名链路联调；针对“问一问”等新流量设计统一后缀动态分表路由策略保障底层查询性能。"
              ]
            }
          ]
        },
        pm: {
          label: "AI 产品经理视角",
          context:
            "围绕创作者违规申诉与社区举报体验核心触点，参与平台化配置改造、AI 审查证据标准化展示、“BOLD AI”智能客服触达及防滥用频控体验设计。",
          subprojects: [
            {
              title: "项目一：审核违规详情页体验与配置化升级 — 提升实验效率与降低客诉",
              bullets: [
                "<strong>精细化字段管控与客诉治理：</strong>针对不同违规等级与舆情敏感度，设计可配置字段过滤与模板化话术实时调整机制，支撑策略小步快跑实验与透出尺度把控，目标降低因原因不明引发的客诉量 20%。",
                "<strong>统一 AI 审查证据呈现标准：</strong>梳理多团队异构证据格式，抽象归纳为“内容标注”与“ID 关联请求”两大标准场景并保留结构化特征，提升前端违规依据可读性，同类新场景 0 代码配置接入。",
                "<strong>模块化减负与打开速度保障：</strong>推动处置逻辑模块化热插拔（释放研发人力 4 人日）并精简下游 AI 审查冗余上下文；多维规则路由降低新场景接入成本 0.5 人日；协同制定异步降级策略使详情页响应由 175ms 降至 100ms。"
              ]
            },
            {
              title: "项目二：用户审核体验平台建设 — 改善举报反馈闭环与创作者申诉体验",
              bullets: [
                "<strong>“BOLD AI”智能客服触达闭环：</strong>围绕用户举报后进度焦虑痛点，设计处置事件驱动的智能客服消息机制，支持多场景模板化信函、防重打扰（幂等下发）与历史沟通回溯。",
                "<strong>防滥用频控与申诉卡点修复：</strong>设计多维度动态频控覆盖 99% 跨端重复提交，将底层 Apollo 阈值与前端情绪安抚文案解耦；主导 App 申诉与 CDN 跨团队联调解决取证链接过期中断痛点，输出标准规范支撑“问一问”等新场景落地。"
              ]
            }
          ]
        },
        backend: {
          label: "后端与全栈视角",
          context:
            "解决 2500+ 行单体违规详情页高耦合、多数据源混用技术债，设计三层配置化架构提升研发效能，并建设用户审核体验平台跨端频控与智能客服后端链路。",
          subprojects: [
            {
              title: "项目一：审核违规详情页架构重构",
              bullets: [
                "<strong>三层解耦与规则引擎：</strong>设计「场景识别 → 模块化处理 → 字段过滤」架构，解析上游多系统报文自动识别场景并支持默认降级（降成本 0.5 人日）；模块注册中心支持热调整与热插拔，释放研发人力 4 人日。",
                "<strong>RPC 性能优化与 AI 协议重构：</strong>通过配置化同步/异步策略与熔断降级优化多中台 RPC，解决同步阻塞与 N+1 查询，通用时延由 175ms 降至 100ms；统一 AI 证据为内容标注与 ID 请求两类模型实现可复用场景 0 代码开发；字段过滤器目标降客诉 20%。"
              ]
            },
            {
              title: "项目二：用户审核体验平台建设",
              bullets: [
                "<strong>跨端频控与客服消息下发：</strong>基于 Redis 原子计数 + Apollo 动态配置覆盖 99% 跨端重复举报；监听 MQ 处置事件结合 DB 持久化与 Redis 实现“BOLD AI”客服幂等下发与历史查询。",
                "<strong>申诉联调与动态分表：</strong>推动服务端读写逻辑与 CDN 及笔记中台 SDK 对接保障准时上线；针对“问一问”等新举报类型设计统一后缀动态分表路由策略保持高并发查询性能。"
              ]
            }
          ]
        }
      }
    }
  ];

  const PROJECTS = [
    {
      id: "InferMesh",
      name: "InferMesh",
      subtitle: "云原生大模型推理路由与分布式调度平台",
      repo: "https://github.com/TokaiTeio666/InferMesh",
      repoLabel: "TokaiTeio666/InferMesh",
      period: "2026.11 – 2026.12",
      tracks: ["infra"],
      stack: ["Java 21 WebFlux", "vLLM", "Redis Lua", "PostgreSQL", "Python 压测台", "Prometheus / Grafana"],
      kpis: ["TTFT 均值 -68.3%", "P95 -88.1% / 吞吐 +40.4%", "753.7 tok/s 实测", "580 次故障调用 0 报错"],
      desc: "控制面与数据面分离的分布式 LLM Serving 网关与生命周期平台，解决多副本异构负载均衡、过载有界排队、主备流式容错与优雅扩缩容。",
      bullets: [
        "<strong>LLM 感知动态路由（Filter–Score–Pick）：</strong>基于非阻塞 WebFlux 构建 OpenAI 兼容流式网关，实时抓取 vLLM 排队深度、GPU KV Cache 占用率及 TTFT/TPOT，经 EWMA 平滑与陈旧指标惩罚综合打分；异构慢节点压测较 Round Robin 平均 TTFT 降低 68.3%（370.9→117.5ms）、P95 降低 88.1%，吞吐提升 40.4%。",
        "<strong>三级原子并发租约与优先级队列：</strong>单条 Redis Lua 原子获取「Tenant → Model → Worker」三级并发租约（支持 requestId 幂等、自动续租及故障进程内降级）；构建 P0–P3 ZSET 等待队列、老化防饥饿与 CAS 派发器，4 倍过载压测 100% 成功且零租约泄漏。",
        "<strong>多级过载卸荷与流式容错语义：</strong>设计带迟滞窗口 L0–L3 负载裁剪与三态熔断；严格界定 SSE 重试边界——首 Token 前失败透明重试或毫秒级切备模（Qwen2.5-1.5B → 0.5B），流中断下发标准错误帧防重复吐字，主模 100% 故障下 580 次调用 0 报错平滑降级。",
        "<strong>控制面状态调谐与优雅缩容：</strong>基于 PostgreSQL 驱动 DEPLOYING → RUNNING ↔ DEGRADED 双触发调谐；下线先置 DRAINING 等待活跃租约归零零断流摘除，支持按队列与 KV 水位自动扩缩容。",
        "<strong>真实双副本 vLLM 压测校准：</strong>自研开环/闭环 Token 级压测与 6 类混沌故障注入器，在 RTX 4070（WSL2）双副本实测吞吐 753.7 tok/s（TTFT P95 98.7ms），TPOT 统计偏差 &lt; 0.5%；配套 37 单测、68 端到端校验与 13 面板监控。"
      ]
    },
    {
      id: "codepilot-agent",
      name: "codepilot-agent",
      subtitle: "异步软件工程 Coding Agent 平台",
      repo: "https://github.com/TokaiTeio666/codepilot-agent",
      repoLabel: "TokaiTeio666/codepilot-agent",
      period: "2026.10 – 2026.12",
      tracks: ["agent"],
      stack: ["LangGraph", "Open SWE 二开", "GitHub App", "Redis Stream", "Docker 沙箱", "Python"],
      kpis: ["私钥零落盘三层凭据链", "全局 20 槽位 + XAUTOCLAIM", "±3 行容差两阶段原子 Patch", "动态三级模型升级"],
      desc: "基于 LangGraph 与 Open SWE 深度二开的异步研发 Agent 系统，打通 GitHub App 事件接入、Redis Stream 可靠队列、沙箱原子改码、高危审批与自动 PR 闭环。",
      bullets: [
        "<strong>GitHub 凭据收紧与幂等接入：</strong>实现三层内存态凭据链（RS256 短效 JWT → 按目标仓库与最小权限收紧的 Installation Token，私钥零落盘）；Webhook 经 HMAC-SHA256 常量时间验签与 <code>&lt;delivery&gt;:&lt;handler&gt;</code> SET NX EX 幂等占坑后毫秒级入队。",
        "<strong>Redis Stream 削峰与崩溃自愈：</strong>采用消费者组 + ZSET（WATCH + MULTI）严控多副本全局并发槽位（默认 20），结合 XAUTOCLAIM 自动接管崩溃 Worker 悬挂任务；异常按指数退避 + ±20% 抖动重试，3 次耗尽转入死信流。",
        "<strong>两阶段原子补丁工具（apply_patch）：</strong>在容器沙箱内实现 Git Unified Diff 解析器（容忍 ±3 行上下文偏移，阻断 .. 路径穿越与二进制段），采用「全文件预匹配校验 → 批量落盘」两阶段执行，任一 hunk 失配即整批零写入。",
        "<strong>高危命令中断审批（Human-in-the-Loop）：</strong>剥离 env / timeout / xargs / bash -c 等包装层识别 rm、git push --force、git reset --hard 等破坏性指令，调用 LangGraph interrupt() 持久化挂起，人工审批后由 Command(resume) 原地恢复。",
        "<strong>规则驱动动态模型升级：</strong>按任务形态初始路由至 fast / balanced / performance 模型；捕获连续 2 次工具报错或连续 15 步无文件修改时粘性升级至高阶模型，兼顾复杂修复率与 Token 成本。"
      ]
    },
    {
      id: "mylife",
      name: "mylife",
      subtitle: "多租户智能知识库与自动复盘 SaaS",
      repo: "https://github.com/TokaiTeio666/mylife",
      repoLabel: "TokaiTeio666/mylife",
      period: "2026.10 – 2026.11",
      tracks: ["agent", "pm"],
      stack: ["FastAPI", "Next.js 15", "PostgreSQL / pgvector", "FORCE RLS", "Redis / Celery", "TypeScript"],
      kpis: ["三路 RRF(k=60) 混合检索", "G0–G9 十道确定性门禁", "39 张表 FORCE RLS", "306 项测试 / RTO ≤ 4h"],
      desc: "0→1 产品定义与全栈落地的 AI 知识管理 SaaS，提供 Obsidian/Git 增量同步、词法+语义三路混合检索、强引用防幻觉对话与日/月/年结构化复盘。",
      bullets: [
        "<strong>Agent 状态机与可解释防幻觉闭环：</strong>封装 6 类受控工具（Pydantic extra=forbid 阻断越权注入 workspace_id），基于可重放 SSE 驱动「检索中 → 起草中 → 校验中」状态展示；强制执行 [n] 引用闭包校验（无真实原文支撑自动退化拒答），配合 8 类正则防提示词注入。",
        "<strong>三路混合检索与零停机蓝绿切维：</strong>支持 Obsidian ZIP（防路径穿越与压缩炸弹）及 Git 增量同步，双哈希跳过重复向量化；融合 jieba + tsvector、pgvector HNSW 与标题路径做 RRF（k=60）重排；设计 document_chunks_v{dim} 动态蓝绿建表实现在线无感换模与一键回滚。",
        "<strong>LLM 抽取 + G0–G9 确定性兜底门禁：</strong>构建日（7栏）/月（4栏）/年（5栏）复盘引擎，经 G0–G9 十道代码门禁强校验 evidence_id 溯源；未配模型或异常时无缝降级纯确定性面板，支持保留人工批注的双栏合并与 Git PR 交付。",
        "<strong>企业级多租户安全与 SaaS 成本护栏：</strong>全库 39 张业务表及动态向量表强制开启 ENABLE + FORCE RLS 并配套跨租户越权测试矩阵；设计工作区 Token 看板、80% 预警 / 100% 硬停机预算熔断，以及 SHA-256 全量导出 + 30 天写冻结冷静期注销清库。",
        "<strong>评测驱动与质量工程：</strong>独立交付中英双语自适应 Web/PWA 与最小权限后台；沉淀覆盖 12 类真实笔记形态（FX-01~12）的双轨评测集、306 项自动化测试与加密备份恢复演练（RTO ≤ 4h）。"
      ]
    },
    {
      id: "agent-aware",
      name: "agent-aware",
      subtitle: "面向 Agent 长期记忆的 SSD 磁盘向量检索引擎",
      repo: "https://github.com/TokaiTeio666/agent-aware",
      repoLabel: "TokaiTeio666/agent-aware",
      period: "2026.05 – 2026.10",
      tracks: ["infra"],
      stack: ["C++17", "CMake", "Packed Vamana", "PQ ADC", "LSM-Tree / WAL", "io_uring / O_DIRECT"],
      kpis: ["10%~20% 严苛内存预算", "878.5 QPS / 均值 1.14ms", "P99 2.00ms / Recall 0.877", "4读1写 1,175 Read QPS"],
      desc: "全国大学生计算机系统能力大赛（OS 设计赛）作品：针对原始向量 10%~20% 内存约束，从零实现 4KiB 页对齐磁盘图索引、自适应预取与 LSM 动态读写引擎。",
      bullets: [
        "<strong>4KiB 页对齐 Packed Vamana 布局：</strong>离线训练乘积量化（PQ）码本并构建 Vamana 图，按 BFS 拓扑局部性将节点（含全精度向量、邻居 ID 及邻居 PQ 编码，128 维 32 度每节点 648B）紧凑打包进固定 4KiB SSD 页，降低随机 I/O 放大。",
        "<strong>两阶段异构检索与严格内存隔离：</strong>在线 Beam Search 在内存中以 PQ 非对称距离计算（ADC）低开销粗筛，仅对 Top-K 候选从 4KiB 页缓冲池读取全精度向量做 L2 重排；构建与检索进程物理隔离，绝不全量加载底库。",
        "<strong>用户态页缓冲池与自适应拓扑预取：</strong>实现 LRU / 2Q / Graph-Aware 2Q 淘汰及高入度 Hub 热页常驻保护；设计会话级候选页聚类预取器与自适应窗口控制器，并编写离线 CSV Trace 回放脚本对标理论 Oracle。",
        "<strong>LSM 风格组提交动态写与崩溃恢复：</strong>实时增删改经有界 MPSC 队列按 64 条或 1ms 窗口执行 Group Commit，顺序写 WAL（fdatasync）后更新 MemTable 与 64 分片版本索引；后台刷盘 SSTable 与低锁 Compaction，读路径按原子序号合并基线图与增量版本。",
        "<strong>可复现基准与阶段剖析：</strong>封装 pread / O_DIRECT / io_uring 统一异步读接口；100k×128 数据集单线程达 878.5 QPS、平均延迟 1.14ms（P99 2.00ms）、Recall@10 达 0.877；4 读 1 写混合达 1,175 Read QPS，重启跨 5 个 SSTable 完整恢复 1,859 条增量记录。"
      ]
    },
    {
      id: "SemaLink",
      name: "SemaLink",
      subtitle: "面向多设备 AI 协同的隐私分级与语义路由原型",
      repo: "https://github.com/TokaiTeio666/SemaLink",
      repoLabel: "TokaiTeio666/SemaLink",
      period: "2026.07 – 2026.11",
      tracks: ["pm"],
      stack: ["HarmonyOS 双真机", "A2A 跨端协同", "L0–L3 隐私分级", "语义寻址", "评测矩阵"],
      kpis: ["Top-1 寻址 ≥ 85%", "首屏 P95 ≤ 1.5s", "单次流量 ≤ 64KiB", "L1/L2 完成率 ≥ 90%"],
      desc: "围绕鸿蒙生态跨设备 AI 助理“全量传文件耗时长、占带宽且暴露私密原件”痛点，主导产品机制定义、L0–L3 隐私渐进披露规范设计与双真机闭环验证。",
      bullets: [
        "<strong>场景洞察与协同范式重构：</strong>拆解手机、平板、PC 多端资料分散场景，打破传统“盲目广播拷贝整份文件再本地检索”的高摩擦路径，提出「按设备知识画像精准寻址 → 按预算渐进提供片段 → 够用即停」轻量化方案。",
        "<strong>L0–L3 四级隐私授权与渐进披露：</strong>基于最小必要原则划分透出边界——L0 仅同步脱敏领域统计画像，L1 默认仅透出标题与摘要片段，L2 命中段落/表格需设备级授权，L3 原始文件默认关闭且须显式二次确认。",
        "<strong>任务充分性反馈与弱网优化：</strong>设计 64KiB 单次响应预算上限与“单位流量信息增益”优先级排序；接收端实时判定满足度并回传 ENOUGH / NEED_MORE / ABORT 信号动态截断冗余传输。",
        "<strong>北极星指标与异常评测矩阵：</strong>制定 Top-1 寻址准确率 ≥ 85%、首屏 P95 ≤ 1.5s、单任务流量 ≤ 64KiB 与完成率 ≥ 90% 四项核心指标，构建多端证据互补、去重、冲突仲裁及弱网断连模拟评测集。",
        "<strong>设备信任生命周期与真机验证：</strong>定义待确认 / 已信任 / 已拉黑 / 已吊销四态流转、敏感路径自动脱敏与可视化访问日志；在两台 HarmonyOS 真机跑通端到端检索问答闭环。"
      ]
    },
    {
      id: "tick-scheduler",
      name: "tick-scheduler",
      subtitle: "高可用分布式定时任务调度系统",
      repo: "https://github.com/TokaiTeio666/tick-scheduler",
      repoLabel: "TokaiTeio666/tick-scheduler",
      period: "2025.07 – 2025.11",
      tracks: ["backend", "infra"],
      stack: ["Go", "etcd", "PostgreSQL", "Fencing Token", "Argo CD / Kustomize", "Prometheus"],
      kpis: ["5 万到期 1,266 exec/s", "物化 P99 4.96ms / 零重复", "Leader 强杀 1.21s 接管", "4 类混沌演练闭环"],
      desc: "支持 Once/Cron 计划任务的高可用、可观测分布式调度系统，基于 etcd 任期选主与 PostgreSQL Fencing Token 下沉精确防脑裂与超时回收语义。",
      bullets: [
        "<strong>Leader 任期与租约绑定：</strong>基于 etcd Session + Campaign 选主，租约丢失即 cancel 任期 context 使物化/恢复/派发/Watch 四循环同时退出重选，避免双主派发；Worker 以 5s 租约自注册，支持 revision compact 自动重同步。",
        "<strong>执行状态机与 Fencing 防脑裂：</strong>以 partial unique index 约束单活跃 attempt，IDENTITY 保证 fencing token 单调递增，将 at-least-once 不变量下沉数据库；单条 CTE（FOR UPDATE SKIP LOCKED）事务内统一完成超时回收、退避重试与审计。",
        "<strong>四类混沌故障可重复演练：</strong>编写 Scheduler 选主切换、Worker 强杀、etcd Raft Leader 失效、PG Primary 切换故障注入脚本；Leader 被删后 1.21s 新任期接管，旧任务按 deadline 回收并以更大 fencing token 重试成功。",
        "<strong>高性能调度物化基线：</strong>基于 robfig/cron 与 IANA 时区实现物化，本机 5 万条到期任务下 4 个 materializer 达 1,266 executions/s、P99 4.96ms，重复物化为 0，相同 Idempotency-Key 重放幂等。",
        "<strong>GitOps 交付与可观测性：</strong>CI 覆盖单测 / 集成测试 / -race / Kustomize 渲染 / promtool 校验；Argo CD sync-wave + PreSync Hook 保障迁移顺序，暴露自定义 Prometheus 指标与代码化 Grafana 看板。"
      ]
    },
    {
      id: "Sun-life",
      name: "Sun-life",
      subtitle: "本地生活点评与高并发秒杀平台",
      repo: "https://github.com/TokaiTeio666/sun_life",
      repoLabel: "TokaiTeio666/sun_life",
      period: "2025.05 – 2025.08",
      tracks: ["backend"],
      stack: ["Go", "Next.js", "TypeScript", "Redis Lua / BitMap", "Kafka", "PostgreSQL", "Docker"],
      kpis: ["详情 10,494 QPS (P99 77ms)", "PG 回源 250,550 → 7 次", "秒杀 ~10,000 QPS 零超卖", "点赞内存 8.2MB → 16KB"],
      desc: "全栈本地生活平台（Next.js + Go），覆盖商户检索、优惠券秒杀、探店笔记与推拉结合关注流，深度落地多级缓存治理、Kafka 异步削峰与过载保护。",
      bullets: [
        "<strong>多级缓存与自研 BitMap 布隆过滤器：</strong>按「布隆过滤器 → 本地 LRU → Redis → PG」分级读取；自研双哈希 7 函数 BitMap 布隆过滤器（100 万容量、1% 误判），7 次 GETBIT 合并为单条 BITFIELD 使往返由 8 降至 2 次，10 万不存在 ID 全部拦截；200 并发 QPS 提升至 10,494（P99 77ms），PG 查询由 250,550 次降至 7 次。",
        "<strong>Lua + Kafka 异步秒杀链路：</strong>活动校验、一人一单与扣库存收敛为单 Lua 原子执行后发 Kafka 即返回；消费端按 userId 固定分区批量聚合落库（2,000 单仅 83 次 UPDATE），失败重试转死信并用回滚 Lua 补偿；1000 并发达 ~10,000 QPS、P99 117ms，零超卖零重复。",
        "<strong>分布式锁演进与过载保护：</strong>复现主从切换锁失效并以「Redis 可重入看门狗锁 + DB 唯一索引」双层兜底；DB 回源增加并发闸与 800ms 超时快速返回 503 + Retry-After，保护后 P99 由 3.2s 降至 103ms。",
        "<strong>推拉结合 Feed 流与紧凑数据结构：</strong>普通作者异步分批推收件箱、大 V 读侧合并发件箱，请求内 Redis 命令由 2×粉丝数降为 2；lastId + 同时间戳计数修复滚动分页漏读；点赞改 BitMap 内存由 8.2MB 降至 16KB，HyperLogLog 统计 5 万 UV 误差约 0.5%。",
        "<strong>全栈容器化与容量基线工程：</strong>Next.js + TypeScript 交付完整 Web 端并由 Nginx 同源反代多副本网关；接入 Prometheus + Grafana，沉淀 JMeter 容量拐点脚本并用 pprof 定位热点。"
      ]
    }
  ];

  const SKILLS_DATA = [
    {
      tracks: ["all", "agent", "pm"],
      title: "LLM、Multi-Agent 编排与评测门禁",
      body: "熟悉 <strong>LangGraph / LangChain</strong> 状态机建模与单/多 Agent 职责拆分；具备生产级 <strong>Human-in-the-Loop 中断恢复</strong>、工具级权限收敛、容器沙箱原子 Patch、动态模型路由降本，以及 <strong>LangSmith</strong> 全链路追踪与五维 Bad Case 黄金回归门禁落地经验。"
    },
    {
      tracks: ["all", "agent", "infra", "pm"],
      title: "混合检索 RAG 与磁盘向量存储引擎",
      body: "掌握双哈希增量索引、<strong>jieba + tsvector + pgvector（HNSW）</strong>三路混合检索与 RRF 重排、在线蓝绿无感切维、<code>[n]</code> 引用闭包防幻觉与 <strong>G0–G9 确定性规则兜底</strong>；深入掌握 <strong>4KiB Packed Vamana、PQ ADC 量化粗筛</strong>与用户态页缓冲预取。"
    },
    {
      tracks: ["all", "infra"],
      title: "LLM 推理基础设施与系统级编程",
      body: "熟悉 <strong>vLLM</strong> 核心运行指标（KV Cache 水位、等待队列、TTFT/TPOT 拆解）与响应式 AI 网关（分级 Lua 并发租约、P0–P3 排队、SSE 流式熔断容错、DRAINING 优雅缩容）；掌握现代 <strong>C++17</strong>、<strong>WAL 组提交、LSM-Tree</strong> 与 Linux <code>O_DIRECT / io_uring</code>。"
    },
    {
      tracks: ["all", "agent", "backend", "infra"],
      title: "后端微服务与分布式高可用协调",
      body: "熟练使用 <strong>Go</strong>（Gin、pgx、goroutine/errgroup、GMP 调度、pprof）、<strong>Python</strong>（FastAPI、异步 SQLAlchemy 2、Celery）与 <strong>Java 21</strong>（Spring Boot / WebFlux、JUC）；熟悉 <strong>etcd 租约选主、gRPC / Protobuf、Fencing Token</strong> 防脑裂与可重放 SSE。"
    },
    {
      tracks: ["all", "backend", "infra", "agent"],
      title: "数据库、多级缓存与可靠消息中间件",
      body: "熟悉 <strong>PostgreSQL</strong>（FORCE RLS 多租户行级安全、MVCC、部分索引与 EXPLAIN 调优）、<strong>Redis</strong>（Lua 原子脚本、Stream 消费组、ZSET 调度队列、BitMap 布隆过滤器与缓存防穿透/击穿/雪崩）及 <strong>Kafka</strong> 幂等投递、手动 offset 与死信治理。"
    },
    {
      tracks: ["all", "pm", "agent", "backend"],
      title: "AI 产品设计、全栈交付（FDE）与云原生运维",
      body: "熟练运用 <strong>TypeScript、React、Next.js 15、TailwindCSS、shadcn/ui</strong> 及 <strong>Claude Code / Codex</strong> 等 AI Harness，具备从一线业务跟访、PRD 撰写、双轨 Eval 到 <strong>Docker / Kubernetes / Kustomize / Argo CD / Prometheus + Grafana</strong> 交付压测的完整闭环能力。"
    }
  ];

  // Obfuscated contact codes (+3 offset) so static crawlers do not harvest plain email/phone
  const EMAIL_CODES = [111,108,100,113,106,111,100,113,106,107,100,114,116,116,67,52,57,54,49,102,114,112];
  const PHONE_CODES = [52,54,59,53,57,53,58,53,52,58,52];
  const decodeChars = (arr) => arr.map((c) => String.fromCharCode(c - 3)).join("");

  let currentTrack = "all";
  let projectFilterMode = "all"; // 'all' | 'core'
  let phoneRevealed = false;
  let modalOpen = false;
  let modalSlug = "agent";
  let modalZoom = 100;
  let toastTimer = null;

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    } catch (_) {
      showToast(text);
    }
  }

  function pdfHref(fileName) {
    return "./" + encodeURIComponent(fileName);
  }

  /* --------------------------------------------------------------------------
     Theme Management (Sunlit Coast vs Midnight Ocean)
     -------------------------------------------------------------------------- */
  function getEffectiveTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateThemeButton() {
    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;
    const isDark = getEffectiveTheme() === "dark";
    btn.innerHTML = isDark
      ? `<svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg><span class="btn-label-desktop">晴空海岸</span>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg><span class="btn-label-desktop">深海暮色</span>`;
    btn.setAttribute("aria-label", isDark ? "切换为晴空海岸浅色主题" : "切换为深海暮色深色主题");
  }

  function toggleTheme() {
    const next = getEffectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("llh-coastal-theme", next);
    } catch (_) {}
    updateThemeButton();
    showToast(next === "light" ? "☀️ 已切换至「晴空海岸」模式" : "🌊 已切换至「深海暮色」模式");
  }

  /* --------------------------------------------------------------------------
     Render Functions
     -------------------------------------------------------------------------- */
  function renderHeroAndQuickResumes() {
    const cfg = TRACK_HERO[currentTrack] || TRACK_HERO.all;
    const bannerEl = document.getElementById("heroRoleBanner");
    const summaryEl = document.getElementById("heroSummary");
    const metricsEl = document.getElementById("heroMetrics");
    const primaryCta = document.getElementById("headerResumeBtn");

    if (bannerEl) bannerEl.textContent = cfg.roleBanner;
    if (summaryEl) summaryEl.textContent = cfg.summary;

    if (metricsEl) {
      metricsEl.innerHTML = cfg.metrics
        .map(
          (m) => `
          <div class="metric-tile">
            <div class="metric-value">${m.value}</div>
            <div class="metric-label">${m.label}</div>
          </div>`
        )
        .join("");
    }

    if (primaryCta) {
      const targetResume = RESUMES.find((r) => r.slug === cfg.defaultResume) || RESUMES[0];
      primaryCta.onclick = () => openResumeModal(targetResume.slug);
      const span = primaryCta.querySelector("span");
      if (span) {
        const isMobile = window.innerWidth <= 640;
        span.textContent = isMobile
          ? "预览简历"
          : currentTrack === "all"
            ? "在线预览简历"
            : `预览 ${targetResume.shortTitle} 简历`;
      }
    }

    // Quick Resume Selector inside Hero Right Card
    const qrContainer = document.getElementById("quickResumeList");
    if (qrContainer) {
      qrContainer.innerHTML = RESUMES.map((r) => {
        const isActive = currentTrack === r.slug;
        return `
          <div class="quick-resume-item ${isActive ? "is-active" : ""}">
            <div class="qr-info" data-select-track="${r.slug}" title="切换页面至 ${r.shortTitle} 视角">
              <div class="qr-name">
                <span>${r.shortTitle}</span>
                ${isActive ? '<span style="font-size:11px;color:var(--accent);">● 当前视角</span>' : ""}
              </div>
              <div class="qr-sub">${r.roleSubtitle}</div>
            </div>
            <div class="qr-actions">
              <button type="button" class="qr-btn qr-btn-primary" data-preview-resume="${r.slug}">预览</button>
              <a class="qr-btn" href="${pdfHref(r.fileName)}" download="${r.fileName}">PDF</a>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  function renderResumeCards() {
    const grid = document.getElementById("resumeHubGrid");
    if (!grid) return;

    grid.innerHTML = RESUMES.map((r) => {
      const isHighlighted = currentTrack === r.slug;
      return `
        <article class="resume-card ${isHighlighted ? "is-highlighted" : ""}">
          <div class="resume-thumb-box" data-preview-resume="${r.slug}" role="button" tabindex="0" aria-label="在线预览 ${r.cardTitle} 简历">
            <div class="resume-thumb-paper">
              <img src="./assets/previews/${r.slug}-thumb.webp" alt="${r.cardTitle} 简历第一页缩略图" loading="lazy" width="540" height="764" />
            </div>
            <div class="resume-thumb-overlay">
              <span class="overlay-pill">点击高清双页预览</span>
            </div>
          </div>
          <div class="resume-card-body">
            <div class="resume-card-meta">
              <span class="resume-badge">${r.pages} 页定制版</span>
              <span class="resume-date">${r.updated}</span>
            </div>
            <h3 class="resume-card-title">${r.cardTitle}</h3>
            <p class="resume-card-focus">${r.focus}</p>
            <div class="resume-card-actions">
              <button type="button" class="btn-primary" data-preview-resume="${r.slug}">在线阅读</button>
              <a class="btn-secondary" href="${pdfHref(r.fileName)}" download="${r.fileName}">下载 PDF</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderInternships() {
    const list = document.getElementById("internshipList");
    if (!list) return;

    const lensKey = currentTrack === "all" ? "agent" : currentTrack;

    list.innerHTML = INTERNSHIPS.map((item) => {
      const p = item.perspectives[lensKey] || item.perspectives.agent;
      const archHtml = item.archFlow
        .map(
          (step, idx) =>
            `<span class="arch-step">${step}</span>${
              idx < item.archFlow.length - 1 ? '<span class="arch-arrow">→</span>' : ""
            }`
        )
        .join("");

      const kpiHtml = item.kpis.map((k) => `<span class="kpi-pill">${k}</span>`).join("");

      let bodyHtml = "";
      if (p.subprojects) {
        bodyHtml = p.subprojects
          .map(
            (sp) => `
            <div class="exp-subproject">
              <h4 class="exp-subproject-title">${sp.title}</h4>
              <ul class="bullet-list">
                ${sp.bullets.map((b) => `<li>${b}</li>`).join("")}
              </ul>
            </div>`
          )
          .join("");
      } else {
        bodyHtml = `
          <ul class="bullet-list">
            ${p.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>`;
      }

      return `
        <article class="exp-card">
          <div class="exp-header">
            <div class="exp-company-row">
              <span class="exp-company">${item.company}</span>
              <span class="exp-dept">${item.dept}</span>
              ${
                currentTrack !== "all"
                  ? `<span class="exp-track-pill">☀ ${p.label}</span>`
                  : ""
              }
            </div>
            <span class="exp-period">${item.period}</span>
          </div>
          <p class="exp-context">${p.context}</p>
          <div class="arch-flow">
            <span class="arch-flow-label">核心机制链路：</span>
            ${archHtml}
          </div>
          <div class="kpi-pills">${kpiHtml}</div>
          ${bodyHtml}
        </article>
      `;
    }).join("");
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const activeResume = RESUMES.find((r) => r.slug === currentTrack);
    const coreSet = new Set(activeResume ? activeResume.coreProjects : []);

    // Sort: core projects for currentTrack come first
    const ordered = [...PROJECTS].sort((a, b) => {
      const aCore = coreSet.has(a.id) ? 1 : 0;
      const bCore = coreSet.has(b.id) ? 1 : 0;
      return bCore - aCore;
    });

    const filtered =
      projectFilterMode === "core" && currentTrack !== "all"
        ? ordered.filter((p) => coreSet.has(p.id) || p.tracks.includes(currentTrack))
        : ordered;

    grid.innerHTML = filtered
      .map((proj) => {
        const isCore = coreSet.has(proj.id);
        const visibleCount = 3;
        const hasExtra = proj.bullets.length > visibleCount;

        const bulletsHtml = proj.bullets
          .map((b, idx) => {
            const extraAttr = idx >= visibleCount ? 'class="is-extra-bullet" hidden' : "";
            return `<li ${extraAttr}>${b}</li>`;
          })
          .join("");

        return `
          <article class="project-card ${isCore ? "is-core-track" : ""}" data-project-card="${proj.id}">
            <div class="project-top">
              <div class="project-title-group">
                <h3 class="project-name">${proj.name}</h3>
                ${isCore ? '<span class="core-badge">☀ 当前方向核心项目</span>' : ""}
              </div>
              <a class="project-repo-link" href="${proj.repo}" target="_blank" rel="noopener noreferrer" title="在 GitHub 查看 ${proj.repoLabel}">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                <span>GitHub ↗</span>
              </a>
            </div>
            <div class="project-subtitle-row">
              <span class="project-subtitle">${proj.subtitle}</span>
              <span class="project-period">${proj.period}</span>
            </div>
            <p class="project-desc">${proj.desc}</p>
            <div class="kpi-pills">
              ${proj.kpis.map((k) => `<span class="kpi-pill">${k}</span>`).join("")}
            </div>
            <div class="stack-row">
              ${proj.stack.map((s) => `<span class="stack-tag">${s}</span>`).join("")}
            </div>
            <ul class="project-bullets">
              ${bulletsHtml}
            </ul>
            ${
              hasExtra
                ? `<button type="button" class="expand-btn" data-expand-project="${proj.id}" aria-expanded="false">
                    展开全部 ${proj.bullets.length} 条架构与实测细节 ▾
                   </button>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    const ordered = [...SKILLS_DATA].sort((a, b) => {
      const aHit = a.tracks.includes(currentTrack) ? 1 : 0;
      const bHit = b.tracks.includes(currentTrack) ? 1 : 0;
      return bHit - aHit;
    });

    grid.innerHTML = ordered
      .map(
        (s) => `
        <div class="skill-card">
          <h3 class="skill-cat"><span class="skill-dot"></span>${s.title}</h3>
          <p class="skill-body">${s.body}</p>
        </div>`
      )
      .join("");
  }

  function renderAll() {
    // Update Track Tabs aria-selected
    document.querySelectorAll("[data-track-btn]").forEach((btn) => {
      const t = btn.getAttribute("data-track-btn");
      btn.setAttribute("aria-selected", t === currentTrack ? "true" : "false");
    });

    // Update project filter button visibility/state
    const coreFilterBtn = document.getElementById("filterCoreProjectsBtn");
    const allFilterBtn = document.getElementById("filterAllProjectsBtn");
    if (coreFilterBtn && allFilterBtn) {
      if (currentTrack === "all") {
        projectFilterMode = "all";
        coreFilterBtn.hidden = true;
      } else {
        coreFilterBtn.hidden = false;
      }
      allFilterBtn.classList.toggle("is-active", projectFilterMode === "all");
      coreFilterBtn.classList.toggle("is-active", projectFilterMode === "core");
    }

    renderHeroAndQuickResumes();
    renderResumeCards();
    renderInternships();
    renderProjects();
    renderSkills();
  }

  /* --------------------------------------------------------------------------
     Track Switching & URL Deep Link
     -------------------------------------------------------------------------- */
  function setTrack(track, updateHash = true) {
    const valid = ["all", "agent", "infra", "pm", "backend"];
    currentTrack = valid.includes(track) ? track : "all";
    renderAll();

    if (updateHash) {
      const hash = currentTrack === "all" ? "#all" : `#${currentTrack}`;
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", hash);
      }
    }
  }

  function initTrackFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const qTrack = params.get("track");
    const hashTrack = (window.location.hash || "").replace(/^#/, "").trim();
    const valid = ["all", "agent", "infra", "pm", "backend"];

    if (qTrack && valid.includes(qTrack)) {
      setTrack(qTrack, false);
    } else if (hashTrack && valid.includes(hashTrack)) {
      setTrack(hashTrack, false);
    } else {
      setTrack("all", false);
      if (hashTrack && ["resumes", "internships", "projects", "skills", "education"].includes(hashTrack)) {
        requestAnimationFrame(() => {
          document.getElementById(hashTrack)?.scrollIntoView({ behavior: "auto" });
        });
      }
    }
  }

  /* --------------------------------------------------------------------------
     Contact Chips Initialization
     -------------------------------------------------------------------------- */
  function initContacts() {
    const email = decodeChars(EMAIL_CODES);
    const phone = decodeChars(PHONE_CODES);
    const maskedPhone = phone.slice(0, 3) + " **** " + phone.slice(7);
    const formattedPhone = phone.slice(0, 3) + "-" + phone.slice(3, 7) + "-" + phone.slice(7);

    const emailChip = document.getElementById("emailChip");
    const emailTextEl = document.getElementById("emailChipText");
    if (emailTextEl) emailTextEl.textContent = email;
    if (emailChip) {
      emailChip.addEventListener("click", (e) => {
        e.preventDefault();
        copyText(email, `✉️ 已复制邮箱：${email}`);
      });
    }

    const phoneChip = document.getElementById("phoneChip");
    const phoneTextEl = document.getElementById("phoneChipText");
    const phoneHintEl = document.getElementById("phoneChipHint");
    if (phoneTextEl) phoneTextEl.textContent = maskedPhone;
    if (phoneChip) {
      phoneChip.addEventListener("click", () => {
        phoneRevealed = true;
        if (phoneTextEl) phoneTextEl.textContent = formattedPhone;
        if (phoneHintEl) phoneHintEl.textContent = "已复制";
        copyText(phone, `📱 已显示并复制电话：${formattedPhone}`);
      });
    }

    const footerEmail = document.getElementById("footerEmailLink");
    if (footerEmail) {
      footerEmail.href = "mailto:" + email;
      footerEmail.textContent = email;
    }
  }

  /* --------------------------------------------------------------------------
     Dual-Page Retina Resume Modal
     -------------------------------------------------------------------------- */
  function renderModalContent() {
    const r = RESUMES.find((item) => item.slug === modalSlug) || RESUMES[0];
    const tabsEl = document.getElementById("modalResumeTabs");
    const viewportEl = document.getElementById("modalViewport");
    const openPdfBtn = document.getElementById("modalOpenPdfBtn");
    const dlPdfBtn = document.getElementById("modalDownloadPdfBtn");
    const zoomLabel = document.getElementById("modalZoomLabel");

    if (tabsEl) {
      tabsEl.innerHTML = RESUMES.map(
        (item) => `
          <button type="button" class="modal-tab ${item.slug === r.slug ? "is-active" : ""}" data-modal-tab="${item.slug}">
            ${item.shortTitle}
          </button>`
      ).join("");
    }

    if (openPdfBtn) {
      openPdfBtn.href = pdfHref(r.fileName);
    }
    if (dlPdfBtn) {
      dlPdfBtn.href = pdfHref(r.fileName);
      dlPdfBtn.setAttribute("download", r.fileName);
    }
    if (zoomLabel) {
      zoomLabel.textContent = `${modalZoom}%`;
    }

    const baseWidth = Math.round((860 * modalZoom) / 100);
    if (viewportEl) {
      viewportEl.innerHTML = `
        <div class="resume-page-sheet" style="width: min(${baseWidth}px, 100%)">
          <img src="./assets/previews/${r.slug}-p1.webp" alt="${r.cardTitle} 第 1 页" width="1428" height="2021" />
        </div>
        <div class="page-indicator">第 1 / 2 页 · ${r.fileName}</div>
        <div class="resume-page-sheet" style="width: min(${baseWidth}px, 100%)">
          <img src="./assets/previews/${r.slug}-p2.webp" alt="${r.cardTitle} 第 2 页" width="1428" height="2021" />
        </div>
        <div class="page-indicator">第 2 / 2 页 · 可直接点击右上角下载原版 PDF</div>
      `;
      viewportEl.scrollTop = 0;
    }
  }

  function applyModalZoom() {
    const baseWidth = Math.round((860 * modalZoom) / 100);
    const zoomLabel = document.getElementById("modalZoomLabel");
    if (zoomLabel) zoomLabel.textContent = `${modalZoom}%`;
    document.querySelectorAll("#modalViewport .resume-page-sheet").forEach((sheet) => {
      sheet.style.width = `min(${baseWidth}px, 100%)`;
    });
  }

  function openResumeModal(slug) {
    modalSlug = slug || "agent";
    modalOpen = true;
    renderModalContent();
    const modal = document.getElementById("resumeModal");
    if (modal) {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    }
    document.body.style.overflow = "hidden";
  }

  function closeResumeModal() {
    modalOpen = false;
    const modal = document.getElementById("resumeModal");
    if (modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
     Global Event Delegation
     -------------------------------------------------------------------------- */
  function bindEvents() {
    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);

    document.getElementById("copyShareLinkBtn")?.addEventListener("click", () => {
      const base = window.location.href.split("#")[0].split("?")[0];
      const suffix = currentTrack === "all" ? "" : `#${currentTrack}`;
      const shareUrl = base + suffix;
      const label =
        currentTrack === "all"
          ? "已复制主页链接"
          : `已复制「${RESUMES.find((r) => r.slug === currentTrack)?.shortTitle || currentTrack}」专属视角链接`;
      copyText(shareUrl, `🔗 ${label}`);
    });

    document.getElementById("filterAllProjectsBtn")?.addEventListener("click", () => {
      projectFilterMode = "all";
      renderAll();
    });

    document.getElementById("filterCoreProjectsBtn")?.addEventListener("click", () => {
      projectFilterMode = "core";
      renderAll();
    });

    document.getElementById("modalCloseBtn")?.addEventListener("click", closeResumeModal);

    document.getElementById("zoomOutBtn")?.addEventListener("click", () => {
      modalZoom = Math.max(75, modalZoom - 15);
      applyModalZoom();
    });

    document.getElementById("zoomInBtn")?.addEventListener("click", () => {
      modalZoom = Math.min(145, modalZoom + 15);
      applyModalZoom();
    });

    // Delegated clicks
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const trackBtn = target.closest("[data-track-btn]");
      if (trackBtn) {
        const t = trackBtn.getAttribute("data-track-btn");
        if (t) setTrack(t, true);
        return;
      }

      const selectTrack = target.closest("[data-select-track]");
      if (selectTrack) {
        const t = selectTrack.getAttribute("data-select-track");
        if (t) {
          setTrack(t, true);
          showToast(`已切换至「${RESUMES.find((r) => r.slug === t)?.shortTitle || t}」岗位视角`);
        }
        return;
      }

      const previewTrigger = target.closest("[data-preview-resume]");
      if (previewTrigger) {
        const slug = previewTrigger.getAttribute("data-preview-resume");
        if (slug) openResumeModal(slug);
        return;
      }

      const modalTab = target.closest("[data-modal-tab]");
      if (modalTab) {
        const slug = modalTab.getAttribute("data-modal-tab");
        if (slug && slug !== modalSlug) {
          modalSlug = slug;
          renderModalContent();
        }
        return;
      }

      const expandBtn = target.closest("[data-expand-project]");
      if (expandBtn) {
        const projId = expandBtn.getAttribute("data-expand-project");
        const card = document.querySelector(`[data-project-card="${projId}"]`);
        if (card) {
          const isExpanded = expandBtn.getAttribute("aria-expanded") === "true";
          card.querySelectorAll(".is-extra-bullet").forEach((li) => {
            if (isExpanded) {
              li.setAttribute("hidden", "");
            } else {
              li.removeAttribute("hidden");
            }
          });
          expandBtn.setAttribute("aria-expanded", isExpanded ? "false" : "true");
          const total = card.querySelectorAll(".project-bullets li").length;
          expandBtn.textContent = isExpanded
            ? `展开全部 ${total} 条架构与实测细节 ▾`
            : "收起部分细节 ▴";
        }
        return;
      }

      // Click outside resume sheets in modal viewport closes modal
      if (modalOpen && target.id === "modalViewport") {
        closeResumeModal();
      }
    });

    // Keyboard accessibility
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalOpen) {
        closeResumeModal();
        return;
      }
      if (modalOpen && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        const idx = RESUMES.findIndex((r) => r.slug === modalSlug);
        if (idx !== -1) {
          const nextIdx =
            e.key === "ArrowRight"
              ? (idx + 1) % RESUMES.length
              : (idx - 1 + RESUMES.length) % RESUMES.length;
          modalSlug = RESUMES[nextIdx].slug;
          renderModalContent();
        }
      }
      if ((e.key === "Enter" || e.key === " ") && document.activeElement?.hasAttribute("data-preview-resume")) {
        e.preventDefault();
        const slug = document.activeElement.getAttribute("data-preview-resume");
        if (slug) openResumeModal(slug);
      }
    });

    window.addEventListener("hashchange", () => {
      const hashTrack = (window.location.hash || "").replace(/^#/, "").trim();
      if (["all", "agent", "infra", "pm", "backend"].includes(hashTrack) && hashTrack !== currentTrack) {
        setTrack(hashTrack, false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    updateThemeButton();
    initContacts();
    initTrackFromUrl();
    bindEvents();
  });
})();
