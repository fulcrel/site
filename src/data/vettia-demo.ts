export type Lang = "en" | "zh";

export interface DemoFile {
  path: string;
  sizeLabel: string;
  language: string;
  referenced: boolean;
  content: string;
}

export interface DemoDimension {
  code: "D1" | "D2" | "D3";
  weight: number;
  layer: "fundamental" | "craft";
  threshold: number;
  score: number;
  grade: "L1" | "L2" | "L3" | "L4";
  label: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  note: Record<Lang, string>;
}

export interface DemoSession {
  id: "pass" | "reject";
  tabLabel: Record<Lang, string>;
  candidateName: Record<Lang, string>;
  role: string;
  targetLevel: Record<Lang, string>;
  levelPassed: boolean;
  recommendation: "STRONG_YES" | "NO";
  recommendationLabel: Record<Lang, string>;
  confidence: "HIGH" | "MEDIUM";
  weightedScore: number;
  fundamentalScore: number;
  craftScore: number;
  minWeightedTotal: number;
  verdictHeadline: Record<Lang, string>;
  summary: Record<Lang, string>;
  redLines: Array<{ code: string; shortLabel: Record<Lang, string>; detail: Record<Lang, string> }>;
  levelGaps: Record<Lang, string[]>;
  dimensions: DemoDimension[];
  highlights: Record<Lang, string[]>;
  concerns: Record<Lang, string[]>;
  nextRoundFocus: Record<Lang, string[]>;
  archiveName: string;
  archiveSize: string;
  candidateNotes: Record<Lang, string>;
  files: DemoFile[];
}

export const PROBLEM_BRIEF = {
  title: {
    en: "Group AA Expense Splitter & Settlement Tool (Open-Ended Project)",
    zh: "聚餐 / 旅行多人 AA 记账与结算工具（开放项目）",
  },
  duration: {
    en: "60 minutes · Any IDE, language & AI tools · Local run",
    zh: "限时 60 分钟 · 不限语言、IDE 与 AI 工具 · 本地跑通即可",
  },
  publicPrompt: {
    en: `Design and build a minimal working prototype of a Group AA Expense Splitter & Settlement Tool (Web, CLI, or desktop — your choice).

60 minutes is not about shipping a finished commercial app. It is a microscope for how you approach a project end-to-end:
1. Product Design — How do you make logging expenses and reading "who pays whom" effortless? What do you cut for a 60-min MVP?
2. Architecture — How do you separate core ledger/settlement logic, persistence, and UI cleanly?
3. Logical Rigor — Are money math, indivisible remainder cents, and edits/deletes airtight?
4. AI Steering & Verification — How do you keep AI focused and prove your invariants work?`,
    zh: `请设计并实现一个「聚餐 / 旅行多人 AA 记账与结算工具」的最小可运行原型（本地 Web、CLI 或桌面形态不限，语言与 AI 工具不限，本地跑通即可）。

60 分钟的目标不是做成一款商业记账 App，而是展现你从 0 到 1 做一个项目的整体思路：
1. 产品设计：如何把“谁付钱、谁参与、最后谁给谁转多少”做到零心智负担？60 分钟里先做什么、砍掉什么？
2. 架构设计：账本、消费流水、结算引擎与持久化如何清晰解耦？
3. 逻辑严密性：金额精度、除不尽尾差、改账/删账后的总账守恒是否无懈可击？
4. AI 协同与验证：如何有效约束 AI 并通过针对性测试证明核心账务逻辑正确？`,
  },
  hiddenRubric: {
    en: `[Server-only hidden_rubric — stripped from candidate API]
• D1 Thinking & Problem Framing (40%): Cuts scope ruthlessly (no login/OCR/FX bloat); uses integer cents/Decimal (no binary floats); handles 100.00 / 3 penny conservation (33.34 + 33.33 + 33.33 = 100.00); enforces zero-sum balance invariant on edits/deletes.
• D2 Architecture & System Design (40%): Pure settlement engine cleanly decoupled from atomic persistence (.tmp + rename) and UI; restrained abstractions without framework bloat.
• D3 AI Collaboration & Verification (20%): Catches AI's classic float-rounding bug; writes high-signal edge-case unit tests; delivers clean code free of dead boilerplate.`,
    zh: `【仅面试官与 AI 评审可见 · 接口层对候选人严格剥离】
• D1 思维与问题定义（40%）：产品减法清醒（砍掉登录/OCR/汇率）；金额计算禁二进制浮点（统一整数分 cents/Decimal）；严谨处理 100/3 除不尽尾差守恒（33.34+33.33+33.33=100.00）；改/删账单满足净额零和守恒。
• D2 架构与系统设计（40%）：纯结算计算引擎与原子持久化（tmp+rename）及交互视图解耦清晰、克制无过度工程。
• D3 AI 协同与落地验证（20%）：主动纠偏 AI 初版浮点四舍五入缺陷，编写高信号守恒回归测试，代码干净无冗余死代码。`,
  },
};

export const DEMO_SESSIONS: Record<"pass" | "reject", DemoSession> = {
  pass: {
    id: "pass",
    tabLabel: {
      en: "Sample A: Senior Pass (84/100)",
      zh: "样例 A：高级工程师通过 (84/100)",
    },
    candidateName: {
      en: "Lin Zhixing (Demo)",
      zh: "林知行（演示样例）",
    },
    role: "Senior Full-Stack Engineer",
    targetLevel: {
      en: "Senior Engineer",
      zh: "高级工程师",
    },
    levelPassed: true,
    recommendation: "STRONG_YES",
    recommendationLabel: {
      en: "Strong Yes",
      zh: "AI 强烈推荐",
    },
    confidence: "HIGH",
    weightedScore: 84,
    fundamentalScore: 85,
    craftScore: 80,
    minWeightedTotal: 75,
    verdictHeadline: {
      en: "Sharp MVP restraint with airtight financial invariants & clean architecture — Strong Yes",
      zh: "产品减法清醒、财务与架构逻辑严密的高级通才候选人，建议强烈推荐进入二面",
    },
    summary: {
      en: "Demonstrated strong first-principles product scoping and senior end-to-end engineering rigor. Ruthlessly cut login, OCR, and FX bloat to focus on the core AA expense & minimal-transfer loop. Enforced integer-cent arithmetic with deterministic penny-remainder conservation (zero-sum guaranteed), decoupled the pure ledger engine from atomic crash-safe storage, and caught & fixed the AI's initial float-rounding bug with targeted regression tests.",
      zh: "候选人展现了清晰的产品减法思维与扎实的高级工程师端到端交付素养。面对开放的多人 AA 记账题目，主动砍掉登录、汇率与 OCR 等外围噪音，聚焦“多人垫付录入 → 最小转账结算”核心闭环；财务逻辑严密，全程采用整数分（cents）消除浮点误差并确定性分配除不尽尾差（保证净余额严格零和守恒）；核心纯计算引擎与原子持久化存储解耦干净，且通过针对性反例单测验证了关键不变量。",
    },
    redLines: [],
    levelGaps: { en: [], zh: [] },
    dimensions: [
      {
        code: "D1",
        weight: 40,
        layer: "fundamental",
        threshold: 70,
        score: 86,
        grade: "L4",
        label: { en: "Thinking & Problem Framing", zh: "思维与问题定义" },
        shortDesc: {
          en: "First-principles scoping, assumption convergence, edge-case rigor",
          zh: "脑子清不清：抓住问题本质、收敛留白假设、核心逻辑与边界推理严密",
        },
        note: {
          en: "Decisive product scoping focused on who paid, who joined, and minimum transfers. Eliminated floating-point drift via integer cents and deterministically distributed indivisible remainders (100/3 -> 33.34, 33.33, 33.33) with zero-sum conservation and complete input validation.",
          zh: "产品范围取舍果断，直击“谁付钱、谁参与、最少转几次账”核心痛点；金额运算严谨采用整数分并确定性处理 100/3 除不尽尾差，所有净额满足零和守恒，异常输入校验完备且与 README 口径自洽。",
        },
      },
      {
        code: "D2",
        weight: 40,
        layer: "fundamental",
        threshold: 70,
        score: 84,
        grade: "L3",
        label: { en: "Architecture & System Design", zh: "架构与系统设计" },
        shortDesc: {
          en: "Clean abstractions, restrained trade-offs, cross-layer end-to-end delivery",
          zh: "方案好不好：抽象克制清晰、选型贴合约束、通才跨层打通容错与端到端闭环",
        },
        note: {
          en: "Pure settlement engine (src/ledger.ts) is cleanly separated from atomic crash-safe storage (src/storage.ts, tmp+rename+.bak fallback) with zero framework bloat. Well-structured data model ready for future custom split weights.",
          zh: "纯计算结算引擎（src/ledger.ts）与原子持久化/损坏回退（src/storage.ts）职责边界清晰、零冗余框架堆砌；在 60 分钟内兼顾了最小转账算法、原子写盘防损与清晰可扩展的数据模型。",
        },
      },
      {
        code: "D3",
        weight: 20,
        layer: "craft",
        threshold: 65,
        score: 80,
        grade: "L3",
        label: { en: "AI Collaboration & Verification", zh: "AI 协同与落地验证" },
        shortDesc: {
          en: "Context steering, catching hallucinations/bloat, test & demo closure",
          zh: "手脚稳不稳：清晰上下文驾驭 AI、审查清理幻觉冗余、测试演示验实交付",
        },
        note: {
          en: "Steered AI with explicit constraints instead of accepting first-draft output. Spotted and corrected the classic float rounding bug and locked invariants with 3 high-signal unit tests; codebase is spotless.",
          zh: "能主导产品与架构约束而非顺从 AI 首版输出，精准纠偏模型常见的浮点四舍五入丢分缺陷，并编写了高信号守恒回归单测，交付物极度干净可控。",
        },
      },
    ],
    highlights: {
      en: [
        "Decisive MVP discipline: dropped login/OCR noise to deliver a crisp end-to-end minimal-transfer settlement loop.",
        "Financial-grade logical rigor: integer-cent accounting + deterministic penny-remainder distribution guarantees strict zero-sum balances.",
        "Genuine AI cognitive ownership: proactively caught AI's rounding flaw, backed it with counter-example tests, and added atomic tmp+rename persistence.",
      ],
      zh: [
        "产品减法与边界意识出色：60 分钟果断舍弃外围噪音，聚焦高价值 AA 最小结算闭环。",
        "财务级逻辑严谨性：统一整数分计算并确定性分摊除不尽尾差，严格守住总账零和守恒。",
        "具备清晰的 AI 认知所有权：主动纠偏 AI 浮点误差并用反例单测锁定，持久化采用 tmp+rename+bak 防损。",
      ],
    },
    concerns: {
      en: [
        "Currently supports equal splits only; probe custom weighted splits + partial refund evolution during Round 2.",
      ],
      zh: [
        "当前仅实现了均分（Equal Split），若二面扩展为“按权重/指定金额混合分摊 + 历史账单部分退款”，可进一步考察其数据结构扩展能力。",
      ],
    },
    nextRoundFocus: {
      en: [
        "How would you evolve the data model and penny remainder rules if one item adds a fixed surcharge plus weighted ratios?",
        "How would you prevent conflicting settlement states when multiple travelers edit the same ledger concurrently online?",
      ],
      zh: [
        "若在现有模型上增加“某人多点了一杯酒的固定附加额 + 其余按权重分摊”，核心数据结构与尾差分配应如何平滑演进？",
        "多人同时在线编辑同一旅行账本时，如何避免并发改账导致的结算状态错乱？",
      ],
    },
    archiveName: "splitfair-demo.zip",
    archiveSize: "3.0 KB",
    candidateNotes: {
      en: "Cut login & OCR to focus on multi-payer entry and minimal transfers. Fixed AI's initial 100/3 float-rounding bug by switching to integer cents with deterministic remainder distribution, plus atomic storage and 3 unit tests.",
      zh: "主动砍掉登录与小票识别，聚焦多成员垫付录入与最少转账结算；全程整数分计算，修正了 AI 初版 100/3 四舍五入丢 1 分钱的问题，并补充了守恒单测与原子落盘。",
    },
    files: [
      {
        path: "src/ledger.ts",
        sizeLabel: "2.7 KB",
        language: "typescript",
        referenced: true,
        content: `export interface Expense {
  id: string;
  title: string;
  paidBy: string;
  amountCents: number; // strictly positive integer cents
  participants: string[];
  createdAt: string;
}

export interface SettlementTransfer {
  from: string;
  to: string;
  amountCents: number;
}

/**
 * Deterministic penny-conserving equal split:
 * e.g. 10000 cents / 3 -> [3334, 3333, 3333], sum === 10000.
 */
export function splitEquallyCents(amountCents: number, participants: string[]): Record<string, number> {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    throw new Error("amountCents must be a positive integer");
  }
  const unique = [...new Set(participants.map((p) => p.trim()).filter(Boolean))].sort();
  if (unique.length === 0) {
    throw new Error("At least one participant is required");
  }
  const base = Math.floor(amountCents / unique.length);
  const remainder = amountCents % unique.length;
  const shares: Record<string, number> = {};
  unique.forEach((member, idx) => {
    shares[member] = base + (idx < remainder ? 1 : 0);
  });
  return shares;
}

export function computeNetBalances(expenses: Expense[]): Record<string, number> {
  const net: Record<string, number> = {};
  const add = (m: string, delta: number) => {
    net[m] = (net[m] ?? 0) + delta;
  };
  for (const exp of expenses) {
    const shares = splitEquallyCents(exp.amountCents, exp.participants);
    add(exp.paidBy, exp.amountCents);
    for (const [member, share] of Object.entries(shares)) {
      add(member, -share);
    }
  }
  return net;
}

/** Greedy settlement minimizing transfer count while preserving exact cent conservation. */
export function computeMinTransfers(expenses: Expense[]): SettlementTransfer[] {
  const net = computeNetBalances(expenses);
  const debtors: Array<{ member: string; cents: number }> = [];
  const creditors: Array<{ member: string; cents: number }> = [];

  for (const [member, balance] of Object.entries(net)) {
    if (balance < 0) debtors.push({ member, cents: -balance });
    else if (balance > 0) creditors.push({ member, cents: balance });
  }
  debtors.sort((a, b) => b.cents - a.cents || a.member.localeCompare(b.member));
  creditors.sort((a, b) => b.cents - a.cents || a.member.localeCompare(b.member));

  const transfers: SettlementTransfer[] = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].cents, creditors[j].cents);
    if (pay > 0) {
      transfers.push({ from: debtors[i].member, to: creditors[j].member, amountCents: pay });
    }
    debtors[i].cents -= pay;
    creditors[j].cents -= pay;
    if (debtors[i].cents === 0) i++;
    if (creditors[j].cents === 0) j++;
  }
  return transfers;
}`,
      },
      {
        path: "src/storage.ts",
        sizeLabel: "1.2 KB",
        language: "typescript",
        referenced: true,
        content: `import fs from "node:fs";
import path from "node:path";
import type { Expense } from "./ledger";

export function saveExpensesAtomic(filePath: string, expenses: Expense[]): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = \`\${filePath}.tmp\`;
  const bakPath = \`\${filePath}.bak\`;

  if (fs.existsSync(filePath)) {
    fs.copyFileSync(filePath, bakPath);
  }
  fs.writeFileSync(tmpPath, JSON.stringify({ version: 1, expenses }, null, 2), "utf8");
  fs.renameSync(tmpPath, filePath);
}

export function loadExpensesResilient(filePath: string): { expenses: Expense[]; recoveredFromBackup: boolean } {
  const tryRead = (p: string): Expense[] | null => {
    if (!fs.existsSync(p)) return null;
    try {
      const parsed = JSON.parse(fs.readFileSync(p, "utf8")) as { expenses?: Expense[] };
      return Array.isArray(parsed.expenses) ? parsed.expenses : null;
    } catch {
      return null;
    }
  };
  const primary = tryRead(filePath);
  if (primary) return { expenses: primary, recoveredFromBackup: false };
  const backup = tryRead(\`\${filePath}.bak\`);
  if (backup) return { expenses: backup, recoveredFromBackup: true };
  return { expenses: [], recoveredFromBackup: false };
}`,
      },
      {
        path: "tests/ledger.test.ts",
        sizeLabel: "1.6 KB",
        language: "typescript",
        referenced: true,
        content: `import { describe, expect, it } from "vitest";
import { computeMinTransfers, computeNetBalances, splitEquallyCents } from "../src/ledger";

describe("SplitFair financial invariants", () => {
  it("conserves every cent when splitting 100.00 across 3 members", () => {
    const shares = splitEquallyCents(10000, ["alice", "bob", "carol"]);
    expect(Object.values(shares).reduce((a, b) => a + b, 0)).toBe(10000);
    expect(shares).toEqual({ alice: 3334, bob: 3333, carol: 3333 });
  });

  it("maintains strict zero-sum net balances across multi-payer group dinner", () => {
    const expenses = [
      { id: "e1", title: "Hotpot", paidBy: "alice", amountCents: 10000, participants: ["alice", "bob", "carol"], createdAt: "2026-12-01" },
      { id: "e2", title: "Drinks", paidBy: "bob", amountCents: 3000, participants: ["alice", "bob", "carol"], createdAt: "2026-12-01" },
    ];
    const net = computeNetBalances(expenses);
    expect(Object.values(net).reduce((a, b) => a + b, 0)).toBe(0);
    const transfers = computeMinTransfers(expenses);
    expect(transfers.length).toBe(2);
    expect(transfers.reduce((s, t) => s + t.amountCents, 0)).toBe(5666);
  });

  it("rejects non-positive amounts and empty participant lists", () => {
    expect(() => splitEquallyCents(0, ["alice"])).toThrow();
    expect(() => splitEquallyCents(500, [])).toThrow();
  });
});`,
      },
      {
        path: "README.md",
        sizeLabel: "0.9 KB",
        language: "markdown",
        referenced: true,
        content: `# SplitFair — Group Expense Splitter

Zero-dependency TypeScript AA expense ledger & minimum-transfer settlement tool.

## Product Scope & Key Decisions (60-min MVP)
- Cut login, receipt OCR, and FX rates to nail the core loop: add expense -> edit/delete safely -> instant minimal settlement plan.
- Integer-cent arithmetic eliminates binary float drift (0.1 + 0.2 !== 0.3).
- Splitting 100.00 across 3 people distributes 33.34, 33.33, 33.33 deterministically so net balances always sum strictly to 0.
- Writes go to .tmp then atomically rename with .bak recovery fallback.`,
      },
    ],
  },
  reject: {
    id: "reject",
    tabLabel: {
      en: "Sample B: R2 Red-Line Reject (32/100)",
      zh: "样例 B：R2 红线淘汰 (32/100)",
    },
    candidateName: {
      en: "Chen Sample (Demo)",
      zh: "陈样例（红线淘汰演示）",
    },
    role: "Backend Engineer",
    targetLevel: {
      en: "Senior Engineer",
      zh: "高级工程师",
    },
    levelPassed: false,
    recommendation: "NO",
    recommendationLabel: {
      en: "No (Reject)",
      zh: "AI 不建议",
    },
    confidence: "MEDIUM",
    weightedScore: 32,
    fundamentalScore: 33,
    craftScore: 30,
    minWeightedTotal: 75,
    verdictHeadline: {
      en: "Float rounding loss & zero-division crash with no settlement or persistence — R2 Veto",
      zh: "存在基础金额精度与除零缺陷且缺少结算与持久化闭环，触发 R2 红线不建议通过",
    },
    summary: {
      en: "Submitted only an 11-line in-memory script using raw floating-point rounding (losing 0.01 on 100/3) with no settlement computation, edit/delete capability, persistence, or empty-participant guard. Both D1 and D2 fall far below Senior baselines, triggering the deterministic R2 fundamental-capability veto.",
      zh: "候选人仅提交了 11 行内存脚本，直接使用浮点四舍五入分摊导致 100/3 丢 0.01 且缺少任何结算汇总、修改/删除账单、持久化存储与输入校验（空参与人直接除零崩溃）。D1 与 D2 均显著低于高级工程师基线并触发 R2 根本能力红线，不建议推进二面。",
    },
    redLines: [
      {
        code: "R2",
        shortLabel: { en: "R2 Fundamental Floor Veto", zh: "R2 根本能力失守" },
        detail: {
          en: "D1=35, D2=30 (triggers veto when either fundamental dimension < 50). Tool scores cannot mask weak fundamentals.",
          zh: "D1=35, D2=30（触发任一根本维度 < 50 一票否决），不可靠 D3 工具分拉高过线。",
        },
      },
    ],
    levelGaps: {
      en: [
        "Weighted score 32 is below Senior Engineer bar (>= 75)",
        "D1 Thinking & Problem Framing 35 is below bar (>= 70)",
        "D2 Architecture & System Design 30 is below bar (>= 70)",
        "D3 AI Collaboration & Verification 30 is below bar (>= 65)",
        "Neither D1 nor D2 reached the Senior highlight bar (>= 80)",
      ],
      zh: [
        "加权总分 32 低于高级工程师门槛（≥75）",
        "D1 思维与问题定义 35 低于门槛（≥70）",
        "D2 架构与系统设计 30 低于门槛（≥70）",
        "D3 AI 协同与落地验证 30 低于门槛（≥65）",
        "D1 / D2 根本能力中尚未有一项达到亮点线（≥80）",
      ],
    },
    dimensions: [
      {
        code: "D1",
        weight: 40,
        layer: "fundamental",
        threshold: 70,
        score: 35,
        grade: "L1",
        label: { en: "Thinking & Problem Framing", zh: "思维与问题定义" },
        shortDesc: {
          en: "First-principles scoping, assumption convergence, edge-case rigor",
          zh: "脑子清不清：抓住问题本质、收敛留白假设、核心逻辑与边界推理严密",
        },
        note: {
          en: "Direct round(amount / len(people), 2) causes 100 / 3 to total 99.99 (losing 1 cent). Missing guards for empty participants (ZeroDivisionError) and negative amounts; never computes final settlement transfers.",
          zh: "直接使用 round(amount / len(people), 2) 导致 100 元 3 人均分总和变为 99.99 丢失 1 分钱；未校验空参与人、负数金额，也未计算最终谁转给谁的结算方案。",
        },
      },
      {
        code: "D2",
        weight: 40,
        layer: "fundamental",
        threshold: 70,
        score: 30,
        grade: "L1",
        label: { en: "Architecture & System Design", zh: "架构与系统设计" },
        shortDesc: {
          en: "Clean abstractions, restrained trade-offs, cross-layer end-to-end delivery",
          zh: "方案好不好：抽象克制清晰、选型贴合约束、通才跨层打通容错与端到端闭环",
        },
        note: {
          en: "All state lives in a global in-memory list with no domain separation, local persistence, edit/undo flow, or usable end-to-end interface.",
          zh: "所有数据存放在全局内存列表，无任何领域分层、本地持久化、修改/撤销能力或可用交互闭环，仅停留在极简脚本片段。",
        },
      },
      {
        code: "D3",
        weight: 20,
        layer: "craft",
        threshold: 65,
        score: 30,
        grade: "L1",
        label: { en: "AI Collaboration & Verification", zh: "AI 协同与落地验证" },
        shortDesc: {
          en: "Context steering, catching hallucinations/bloat, test & demo closure",
          zh: "手脚稳不稳：清晰上下文驾驭 AI、审查清理幻觉冗余、测试演示验实交付",
        },
        note: {
          en: "Zero unit tests or boundary verification. Even the hardcoded 100/3 sample in main loses money without being noticed.",
          zh: "未编写任何单元测试或边界验证，连脚本内自带的 100/3 样例都会产生账目不平却未察觉，缺乏基本验收闭环。",
        },
      },
    ],
    highlights: { en: [], zh: [] },
    concerns: {
      en: [
        "Broken financial math: float rounding drops 0.01 on 100/3 and empty participants trigger ZeroDivisionError.",
        "Missing end-to-end closure: no settlement calculation, no edit/delete, and no local persistence.",
        "No verification discipline: zero tests and core sample bug left unspotted.",
      ],
      zh: [
        "财务逻辑存在明显缺陷：浮点直接四舍五入造成总账不守恒（100/3 丢失 0.01），且未防御空参与人除零崩溃。",
        "工程与产品闭环缺失：无最小转账结算、无改删账单、无本地持久化，无法构成可用工具原型。",
        "缺乏基本自测意识：没有任何验证测试，对核心边界问题毫无察觉。",
      ],
    },
    nextRoundFocus: { en: [], zh: [] },
    archiveName: "rough-aa-demo.zip",
    archiveSize: "0.4 KB",
    candidateNotes: {
      en: "Ran short on time, implemented a quick equal-split print script.",
      zh: "时间较紧，只写了一个简单的均分打印脚本。",
    },
    files: [
      {
        path: "app.py",
        sizeLabel: "368 B",
        language: "python",
        referenced: true,
        content: `expenses = []

def add_expense(payer, amount, people):
    # Bug: uses float rounding directly; 100 / 3 -> 33.33 * 3 = 99.99 (loses 0.01)
    # Bug: crashes with ZeroDivisionError if people is empty; no persistence or edit/delete
    each = round(amount / len(people), 2)
    expenses.append({"payer": payer, "amount": amount, "each": each, "people": people})

if __name__ == "__main__":
    add_expense("Alice", 100.0, ["Alice", "Bob", "Carol"])
    print(expenses)`,
      },
      {
        path: "README.md",
        sizeLabel: "42 B",
        language: "markdown",
        referenced: true,
        content: `# AA Script\n\nRun \`python3 app.py\`.`,
      },
    ],
  },
};

export const BUILTIN_PROBLEMS = [
  {
    slug: "coffee-order-board",
    title: { en: "Coffee Shop Order & Prep Board", zh: "咖啡/奶茶店自助点单与出餐进度系统" },
    focus: {
      en: "Product scoping, SKU/modifier pricing, order state machine, historical price snapshots",
      zh: "顾客/后厨双视角产品取舍、SKU 规格建模、订单状态机、历史订单价格快照",
    },
  },
  {
    slug: "group-expense-splitter",
    title: { en: "Group AA Expense Splitter", zh: "聚餐 / 旅行多人 AA 记账与结算工具" },
    focus: {
      en: "Zero-friction UX, integer-cent math, 100/3 penny conservation, minimal transfer settlement",
      zh: "极简录入体验、整数分精确计算、除不尽尾差守恒、最少转账结算与改账重算",
    },
  },
  {
    slug: "survey-form-builder",
    title: { en: "Lightweight Survey & Form Builder", zh: "轻量在线问卷 / 活动报名与统计工具" },
    focus: {
      en: "Schema-driven abstraction, edit/fill/analytics loop, backward compatibility after schema edits",
      zh: "Schema 驱动抽象、建表/填表/统计三态体验、问卷改版后兼容历史答卷",
    },
  },
  {
    slug: "short-link-analytics",
    title: { en: "Short Link & Analytics Tool", zh: "短链接生成与访问统计工具" },
    focus: {
      en: "Short-code collision handling, URL XSS/loop security, 302 vs 301 trade-off, click analytics",
      zh: "短码碰撞与保留字、URL 安全防 XSS/死循环、302 vs 301 权衡与点击统计",
    },
  },
  {
    slug: "event-time-poll",
    title: { en: "Group Event Scheduling / Live Poll", zh: "多人聚会约时间 / 在线投票工具" },
    focus: {
      en: "Zero-signup collaboration UX, server-side choice rules, idempotent vote edits, best-slot tie-breaking",
      zh: "零注册多人协作体验、服务端规则校验、改票幂等与最佳交集/并列结果展示",
    },
  },
];
