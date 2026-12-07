import { ArrowRight, CheckCircle2, Cpu, ExternalLink, Layers, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import type { Lang } from "../data/vettia-demo";

export function HomePage({
  lang,
  onNavigate,
}: {
  lang: Lang;
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {lang === "en" ? "Open-Source AI Engineering Tools" : "开源 AI 工程工具组织"}
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              {lang === "en"
                ? "AI as the fulcrum — freeing human energy to create greater value."
                : "以 AI 为支点，释放人的精力去创造更大价值。"}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              {lang === "en"
                ? "Fulcrel builds local-first, auditable, model-agnostic open-source software for modern engineering teams — starting with AI-era technical screening and verifiable AI agent personas."
                : "Fulcrel 专注打造本地优先、可审计、模型中立的开源 AI 工程工具，帮助团队在 AI 时代建立真正可靠的筛选机制与可验证的 Agent 工作流。"}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/vettia"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/vettia");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800"
              >
                <Sparkles className="h-4 w-4 text-emerald-400" />
                {lang === "en" ? "Try Vettia Interactive Demo" : "在线体验 Vettia 交互工作台"}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/fulcrel"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                GitHub @fulcrel
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Projects */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {lang === "en" ? "Open-Source Projects" : "核心开源项目"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {lang === "en"
                ? "Zero-bloat, self-hostable software designed around verifiable engineering evidence."
                : "零外置重依赖、可本地自部署、以可验证工程证据为核心。"}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Vettia Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition hover:border-indigo-300 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">Vettia</h3>
                </div>
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                  Apache-2.0
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {lang === "en"
                  ? "Self-hosted technical screening platform for the AI era. Candidates solve 60-minute open-ended projects in their own IDE & AI tools; interviewers receive structured 40/40/20 evaluation reports separated from code & recording evidence."
                  : "面向 AI 时代的开源自部署技术一面平台。候选人在本机用最顺手的 IDE 与 AI 工具完成 60 分钟开放项目原型；系统按 40/40/20 三维正交标准自动产出结构化正式面评报告。"}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600">
                {[
                  lang === "en" ? "40/40/20 Orthogonal Rubric" : "40/40/20 三维正交标准",
                  lang === "en" ? "5 Zero-Barrier Projects" : "5 道零门槛开放项目",
                  lang === "en" ? "Node 22 SQLite (Zero DB)" : "零外置数据库 SQLite",
                  lang === "en" ? "Multi-LLM Gateway" : "多平台大模型网关",
                ].map((tag) => (
                  <span key={tag} className="rounded-lg bg-slate-100 px-2.5 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <a
                href="/vettia"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/vettia");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                {lang === "en" ? "Explore & Try Demo" : "查看详情 & 在线演示"}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/fulcrel/vettia"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Mindskill Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition hover:border-indigo-300 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Terminal className="h-4 w-4" />
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">Mindskill</h3>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  MIT
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {lang === "en"
                  ? "Auditable, testable persona compiler for AI agents — distill verified writings, transcripts, Obsidian notes, Git docs, or chats into portable Agent Skills with deterministic attribution filtering and built-in evaluation loops."
                  : "可审计、可测试的 AI Agent 人格与方法论编译器。从经过核验的文档、逐字稿、Obsidian 笔记、Git 文档与对话中提炼可移植 Agent Skills，内置确定性归属过滤与评测闭环。"}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600">
                {[
                  lang === "en" ? "Zero Runtime Dependencies" : "零运行时依赖",
                  lang === "en" ? "Deterministic Attribution" : "确定性归属筛选",
                  lang === "en" ? "Validate / Eval / Correct" : "内置评测与纠偏闭环",
                  lang === "en" ? "Local Web Studio" : "本地 Web Studio",
                ].map((tag) => (
                  <span key={tag} className="rounded-lg bg-slate-100 px-2.5 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <a
                href="/mindskill"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/mindskill");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                {lang === "en" ? "Project Overview" : "了解项目详情"}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/fulcrel/mindskill"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          {lang === "en" ? "How We Build" : "Fulcrel 工程原则"}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Layers,
              title: lang === "en" ? "Local-First & Zero-Friction" : "本地优先 · 零摩擦启动",
              desc:
                lang === "en"
                  ? "No mandatory cloud lock-in or heavy middleware stack. Spin up on your own machine or server in 30 seconds and keep full control over data."
                  : "不强绑云服务或重型中间件，30 秒即可在本机或内网完整运行，团队完全掌控自己的数据与隐私。",
            },
            {
              icon: CheckCircle2,
              title: lang === "en" ? "Auditable Over Black-Box" : "可审计优于黑盒打分",
              desc:
                lang === "en"
                  ? "Every AI judgment is paired with deterministic guardrails, direct evidence citations, and honest confidence boundaries when signals are missing."
                  : "所有 AI 评估均配合确定性硬规则、原文/源码直接定位与实事求是的置信度声明，绝不靠黑盒粉饰结果。",
            },
            {
              icon: Cpu,
              title: lang === "en" ? "Model-Agnostic Open Standards" : "模型中立 · 开放标准",
              desc:
                lang === "en"
                  ? "Works with OpenAI-compatible gateways (vLLM, Ollama, DeepSeek, Bailian, OpenRouter), Anthropic, and Gemini — bring whatever model fits your team."
                  : "兼容 OpenAI 协议网关（vLLM、Ollama、DeepSeek、百炼、OpenRouter）、Anthropic 与 Gemini，绝不锁定单一厂商。",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <item.icon className="h-5 w-5 text-indigo-600" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
