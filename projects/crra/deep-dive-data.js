'use strict';

window.CASE_STUDY_CONFIG = {
  initialScenario: 'close',
  initialNode: 'core_tables',
  initialTable: 'corp_cust',
  modelMode: 'table',
  stepSelector: '#fiveSteps .step',
  inspectorLabels: {
    plain: { en: 'Plain-English Role (For Everyone)', zh: '给非技术读者：它是干嘛的？' },
    deep:  { en: 'Technical & Business Deep-Dive', zh: '技术与业务深挖：底层机制' }
  },
  sampleTitle: {
    en: 'Anonymised Sample Records (Synthetic)',
    zh: '模拟脱敏数据样例（Anonymised Sample）'
  },
  traceDefaultNode: {
    red:   'manual_amend',
    blue:  'auto_rounding',
    green: 'dq_control'
  },
  baData: {
    close: {
      before: {
        pill: { en: 'Before · Legacy 1.0', zh: '改造前 · 旧系统 1.0' },
        time: { en: '6+ FTE · 11pm Panic', zh: '6+ 人力 · 晚 11 点救火' },
        steps: {
          en: [
            'Pull fragmented extracts from multiple tables where business facts and regulatory rules are tangled together.',
            'Manually maintain 12+ workaround Excel spreadsheets to patch upstream gaps and classification overrides.',
            'Run manual reconciliation against the General Ledger — discrepancies surface hours before the deadline.',
            'Call the one veteran who remembers the hidden formulas; submit under extreme stress with zero audit trail.'
          ],
          zh: [
            '从多张混杂了业务数据与监管逻辑的旧表中手工拉数，口径互相打架。',
            '人工维护十几张“打补丁”的 Excel 表来填补上游缺口与特殊分类。',
            '全靠手工与财务总账（GL）核对，往往在报送截止前几小时才爆出差异。',
            '只能紧急联系唯一记得暗坑公式的老员工救火，顶着高压提交，几乎没有可审计轨迹。'
          ]
        },
        verdict: {
          en: 'Result: Slow, fragile, un-auditable — fails right before submission.',
          zh: '结果：耗时、脆弱、不可审计，总在截止前夜崩盘。'
        }
      },
      after: {
        pill: { en: 'After · CRRA 2.0', zh: '改造后 · CRRA 2.0' },
        time: { en: '48h Earlier · 3+ FTE Saved', zh: '提前 48 小时 · 净省 3+ 人力' },
        steps: {
          en: [
            'One scheduled trigger fires Auto Query from a single unified Data Warehouse feed (3+6 Data Model).',
            'Data Quality Control & GL Reconciliation execute automatically before any report starts generating.',
            'If an exception requires human judgment, it routes to the single Manual Amend loop — clean, logged, re-verified.',
            'NFRA, PBOC, and 20+ branch reports generate in parallel with 100% automated cross-report validation.'
          ],
          zh: [
            '单一调度触发 Auto Query，从统一数仓入口拉取 3+6 数据模型。',
            '在生成任何报表前，自动完成数据质量巡检与总分核对（GL Recon），把脏数据挡在门外。',
            '真正需要人工判断的极少数例外，进入唯一可控的 Manual Amend 闭环，留痕修正并自动复检。',
            'NFRA、PBOC 与 20+ 分行报表并行自动生成，100% 通过跨表勾稽校验后直接交卷。'
          ]
        },
        verdict: {
          en: 'Result: 900+ reports delivered 48 hours earlier with full end-to-end lineage.',
          zh: '结果：900+ 报表提前 48 小时交付，全链路透明可审计。'
        }
      }
    },
    policy: {
      before: {
        pill: { en: 'Before · Legacy 1.0', zh: '改造前 · 旧系统 1.0' },
        time: { en: 'Weeks of IT Wait', zh: '数周 IT 排期等待' },
        steps: {
          en: [
            'Regulator issues an off-cycle rule update (e.g., new "Digital Economy" or "Agriculture" loan classification).',
            'Business team writes a formal IT Change Request because field logic is hardcoded inside IT-owned tables.',
            'Modifying one table breaks three downstream reports because business data and rules aren\'t separated.',
            'While waiting weeks for IT release, Finance builds yet another temporary Excel workaround.'
          ],
          zh: [
            '监管突发新口径（如新增“数字经济”或“涉农贷款”统计分类）。',
            '因为逻辑写死在 IT 管辖的数据库表里，业务必须提正式 IT 变更单排队。',
            '业务数据与规则耦合，改一处字段常常连带弄坏下游三张报表。',
            '为了赶报送窗口，财务团队被迫再新建一张临时 Excel，系统越来越臃肿。'
          ]
        },
        verdict: {
          en: 'Result: Every regulatory update permanently increases technical debt.',
          zh: '结果：每一次监管更新，都在永久性地增加系统技术债。'
        }
      },
      after: {
        pill: { en: 'After · CRRA 2.0', zh: '改造后 · CRRA 2.0' },
        time: { en: 'Fast · Zero IT Wait', zh: '极速响应 · 零 IT 排期' },
        steps: {
          en: [
            'Regulator issues a new reporting rule or classification definition.',
            'If the required data is already covered by the 3+6 Data Model Layer, Finance simply updates the downstream Low-Code Automation Suite (or config tables).',
            'If a brand-new attribute is not yet in the model, pre-reserved fields serve as an immediate manual temporary workaround until IT adds it cleanly.',
            'Next automated Dataiku run propagates the update cleanly across NFRA, PBOC, and Regional reports.'
          ],
          zh: [
            '监管发布新的报表口径或统计分类规则。',
            '只要所需字段已在 3+6 数据模型层覆盖范围内，财务只需调整下游低代码自动化套件（或配置表）即可快速满足，无需动数仓模型。',
            '若遇到模型层尚未覆盖的全新字段，提前设计的预留字段可立刻作为手工临时方案顶上，彻底不卡报送窗口。',
            '下一次 Dataiku 自动跑批即刻生效，NFRA、PBOC 和分行报表同步更新。'
          ]
        },
        verdict: {
          en: 'Result: Regulatory agility shifts from weeks of IT tickets to rapid business-owned iteration.',
          zh: '结果：合规响应速度从“数周 IT 排期”变为“业务自主快速迭代”。'
        }
      }
    },
    handover: {
      before: {
        pill: { en: 'Before · Legacy 1.0', zh: '改造前 · 旧系统 1.0' },
        time: { en: 'Single Point of Failure', zh: '单点人员依赖' },
        steps: {
          en: [
            'Calculations live inside undocumented scripts and nested Excel macros.',
            'When an output number looks wrong, the only diagnostic tool is asking the person who built it.',
            'When that person leaves or rotates, institutional memory vanishes overnight.',
            'The replacement spends months reverse-engineering — or gives up and starts another rebuild.'
          ],
          zh: [
            '核心计算逻辑藏在没有文档的脚本和层层嵌套的 Excel 宏里。',
            '一旦报表数字对不上，唯一的排查手段就是“打电话问当年写它的人”。',
            '核心人员一旦离职或轮岗，机构记忆一夜归零。',
            '接任者要么花几个月痛苦逆向工程，要么干脆推倒重来，陷入死循环。'
          ]
        },
        verdict: {
          en: 'Result: When the builder leaves, the system stops.',
          zh: '结果：建系统的人一走，系统就停摆。'
        }
      },
      after: {
        pill: { en: 'After · CRRA 2.0', zh: '改造后 · CRRA 2.0' },
        time: { en: '0 Disruption · Survived Platform Exit', zh: '0 中断 · 穿越平台更迭' },
        steps: {
          en: [
            'Visual low-code pipelines map 1:1 to business logic — every filter, join, and check is inspectable.',
            'Handover documentation on Confluence explains the "why" behind every rule, not just click steps.',
            'Non-technical Finance users were trained to own and maintain the system before I left.',
            'Two years later, when Dataiku retired bank-wide, the team migrated the transparent logic to a new tool instead of reverting.'
          ],
          zh: [
            '可视化低代码流水线与业务逻辑 1:1 对应，每一步筛选、关联和校验都清晰可见。',
            'Confluence 交接文档写清每一条规则“为什么这样设”，而不只是操作截图。',
            '离职前完成业务团队实战赋能，非技术背景的财务同事即可独立运维。',
            '两年后底层平台 Dataiku 退役，团队直接按清晰血缘迁移到新工具，未退回手工。'
          ]
        },
        verdict: {
          en: 'Result: Outlived its creator, then outlived its software platform.',
          zh: '结果：活得比我任期更长，甚至活得比底层软件平台更长。'
        }
      }
    }
  },
  traceInfo: {
    all: {
      cls: '',
      en: 'Showing the complete CRRA architecture: Bank Data Warehouse (3+6 Model) feeding 50+ low-code Dataiku pipelines across Control & Reporting modules.',
      zh: '当前为 CRRA 全景架构：上方为银行数仓（3+6 数据模型），下方为 Dataiku 低代码环境（50+ 流水线，分为核心控制模块与三大并行报送引擎）。'
    },
    green: {
      cls: 'mode-green',
      en: 'Automated Main Flow (Green): One scheduled trigger runs Auto Query → Data Quality & GL Reconciliation → Data Service → Parallel NFRA, PBOC & Regional report generation with zero human coordination.',
      zh: '绿色全自动主链路：单一调度触发 Auto Query → 自动数据质量与总分核对 → Data Service 分发 → NFRA、PBOC、分行三大报送引擎并行跑批，全程无需人工介入。'
    },
    red: {
      cls: 'mode-red',
      en: '11pm Anomaly Rescue Loop (Red): The ONLY human touchpoint. When Data Quality flags an upstream error, the operator reviews it in Manual Amend → uploads a patch to the 1:1 Amend Tables → re-runs DQ until 100% clean.',
      zh: '红色人工纠偏安全阀：全系统唯一允许人工碰数据的闭环。当 DQ 拦截到上游错数时，操作员在 Manual Amend 核查并上传补丁至 1:1 调整表，随后自动复检直至 100% 通过。'
    },
    blue: {
      cls: 'mode-blue',
      en: 'PBOC Auto Rounding Loop (Blue): PBOC requires strict rounding & zero-suppression rules that can shift aggregated totals. This intentional feedback loop feeds rounding adjustments back to Auto Query to keep all reports mathematically consistent.',
      zh: '蓝色 PBOC 尾差回环：央行报送对四舍五入和零值处理有严苛要求，尾差可能影响汇总勾稽。此回环将自动调平后的尾差传回 Auto Query，确保整套报表严丝合缝。'
    }
  },
  nodeData: {
    sources: {
      tag: { en: 'Upstream Input', zh: '上游数据源' },
      title: { en: 'Bank General Data Model + Transaction Systems', zh: '银行通用数据模型 + 交易处理系统' },
      plain: {
        en: 'The raw "ingredients" from the bank\'s core database: every corporate client, loan contract, and repayment record. Everything enters through ONE single front door so different reports never start from different numbers.',
        zh: '银行底层核心数据库里的“原材料”（客户信息、贷款台账、交易明细）。所有上游数据被收口到唯一入口，彻底杜绝“A 报表和 B 报表从一开始取数就不同源”的问题。'
      },
      deep: {
        en: 'The Bank General Data Model is the primary source of truth. Where general warehouse schemas lack specific China regulatory attributes (e.g., collateral sub-types or specific deal flags), supplementary transaction-process system data in the same warehouse fills the gap before entering Layer 1.',
        zh: '以行内通用数据模型为主源；针对通用模型缺失的中国本地监管字段（如细化担保方式、特定交易标识），由同数仓内的交易处理系统数据补充，经统一入口汇入核心层。'
      },
      snippetLabel: { en: 'Ingestion Contract', zh: '接入契约示意' },
      snippet: 'SOURCE_1: dw_bank_general_model (Primary Truth)\nSOURCE_2: dw_tx_process_system  (Regulatory Gap Fill)\nINGESTION: Single Entry -> CRRA Core Tables (Daily/Monthly)'
    },
    core_tables: {
      tag: { en: 'Layer 1 · Core Model', zh: '第一层 · 核心本表' },
      title: { en: '3 Core Tables (Corp_Cust, Corp_Loan, Indiv_Loan)', zh: '3 张核心本表（纯业务事实层）' },
      plain: {
        en: 'Clean, stable records of objective business facts — who the customer is, how much was lent, interest rate, overdue status. They know NOTHING about changing regulatory rules, so policy updates never break them.',
        zh: '只记录客观发生的业务事实——客户是谁、贷了多少钱、利率多少、是否逾期。这 3 张表完全不掺杂多变的监管口径，因此监管怎么改政策，都不会动摇底层数据。'
      },
      deep: {
        en: 'Corp_Cust (1 record/entity, PK) joins to Corp_Loan (1 record/loan note) in a star schema. Indiv_Loan deliberately collapses individual PII into the transaction table to avoid creating a centralised, queryable PII store — an architectural risk-reduction decision.',
        zh: 'Corp_Cust（一户一行）与 Corp_Loan（一笔借据一行）构成星型关联；Indiv_Loan 则刻意不建独立个人客户表，将个人敏感信息（PII）下沉至交易表，从架构层面消除集中泄露风险。'
      },
      snippetLabel: { en: 'Schema Overview', zh: '结构概览' },
      snippet: 'Corp_Cust  (PK: cust_id)   -- Legal entity attributes\nCorp_Loan  (FK: cust_id)   -- Corporate loan notes (Star)\nIndiv_Loan (PK: loan_id)   -- Retail loans (PII collapsed)'
    },
    amend_tables: {
      tag: { en: 'Layer 2 · Agility Layer', zh: '第二层 · 弹性规则层' },
      title: { en: '6 CRRA Amend Tables (3 Mirrors + 3 Special Rules)', zh: '6 张调整表（3 张镜像纠偏 + 3 张特殊规则）' },
      plain: {
        en: 'The shock absorber. Whenever upstream data has a mistake or a regulator invents a new reporting label, Finance staff edit these 6 simple tables directly — no IT tickets, no code changes, no weeks of waiting.',
        zh: '整套系统的“减震器”。不管是上游系统突然报错，还是监管临时加新标签，财务团队只需直接改这 6 张标准表即可生效——不用提 IT 需求、不用改代码、不用等排期。'
      },
      deep: {
        en: '3 Mirror Tables share the exact column schema of the 3 Core Tables for self-service overrides. 3 Special Rule Tables isolate volatile policy classifications (SP_Industry), non-standard entities designed to self-retire (SP_CustID), and legacy product anomalies (SP_Deal).',
        zh: '3 张镜像表与本表字段 1:1 完全一致，支持批量覆盖纠偏；3 张特殊规则表分别承接高频变动政策标签（SP_Industry）、可随上游改善自动退役的实体例外（SP_CustID）与历史遗留产品隔离（SP_Deal）。'
      },
      snippetLabel: { en: 'Override Priority Logic', zh: '覆盖优先级逻辑' },
      snippet: 'COALESCE(amend.field_val, core.field_val) AS final_val\n-- Core table remains untouched; every override is auditable.'
    },
    auto_query: {
      tag: { en: 'Control · Entry Gate', zh: '控制层 · 唯一入口' },
      title: { en: 'Auto Query', zh: 'Auto Query（自动统一取数）' },
      plain: {
        en: 'The starting gun. One scheduled click pulls the latest merged data (Core + Amend) from the warehouse and kicks off the entire 50+ pipeline chain automatically.',
        zh: '发令枪。单一调度触发后，自动从数仓拉取已合并调整规则的统一视图，并串联启动下游全部 50+ 流水线，无需人工盯盘。'
      },
      deep: {
        en: 'Acts as the sole interface between Dataiku and the Bank Data Warehouse. Orchestrated via Dataiku Scenarios so every downstream module (DQ, NFRA, PBOC, Regional) operates on the exact same frozen data snapshot.',
        zh: 'Dataiku 与银行数仓之间的唯一接口，通过 Dataiku Scenarios 编排触发，确保下游所有模块（质检、NFRA、PBOC、分行）均基于同一份冻结快照运算。'
      },
      snippetLabel: { en: 'Scenario Trigger', zh: '调度链示意' },
      snippet: 'TRIGGER: Monthly_Close_Scenario\n  1. Pull CRRA_Unified_View (Core + Amend)\n  2. Fire Data_Quality_Control immediately'
    },
    dq_control: {
      tag: { en: 'Control · Quality Gate', zh: '控制层 · 质量门禁' },
      title: { en: 'Data Quality Control & GL Reconciliation', zh: '数据质量门禁与总分核对（GL Recon）' },
      plain: {
        en: 'The automated customs inspector. Before a single report is generated, it checks for missing fields, weird outliers, and verifies that total loan balances match the bank\'s official General Ledger to the cent.',
        zh: '全自动“海关安检”。在生成任何一张报表之前，自动拦截缺失字段、异常值，并将模型里的贷款总额与银行财务总账（GL）精确核对到分，绝不让错数流进报表。'
      },
      deep: {
        en: 'Bound directly to Auto Query — runs automatically on every pull. Catches GL-to-subledger discrepancies at the source rather than during regulatory review. Every production submission must pass 100% of automated DQ and GL reconciliation gates.',
        zh: '与 Auto Query 强绑定，每次取数自动执行。把过去在交卷前才发现的总分不平问题提前到源头拦截；生产环境要求 100% 通过校验规则方可放行。'
      },
      snippetLabel: { en: 'Sample GL Recon Gate', zh: '总分核对规则样例' },
      snippet: 'CHECK_GL_01: ABS(SUM(Corp_Loan.bal) - GL_1301_Total) == 0.00\nCHECK_DQ_04: Corp_Cust.industry_code IS NOT NULL\nSTATUS: FAIL -> Route flagged rows to Manual Amend'
    },
    data_service: {
      tag: { en: 'Control · Distribution', zh: '控制层 · 统一分发' },
      title: { en: 'Data Service', zh: 'Data Service（受控数据分发）' },
      plain: {
        en: 'The clean handoff station. Once data passes all quality checks, Data Service hands the exact same validated dataset to the NFRA, PBOC, and Regional teams in parallel.',
        zh: '标准中转站。数据通过全部安检后，由它把同一份完全干净、校验通过的底表并行分发给 NFRA、PBOC 和分行三大报送引擎。'
      },
      deep: {
        en: 'Decouples the control layer from downstream report logic. Because all three regulatory modules consume from this single validated handoff, cross-framework contradictions (like NFRA 1104 vs EAST) disappear structurally.',
        zh: '将控制层与下游报表逻辑彻底解耦。由于所有监管框架均消费这一份受控数据集，跨框架数据打架（如 1104 与 EAST 长期对不平）从结构上被消除。'
      },
      snippetLabel: { en: 'Controlled Handoff', zh: '分发契约' },
      snippet: "IF dq_status == 'PASS':\n  DISTRIBUTE -> [NFRA_Module, PBOC_Module, Regional_Module]"
    },
    manual_amend: {
      tag: { en: 'Control · Safety Valve', zh: '控制层 · 唯一人工入口' },
      title: { en: 'Manual Amend (4-Step Containment Loop)', zh: 'Manual Amend（四步可控人工纠偏）' },
      plain: {
        en: 'You can\'t automate human judgment, so instead of banning humans, we gave them ONE safe, auditable lane: inspect flagged errors → prepare the fix → upload to Amend Tables → auto-recheck until green.',
        zh: '你无法完全自动化人类判断，但可以把人工干预关进唯一安全、可审计的“笼子”里：看质检报错 → 准备修正表 → 上传至调整表 → 自动复检直到全绿。'
      },
      deep: {
        en: 'A deliberate containment design: restricts direct human data modification to a single logged workflow. Operators never edit final report cells in Excel; every correction flows back into the warehouse Amend Tables so all 900+ reports stay in sync.',
        zh: '刻意的风险隔离设计：严禁在最终报表 Excel 里手工改数。所有修正必须回流至数仓调整表并重新跑通校验，确保 900+ 报表始终同源一致。'
      },
      snippetLabel: { en: '4-Step Safe Loop', zh: '四步纠偏闭环' },
      snippet: '1. Review DQ Exception Report\n2. Generate patch in Manual Amend\n3. Upload to Warehouse Amend Table (Audit logged)\n4. Re-run Auto Query + DQ -> Verify 100% PASS'
    },
    nfra: {
      tag: { en: 'Reporting · Regulator 1', zh: '报送引擎 · 金管总局' },
      title: { en: 'NFRA Report Module (1104 Framework)', zh: 'NFRA 报送模块（1104 体系）' },
      plain: {
        en: 'Automatically generates all NFRA 1104 regulatory templates, compares them against last month to highlight big movements, archives a snapshot for auditors, and checks that numbers match across every table.',
        zh: '自动生成全套 1104 监管报表，自动对比上期做异动分析，自动存档历史快照供审计追溯，并执行全套表间勾稽校验。'
      },
      deep: {
        en: 'Chains report generation, prior-period movement analysis, History Storage, and Cross-Validation automatically. Because CRRA was designed from Day 1 with cross-department lineage in mind, Finance (1104) and Operations (EAST) draw from the exact same source — resolving their longstanding reconciliation gap at the root.',
        zh: '将报表生成、环比异动分析、历史快照存储与表间校验串成自动化链条。由于从第一天就以跨部门“数出同源”为目标设计，财务部（1104）与业务部（EAST）从源头共享同一底表，从根本上消除了长期对账差异。'
      },
      snippetLabel: { en: 'Chained Pipeline', zh: '串联流程' },
      snippet: 'NFRA_Gen -> Movement_Analysis -> History_Snapshot\n                              -> Cross_Validation (100% Gate)'
    },
    pboc: {
      tag: { en: 'Reporting · Regulator 2', zh: '报送引擎 · 人民银行' },
      title: { en: 'PBOC Report Module', zh: 'PBOC 报送模块（央行体系）' },
      plain: {
        en: 'Generates all People\'s Bank of China reports with movement analysis, audit history, cross-checks, and automatic submission metadata formatting — from the exact same clean data as NFRA.',
        zh: '基于与 NFRA 完全相同的干净底表，自动产出央行全套报表、异动分析、历史留档、跨表校验，并自动导出符合报送标准的元数据格式。'
      },
      deep: {
        en: 'Mirrors the NFRA modular design (Report + Movement + History + Cross-Validation) while adding PBOC-specific metadata export formatting and connecting to the Auto Rounding engine.',
        zh: '复用与 NFRA 同构的模块化设计，并额外内建央行专用的报送元数据导出模块，同时对接自动尾差调平引擎。'
      },
      snippetLabel: { en: 'PBOC Pipeline', zh: '央行串联流程' },
      snippet: 'PBOC_Gen + Metadata_Export -> History_Snapshot\n                           -> Cross_Validation -> Auto_Rounding'
    },
    auto_rounding: {
      tag: { en: 'PBOC Special · Feedback Loop', zh: '央行专属 · 尾差回环' },
      title: { en: 'PBOC Auto Rounding', zh: 'PBOC 自动尾差调平（反馈回环）' },
      plain: {
        en: 'When thousands of loans are rounded to the nearest ten-thousand RMB, the rounded parts sometimes stop adding up to the total by 0.01. This module fixes those rounding differences automatically and loops back so every table agrees.',
        zh: '几千笔贷款汇总折算成万元并四舍五入后，明细加总经常和合计数差 0.01。这个模块会自动执行央行规定的尾差调平与去零规则，并将结果回传上游保持全表一致。'
      },
      deep: {
        en: 'Handles PBOC-mandated rounding and zero-suppression adjustments. Because rounding adjustments can alter upstream aggregation totals, the feedback loop back into Auto Query is intentional and necessary for mathematical consistency across the full report set.',
        zh: '自动处理央行强制的舍入与去零调整。由于尾差调整会反向影响上级汇总口径，刻意设计了一条回传至 Auto Query 的反馈回路，确保整套报表数学严密一致。'
      },
      snippetLabel: { en: 'Intentional Feedback Loop', zh: '刻意设计的反馈回路' },
      snippet: 'IF SUM(rounded_rows) != rounded_total:\n  APPLY PBOC_Rounding_Rule -> FEEDBACK to Auto_Query'
    },
    regional: {
      tag: { en: 'Reporting · 20+ Branches', zh: '报送引擎 · 20+ 分行' },
      title: { en: 'Regional Report Module', zh: '分行本地化报送模块（20+ 实体）' },
      plain: {
        en: 'Over 20 local branches each have regional regulators asking for slightly different local reports. Instead of 20 separate systems, they all plug into the same central engine.',
        zh: '全国 20 多个分行实体各有属地监管的个性化报表需求。无需建 20 套系统，全部复用同一套中心数据底座，仅在末端按属地逻辑输出。'
      },
      deep: {
        en: 'Applies jurisdiction-specific filters and templates across 20+ branch entities on top of the validated Data Service output — scaling to 900+ total report outputs (templates × entities) without duplicating ingestion or DQ logic.',
        zh: '在统一校验通过的 Data Service 之上，按 20+ 分行实体的属地监管要求加载差异化模板，将总报送规模扩展至 900+ 张报表而零重复清洗逻辑。'
      },
      snippetLabel: { en: 'Scale Multiplier', zh: '规模复用' },
      snippet: '900+ Reports = Report_Templates × 20+ Branch_Entities\nShared Ingestion + Shared DQ + Localised Output'
    }
  },
  modelData: {
    corp_cust: {
      layer: 'core',
      badge: { en: 'Layer 1 · Core Table', zh: '第一层 · 核心本表' },
      name: 'Corp_Cust',
      desc: {
        en: 'One record per corporate legal entity. Stores slow-changing customer attributes (industry code, enterprise scale, unified social credit code, geography, credit limits). Extensible via computed fields without modifying base columns.',
        zh: '一户企业一行记录（唯一主键）。存放低频变动的客户基础属性（国标行业、企业规模、统一社会信用代码、注册地区、授信额度），可通过计算字段扩展而不破坏表结构。'
      },
      why: {
        en: 'Why separate from Corp_Loan? Customer attributes rarely change, while loan transactions change daily. Separating them into a star schema means updating a client\'s scale propagates to all their loans automatically.',
        zh: '为什么要和贷款表拆开？客户属性几个月才变一次，贷款借据天天在变。拆成星型模型后，客户属性一处更新，名下所有贷款自动生效。'
      },
      cols: [
        { k: 'cust_id', tag: 'PK' }, { k: 'entity_name' }, { k: 'gb_industry' }, { k: 'ent_scale' }, { k: 'region_code' }
      ],
      rows: [
        ['C-10042', 'Apex Mfg Co. (Anon)', 'C3910', 'Medium', '310000'],
        ['C-10089', 'Harbor Agri Ltd. (Anon)', 'A0111', 'Small', '440300'],
        ['C-10115', 'CloudGrid Tech (Anon)', 'I6510', 'Micro', '110000']
      ]
    },
    corp_loan: {
      layer: 'core',
      badge: { en: 'Layer 1 · Core Table', zh: '第一层 · 核心本表' },
      name: 'Corp_Loan',
      desc: {
        en: 'Transaction-level granularity: one record per loan note, linked to Corp_Cust via cust_id in a star schema. Captures branch, currency, principal, balance, interest rate, overdue days, five-tier classification, and collateral type.',
        zh: '借据级细粒度：一笔贷款借据一行，通过 cust_id 与 Corp_Cust 关联。涵盖所属分行、币种、本金、余额、利率、逾期天数、五级分类与担保方式。'
      },
      why: {
        en: 'Why deliberate denormalisation? Keeping collateral type and key metrics directly on the loan note avoided months of over-normalised table joins and let the system ship in 3 months.',
        zh: '为何适度反范式？把担保方式等核心字段直接保留在借据层，避免过度拆表带来数月开发延期，确保 3 个月内按期投产。'
      },
      cols: [
        { k: 'loan_id', tag: 'PK' }, { k: 'cust_id', tag: 'FK' }, { k: 'branch' }, { k: 'ccy' }, { k: 'balance_rmb' }, { k: 'five_tier' }
      ],
      rows: [
        ['LN-88201', 'C-10042', 'SH-01', 'CNY', '15,000,000.00', 'Pass'],
        ['LN-88245', 'C-10089', 'SZ-02', 'CNY', '4,200,000.00', 'Pass'],
        ['LN-88310', 'C-10115', 'BJ-01', 'USD', '8,650,000.00', 'Special Mention']
      ]
    },
    indiv_loan: {
      layer: 'core',
      badge: { en: 'Layer 1 · Core Table', zh: '第一层 · 核心本表' },
      name: 'Indiv_Loan',
      desc: {
        en: 'Retail loan transactions with NO separate individual customer master table. Minimal required customer attributes are collapsed directly into the transaction record.',
        zh: '个人贷款交易表，刻意不建独立的个人客户主表。监管必需的少量个人维度直接下沉至交易记录内。'
      },
      why: {
        en: 'Privacy & Risk Reduction by Design: A standalone individual customer table would create a centralised, queryable PII store with zero operational need. Collapsing it eliminates that attack surface at the architectural level.',
        zh: '架构级隐私降险：单独建个人客户表会在数仓中制造一个集中可查的 PII 高危库，毫无业务必要。将其下沉到借据表，从源头消除数据泄露攻击面。'
      },
      cols: [
        { k: 'loan_id', tag: 'PK' }, { k: 'branch' }, { k: 'product_type' }, { k: 'balance_rmb' }, { k: 'overdue_days' }, { k: 'pii_store' }
      ],
      rows: [
        ['IL-50112', 'SH-01', 'Mortgage', '2,450,000.00', '0', 'Collapsed (No Master)'],
        ['IL-50198', 'GZ-03', 'Auto Loan', '185,000.00', '12', 'Collapsed (No Master)']
      ]
    },
    mirror_amend: {
      layer: 'amend',
      badge: { en: 'Layer 2 · 3 Mirror Tables', zh: '第二层 · 3 张 1:1 镜像表' },
      name: 'Corp_Cust_Amend / Corp_Loan_Amend / Indiv_Loan_Amend',
      desc: {
        en: 'Structurally identical to the 3 Core Tables, column for column. When upstream systems send a wrong value at 11pm before a deadline, business users write the corrected row here — instantly overriding the core value downstream.',
        zh: '与 3 张核心本表字段 1:1 完全一致。当报送前夜上游系统突然传错数据时，业务人员直接把修正行写入镜像表，下游自动优先覆盖，全程留痕。'
      },
      why: {
        en: 'Why mirrors instead of a custom exception UI? Zero IT development, zero learning curve for anyone who already knows the core tables, and supports fast batch corrections.',
        zh: '为什么用镜像表代替定制异常系统？零 IT 开发成本、零学习门槛（懂本表就会填），且支持在紧急窗口内一次批量修正多字段。'
      },
      cols: [
        { k: 'loan_id', tag: 'PK' }, { k: 'five_tier (override)' }, { k: 'amend_reason' }, { k: 'updated_by' }
      ],
      rows: [
        ['LN-88310', 'Pass', 'Upstream feed lag — credit committee approved', 'fin_ops_02']
      ]
    },
    sp_industry: {
      layer: 'amend',
      badge: { en: 'Layer 2 · Policy Rule Table', zh: '第二层 · 政策分类映射表' },
      name: 'SP_Industry',
      desc: {
        en: 'Maps standard industry codes to fast-changing regulatory policy tags (e.g., Digital Economy, Green Finance, Agricultural Loans, Strategic Emerging Industries).',
        zh: '将国标行业代码映射到高频变动的监管政策标签（如数字经济、绿色金融、涉农贷款、战略性新兴产业等）。'
      },
      why: {
        en: 'Policy Elasticity: Regulators frequently redefine policy sectors. Isolating these mappings here means core tables and pipeline code never change when a new policy circular drops.',
        zh: '政策弹性隔离：监管经常调整扶持行业口径。把映射关系独立到这张表里，新政策下发时只需改几行配置，核心表和流水线代码一行不改。'
      },
      cols: [
        { k: 'gb_industry', tag: 'PK' }, { k: 'digital_econ_flag' }, { k: 'agri_loan_flag' }, { k: 'effective_date' }
      ],
      rows: [
        ['I6510', 'Y (Core Digital)', 'N', '2024-01-01'],
        ['A0111', 'N', 'Y (Agri-Primary)', '2023-07-01'],
        ['C3910', 'Y (Smart Mfg)', 'N', '2024-01-01']
      ]
    },
    sp_custid: {
      layer: 'amend',
      badge: { en: 'Layer 2 · Self-Retiring Rules', zh: '第二层 · 可退役例外表' },
      name: 'SP_CustID',
      desc: {
        en: 'Handles edge-case legal entities with non-standard regulatory reporting requirements (e.g., special sovereign/platform entities).',
        zh: '专门处理少数具有非标监管报送要求的特殊客户实体（如特定平台或主权类机构）。'
      },
      why: {
        en: 'Designed to Self-Retire: Instead of polluting main pipelines with "if cust_id == X" hardcoding, exceptions are quarantined here and automatically shrink as upstream data quality improves.',
        zh: '为“自动退役”而设计：绝不在主流程里写死 if cust_id == X，而是把例外隔离在此，随着上游源数据质量改善，这张表会自然变空并退役。'
      },
      cols: [
        { k: 'cust_id', tag: 'PK' }, { k: 'override_sector' }, { k: 'expiry_review' }
      ],
      rows: [
        ['C-90012', 'Public_Infra_Special', 'Retire when core CRM updated']
      ]
    },
    sp_deal: {
      layer: 'amend',
      badge: { en: 'Layer 2 · Legacy Isolation', zh: '第二层 · 历史遗留隔离表' },
      name: 'SP_Deal',
      desc: {
        en: 'Isolates legacy system anomalies and non-standard historical product lines that cannot be classified through standard logic.',
        zh: '隔离历史遗留系统异常与无法走常规分类逻辑的非标旧产品交易。'
      },
      why: {
        en: 'Keeps the Main Pipeline Clean: Every bank has 5-year-old legacy deals that break standard rules. Quarantining them in SP_Deal prevents legacy noise from distorting the architecture for 99% of normal business.',
        zh: '保护主干道洁净：每家银行都有几笔打破常规的历史遗留交易。把它们关进 SP_Deal 隔离区，避免 1% 的历史包袱污染 99% 的标准流水线。'
      },
      cols: [
        { k: 'loan_id', tag: 'PK' }, { k: 'legacy_product_map' }, { k: 'notes' }
      ],
      rows: [
        ['LN-00419', 'Trade_Fin_Legacy_A', 'Pre-2019 migrated deal; matures 2025']
      ]
    }
  },
  stressData: {
    base: {
      impact: [], safe: [], focus: null,
      text: { en: '', zh: '' }
    },
    policy: {
      impact: ['sp_industry'],
      safe: ['corp_cust', 'corp_loan', 'indiv_loan'],
      focus: 'sp_industry',
      text: {
        en: 'Policy Update Absorbed: Business user adds 2 mapping rows in SP_Industry (highlighted in amber). All 3 Core Tables (green) stay 100% untouched — zero IT tickets, zero code changes, same-day rollout across all 900+ reports.',
        zh: '新规已被优雅吸收：业务人员仅需在 SP_Industry（琥珀色高亮）中新增 2 行映射配置；3 张核心业务本表（绿色保护）纹丝不动——零 IT 工单、零代码改动，当天同步生效至 900+ 张报表。'
      }
    },
    error: {
      impact: ['mirror_amend'],
      safe: ['corp_cust', 'corp_loan', 'indiv_loan'],
      focus: 'mirror_amend',
      text: {
        en: '11pm Error Contained: Data Quality Control flags a bad upstream feed. Operator writes the verified correction into the 1:1 Mirror Amend Table (amber) and re-runs DQ. Core tables remain clean; audit trail is preserved; deadline met without panic.',
        zh: '晚 11 点错数已被安全拦截：质检门禁标出上游异常后，操作员将核实后的修正行写入 1:1 镜像调整表（琥珀色高亮）并自动复检。核心表不被污染、全程留痕，从容按时交卷。'
      }
    }
  },
  mobileTopoLayers: [
    {
      label: { en: '1 · Bank Data Warehouse (3+6 Data Model)', zh: '1 · 银行数仓（3+6 数据模型）' },
      items: [
        { id: 'sources', tone: 'slate', title: { en: 'Upstream Feeds', zh: 'Upstream Feeds（上游数据源）' }, sub: { en: 'Bank General Model + Transaction Systems · Single Ingestion Feed', zh: '行内通用模型 + 交易处理系统 · 唯一接入口' } },
        { id: 'core_tables', tone: 'green', title: { en: '3 Core Tables (本表)', zh: '3 张核心本表（纯业务事实层）' }, sub: { en: 'Corp_Cust · Corp_Loan · Indiv_Loan (PII Collapsed)', zh: 'Corp_Cust · Corp_Loan · Indiv_Loan（个人去库化）' } },
        { id: 'amend_tables', tone: 'amber', title: { en: '6 Amend Tables (调整表)', zh: '6 张调整表（弹性规则层）' }, sub: { en: '3 Mirror Overrides · SP_Industry · SP_CustID · SP_Deal', zh: '3 张 1:1 镜像表 · SP_Industry · SP_CustID · SP_Deal' } }
      ]
    },
    {
      label: { en: '2 · Dataiku Control Module', zh: '2 · Dataiku 核心控制模块' },
      items: [
        { id: 'auto_query', tone: 'blue', title: { en: 'Auto Query', zh: 'Auto Query（自动统一取数）' }, sub: { en: 'Single scheduled trigger · Frozen snapshot', zh: '单一调度触发 · 统一冻结快照' } },
        { id: 'dq_control', tone: 'blue', title: { en: 'Data Quality & GL Recon', zh: 'Data Quality & GL Recon（质检与总分核对）' }, sub: { en: 'Blocks bad data at source · 100% gate', zh: '源头拦截错数 · 100% 强制门禁' } },
        { id: 'data_service', tone: 'green', title: { en: 'Data Service (Handoff)', zh: 'Data Service（受控数据分发）' }, sub: { en: 'Single validated dataset to all reporting engines', zh: '同一份干净底表并行分发三大引擎' } },
        { id: 'manual_amend', tone: 'rose', title: { en: 'Manual Amend', zh: 'Manual Amend（唯一人工纠偏入口）' }, sub: { en: 'Only human intervention · 4-step safety valve', zh: '全系统唯一人工安全阀 · 四步闭环' } }
      ]
    },
    {
      label: { en: '3 · Parallel Reporting Engines (50+ Pipelines)', zh: '3 · 并行报送引擎（50+ 流水线）' },
      items: [
        { id: 'nfra', tone: 'blue', title: { en: 'NFRA Report Module (1104)', zh: 'NFRA 报送模块（1104 体系）' }, sub: { en: 'Report Gen + Movement → History → Cross-Validation (1104 ↔ EAST)', zh: '生成 + 异动 → 历史快照 → 跨表校验（1104 ↔ EAST 同源）' } },
        { id: 'pboc', tone: 'blue', title: { en: 'PBOC Report Module', zh: 'PBOC 报送模块（央行体系）' }, sub: { en: 'Report + Movement + History + Cross-Check + Metadata Export', zh: '报表 + 异动 + 留档 + 校验 + 报送元数据导出' } },
        { id: 'auto_rounding', tone: 'blue', title: { en: 'PBOC Auto Rounding', zh: 'PBOC 自动尾差调平' }, sub: { en: 'Loops back to Auto Query ↻ · Zero-suppression & rounding', zh: '回传 Auto Query ↻ · 舍入与去零调平' } },
        { id: 'regional', tone: 'blue', title: { en: 'Regional Report Module (20+ Branch Entities)', zh: '分行本地化报送模块（20+ 实体）' }, sub: { en: 'Same validated core data, jurisdiction-specific branch logic', zh: '共用校验底表 · 属地分行差异化输出' } }
      ]
    }
  ],
  traceNodesMap: {
    green: ['sources', 'core_tables', 'auto_query', 'dq_control', 'data_service', 'nfra', 'pboc', 'regional'],
    red:   ['dq_control', 'manual_amend', 'amend_tables', 'core_tables'],
    blue:  ['pboc', 'auto_rounding', 'auto_query']
  }
};
