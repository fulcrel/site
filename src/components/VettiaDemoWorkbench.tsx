import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCopy,
  Code2,
  Compass,
  FileCode2,
  FolderArchive,
  Info,
  Search,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { DEMO_SESSIONS, PROBLEM_BRIEF, type DemoSession, type Lang } from "../data/vettia-demo";

type PrimaryTab = "report" | "evidence" | "problem";
type Decision = "PENDING" | "PASS" | "HOLD" | "REJECT";

function buildMarkdown(session: DemoSession, lang: Lang, decision: Decision, note: string): string {
  const decMap: Record<Decision, Record<Lang, string>> = {
    PENDING: { en: "Pending", zh: "待拍板" },
    PASS: { en: "Pass -> Round 2", zh: "通过 · 进二面" },
    HOLD: { en: "Hold", zh: "待定" },
    REJECT: { en: "Reject", zh: "不通过" },
  };
  const lines = [
    `# ${lang === "en" ? "Technical First-Round Evaluation" : "技术一面面试评价"} — ${session.candidateName[lang]} (${session.role})`,
    "",
    `- **${lang === "en" ? "Target Level" : "目标职级"}**: ${session.targetLevel[lang]} (${session.levelPassed ? (lang === "en" ? "Passed" : "达标") : lang === "en" ? "Below Bar" : "未达门槛"})`,
    `- **${lang === "en" ? "System Recommendation" : "系统建议"}**: ${session.recommendationLabel[lang]} · 80/20 ${session.weightedScore}/100`,
    `- **${lang === "en" ? "Interviewer Decision" : "面试官拍板"}**: ${decMap[decision][lang]}${note ? ` — ${note}` : ""}`,
    "",
    `## ${lang === "en" ? "Summary" : "一、综合评价"}`,
    "",
    `**${session.verdictHeadline[lang]}**`,
    "",
    session.summary[lang],
    "",
    `## ${lang === "en" ? "40/40/20 Orthogonal Dimensions" : "二、40/40/20 三维正交能力评估"}`,
    "",
    ...session.dimensions.map(
      (d) => `- **${d.code}. ${d.label[lang]} (${d.weight}%)**: ${d.grade} (${d.score}/100) — ${d.note[lang]}`
    ),
    "",
    `## HL (${lang === "en" ? "Highlights" : "候选人亮点"})`,
    ...(session.highlights[lang].length > 0
      ? session.highlights[lang].map((h) => `- ${h}`)
      : [lang === "en" ? "- None observed." : "- 未观察到明显工程能力亮点。"]),
    "",
    `## LL (${lang === "en" ? "Lowlights" : "短板与风险"})`,
    ...(session.concerns[lang].length > 0
      ? session.concerns[lang].map((c) => `- ${c}`)
      : [lang === "en" ? "- None observed." : "- 暂未发现明显短板。"]),
  ];
  return lines.join("\n");
}

export function VettiaDemoWorkbench({ lang }: { lang: Lang }) {
  const [sampleKey, setSampleKey] = useState<"pass" | "reject">("pass");
  const [activeTab, setActiveTab] = useState<PrimaryTab>("report");
  const [showDetails, setShowDetails] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string>("src/ledger.ts");
  const [drawerFile, setDrawerFile] = useState<string | null>(null);
  const [fileQuery, setFileQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const [decisions, setDecisions] = useState<Record<"pass" | "reject", Decision>>({
    pass: "PENDING",
    reject: "PENDING",
  });
  const [notes, setNotes] = useState<Record<"pass" | "reject", string>>({
    pass: "",
    reject: "",
  });

  const session = DEMO_SESSIONS[sampleKey];
  const decision = decisions[sampleKey];
  const note = notes[sampleKey];

  const switchSample = (next: "pass" | "reject") => {
    setSampleKey(next);
    setShowDetails(false);
    setDrawerFile(null);
    setFileQuery("");
    setSelectedFile(DEMO_SESSIONS[next].files[0].path);
  };

  const filteredFiles = useMemo(() => {
    const q = fileQuery.trim().toLowerCase();
    if (!q) return session.files;
    return session.files.filter((f) => f.path.toLowerCase().includes(q));
  }, [session.files, fileQuery]);

  const currentFileObj = session.files.find((f) => f.path === selectedFile) || session.files[0];
  const drawerFileObj = drawerFile ? session.files.find((f) => f.path === drawerFile) || null : null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildMarkdown(session, lang, decision, note));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const decisionBadge = {
    PENDING: {
      label: lang === "en" ? "Pending" : "待拍板",
      cls: "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    },
    PASS: {
      label: lang === "en" ? "Pass -> Round 2" : "通过 · 进二面",
      cls: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
    HOLD: {
      label: lang === "en" ? "Hold" : "待定",
      cls: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
    },
    REJECT: {
      label: lang === "en" ? "Reject" : "不通过",
      cls: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300",
    },
  }[decision];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/50">
      {/* Sample Switcher Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-900 px-4 py-2.5 text-xs text-slate-200 dark:border-slate-800 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="font-semibold text-white">
            {lang === "en" ? "Interactive Demo (Zero Backend · Try Clicking Around)" : "在线交互演示（纯前端零后端 · 可直接点击体验）"}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {(["pass", "reject"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => switchSample(key)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                sampleKey === key
                  ? "bg-white text-slate-900 shadow-xs"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {DEMO_SESSIONS[key].tabLabel[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Workbench Header */}
      <div className="border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {session.candidateName[lang]}
              </span>
              <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                {session.targetLevel[lang]}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{session.role}</span>
              <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${decisionBadge.cls}`}>
                {decisionBadge.label}
              </span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {lang === "en" ? "Project: " : "题目："}
              {PROBLEM_BRIEF.title[lang]}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
            {copied
              ? lang === "en"
                ? "Copied Markdown"
                : "已复制正式面评"
              : lang === "en"
                ? "Copy Markdown Report"
                : "复制正式面评"}
          </button>
        </div>

        {/* Top-Level View Tabs */}
        <nav className="-mb-px flex items-center gap-6 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab("report")}
            className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 py-2.5 text-xs font-semibold transition ${
              activeTab === "report"
                ? "border-slate-900 text-slate-900 dark:border-white dark:text-white"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "en" ? "Evaluation Report" : "面试评价报告"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("evidence")}
            className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 py-2.5 text-xs font-semibold transition ${
              activeTab === "evidence"
                ? "border-slate-900 text-slate-900 dark:border-white dark:text-white"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <FolderArchive className="h-3.5 w-3.5" />
            {lang === "en" ? "Code & Evidence" : "交付代码与佐证"}
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-normal text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {session.files.length} {lang === "en" ? "files" : "文件"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("problem")}
            className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 py-2.5 text-xs font-semibold transition ${
              activeTab === "problem"
                ? "border-slate-900 text-slate-900 dark:border-white dark:text-white"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {lang === "en" ? "Prompt & Hidden Rubric" : "开放题面与暗标"}
          </button>
        </nav>
      </div>

      {/* VIEW 1: EVALUATION REPORT */}
      {activeTab === "report" && (
        <div className="space-y-5 p-4 sm:p-6">
          {/* Decision Hero Card */}
          <div
            className={`rounded-2xl border border-slate-200 border-t-4 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 ${
              session.recommendation === "STRONG_YES" ? "border-t-emerald-500" : "border-t-rose-500"
            }`}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      session.recommendation === "STRONG_YES"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300"
                    }`}
                  >
                    {session.recommendationLabel[lang]}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      session.levelPassed
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300"
                    }`}
                  >
                    {session.targetLevel[lang]} ·{" "}
                    {session.levelPassed ? (lang === "en" ? "Passed Bar" : "达标") : lang === "en" ? "Below Bar" : "未达门槛"}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      session.confidence === "HIGH"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300"
                    }`}
                  >
                    <Info className="h-3 w-3" />
                    {lang === "en" ? `Confidence ${session.confidence}` : `置信度 ${session.confidence}`}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {session.verdictHeadline[lang]}
                </h3>

                {session.redLines.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {session.redLines.map((rl) => (
                      <span
                        key={rl.code}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300"
                      >
                        <AlertTriangle className="h-3 w-3" />
                        {rl.shortLabel[lang]}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70 sm:flex-col sm:items-end sm:gap-1">
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-3xl font-extrabold ${
                      session.weightedScore >= session.minWeightedTotal
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {session.weightedScore}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    / 100 ({lang === "en" ? `Bar ${session.minWeightedTotal}` : `门槛 ${session.minWeightedTotal}`})
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[11px] text-slate-600 dark:text-slate-400">
                  <span>
                    {lang === "en" ? "Fundamentals" : "根本思维"}{" "}
                    <strong className="font-mono text-slate-900 dark:text-slate-100">
                      {session.fundamentalScore}
                    </strong>
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <span>
                    {lang === "en" ? "AI Craft" : "AI 协同"}{" "}
                    <strong className="font-mono text-slate-900 dark:text-slate-100">{session.craftScore}</strong>
                  </span>
                </div>
              </div>
            </div>

            {(session.redLines.length > 0 || session.levelGaps[lang].length > 0) && (
              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowDetails((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  {showDetails ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                  {lang === "en"
                    ? `${showDetails ? "Hide" : "Show"} red-line & level-bar breakdown (${session.redLines.length} red-line · ${session.levelGaps.en.length} gaps)`
                    : `${showDetails ? "收起" : "展开"}红线与职级门槛判定明细（${session.redLines.length} 项红线 · ${session.levelGaps.zh.length} 项差距）`}
                </button>
                {showDetails && (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-3 text-xs text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
                      <div className="font-bold">{lang === "en" ? "Triggered Red-Lines" : "触发硬红线"}</div>
                      <ul className="mt-1.5 space-y-1">
                        {session.redLines.map((rl) => (
                          <li key={rl.code}>{rl.detail[lang]}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {lang === "en" ? "Gaps vs. Senior Bar" : "与高级工程师门槛差距"}
                      </div>
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
                        {session.levelGaps[lang].map((g, i) => (
                          <li key={i}>{g}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {lang === "en" ? "Executive Summary" : "综合面评"}
              </div>
              <p className="mt-1.5 text-sm leading-7 text-slate-700 dark:text-slate-300">
                {session.summary[lang]}
              </p>
            </div>
          </div>

          {/* 3-Row Full-Width 40/40/20 Dimensions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {lang === "en" ? "40/40/20 Orthogonal Capability Assessment" : "三维正交能力评估"}
                </h4>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {lang === "en"
                    ? "80% Fundamentals (D1 40% + D2 40%) · 20% AI Collaboration & Verification (D3) · BARS L1–L4"
                    : "80% 人的根本能力（思维 40% + 架构 40%）· 20% AI 协同与落地验证 · BARS L1–L4"}
                </p>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === "en" ? "Senior Bar: D1≥70 · D2≥70 · D3≥65" : "高级工程师门槛线：D1 ≥ 70 · D2 ≥ 70 · D3 ≥ 65"}
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {session.dimensions.map((d) => {
                const passed = d.score >= d.threshold;
                const barColor =
                  d.score >= 85
                    ? "bg-emerald-600 dark:bg-emerald-400"
                    : passed
                      ? "bg-emerald-500 dark:bg-emerald-400"
                      : d.score >= 50
                        ? "bg-amber-500"
                        : "bg-rose-500";
                const gradeCls =
                  d.grade === "L4"
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                    : d.grade === "L3"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300";
                return (
                  <div key={d.code} className="grid gap-4 py-4 md:grid-cols-12 md:items-start">
                    <div className="space-y-1.5 md:col-span-5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900 dark:text-white">
                            {d.code}. {d.label[lang]}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                              d.layer === "fundamental"
                                ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            }`}
                          >
                            {d.weight}%
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${gradeCls}`}>
                            {d.grade}
                          </span>
                          <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                            {d.score}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{d.shortDesc[lang]}</p>
                      <div className="pt-1">
                        <div className="relative h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${d.score}%` }} />
                          <div
                            className="absolute -top-0.5 h-3 w-0.5 bg-slate-500 dark:bg-slate-300"
                            style={{ left: `${d.threshold}%` }}
                            title={`Threshold ${d.threshold}`}
                          />
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500">
                          <span>
                            {passed
                              ? lang === "en"
                                ? `Passes bar (>= ${d.threshold})`
                                : `已达门槛（≥${d.threshold}）`
                              : lang === "en"
                                ? `${d.threshold - d.score} pts below bar`
                                : `距门槛差 ${d.threshold - d.score} 分`}
                          </span>
                          <span className="font-mono">
                            {lang === "en" ? `Bar ${d.threshold}` : `门槛 ${d.threshold}`}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-7 md:border-l md:border-slate-100 md:pl-5 dark:md:border-slate-800">
                      <p className="text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                        {d.note[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* HL & LL */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-xs dark:border-emerald-500/30 dark:bg-slate-900">
              <h4 className="flex items-center gap-1.5 text-sm font-bold text-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {lang === "en" ? "HL · Candidate Highlights" : "HL · 候选人亮点评价"}
              </h4>
              {session.highlights[lang].length > 0 ? (
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {session.highlights[lang].map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  {lang === "en"
                    ? "No distinct engineering highlights observed (Vettia never fabricates HL)."
                    : "本次未观察到明显工程能力亮点（Vettia 绝不编造占位亮点）。"}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-rose-200/80 bg-white p-5 shadow-xs dark:border-rose-500/30 dark:bg-slate-900">
              <h4 className="flex items-center gap-1.5 text-sm font-bold text-rose-950 dark:text-rose-300">
                <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                {lang === "en" ? "LL · Gaps & Risks" : "LL · 短板与风险评价"}
              </h4>
              <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                {session.concerns[lang].map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 dark:bg-rose-400" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Next-Round Focus + Clickable Code Citations */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            {session.nextRoundFocus[lang].length > 0 && (
              <div className="mb-4 border-b border-slate-100 pb-4 dark:border-slate-800">
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <Compass className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  {lang === "en" ? "Suggested Round-2 Follow-Up Probes" : "给二面面试官的建议深挖方向"}
                </h4>
                <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-[13px] text-slate-700 dark:text-slate-300">
                  {session.nextRoundFocus[lang].map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ol>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {lang === "en"
                  ? "Referenced Source Evidence (click to open slide-over code drawer):"
                  : "面评引用的关键代码依据（点击直接滑出源码预览抽屉）："}
              </span>
              <button
                type="button"
                onClick={() => setActiveTab("evidence")}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                {lang === "en" ? "Open Full Code Browser" : "进入全宽代码浏览器"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {session.files.map((f) => (
                <button
                  key={f.path}
                  type="button"
                  onClick={() => setDrawerFile(f.path)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/50 px-3 py-1.5 font-mono text-xs text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
                >
                  <FileCode2 className="h-3.5 w-3.5" />
                  {f.path}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: FULL-WIDTH CODE & EVIDENCE */}
      {activeTab === "evidence" && (
        <div className="space-y-4 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900">
            <div>
              <span className="text-slate-400 dark:text-slate-500">
                {lang === "en" ? "Archive: " : "交付代码包："}
              </span>
              <strong className="text-slate-900 dark:text-white">{session.archiveName}</strong>
              <span className="ml-2 text-slate-500 dark:text-slate-400">
                {session.files.length} {lang === "en" ? "files" : "文件"} · {session.archiveSize}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Code2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              {lang === "en" ? "Strictly decoupled from candidate HL/LL" : "客观交付事实，与候选人 HL/LL 严格解耦"}
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-xs text-slate-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-slate-300">
                <div className="font-semibold text-indigo-900 dark:text-indigo-300">
                  {lang === "en" ? "Candidate Notes" : "候选人自述备注"}
                </div>
                <p className="mt-1 leading-relaxed">{session.candidateNotes[lang]}</p>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={fileQuery}
                  onChange={(e) => setFileQuery(e.target.value)}
                  placeholder={lang === "en" ? "Filter files..." : "过滤文件名..."}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:placeholder:text-slate-500"
                />
              </div>
              <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                {filteredFiles.map((f) => (
                  <button
                    key={f.path}
                    type="button"
                    onClick={() => setSelectedFile(f.path)}
                    className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs transition ${
                      currentFileObj.path === f.path
                        ? "bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                        : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5 font-mono text-[11px]">
                      <FileCode2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">{f.path}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      {f.referenced && (
                        <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-300">
                          {lang === "en" ? "Cited" : "引用"}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400 dark:text-slate-500">{f.sizeLabel}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="bg-slate-900 px-4 py-2.5 font-mono text-xs text-slate-200">
                  {currentFileObj.path}
                </div>
                <pre className="max-h-[460px] overflow-auto bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
                  {currentFileObj.content}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: OPEN-ENDED PROMPT & HIDDEN RUBRIC */}
      {activeTab === "problem" && (
        <div className="space-y-4 p-4 sm:p-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{PROBLEM_BRIEF.title[lang]}</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{PROBLEM_BRIEF.duration[lang]}</p>
            <div className="mt-4">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {lang === "en" ? "Candidate-Visible Public Prompt" : "候选人可见公开题面（载体具体 · 做法开放）"}
              </div>
              <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                {PROBLEM_BRIEF.publicPrompt[lang]}
              </pre>
            </div>
            <div className="mt-4">
              <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                {lang === "en" ? "Server-Only Hidden Rubric (Never Sent to Candidate)" : "服务端隐藏暗标（仅面试官与 AI 评审可见）"}
              </div>
              <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 font-sans text-xs leading-relaxed text-slate-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-slate-300">
                {PROBLEM_BRIEF.hiddenRubric[lang]}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Human Decision Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
        <div className="flex min-w-[220px] flex-1 items-center gap-2.5">
          <span className="shrink-0 text-xs font-bold text-slate-800 dark:text-slate-200">
            {lang === "en" ? "Interviewer Call" : "面试官拍板"}
          </span>
          <input
            type="text"
            value={note}
            onChange={(e) => setNotes((prev) => ({ ...prev, [sampleKey]: e.target.value }))}
            placeholder={
              lang === "en"
                ? "Add final notes (synced into Copy Markdown Report)..."
                : "补充你的最终评语（将同步写入一键复制的正式面评）..."
            }
            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div className="flex items-center gap-2">
          {(
            [
              {
                id: "PASS" as const,
                label: lang === "en" ? "Pass" : "通过 · 进二面",
                active: "bg-emerald-600 text-white",
                idle: "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25",
              },
              {
                id: "HOLD" as const,
                label: lang === "en" ? "Hold" : "待定",
                active: "bg-amber-600 text-white",
                idle: "border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300 dark:hover:bg-amber-500/25",
              },
              {
                id: "REJECT" as const,
                label: lang === "en" ? "Reject" : "不通过",
                active: "bg-rose-600 text-white",
                idle: "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25",
              },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setDecisions((prev) => ({ ...prev, [sampleKey]: btn.id }))}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                decision === btn.id ? btn.active : btn.idle
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right Slide-Over Code Preview Drawer */}
      {drawerFileObj && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-[1px]"
          onClick={() => setDrawerFile(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col bg-slate-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
                <FileCode2 className="h-4 w-4 text-indigo-400" />
                {drawerFileObj.path}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(drawerFileObj.path);
                    setDrawerFile(null);
                    setActiveTab("evidence");
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20"
                >
                  {lang === "en" ? "Full Browser" : "全宽浏览"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerFile(null)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <pre className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
              {drawerFileObj.content}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
