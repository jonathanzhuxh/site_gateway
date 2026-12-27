'use strict';

window.CASE_STUDY_CONFIG = {
  initialScenario: 'close',
  initialNode: 'five_layers',
  initialTable: 'cust',
  modelMode: 'table',
  stepSelector: '#fourSteps .step',
  inspectorLabels: {
    plain: { en: 'Plain-English Role (For Everyone)', zh: '给非技术读者：它是干嘛的？' },
    deep:  { en: 'Technical & Business Deep-Dive', zh: '技术与业务深挖：底层机制' }
  },
  sampleTitle: {
    en: 'Anonymised Sample Records (OD & EL Unified)',
    zh: '模拟脱敏数据样例（OD & EL 同源共存）'
  },
  traceDefaultNode: {
    daily: 'std_process',
    el:    'el_manual',
    month: 'join_check'
  },
  baData: {
    close: {
      before: {
        pill: { en: 'Before · Legacy Chaos', zh: '改造前 · 无文档烂摊子' },
        time: { en: '6 Days of Scramble', zh: '月底 6 天高压救火' },
        steps: {
          en: [
            'Predecessor left with zero SOP and zero data dictionary; OD and EL live in unrelated manual spreadsheets.',
            'Nobody cleans or reconciles data during the month — 22 working days of anomalies silently accumulate.',
            'Month-end arrives: 6 days of hunting source files, manual cleaning, and reconciling against other teams.',
            'Submission files assembled by slightly different manual steps each cycle under severe deadline stress.'
          ],
          zh: [
            '前任离职无任何 SOP 与数据字典，OD 与 EL 散落在互不关联的手工 Excel 中。',
            '平时 22 个工作日无人清洗核对，所有数据错漏在暗处默默累积。',
            '月底一到，连续 6 天四处找源数据、手工清洗、和其他团队反复扯皮对账。',
            '每期靠不稳定的手工步骤硬凑出报送文件，截止前夕精神高度紧绷。'
          ]
        },
        verdict: {
          en: 'Result: The process wasn\'t designed — it was survived.',
          zh: '结果：这套流程根本不是“设计”出来的，而是硬扛过来的。'
        }
      },
      after: {
        pill: { en: 'After · Daily Hygiene', zh: '改造后 · 每日清洁体系' },
        time: { en: '30 Min Close (~5m/day)', zh: '月底 30 分钟（日均 5 分钟）' },
        steps: {
          en: [
            'Every working morning (~5 min): download OD file, run Alteryx daily workflow, validate & sync to 5-layer model.',
            'Low-volume EL transactions are entered directly into the exact same 5-layer structure when they occur.',
            'Any anomaly surfaces within 24 hours — while the transaction is fresh and there is zero deadline pressure.',
            'Month-end trigger fires on already-clean data: joins 5 layers, runs reasonableness checks, outputs 5 reports in 30 min.'
          ],
          zh: [
            '每个工作日早上花 ~5 分钟：下载 OD 文件 → 跑 Alteryx 日清流 → 校验并同步至 5 层模型。',
            '低频 EL 交易发生时，直接按同一 5 层结构录入，天然与 OD 同源。',
            '任何数据异常在 24 小时内当场拦截，交易记忆最新鲜、毫无截止压力。',
            '月底一键触发月报流：关联 5 层、执行合理性校验、分流产出 5 类报表与底稿，30 分钟收工。'
          ]
        },
        verdict: {
          en: 'Result: 0 month-end surprises across 13 consecutive months.',
          zh: '结果：连续 13 个月，月底突发错数为 0。'
        }
      }
    },
    anomaly: {
      before: {
        pill: { en: 'Before · Caught at Month-End', zh: '改造前 · 月底才爆雷' },
        time: { en: 'Weeks-Old Context', zh: '几周前的旧账难查' },
        steps: {
          en: [
            'A broken customer code or missing rate happens on Day 4 of the month — nobody notices.',
            'On Day 26 during month-end close, the summary fails to tie out by millions.',
            'Tracing a 3-week-old transaction buried among dozens of changes takes hours of emails.',
            'Submission window is already open — forced into hasty workarounds instead of root-cause fixes.'
          ],
          zh: [
            '月初第 4 天出现一笔客户编码或利率错误，但根本没人看。',
            '直到月底第 26 天关账汇总时，才发现总额对不上几百万。',
            '要在几十笔变动里倒查三周前的旧交易，发无数封邮件确认。',
            '报送窗口已近关闭，根本没时间查根因，只能临时打补丁糊弄过关。'
          ]
        },
        verdict: {
          en: 'Result: Maximum investigation cost at the worst possible moment.',
          zh: '结果：在最没时间的时刻，付出最高的排查成本。'
        }
      },
      after: {
        pill: { en: 'After · Caught Same Day', zh: '改造后 · 当天 24 小时内拦截' },
        time: { en: '1-Day-Old Context', zh: '隔日溯源 2 分钟搞定' },
        steps: {
          en: [
            'Morning OD Alteryx workflow validates yesterday\'s movement against the 5-layer model.',
            'Discrepancy flags immediately in the exception list — only 1 day of transactions to inspect.',
            'Context is fresh; operations team confirms and resolves it the very same afternoon.',
            'By month-end, the issue was solved three weeks ago and never touches the submission window.'
          ],
          zh: [
            '次日早上的 OD Alteryx 流程自动用 5 层模型校验昨日新增变动。',
            '异常记录当场进入异常清单，只需看昨天一天的交易，一目了然。',
            '业务同事记忆清晰，当天下午即可确认修复，零扯皮。',
            '等到月底真正报送时，这个问题三周前就已彻底解决，根本不会出现在月底。'
          ]
        },
        verdict: {
          en: 'Result: Problems get fixed before they ever become crises.',
          zh: '结果：所有隐患在变成危机之前就已被悄悄化解。'
        }
      }
    },
    checker: {
      before: {
        pill: { en: 'Before · Error Hunting', zh: '改造前 · 大海捞针排雷' },
        time: { en: 'Low Confidence Review', zh: '高风险盲审' },
        steps: {
          en: [
            'Checker receives massive, manually stitched spreadsheets late in the reporting window.',
            'No consistent working paper or lineage linking summary figures back to individual loan notes.',
            'Checker has to spot-check formulas manually, hoping no copy-paste error slipped through.'
          ],
          zh: [
            '复核员在临近截止时才收到一堆庞大且手工拼凑的表格。',
            '没有统一底稿，无法把汇总报表数字追溯回具体某笔借据。',
            '复核员只能人工抽查公式，提心吊胆地祈祷没有复制粘贴错行。'
          ]
        },
        verdict: {
          en: 'Result: Review was stressful error-discovery under time pressure.',
          zh: '结果：复核是一场高压之下的痛苦排雷。'
        }
      },
      after: {
        pill: { en: 'After · Clean Confirmation', zh: '改造后 · 从容核验确认' },
        time: { en: 'Auditable Working Paper', zh: '全链路可溯底稿' },
        steps: {
          en: [
            'Monthly trigger outputs both the submission file and a standardised working paper from the Join Table.',
            'Every number ties back cleanly to raw source feeds and other teams\' summaries via reasonableness checks.',
            'Checker reviews a pre-validated output with full drill-down visibility.'
          ],
          zh: [
            '月底触发器同步产出报送文件与基于 Join Table 的标准复核底稿。',
            '每个合计数都已自动完成与上游原表及其他团队汇总表的合理性勾稽。',
            '复核员面对的是一份早已逐日洗净、随时可下钻到借据的清晰成果。'
          ]
        },
        verdict: {
          en: 'Result: Review shifted from error discovery to calm confirmation.',
          zh: '结果：复核工作彻底从“找错”转变为“确认”。'
        }
      }
    }
  },
  traceInfo: {
    all: {
      cls: '',
      en: 'Showing the complete ODEL architecture: Dual feeds (Daily OD + Structured Manual EL) converging into a unified 5-layer Excel data model, joined and validated in one modular Alteryx workflow to produce 5 regulatory reports.',
      zh: '当前为 ODEL 全景架构：左侧两条迥异数据源（高频每日 OD + 低频结构化手工 EL）汇入中间统一 5 层模型，再经由单一模块化 Alteryx 引擎关联、校验并分流产出 5 类监管报表。'
    },
    daily: {
      cls: 'mode-daily',
      en: 'Daily OD Hygiene Flow (~5 min/working day): Download OD Raw Data → run Alteryx Standardized Daily Process → validate & sync into the 5-layer model → resolve any anomaly the very same day.',
      zh: '每日 OD 清洁链路（每工作日 ~5 分钟）：下载 OD 原表 → 运行 Alteryx 标准化日清流 → 校验并同步至 5 层模型 → 当日异常当日闭环。'
    },
    el: {
      cls: 'mode-el',
      en: 'EL Structured Manual Entry: Because EL has low volume and no automated system export (and IT was paralysed by COVID), EL records are entered manually straight into the 5-layer model — making them 100% identical to OD downstream.',
      zh: 'EL 结构化手工录入：因 EL 交易频次极低且上游无导出接口（疫情期无 IT 支持），发生交易时直接按标准结构录入 5 层模型——进入模型后下游自动化完全一视同仁。'
    },
    month: {
      cls: 'mode-month',
      en: 'Month-End 30-Min Trigger: Join all 5 pre-cleaned layers into one Join Table → pass Reasonableness Check (vs raw feeds & other teams) → route by report scope → output all 5 PBOC & NFRA reports + working papers.',
      zh: '月底 30 分钟一键出表：将早已洗净的 5 层表合并为唯一 Join Table → 通过与原表及其他团队的合理性校验门禁 → 按报送范围分流 → 自动输出 5 类央行与金管总局报表及底稿。'
    }
  },
  nodeData: {
    od_raw: {
      tag: { en: 'Feed 1 · High Frequency', zh: '数据源 1 · 高频变动' },
      title: { en: 'OD Raw Data (Daily System Download)', zh: 'OD 原始数据（每日系统下载）' },
      plain: {
        en: 'Overdraft accounts move almost every working day. Each morning, a structured raw file is downloaded from the bank\'s internal system as the starting point for daily hygiene.',
        zh: '企业透支额度几乎每天都有余额变动。每个工作日早上从银行内部系统下载这份结构化原表，作为每日清洁的起点。'
      },
      deep: {
        en: 'Consistent enough in format to be processed programmatically. Downloading and processing it daily ensures the lag between a transaction occurring and being validated is strictly 1 working day.',
        zh: '格式相对稳定，适合自动化处理。坚持按日拉取与校验，将“交易发生”到“发现异常”的延迟严格控制在 1 个工作日内。'
      },
      snippetLabel: { en: 'Daily Schedule', zh: '每日节奏' },
      snippet: 'CADENCE: Every working morning (~5 min total)\nSOURCE:  Internal OD System Structured Export\nTARGET:  Alteryx Standardized Daily Process'
    },
    std_process: {
      tag: { en: 'Alteryx · Daily Hygiene', zh: 'Alteryx · 每日清洗流' },
      title: { en: 'Standardized Data Process (Daily OD Workflow)', zh: '标准化日清流程（Alteryx）' },
      plain: {
        en: 'The 5-minute daily washing machine: automatically cleans yesterday\'s overdraft file, checks for conflicts against the 5-layer model, syncs clean records, and flags any weird items for same-day review.',
        zh: '每天 5 分钟的“全自动洗衣机”：自动清洗昨日透支数据、与 5 层模型核对冲突、同步干净记录，并把极少数异常标出来当天处理。'
      },
      deep: {
        en: 'Handles ingestion, cleaning, conflict resolution across the 5 layers, daily PBOC calculation, and exception flagging. Because every working day is cleaned incrementally, zero data debt reaches month-end.',
        zh: '承接读取、标准化清洗、5 层状态冲突解决、央行日报计算与异常标出。因为每个工作日都在增量销账，月底几乎没有任何积压错漏。'
      },
      snippetLabel: { en: '5-Step Daily Cycle', zh: '每日五步闭环' },
      snippet: '1. Download OD raw file\n2. Run Alteryx daily workflow\n3. Validate against 5-layer model\n4. Sync clean state to Excel SSOT\n5. Flag anomalies for same-day fix'
    },
    el_manual: {
      tag: { en: 'Feed 2 · Pragmatic Constraint', zh: '数据源 2 · 务实约束处理' },
      title: { en: 'EL System Data (Structured Manual Entry)', zh: 'EL 委贷数据（结构化手工录入）' },
      plain: {
        en: 'Entrusted loans happen rarely, and the bank\'s EL system had no automated export (with IT locked down by COVID). Instead of stalling the whole project, EL deals are typed once into the clean 5-layer table — and everything downstream runs automatically.',
        zh: '委托贷款极少发生，且上游系统没有自动导出接口（疫情期也没 IT 帮改）。与其干等 IT 卡死整个项目，不如在发生交易时按规范手工录入一次到 5 层模型，下游全部自动接管。'
      },
      deep: {
        en: 'Key principle: manual entry ≠ unstructured entry. Separating "how data arrives" from "how data is structured" let the automation treat EL records identically to OD records with zero IT dependency.',
        zh: '关键区分：手工录入 ≠ 杂乱无章。把“数据怎么进来”和“数据怎么组织”拆开后，EL 进入 5 层模型即与 OD 完全同源，彻底绕开了零 IT 瓶颈。'
      },
      snippetLabel: { en: 'Design Principle', zh: '设计原则' },
      snippet: "IF product == 'EL' (low volume, no API):\n  Manual Entry -> Direct into 5-Layer Model\n  Downstream Reports -> 100% Automated (Same as OD)"
    },
    five_layers: {
      tag: { en: 'Core Architecture · SSOT', zh: '核心底座 · 单一真相源' },
      title: { en: 'Unified 5-Layer Data Model (Excel)', zh: '统一 5 层数据模型（Excel SSOT）' },
      plain: {
        en: 'Five neatly organised tables — Customers, Contracts, Loan Notes, Movements, and Guarantees — that describe the real business. Both OD and EL live here together, completely free of confusing regulatory jargon.',
        zh: '五张清晰的表——客户、合同、借据、变动、担保——只记录客观业务真相。OD 和 EL 共用同一套结构，彻底告别过去几十张各玩各的散乱 Excel。'
      },
      deep: {
        en: 'Built in Excel intentionally: total volume is hundreds of records, not millions. Excel provided a transparent, zero-IT data store that finance colleagues could inspect and audit directly. Model never changes when regulators change report formats.',
        zh: '刻意选用 Excel 承载体：业务量级为几百条而非百万条，无需重型数据库即可实现零 IT、业务完全可读可审计；监管改报表格式时，模型本身纹丝不动。'
      },
      snippetLabel: { en: 'Entity Hierarchy', zh: '五层实体层级' },
      snippet: 'Corp_Customer (1) -> Loan_Contract (N) -> Loan_Note (N)\n                                       -> Loan_Movement (N)\n                     Loan_Contract (1) -> Guarantee_Contract (N)'
    },
    join_check: {
      tag: { en: 'Alteryx · Single Engine Gate', zh: 'Alteryx · 合并与校验门禁' },
      title: { en: 'Join Table + Reasonableness Check', zh: '统一宽表（Join Table）+ 合理性校验' },
      plain: {
        en: 'Before generating any report, Alteryx stitches the 5 layers into one complete table and double-checks the totals against raw bank systems and other teams\' summaries. Nothing gets calculated until it passes.',
        zh: '出任何报表前，Alteryx 先把 5 层表拼成一张完整明细宽表，并与上游原表及其他团队的汇总表核对总额。不通过门禁绝不放行计算。'
      },
      deep: {
        en: 'Because the 5-layer model acts as a dedicated regulatory data pool, the Reasonableness Check ties it back to the wider bank. Failing records route cleanly to an exception list for manual review; passing records route to all 5 report branches.',
        zh: '由于模型是按监管定义构建的独立数据池，合理性校验负责把它重新锚定回全行总账与其他业务口径；失败记录输出至异常清单人工排查，通过则进入 5 条报表支路。'
      },
      snippetLabel: { en: '6-Step Report Engine', zh: '六步出表引擎' },
      snippet: '1. Join 5 layers -> Join_Table\n2. Reasonableness Check (vs Raw & Team Summaries)\n3. Failed rows -> Exception List (Manual Review)\n4. Route by Report Scope -> 5. Calculate -> 6. Output + WP'
    },
    pboc_reports: {
      tag: { en: 'Outputs · Regulator 1', zh: '输出 · 人民银行（PBOC）' },
      title: { en: 'PBOC Daily, Monthly & Quarterly Reports', zh: '央行日 / 月 / 季报（3 类）' },
      plain: {
        en: 'Three different reporting frequencies for the People\'s Bank of China — all generated automatically from the exact same Join Table, each in its own isolated Alteryx container.',
        zh: '人民银行要求的日、月、季三类报表，全部从同一张 Join Table 自动派生，各自封装在独立的 Alteryx 容器支路中。'
      },
      deep: {
        en: 'Only the trigger differs between Daily, Monthly, and Quarterly runs. Modular container design ensures any discrepancy traces straight to the specific report branch without affecting other outputs.',
        zh: '日、月、季报共用同一引擎，仅触发器与过滤范围不同；独立容器化设计确保任何报错可秒级定位到具体分支。'
      },
      snippetLabel: { en: 'Modular Branching', zh: '模块化分支' },
      snippet: 'Join_Table -> [Container: PBOC_Daily]\n           -> [Container: PBOC_Monthly + Working Paper]\n           -> [Container: PBOC_Quarterly]'
    },
    nfra_reports: {
      tag: { en: 'Outputs · Regulator 2', zh: '输出 · 金管总局（NFRA）' },
      title: { en: 'NFRA Monthly & Quarterly Reports', zh: '金管总局月 / 季报（2 类）' },
      plain: {
        en: 'Monthly and quarterly submissions for China\'s banking supervisor, built on the same clean data as PBOC so the two regulators never receive contradicting numbers.',
        zh: '国家金融监督管理总局的月报与季报，与央行共用完全相同的底表数据，从源头杜绝报给两家监管的数字自相矛盾。'
      },
      deep: {
        en: 'Demonstrates the payoff of the 5-layer model: regulatory differences live solely in the routing and calculation containers. Adding a new report means adding one branch — the data model never changes.',
        zh: '充分体现 5 层模型的复利：所有监管口径差异都只存在于末端的筛选与计算分支。未来新增报表只需加一条支路，底表零改动。'
      },
      snippetLabel: { en: 'Extensibility', zh: '零模型改动扩展' },
      snippet: 'Join_Table -> [Container: NFRA_Monthly]\n           -> [Container: NFRA_Quarterly]\n-- Add new report = Add 1 container branch (0 model edits)'
    }
  },
  modelData: {
    cust: {
      pill: { en: 'Layer 1 · Shared Master', zh: '第 1 层 · 共享客户主表' },
      cls: '',
      name: '1. Corporate_Customer',
      desc: {
        en: 'One record per corporate legal entity. Stores industry classification, enterprise scale, unified social credit code, and geography — shared identically across both OD and EL.',
        zh: '一户企业一行记录。存放行业分类、企业规模、统一社会信用代码与注册地区，OD 与 EL 共享同一客户定义。'
      },
      why: {
        en: 'Eliminates duplicate, conflicting customer classifications between OD spreadsheets and EL spreadsheets.',
        zh: '彻底消除过去 OD 表和 EL 表对同一家客户行业/规模分类互相打架的问题。'
      },
      cols: [{ k: 'cust_id', tag: 'PK' }, { k: 'entity_name' }, { k: 'industry' }, { k: 'scale' }, { k: 'region' }],
      rows: [
        ['C-201', 'Pacific Logistics (Anon)', 'G5410', 'Large', '310000'],
        ['C-208', 'Meridian Parts Co. (Anon)', 'C3411', 'Medium', '320500']
      ]
    },
    contract: {
      pill: { en: 'Layer 2 · Facility Level', zh: '第 2 层 · 贷款合同层' },
      cls: '',
      name: '2. Loan_Contract',
      desc: {
        en: 'One record per loan arrangement, linked to Corporate_Customer. Captures product type (OD or EL), principal limit, tenor, counterparty, and contractual terms.',
        zh: '一笔授信或委贷合同一行，关联至企业客户表。记录产品类型（OD 或 EL）、合同本金、期限、交易对手与合同条款。'
      },
      why: {
        en: 'Notice how OD and EL sit cleanly as two rows in the exact same contract schema — differentiated simply by product_type.',
        zh: '注意 OD 与 EL 在完全相同的合同表里只是 product_type 不同的两行记录，彻底告别两套并行台账。'
      },
      cols: [{ k: 'contract_id', tag: 'PK' }, { k: 'cust_id', tag: 'FK' }, { k: 'product_type' }, { k: 'principal_rmb' }, { k: 'tenor' }],
      rows: [
        ['CT-OD-09', 'C-201', 'OD (Overdraft)', '20,000,000', '12M Revolving'],
        ['CT-EL-03', 'C-208', 'EL (Entrusted)', '50,000,000', '36M Fixed']
      ]
    },
    note: {
      pill: { en: 'Layer 3 · Transaction Level', zh: '第 3 层 · 借据明细层' },
      cls: '',
      name: '3. Loan_Note',
      desc: {
        en: 'Transaction-level granularity: one record per individual drawdown or active OD utilisation under a contract. Tracks outstanding balance, interest rate, drawdown date, and five-tier classification.',
        zh: '借据级细粒度：每笔提款或当前透支使用一行，记录最新余额、利率、放款日与五级分类。'
      },
      why: {
        en: 'Both PBOC and NFRA require note-level attributes (rates, 5-tier class). Holding them at this clean grain serves all 5 reports simultaneously.',
        zh: '央行和金管总局都需要借据级利率与五级分类维度，在此粒度统一维护即可同时满足 5 类报表。'
      },
      cols: [{ k: 'note_id', tag: 'PK' }, { k: 'contract_id', tag: 'FK' }, { k: 'balance_rmb' }, { k: 'rate' }, { k: 'five_tier' }],
      rows: [
        ['NT-4410', 'CT-OD-09', '6,450,000.00', '3.85%', 'Pass'],
        ['NT-4492', 'CT-EL-03', '50,000,000.00', '4.20%', 'Pass']
      ]
    },
    movement: {
      pill: { en: 'Layer 4 · Change Ledger', zh: '第 4 层 · 变动流水层' },
      cls: '',
      name: '4. Loan_Movement',
      desc: {
        en: 'Captures daily/periodic changes at the note level: drawdowns, repayments, rollovers, and classification changes. Forms the exact basis for monthly & quarterly movement analysis.',
        zh: '记录借据层面的新增发放、还款、展期与分类调整，是月报和季报异动分析的直接依据。'
      },
      why: {
        en: 'Updated every working day by the OD daily workflow — so movement analysis at month-end is already complete before the trigger runs.',
        zh: '每日由 OD 日清流增量写入，月底做变动分析时无需回溯比对整月历史文件。'
      },
      cols: [{ k: 'move_id', tag: 'PK' }, { k: 'note_id', tag: 'FK' }, { k: 'move_date' }, { k: 'move_type' }, { k: 'delta_rmb' }],
      rows: [
        ['MV-9012', 'NT-4410', '2021-08-17', 'OD_Drawdown', '+1,200,000.00'],
        ['MV-9018', 'NT-4410', '2021-08-18', 'OD_Repayment', '-850,000.00']
      ]
    },
    guarantee: {
      pill: { en: 'Layer 5 · Collateral', zh: '第 5 层 · 担保合同层' },
      cls: '',
      name: '5. Guarantee_Contract',
      desc: {
        en: 'Collateral and guarantee arrangements linked to the loan contract. Covers guarantee type, guarantor entity, and coverage amount.',
        zh: '关联至贷款合同的抵质押与保证担保安排，涵盖担保方式、担保人与担保覆盖金额。'
      },
      why: {
        en: 'Keeping guarantees in a dedicated layer prevents distorting loan balance totals when a single contract has multiple guarantors.',
        zh: '将担保独立成层，避免一笔合同对应多个担保人时，关联查询把贷款余额重复加总。'
      },
      cols: [{ k: 'guar_id', tag: 'PK' }, { k: 'contract_id', tag: 'FK' }, { k: 'guar_type' }, { k: 'coverage_rmb' }],
      rows: [
        ['GR-112', 'CT-OD-09', 'Corporate_Guarantee', '20,000,000'],
        ['GR-119', 'CT-EL-03', 'Pledge_Deposit', '50,000,000']
      ]
    },
    join_table: {
      pill: { en: 'Unified Output View', zh: '统一报送宽表' },
      cls: 'join',
      name: '→ Join_Table (Single Reporting View)',
      desc: {
        en: 'Built dynamically inside Alteryx by joining all 5 layers (Customer → Contract → Note → Movement / Guarantee). Every single PBOC and NFRA report is filtered and calculated from this one validated table.',
        zh: '在 Alteryx 中动态关联全部 5 层表生成的唯一报送宽表。央行与金管总局全部 5 类报表均由此表筛选计算，天然同源一致。'
      },
      why: {
        en: 'Passed through Reasonableness Check against raw system feeds & other teams\' summaries before routing to any report branch.',
        zh: '放行给各报表支路前，必须先通过与上游原表及其他团队汇总表的合理性校验门禁。'
      },
      cols: [{ k: 'note_id' }, { k: 'product' }, { k: 'entity_name' }, { k: 'balance_rmb' }, { k: 'guar_type' }, { k: 'recon_gate' }],
      rows: [
        ['NT-4410', 'OD', 'Pacific Logistics', '6,450,000.00', 'Corp_Guar', 'PASS ✓'],
        ['NT-4492', 'EL', 'Meridian Parts Co.', '50,000,000.00', 'Pledge_Dep', 'PASS ✓']
      ]
    }
  },
  mobileTopoLayers: [
    {
      label: { en: '1 · Dual Feeds', zh: '1 · 双路原始输入' },
      items: [
        { id: 'od_raw', tone: 'green', title: { en: 'OD Raw Data', zh: 'OD 透支原始数据' }, sub: { en: 'Daily system export · High daily activity', zh: '每日系统直接导出 · 日均发生高频变动' } },
        { id: 'std_process', tone: 'blue', title: { en: 'Standardized Daily Process', zh: '标准化每日清洗自动流程' }, sub: { en: 'Alteryx (~5m/day)', zh: 'Alteryx（约 5 分钟/天）' } },
        { id: 'el_manual', tone: 'amber', title: { en: 'EL System Data', zh: 'EL 委贷系统数据' }, sub: { en: 'Low-volume · Manual · Direct structured entry into 5-layer model', zh: '低频发生 · 手工直录 · 按统一字段规矩直接填入五层模型' } }
      ]
    },
    {
      label: { en: '2 · Unified 5-Layer Model (Excel SSOT)', zh: '2 · 统一五层模型（Excel 单一事实源）' },
      items: [
        { id: 'five_layers', tone: 'green', title: { en: '5 Unified Layers', zh: '5 层统一数据结构' }, sub: { en: 'Corp Customer · Loan Contract · Loan Note · Loan Movement · Guarantee', zh: '企业客户 · 贷款合同 · 逐笔借据 · 资金变动 · 押品担保（OD & EL 同源）' } },
        { id: 'join_check', tone: 'blue', title: { en: 'Join Table + Reasonableness Check Gate', zh: 'Join 汇总宽表 + 合理性校验门禁' }, sub: { en: '1 Unified Detail View · vs Raw Systems & Team Summaries', zh: '单一明细视图 · 对标原始核心系统与业务团队汇总表' } }
      ]
    },
    {
      label: { en: '3 · 5 Report Branches', zh: '3 · 五大报表输出分支' },
      items: [
        { id: 'pboc_reports', tone: 'blue', title: { en: 'PBOC Reports (3)', zh: '人行 PBOC 报表 (3)' }, sub: { en: 'PBOC Daily · PBOC Monthly · PBOC Quarterly', zh: '人行日报 · 人行月报 · 人行季报' } },
        { id: 'nfra_reports', tone: 'blue', title: { en: 'NFRA Reports (2)', zh: '金监 NFRA 报表 (2)' }, sub: { en: 'NFRA Monthly · NFRA Quarterly', zh: '金监局月报 · 金监局季报' } }
      ]
    }
  ],
  traceNodesMap: {
    daily: ['od_raw', 'std_process', 'five_layers'],
    el:    ['el_manual', 'five_layers'],
    month: ['five_layers', 'join_check', 'pboc_reports', 'nfra_reports']
  }
};
