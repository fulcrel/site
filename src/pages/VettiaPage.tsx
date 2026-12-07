import { useState } from "react";
import { Check, ClipboardCopy, ExternalLink, MessageSquare, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { VettiaDemoWorkbench } from "../components/VettiaDemoWorkbench";
import { BUILTIN_PROBLEMS, type Lang } from "../data/vettia-demo";

const DOCKER_CMD = `git clone https://github.com/fulcrel/vettia.git && cd vettia && docker compose up -d --build`;

export function VettiaPage({ lang }: { lang: Lang }) {
  const [copiedCmd, setCopiedCmd] = useState(false);

  const copyDocker = async () => {
    await navigator.clipboard.writeText(DOCKER_CMD);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800/80 dark:from-slate-900/70 dark:to-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Vettia · Apache-2.0
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {lang === "en" ? "Self-Hosted · Zero External DB" : "开源自部署 · 零外置数据库"}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.12]">
              {lang === "en"
                ? "Technical screening built for the AI era."
                : "面向 AI 时代的开源技术一面平台"}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {lang === "en"
                ? "Stop testing memorized algorithms or unmonitored take-homes. Send a one-time expiring link, let candidates build a 60-minute open prototype in their own IDE & AI tools, and review a structured 40/40/20 evaluation report."
                : "不再禁 AI 考八股文，也不用盲收容易被 Agent 一把梭的作业。签发一次性有效期链接，让候选人在本机用最顺手的 IDE 与 AI 工具完成 60 分钟开放原型，自动产出 40/40/20 结构化正式面评报告。"}
            </p>

            {/* Quickstart Copy Box */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center justify-between gap-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 px-4 py-2.5 font-mono text-xs text-slate-200 dark:border-slate-800 dark:bg-slate-900">
                <span className="truncate">
                  <span className="mr-2 text-emerald-400">$</span>
                  {DOCKER_CMD}
                </span>
                <button
                  type="button"
                  onClick={copyDocker}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-sans font-semibold text-white hover:bg-white/20"
                >
                  {copiedCmd ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
                  {copiedCmd ? (lang === "en" ? "Copied" : "已复制") : lang === "en" ? "Copy" : "复制"}
                </button>
              </div>

              <a
                href="https://github.com/fulcrel/vettia"
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === "en" ? "Live Interactive Preview" : "在线交互体验"}
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {lang === "en"
                ? "Explore the 40/40/20 Evaluation Workbench"
                : "亲自点一点新版 40/40/20 面评工作台"}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {lang === "en"
                ? "Switch between a Strong Pass and an R2 Red-Line Reject, click code citations to open the slide-over drawer, or copy the Markdown report."
                : "可切换高分通过与 R2 红线淘汰两份真实样例，点击源码引用滑出右侧代码抽屉、查看开放题面暗标，或一键复制 Markdown 正式面评。"}
            </p>
          </div>
        </div>

        <VettiaDemoWorkbench lang={lang} />
      </section>

      {/* 5 Zero-Barrier Built-In Open Projects */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {lang === "en"
              ? "5 Built-In Zero-Barrier Open-Ended Projects"
              : "开箱内置 5 道零理解门槛开放项目题"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {lang === "en"
              ? "Every engineer understands these everyday products in 10 seconds — no obscure domain jargon. Each ships with a concise open prompt and a server-only hidden_rubric measuring product scoping, architecture restraint, and logical rigor."
              : "人人日常生活都用过、10 秒零理解门槛，绝不靠偏门行业背景淘汰真高手。每道题拆分公开开放题面与服务端隐藏暗标 hidden_rubric，聚焦产品设计、MVP 减法、架构抽象与逻辑严密性。"}
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BUILTIN_PROBLEMS.map((p, idx) => (
            <div
              key={p.slug}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 dark:text-slate-500">
                <span>0{idx + 1}</span>
                <span>{p.slug}</span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{p.title[lang]}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{p.focus[lang]}</p>
            </div>
          ))}
          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 p-5 dark:border-indigo-500/30 dark:bg-indigo-500/10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <Terminal className="h-3.5 w-3.5" />
                {lang === "en" ? "+ Built-In Chat Problem Builder" : "+ 控制台内置 AI 对话出题助手"}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === "en"
                  ? "Author or tune custom open-ended prompts for your own hiring loop in multi-turn chat, automatically aligned to the 40/40/20 standard."
                  : "支持在管理后台通过多轮对话为你团队自定义新题或调优暗标，自动对齐 40/40/20 三维正交评估标准。"}
              </p>
            </div>
            <a
              href="https://github.com/fulcrel/vettia/blob/main/docs/EVALUATION_RUBRIC.md"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200"
            >
              {lang === "en" ? "Read Full 40/40/20 Rubric" : "阅读完整 40/40/20 评判标准"}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Managed Cloud & Enterprise Validation Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-900 p-7 text-white dark:border-slate-800 dark:bg-slate-900/90 sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold">
              {lang === "en"
                ? "Need Managed Cloud or Enterprise Self-Hosted?"
                : "需要免运维托管云或企业私有化能力？"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {lang === "en"
                ? "Vettia Core is free under Apache-2.0. If your team wants pay-per-interview Cloud credit packs (no monthly lock-in) or Enterprise features (SSO/OIDC, multi-interviewer RBAC, Greenhouse / Lever / Feishu ATS), tell us in Discussion #1."
                : "Vettia 核心版基于 Apache-2.0 永久免费自部署。如果你们团队需要按场次买断额度的托管云（不收月租）或企业私有化特性（SSO/OIDC、多面试官 RBAC、飞书招聘 / Moka / Greenhouse 集成），欢迎在 Discussion #1 留言。"}
            </p>
          </div>
          <a
            href="https://github.com/fulcrel/vettia/discussions/1"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-slate-900 transition hover:bg-slate-100"
          >
            <MessageSquare className="h-4 w-4" />
            {lang === "en" ? "Join Discussion #1" : "前往 Discussion #1"}
          </a>
        </div>
      </section>
    </div>
  );
}
