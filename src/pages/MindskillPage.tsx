import { CheckCircle2, ExternalLink, FileCheck2, Shield, Terminal } from "lucide-react";
import type { Lang } from "../data/vettia-demo";

export function MindskillPage({ lang }: { lang: Lang }) {
  return (
    <div className="space-y-16 pb-20">
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800/80 dark:from-slate-900/70 dark:to-slate-950">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
                <Terminal className="h-3.5 w-3.5" />
                Mindskill · MIT
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {lang === "en" ? "Zero Runtime Dependencies" : "零运行时依赖"}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.12]">
              {lang === "en"
                ? "The auditable, testable persona compiler for AI agents."
                : "可审计、可测试的 AI Agent 人格与方法论编译器"}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {lang === "en"
                ? "Distill verified writings, transcripts (SRT/VTT), Obsidian vaults, Git documentation, or Lark threads into portable Agent Skills — backed by deterministic attribution filtering and built-in validate/eval/correct loops."
                : "从经过核验的文档、音视频逐字稿（SRT/VTT）、Obsidian 笔记、Git 文档或飞书对话中，提炼可移植的多端 Agent Skills，内置确定性归属筛选、校验评测与纠偏闭环。"}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/fulcrel/mindskill"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                {lang === "en" ? "View on GitHub" : "访问 GitHub 仓库"}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: FileCheck2,
              title: lang === "en" ? "Deterministic Attribution" : "Stage-1 确定性归属筛选",
              desc:
                lang === "en"
                  ? "Ingests local texts, SRT/VTT transcripts, Obsidian notes, Git repositories, and authorized CLI exports while stripping unverified noise before distillation."
                  : "原生支持文本、SRT/VTT 逐字稿、Obsidian、Git 文档与已授权 CLI 导出，在提炼前确定性过滤归属不清的噪音语料。",
            },
            {
              icon: CheckCircle2,
              title: lang === "en" ? "Validate, Eval & Correct" : "内置校验、评测与纠偏闭环",
              desc:
                lang === "en"
                  ? "Ships with bilingual templates, multi-target Skill compilation, deterministic scoring + optional online LLM-as-Judge A/B regression diffs, and a local Web Studio."
                  : "提供零硬编码中英双语模板、多端编译、确定性打分 + 可选 LLM-as-Judge 在线回归对比，以及本地 Web Studio 界面。",
            },
            {
              icon: Shield,
              title: lang === "en" ? "Consent & Clear Boundaries" : "明确的授权与伦理边界",
              desc:
                lang === "en"
                  ? "No authenticated scrapers. Requires explicit consent for non-public material and mandates clear perspective-simulation notices in profile/boundaries.md."
                  : "不做登录态爬虫；非公开语料须获本人明确授权，公开资料蒸馏须显式声明视角模拟边界，不得用于冒充真人。",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
            >
              <c.icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{c.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
