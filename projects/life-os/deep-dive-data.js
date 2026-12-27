'use strict';

window.CASE_STUDY_CONFIG = {
  initialScenario: 'finance',
  initialNode: 'governance_hub',
  initialTable: 'sharding',
  modelMode: 'snippet',
  inspectorLabels: {
    plain: { en: 'Plain-English Role', zh: '白话定位：为什么需要这一层？' },
    deep:  { en: 'Architecture & Governance Design', zh: '架构与规范设计' }
  },
  sampleTitle: {
    en: 'Contract Pattern',
    zh: '规范契约示意'
  },
  traceDefaultNode: {
    all:   'governance_hub',
    amber: 'family_data',
    teal:  'private_data',
    blue:  'governance_hub'
  },
  baData: {
    finance: {
      before: {
        pill: { en: 'Off-the-Shelf SaaS', zh: '现成商业软件' },
        time: { en: 'Fragmented & Locked', zh: '数据割裂且被锁定' },
        steps: {
          en: [
            'Most consumer finance apps assume one user, one currency, and simple cash/card accounts.',
            '7 real account types (multi-currency cards, investments, annuities, equity) require ugly manual workarounds.',
            'Exporting full transaction history is paywalled or stripped of structure.',
            'Concurrent mobile entries across family members overwrite or duplicate records.'
          ],
          zh: [
            '市面记账软件默认单人、单币种、简单现金卡类账户。',
            '7 类真实资产（多币种银行卡、投资、年金、股权激励）折算净资产只能靠手工拼表。',
            '想完整导出自己的历史流水，要么收费要么格式残缺。',
            '家庭成员在手机端并发记账时，极易产生冲突或重复录入。'
          ]
        },
        verdict: { en: 'Result: The tool dictates how you live — and holds your history hostage.', zh: '结果：软件反过来绑架生活习惯，历史数据受制于人。' }
      },
      after: {
        pill: { en: 'Family Suite · Finance', zh: 'Family Suite · Finance' },
        time: { en: 'Schema v2 & Owned', zh: 'Schema v2 与数据自持' },
        steps: {
          en: [
            'Models real household accounts, daily FX valuation, and 3 role-tiered family accounts (parent / child) with Finance restricted to parents.',
            'Append-only member-sharded JSONL files prevent mobile write collisions.',
            'Automated build pipeline compiles shards into SQLite Schema v2 using integer minor-unit currency storage and strict foreign-key checks.',
            'One-click export of standard .sqlite, CSV, or JSON snapshots anytime.'
          ],
          zh: [
            '完全贴合真实家庭账户与汇率估值，支持 3 账号权限分级（parent / child，财务模块仅限家长访问）。',
            '按成员与月份隔离的 JSONL 分片日志，手机端并发记账永不撞车。',
            '自动化构建流自动编译为 SQLite Schema v2（整数最小货币单位存储 + 外键完整性校验）。',
            '随时一键导出标准 .sqlite、CSV 或完整 JSON 快照，零锁定。'
          ]
        },
        verdict: { en: 'Result: Banking-grade precision, owned forever.', zh: '结果：银行级数据精度 + 底层数据永久自持。' }
      }
    },
    orbit: {
      before: {
        pill: { en: 'Scattered Apps & Notes', zh: '分散的软件与聊天记录' },
        time: { en: 'Lost in Silos', zh: '记录散落各处' },
        steps: {
          en: [
            'Child vaccines, height/weight, medical visits, and dual-city schooling notes sit in chats or vendor clouds.',
            'Household restocking, tasks, wishlists, and everyday phone contacts live in disconnected apps or inside sensitive ID folders.',
            'Sensitive family documents and IDs sit on third-party clouds without client-side field encryption.'
          ],
          zh: [
            '孩子的疫苗、体格记录、就医档案和双城升学节点散落在聊天记录和不同 App 里。',
            '库存补货、待办任务、心愿单和常用联系人各自为政，查电话还得翻进证件文件夹。',
            '涉及家庭证件与孩子的敏感档案，被迫明文托管在第三方商业服务器上。'
          ]
        },
        verdict: { en: 'Result: High mental load and fragmented household governance.', zh: '结果：日常心智负担重，家庭数据缺乏统一治理。' }
      },
      after: {
        pill: { en: 'Family Suite (9 Equal Modules)', zh: 'Family Suite（9 大平权模块）' },
        time: { en: 'Unified Single PWA', zh: '统一单 PWA 套件' },
        steps: {
          en: [
            '9 equal-status modules (Finance, Storage, Weather, Tasks, Wishlist, Journal, Vault, Contact, Health) run inside one root PWA on an isolated family subdomain — with Contact split cleanly from Vault and low-frequency planning folded into Tasks as a self-contained HTML attachment.',
            '3-account RBAC: parent accounts manage all modules; child account has scoped access (read-only Weather, add-only Wishlist, self-scoped Journal; Finance/Vault/Contact parent-only).',
            'Vault and Contact sensitive fields use client-side HKDF + AES-GCM-256 authenticated encryption and stay masked by default.',
            'A single scoped PAT connects strictly to the family data repo — never touching personal data repos.'
          ],
          zh: [
            '9 大平权模块（Finance、Storage、Weather、Tasks、Wishlist、Journal、Vault、Contact、Health）收敛于独立家庭子域单 PWA；其中 Contact 从 Vault 零迁移拆出，低频规划降维归并至 Tasks 下的自包含 HTML 附件。',
            '3 账号权限分级：家长管理全局，孩子账号按域收口权限（如财务、Vault 与 Contact 仅限家长访问）。',
            'Vault 与 Contact 敏感字段采用浏览器端 HKDF + AES-GCM-256 认证加密，默认脱敏展示。',
            '统一家庭令牌严格限定仅读写家庭数据仓，绝不触碰个人数据仓库。'
          ]
        },
        verdict: { en: 'Result: One cohesive 9-module suite replaces a dozen fragmented apps.', zh: '结果：一套 9 模块协同套件替代十余个零散 App，稳固且省心。' }
      }
    },
    career: {
      before: {
        pill: { en: 'Ad-Hoc Docs & Feeds', zh: '零散文档与算法信息流' },
        time: { en: 'Repetitive & Noisy', zh: '重复劳动且噪音大' },
        steps: {
          en: [
            'Every job application triggers manual copy-pasting across Word docs, risking inconsistent dates or metrics — or accidentally editing your baseline CV.',
            'Logins, email aliases, and personal memories sit scattered across spreadsheets and plain folders.',
            'Daily news feeds flood you with algorithmic noise instead of the focused topics you actually track.'
          ],
          zh: [
            '每次针对不同岗位改简历都要复制粘贴多份文档，极易版本混乱，甚至顺手改乱职业底稿。',
            '个人注册过的账号、域名邮箱和过往记忆散落在各类表格与文件夹里。',
            '日常资讯软件被算法噪音淹没，真正关心的本地与行业动态反而漏掉。'
          ]
        },
        verdict: { en: 'Result: Constant context-switching and scattered personal records.', zh: '结果：上下文反复丢失，个人数据支离破碎。' }
      },
      after: {
        pill: { en: 'Private Suite (6 Modules)', zh: 'Private Suite（6 大生产模块）' },
        time: { en: 'Zero-RSA Direct SSOT', zh: '零 RSA 直连事实源' },
        steps: {
          en: [
            'Runs on a dedicated private subdomain with zero RSA overhead: public shell holds only client-side AES-GCM encrypted credentials; once unlocked, browser reads/writes the private data repo directly via scoped PAT.',
            'Splits Resume (zero-AI plain-text career SSOT maintenance) from Career (JD-tailored bilingual CVs, Snippets, and interview prep), alongside Accounts and Memory.',
            'Newspaper generates noise-free daily briefings automatically with zero external LLM API cost, alongside Sandbox (interactive world-building workspace) to form all 6 production modules.'
          ],
          zh: [
            '部署于独立个人子域，彻底取消 RSA 信封加密：公开壳仓只存客户端 AES-GCM 加密凭据，解锁后浏览器凭最小权限令牌直连读写私有数据仓库。',
            '将零 AI 依赖的职业事实源维护（Resume）与求职工作台（Career，含 Snippets 与双语简历输出）拆开，并与 Accounts、Memory 共同沉淀个人事实。',
            'Newspaper 通过自动化构建流零外部 LLM API 成本生成每日简报，并与同源 Sandbox 沙盒工作台共同构成 6 大生产模块。'
          ]
        },
        verdict: { en: 'Result: Verified, low-maintenance personal infrastructure with zero API overhead.', zh: '结果：高信噪比、低维护且零 API 成本的个人基础设施。' }
      }
    }
  },
  traceInfo: {
    all: {
      cls: '',
      en: 'Complete 7-Repo Ecosystem: Unified Cross-Model Meta-Workspace (Blue) governs standards & AI context; Family Data Repo (Amber) and Personal Data Repo + Encrypted Cold Backup (Teal) stay physically isolated and connect directly to their independent suite domains.',
      zh: '7 仓对称全景：顶层跨模型元工作区（蓝色）管住标准与 AI 边界；中下层家庭域（琥珀色）与私人域（青色）从私有数据仓库到独立子域 PWA 全链路物理隔离、零 RSA 直连。'
    },
    amber: {
      cls: 'mode-amber',
      en: 'Family Suite Flow (Amber): 3 accounts write sharded JSONL into the Family Data Repo → Automated build compiles SQLite Schema v2 (minor units + FK checks) → Family Suite runs all 9 equal modules on an isolated family subdomain via a single scoped PAT.',
      zh: '家庭套件协同流（琥珀色）：3 账号写入分片 JSONL 至家庭数据仓 → 自动化构建流编译 SQLite Schema v2 → Family Suite 在独立家庭子域凭单库令牌运行 9 大平权模块。'
    },
    teal: {
      cls: 'mode-teal',
      en: 'Private Suite Flow (Teal): Cold backup syncs Memory into the Private Data Repo and an automated briefing pipeline publishes Newspaper daily → Private Suite runs all 6 production modules (including Sandbox) on an isolated private subdomain over scoped PAT (zero RSA).',
      zh: '个人套件直连流（青色）：加密冷备镜像同步记忆至私有数据仓库，自动化构建流每日产出简报 → Private Suite 在独立个人子域解锁凭据后直连读写全部 6 大生产模块（含 Sandbox，零 RSA）。'
    },
    blue: {
      cls: 'mode-blue',
      en: 'Governance & Public Site (Blue): Unified Meta-Workspace enforces design tokens, security & SW rules, and ADR decisions across all 7 repos, while site_gateway (jonathanzhuxh.com) stays purely static and decoupled from private/family domains.',
      zh: '元规范与公开主站（蓝色）：跨模型元工作区向下输出视觉标准、安全与缓存红线及决策日志；site_gateway（jonathanzhuxh.com）仅承载纯静态主页与公开案例，与私人/家庭域彻底脱钩。'
    }
  },
  nodeData: {
    governance_hub: {
      tag: { en: 'Governance · 1 Unified Repo', zh: '治理层 · 跨模型元工作区' },
      title: { en: 'Cross-Model Meta-Workspace (Standards + AI Context)', zh: '跨模型元工作区（工程规范与 AI 上下文合一）' },
      plain: {
        en: 'The single governance hub for the entire 7-repo ecosystem. Instead of splitting rules across multiple meta repos, everything lives here: how apps look, how security works, how repos map together, and how AI collaborates inside guardrails.',
        zh: '全平台 7 仓架构的唯一治理中枢。把工程视觉标准、安全红线、全平台权限索引矩阵，以及个人思考模型、协作契约与架构决策日志（ADR）全部收拢在同一座私有元仓库。'
      },
      deep: {
        en: 'Unifies engineering standards (Light-only tokens, security & SW cache rules, 7-repo permission matrix, suite templates) and portable AI context (working style, thinking models, decision log ADR) — ensuring both Family and Private suites stay structurally symmetrical.',
        zh: '内部统一划分为工程规范层（Light-only 视觉标准、安全与缓存红线、7 仓权限矩阵、套件骨架模板）与 AI 上下文层（协作方式、思维原则、关键决策日志 ADR），确保双域套件长期对称不熵增。'
      },
      snippetLabel: { en: 'Unified Standardisation Rule', zh: '统一治理原则' },
      snippet: 'meta-workspace/\n  ├── standards/   (Design Tokens · Repo Matrix · Security & SW Rules)\n  └── ai-context/  (Thinking Models · Working Style · Decision Log)'
    },
    family_data: {
      tag: { en: 'Data · Family SSOT', zh: '数据层 · 家庭事实源' },
      title: { en: 'Family Data Repo (Sharded Logs → SQLite Schema v2)', zh: '家庭数据仓（分片日志 → SQLite Schema v2）' },
      plain: {
        en: 'A private data warehouse for the household with zero cloud database cost. Members append to separate log files, and an automated build pipeline compiles them into one clean, verified SQLite Schema v2 archive.',
        zh: '零服务器成本的家庭专属私有数仓。成员各写各的分片日志文件，互不冲突；自动化构建流校验外键与完整性后，编译为标准 SQLite Schema v2 数据库。'
      },
      deep: {
        en: 'Uses append-only JSONL sharded by member and month. Schema v2 stores currency as exact integer minor units, normalizes lowercase enums, holds Vault & Contact client-encrypted fields, and keeps low-frequency planning archived as a self-contained attachment under Tasks.',
        zh: '采用按成员与月份隔离的 JSONL 分片日志。Schema v2 全面采用整数最小货币单位与纯小写枚举码，Vault/Contact 敏感号码以客户端密文落盘，低频规划归档为 Tasks 下的独立 HTML 附件。'
      },
      snippetLabel: { en: 'Schema v2 & Sharding Pattern', zh: 'Schema v2 与无冲突分片' },
      snippet: 'ledger/<YYYY-MM>.<member>.jsonl\n  --> Automated Build Pipeline (Foreign-Key & Schema Checks)\n  --> Compiled SQLite Archive (Schema v2, integer minor units)'
    },
    cold_backup: {
      tag: { en: 'Data · Cold Archive', zh: '数据层 · 加密冷备镜像' },
      title: { en: 'Encrypted Cold Backup (Read-Only Mirror)', zh: '加密冷备镜像（个人笔记单向冷备）' },
      plain: {
        en: 'A one-way cold mirror of my personal notes vault. Web apps never touch it directly; only a narrowly scoped workflow syncs the dedicated Memory chronicle subset forward into the Personal Data Repo.',
        zh: '个人笔记库的单向只读冷备份。任何 Web 应用均严禁直连此仓；仅通过最小权限自动化流将个人记忆子集单向同步至私有数据仓库。'
      },
      deep: {
        en: 'Strictly protected against web writes and browser PAT access. Employs a single-repo fine-grained secret solely to push private memory markdown into the personal data repository.',
        zh: '严禁任何前端或业务令牌触碰此仓，仅配置单向同步凭证将指定记忆文本同步至私有数据仓库，确保核心原件绝对安全。'
      },
      snippetLabel: { en: 'Cold Backup Boundary', zh: '冷备安全边界' },
      snippet: 'SOURCE:  Local Vault -> One-way cold backup mirror\nEXPORT:  Memory subset ONLY -> Personal Data Repo\nBLOCKED: All browser PATs and Family Suite workflows'
    },
    private_data: {
      tag: { en: 'Data · Personal SSOT', zh: '数据层 · 个人事实源' },
      title: { en: 'Personal Data Repo (Direct R/W & Auto Pipeline)', zh: '私有数据仓库（直连读写与自动构建流）' },
      plain: {
        en: 'The private single source of truth for Accounts, Memory chronicles, Career Markdown (shared by Resume & Career), Newspaper editions, and Sandbox world data. With zero RSA encryption overhead, the Private Suite reads and writes directly once unlocked.',
        zh: '个人域唯一的私有事实源仓，扁平化承载账号台账、职业底稿、个人记忆、每日简报与沙盒地图数据。彻底移除旧版 RSA 加密后，Private Suite 解锁即可直连读写。'
      },
      deep: {
        en: 'Organised cleanly into 5 top-level domains: account registry JSON, shared Career/Resume Markdown tree, CI-compiled Memory archive, automated zero-API Newspaper editions, and Sandbox basemap/state v3 files.',
        zh: '扁平化托管 5 大数据域：账号台账、Resume/Career 共用的职业 Markdown 原件、自动构建的记忆归档、零外部 API 的自动化简报归档，以及 Sandbox 地图与状态数据。'
      },
      snippetLabel: { en: 'Zero-RSA Direct Structure', zh: '零 RSA 扁平结构' },
      snippet: 'personal-data-repo/\n  ├── accounts/   (Account registry -> Accounts direct R/W)\n  ├── career/     (Markdown SSOT -> Resume & Career direct R/W)\n  ├── memory/     (Compiled chronicle archive via CI)\n  ├── newspaper/  (Automated daily briefing editions)\n  └── sandbox/    (Interactive world basemap & state v3)'
    },
    family_suite: {
      tag: { en: 'Domain · Family Shell', zh: '独立子域 · 家庭套件壳' },
      title: { en: 'Family Suite Shell (Dedicated Family Subdomain)', zh: '家庭套件壳（独立家庭子域）' },
      plain: {
        en: 'An independent root-scoped PWA hosting the Family Suite on its own custom subdomain. Holds only static UI shells and client-side encrypted tokens — zero plaintext family data lives in the public shell repo.',
        zh: '部署在独立子域根路径的家庭单 PWA 聚合仓。公开壳仓只存静态壳与端侧对称加密凭据，绝不留存任何家庭业务数据。'
      },
      deep: {
        en: 'Provides 3-account authentication (2 parent / 1 child), unified two-tab security/sync settings, client-side SQLite WASM hydration, and a family write-token strictly scoped to the Family Data Repo.',
        zh: '内置 3 账号鉴权（2 家长 / 1 孩子）、极简双 Tab 设置（安全与同步）、端侧 SQLite WASM 水合以及严格限定仅读写家庭数据仓的令牌。'
      },
      snippetLabel: { en: 'Family Domain Isolation', zh: '家庭域隔离边界' },
      snippet: 'DOMAIN:      Dedicated Family Subdomain (scope: "/")\nTOKEN_SCOPE: Family Data Repo (Contents: Read & Write ONLY)\nBLOCKED:     Personal Data Repo, Cold Backup, Meta-Workspace'
    },
    site_gateway: {
      tag: { en: 'Domain · Public Site', zh: '独立主域 · 纯静态公开主站' },
      title: { en: 'site_gateway (jonathanzhuxh.com)', zh: 'site_gateway（jonathanzhuxh.com 公开主站与案例站）' },
      plain: {
        en: 'The decoupled public front door: bilingual portfolio homepage and interactive case studies (OD/EL, CRRA, Personal & Family Infrastructure). Completely decoupled from private/family domains — no private/family redirects, no Service Worker, and zero business apps.',
        zh: '彻底脱钩的纯静态公开主站：承载中英双语个人主页与代表案例页（OD/EL、CRRA、人生基础设施与家庭基础设施）。不含私人/家庭跳转入口、不部署 sw.js，严守不放交互式业务应用红线。'
      },
      deep: {
        en: 'Pure static public site on GitHub Pages. Contains only homepage links/writing, public /projects/{crra,odel,life-os}/ case studies, and shared case-study assets — zero Service Worker, zero private/family domain pointers, and zero business data.',
        zh: '纯静态公开仓，仅包含首页与 /projects/{crra,odel,life-os}/ 公开案例页及配套静态资源；已移除旧版域间跳转入口与 Service Worker，确保公开边界绝对干净。'
      },
      snippetLabel: { en: 'Public Boundary Rule', zh: '公开主站边界红线' },
      snippet: 'HOST:   https://jonathanzhuxh.com/\nROLE:   Bilingual Portfolio + /projects/{crra,odel,life-os}/\nRULE:   Pure static · No sw.js · No private/family links or apps'
    },
    private_suite: {
      tag: { en: 'Domain · Private Shell', zh: '独立子域 · 个人套件壳' },
      title: { en: 'Private Suite Shell (Dedicated Private Subdomain)', zh: '个人套件壳（独立个人子域）' },
      plain: {
        en: 'An independent root-scoped PWA hosting the Private Suite, completely symmetrical with the Family Suite. Unlocks client-side encrypted credentials in browser memory and connects directly to the Personal Data Repo.',
        zh: '部署在独立子域根路径的个人单 PWA 聚合仓，与家庭套件完全同构。端侧内存解锁对称加密凭据后，直接经 API 读写私有数据仓库。'
      },
      deep: {
        en: 'Zero RSA envelopes or public-key build scripts. Stores only client-side HKDF + AES-GCM encrypted credential boxes, managed via unified security/sync settings and an icon-only sync status indicator.',
        zh: '彻底移除 RSA 公私钥信封与跨仓推送；壳仓仅存端侧 HKDF + AES-GCM 对称加密凭据盒，统一由双 Tab 设置与极简纯图标同步指示器管理。'
      },
      snippetLabel: { en: 'Symmetrical Zero-RSA Shell', zh: '零 RSA 同构壳模式' },
      snippet: 'DOMAIN:  Dedicated Private Subdomain (scope: "/")\nAUTH:    Client-Encrypted Credentials -> Direct Personal Repo R/W\nSW_RULE: Static same-origin shell ONLY; exclude auth & APIs'
    },
    family_apps: {
      tag: { en: 'Suite · 9 Modules (Amber)', zh: '套件层 · 9 大平权模块' },
      title: { en: 'Family Suite: 9 Equal-Status Household Modules', zh: 'Family Suite：9 大平权家庭模块（Amber #b45309）' },
      plain: {
        en: 'Nine daily household modules unified under one Amber Light-only suite: Finance, Storage, Weather, Tasks, Wishlist, Journal, Vault, Contact (split cleanly from Vault), and Health. Low-frequency education planning was folded back as a self-contained HTML attachment under Tasks.',
        zh: '统一暖琥珀 Light-only 体系下的 9 大平权家庭模块：Finance、Storage、Weather、Tasks、Wishlist、Journal、Vault、Contact（从 Vault 零迁移拆出）与 Health；低频规划已降维归并至 Tasks 下的 HTML 附件。'
      },
      deep: {
        en: 'All 9 modules share one PWA shell, 744px 3-column home grid, >=44px touch targets, and the Family Data Repo SQLite v2 backend. Finance, Vault, and Contact are parent-only; Vault/Contact sensitive numbers decrypt only in memory on demand.',
        zh: '9 大模块共享单 PWA 外壳、744px 三列首页断点与 >=44px 触控规范，统一读写家庭 SQLite v2 底座；Finance、Vault 与 Contact 仅限家长账号，敏感字段按需端侧解密且默认脱敏。'
      },
      snippetLabel: { en: '9-Module Suite Pattern', zh: '9 模块套件结构' },
      snippet: 'MODULES: finance · storage · weather · tasks · wishlist · journal · vault · contact · health\nARCHIVE: Low-frequency planning -> self-contained HTML attachment in Tasks\nRBAC:    2 Parent accounts (full) + 1 Child account (scoped modules)'
    },
    private_apps: {
      tag: { en: 'Suite · 6 Modules (Teal)', zh: '套件层 · 6 大生产模块' },
      title: { en: 'Private Suite: 6 Production Modules (Incl. Sandbox)', zh: 'Private Suite：6 大生产模块（含 Sandbox · Teal #0f766e）' },
      plain: {
        en: 'Six production personal modules under one unified Teal suite: Accounts for login/email registry, Memory for private chronicles, Resume for zero-AI career SSOT editing, Career for JD-tailored bilingual CVs & Snippets, Newspaper for automated daily briefings, and Sandbox for interactive world-building.',
        zh: '统一 Teal 体系下的 6 个生产个人模块：Accounts（账号与邮箱台账）、Memory（私人记忆）、Resume（零 AI 职业底稿维护）、Career（求职工作台与 Snippets）、Newspaper（自动化每日简报）以及 Sandbox（同源架空世界工作台）。'
      },
      deep: {
        en: 'Built with zero-build ES Modules mirroring Family Suite (Teal #0f766e, 744px grid, pure Chinese UI with bilingual Career outputs). Sandbox shares the same single PWA origin with SWR cache-first rendering; all 6 modules read/write the Personal Data Repo directly.',
        zh: '零构建原生 ES Modules 实现，完全对齐家庭套件交互与 Light-only 规范（仅 Career 在产出物层面保留中英双语），Sandbox 已完整并回同源单 PWA（SWR 缓存秒开），全部直连读写私有数据仓库。'
      },
      snippetLabel: { en: '6-Module Suite Pattern', zh: '6 生产模块套件结构' },
      snippet: 'PROD: Accounts · Memory · Resume (no AI) · Career · Newspaper · Sandbox\nUI:   Teal #0f766e · Light-only · Single-PWA root (15 modules total)'
    }
  },
  modelData: {
    sharding: {
      cat: 'core',
      badge: { en: 'Data Contract · Concurrency', zh: '数据规范 · 并发无冲突' },
      name: 'Append-Only Member Sharding (JSONL)',
      desc: {
        en: 'Instead of running a central database server to lock rows when family members log expenses or updates on their phones, every write appends a timestamped event line to a member-specific shard file in the Family Data Repo.',
        zh: '无需架设中心数据库服务器来解决并发写锁冲突。每次手机端录入，只往各自专属的月度或模块 JSONL 分片文件末尾追加一行事件，从数据结构上彻底消灭并发冲突。'
      },
      why: {
        en: 'Systemic Thinking: Solve concurrency at the data-model level rather than buying infrastructure complexity.',
        zh: '全局思维体现：用数据分片设计消灭并发问题，而不是靠堆砌后端基础设施来硬扛。'
      },
      snippet: 'ledger/<YYYY-MM>.memberA.jsonl <-- Member A writes only here\nledger/<YYYY-MM>.memberB.jsonl <-- Member B writes only here\n-- Zero merge conflicts, 100% auditable event history.'
    },
    sqlite_compile: {
      cat: 'core',
      badge: { en: 'Data Contract · Schema v2', zh: '数据规范 · Schema v2' },
      name: 'SQLite Schema v2 + Field Encryption',
      desc: {
        en: 'Automated build pipeline compiles all JSONL shards into a validated SQLite Schema v2 database: currency values use exact integer minor units, enums use canonical lowercase codes, and Vault/Contact IDs use client-side AES-GCM field encryption.',
        zh: '自动化构建流将分片日志编译为标准 SQLite Schema v2：金额统一使用整数最小货币单位消除浮点误差，枚举统一小写英文码映射，Vault 与 Contact 敏感字段在浏览器端加密后落盘。'
      },
      why: {
        en: 'Lineage from CRRA: Never let downstream views consume unvalidated or imprecise raw inputs.',
        zh: '与 CRRA 一脉相承：绝不让未校验或存在精度漂移的数据流入前端视图；在编译期设置强制质量门禁。'
      },
      snippet: 'PRAGMA user_version = 2;\namount_minor INTEGER NOT NULL   -- e.g. SGD 12.50 -> 1250 (scale 100)\nvault_number TEXT             -- client HKDF + AES-GCM ciphertext'
    },
    obsidian_ssot: {
      cat: 'core',
      badge: { en: 'Data Contract · Zero-RSA Direct', zh: '数据规范 · 零 RSA 直连' },
      name: 'Zero-RSA Direct Repo & Zero-API Briefing',
      desc: {
        en: 'Retired legacy RSA public-key envelopes completely. Private Suite unlocks client-side AES-GCM credentials in browser memory and reads/writes plain-text Markdown & JSON directly in the Personal Data Repo across all 6 modules (Accounts, Memory, Resume, Career, Newspaper, Sandbox), while Newspaper runs a zero-API automated briefing pipeline.',
        zh: '彻底移除旧版 RSA 信封加密与中间静态快照。Private Suite 在浏览器内存解锁对称加密凭据后，直接读写私有数据仓库中的 Markdown 与 JSON（覆盖 Accounts、Memory、Resume、Career、Newspaper、Sandbox 6 大模块），其中 Newspaper 由自动化构建流零外部 API 成本每日出报。'
      },
      why: {
        en: 'Symmetry & Longevity: Identical security architecture to Family Suite, with plain-text Markdown + Git outliving every framework.',
        zh: '架构同构与长期主义：与家庭套件完全对等的安全模型；纯文本 Markdown + Git 活得比任何前端框架都久。'
      },
      snippet: 'Unlock in Browser (HKDF + AES-GCM) -> Scoped PAT\n  ├── Accounts:  Direct R/W account registry\n  ├── Resume:    Direct R/W career Markdown (Zero AI)\n  ├── Career:    Tailor CVs & Snippets over verified facts\n  ├── Memory:    Read compiled chronicle archive\n  ├── Newspaper: Read automated zero-API daily editions\n  └── Sandbox:   SWR cache-first map & state sync'
    },
    domain_isolation: {
      cat: 'gov',
      badge: { en: 'Governance · 3-Domain Isolation', zh: '治理规范 · 三域隔离' },
      name: '3-Domain Isolation, RBAC & Least Privilege',
      desc: {
        en: 'Public Showcase (jonathanzhuxh.com), Family Suite (dedicated family subdomain), and Private Suite (dedicated private subdomain) are separated across repositories, custom subdomains, visual themes, Service Worker caches, single-repo PATs, and 3-account RBAC (parent / child).',
        zh: '公开主站、家庭空间与私人空间在仓库、独立子域、主题色、Service Worker 缓存、单库最小权限令牌以及家庭 3 账号分级权限（parent / child）上实现全方位隔离。'
      },
      why: {
        en: 'Containment by Design: A scoped family token or child session can never access parent-only Finance/Vault/Contact data or private personal repositories.',
        zh: '架构级风险隔离：家庭令牌或孩子会话绝无可能越权访问家长专属财务/证件/联系人模块或个人私有数据仓库。'
      },
      snippet: 'FAMILY_PAT:  Family Data Repo ONLY (read/write)\nPRIVATE_PAT: Personal Data Repo ONLY (read/write)\nSW_CACHE:    Same-origin static shell ONLY — never auth or data endpoints'
    },
    design_tokens: {
      cat: 'gov',
      badge: { en: 'Governance · Suite Standard', zh: '治理规范 · 套件标准' },
      name: 'Unified Suite Design & PWA Standard',
      desc: {
        en: 'One unified design & architecture standard in the Cross-Model Meta-Workspace enforces Light-only Slate/Blue/Teal/Amber tokens, 744px 3-column home grids, >=44px touch targets, minimal icon-only sync indicators, and symmetrical security/sync settings across both suites.',
        zh: '由跨模型元工作区统一规定 Light-only 色板 Token、744px 三列首页断点、>=44px 移动端触控目标、极简纯图标同步指示器以及双端完全一致的安全/同步设置页。'
      },
      why: {
        en: 'Suite & Standard Philosophy: Consistency across all 15 modules comes from one enforced standard, not manual pixel-tweaking.',
        zh: 'Suite 与标准思维：全部 15 个模块体验高度一致靠的是统一标准的约束与复用，而不是每次重复对齐像素。'
      },
      snippet: 'Cross-Model Meta-Workspace/\n  ├── Design Standard    (Light-only tokens · 744px grid · 44px targets)\n  ├── Platform Index     (7-repo matrix & secret permission boundaries)\n  └── Engineering Rules  (Encryption, UI, Sync, SW & Deployment)'
    },
    ai_contract: {
      cat: 'gov',
      badge: { en: 'Governance · AI Control', zh: '治理规范 · 驾驭 AI' },
      name: 'Human-AI Pact & Ratchet Audit Loop',
      desc: {
        en: 'Defines what humans own (problem framing, domain boundaries, data schemas, security contracts, acceptance) vs. what AI executes — reinforced by periodic cross-repo audits that prune clutter and ratchet real-world lessons directly back into the Cross-Model Meta-Workspace.',
        zh: '明确划定人机权责边界：人类掌握问题定义、域边界、数据契约与验收；AI 在最小改动原则下高速实现。同时通过周期性跨仓审计做减法，把实战发现持续反哺沉淀进跨模型元工作区（棘轮机制）。'
      },
      why: {
        en: 'Why It Scales: Rules → Build → Real Use → Cross-Repo Audit → Ratchet raises the quality floor across all 7 repos.',
        zh: '规模化关键：「规范 → 建造 → 真实使用 → 跨仓审计 → 反哺规则」的棘轮闭环，让 7 仓架构底线持续抬升。'
      },
      snippet: '1. Lock domain, data shape, and standard before creating code\n2. Implement inside minimal diffs + run syntax & security checks\n3. Periodic cross-repo audit -> prune clutter & ratchet into meta-workspace'
    }
  },
  mobileTopoLayers: [
    {
      label: { en: '1 · Unified Meta Governance', zh: '1 · 跨模型元工作区治理中心' },
      items: [
        { id: 'governance_hub', tone: 'blue', title: { en: 'Cross-Model Meta-Workspace', zh: '跨模型元工作区（私有元仓）' }, sub: { en: 'Standards · Design Tokens · AI Context · ADR', zh: '工程规范 · 视觉 Token · AI 上下文 · 决策日志' } }
      ]
    },
    {
      label: { en: '2 · Isolated Private Data Foundations', zh: '2 · 隔离的私有数据底座' },
      items: [
        { id: 'family_data', tone: 'amber', title: { en: 'Family Data Repo', zh: '家庭数据仓（私有）' }, sub: { en: 'Sharded JSONL · SQLite Schema v2', zh: '分片 JSONL · SQLite Schema v2' } },
        { id: 'cold_backup', tone: 'teal', title: { en: 'Encrypted Cold Backup', zh: '加密冷备镜像' }, sub: { en: 'One-way mirror · Memory source', zh: '单向冷备 · Memory 源' } },
        { id: 'private_data', tone: 'teal', title: { en: 'Personal Data Repo', zh: '私有数据仓库（个人）' }, sub: { en: 'Accounts · Memory · Career · Newspaper · Sandbox', zh: '台账 · 记忆 · 职业 · 自动简报 · 沙盒' } }
      ]
    },
    {
      label: { en: '3 · Three Independent Custom Domains', zh: '3 · 三域独立域名（零 RSA 直连）' },
      items: [
        { id: 'family_suite', tone: 'amber', title: { en: 'Family Suite Shell', zh: '家庭套件壳' }, sub: { en: 'Dedicated Family Subdomain · Single PWA', zh: '独立家庭子域 · 单 PWA' } },
        { id: 'site_gateway', tone: 'blue', title: { en: 'site_gateway', zh: 'site_gateway（公开主站）' }, sub: { en: 'jonathanzhuxh.com · Pure Static', zh: 'jonathanzhuxh.com · 纯静态无业务应用' } },
        { id: 'private_suite', tone: 'teal', title: { en: 'Private Suite Shell', zh: '个人套件壳' }, sub: { en: 'Dedicated Private Subdomain · Single PWA', zh: '独立个人子域 · 单 PWA' } }
      ]
    },
    {
      label: { en: '4 · Production Suites (15 Modules)', zh: '4 · 双套件生产模块（9 + 6）' },
      items: [
        { id: 'family_apps', tone: 'amber', title: { en: 'Family Suite · 9 Modules', zh: 'Family Suite · 9 大平权模块' }, sub: { en: 'Finance · Storage · Weather · Tasks · Wishlist · Journal · Vault · Contact · Health', zh: '财务 · 库存 · 天气 · 任务 · 心愿 · 日志 · 证件 · 联系 · 健康' } },
        { id: 'private_apps', tone: 'teal', title: { en: 'Private Suite · 6 Modules', zh: 'Private Suite · 6 大生产模块' }, sub: { en: 'Accounts · Memory · Resume · Career · Newspaper · Sandbox', zh: '账号台账 · 个人记忆 · 职业档案 · 求职工作台 · 每日简报 · 沙盒' } }
      ]
    }
  ],
  traceNodesMap: {
    amber: ['family_data', 'family_suite', 'family_apps'],
    teal:  ['cold_backup', 'private_data', 'private_suite', 'private_apps'],
    blue:  ['governance_hub', 'site_gateway', 'family_data', 'private_data', 'family_suite', 'private_suite']
  }
};
