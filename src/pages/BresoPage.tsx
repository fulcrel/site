import {
  Download,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  Server,
  Shield,
  Smartphone,
  Terminal,
} from "lucide-react";
import type { Lang } from "../data/vettia-demo";

export function BresoPage({ lang }: { lang: Lang }) {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800/80 dark:from-slate-900/70 dark:to-slate-950">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                <Terminal className="h-3.5 w-3.5" />
                Breso · MIT
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {lang === "en" ? "Pure Rust · GPUI · Zero Electron" : "纯 Rust · GPUI · 零 Electron"}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {lang === "en" ? "macOS & Windows" : "macOS & Windows"}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.12]">
              {lang === "en"
                ? "Native GPU desktop workspace for parallel CLI coding agents."
                : "面向多 CLI 编程 Agent 的纯 Rust 原生 GPU 桌面工作区"}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {lang === "en"
                ? "Run Claude Code, Codex, Gemini CLI, Antigravity (agy), OpenCode, Aider, custom CLIs, and native shells side by side — with Mission Control, zero-server Remote SSH, zero-port IM Bot mobile control, hot-switchable proxies, and strictly zero telemetry."
                : "并排运行 Claude Code、Codex、Gemini CLI、Antigravity (agy)、OpenCode、Aider 与原生 Shell —— 内置 Mission Control 全局视图、零服务端 Remote SSH、零公网端口 IM 机器人手机远程操控、会话级热切代理与严格零遥测。"}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/fulcrel/breso/releases"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <Download className="h-4 w-4" />
                {lang === "en" ? "Download macOS / Windows" : "下载 macOS / Windows 安装包"}
              </a>
              <a
                href="https://github.com/fulcrel/breso"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {lang === "en" ? "View on GitHub" : "访问 GitHub 仓库"}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 shadow-lg dark:border-slate-800">
            <img
              src="/breso-screenshot.png"
              alt="Breso — Native GPU workspace for parallel CLI coding agents"
              className="block w-full"
            />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: lang === "en" ? "Native GPU & 0 Hz Idle" : "原生 GPU 渲染 · 空闲 0 Hz",
              desc:
                lang === "en"
                  ? "Built with Zed's GPUI + alacritty_terminal (Metal on macOS, DX11 on Windows, Vulkan on Linux). Zero WebView, native CJK IME, and instant per-folder session resume."
                  : "基于 GPUI + alacritty_terminal 原生渲染（Metal / DX11 / Vulkan），零 WebView，原生中文 IME 跟随，严格按目录恢复各 Agent 历史会话。",
            },
            {
              icon: Smartphone,
              title: lang === "en" ? "Zero-Port IM Bot Mobile Control" : "零公网端口 IM 机器人远程操控",
              desc:
                lang === "en"
                  ? "Control desktop & SSH agents natively from Telegram, Feishu / Lark, Discord, or Generic Webhook. 100% outbound with zero public ports, native lock-screen alerts, /new /diff /tail commands, and interactive approval cards."
                  : "通过 Telegram、飞书 / Lark、Discord 或通用 Webhook 远程指挥桌面与 SSH Agent；纯桌面出站零公网端口，自带原生锁屏推送、飞书交互式卡片与 /new /diff /tail 全套指令。",
            },
            {
              icon: Server,
              title: lang === "en" ? "Zero-Server Remote SSH" : "零服务端 Remote SSH",
              desc:
                lang === "en"
                  ? "Manage Linux dev boxes and GPU hosts right alongside local repos using ~/.ssh/config, OS Keychain/Credential Manager SSH_ASKPASS, optional tmux, and reverse proxy forwarding."
                  : "基于本机 OpenSSH 与 ~/.ssh/config 直连远端开发机，无需上传远端服务端；密码安全存系统钥匙串，支持远端 Agent 探测与按需 Git Diff。",
            },
            {
              icon: GitBranch,
              title: lang === "en" ? "Optional Git Worktree & Quick PR" : "可选 Git Worktree 与一键提 PR",
              desc:
                lang === "en"
                  ? "Isolate parallel tasks into dedicated Git worktrees on demand, inspect Red/Green Unified Diffs in the right drawer, selectively commit, and hand hook errors back to the agent in 1 click."
                  : "按需将并行任务隔离到独立 Git worktree；右侧抽屉提供红绿 Unified Diff、逐文件勾选提交、分支切换与钩子报错一键交回 Agent 修复。",
            },
            {
              icon: Globe,
              title: lang === "en" ? "Hot-Switchable Proxy Router" : "会话级代理路由热切换",
              desc:
                lang === "en"
                  ? "Embedded loopback HTTP/CONNECT + SOCKS5 router lets each agent switch between Direct, OS System Proxy, and custom Clash/VPN profiles without restarting the session."
                  : "内置环回 HTTP/CONNECT + SOCKS5 代理路由，支持单个会话在直连、系统代理与自定义配置间热切换，无需重启正在执行的 Agent。",
            },
            {
              icon: FolderGit2,
              title: lang === "en" ? "Artifacts, Previews & Zero Telemetry" : "代码/HTML 预览与严格零遥测",
              desc:
                lang === "en"
                  ? "Built-in syntax highlighting, Markdown/JSON formatting, local loopback preview server for HTML/SVG outputs, and strictly zero telemetry or cloud accounts."
                  : "内置代码高亮、Markdown/JSON 美化预览、HTML 本地静态预览服务器与 3 层确定性状态钩子；MIT 开源，严格零遥测、免账号。",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
            >
              <c.icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{c.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Start */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Shield className="h-4 w-4" />
            {lang === "en" ? "30-Second Quick Start (Rust 1.88+, Zero Node.js)" : "30 秒快速开始（Rust 1.88+，无需 Node.js）"}
          </div>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
            <code>{`git clone https://github.com/fulcrel/breso.git\ncd breso\ncargo run --release`}</code>
          </pre>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {lang === "en"
              ? "Or grab prebuilt macOS (.dmg) and Windows (.zip) archives directly from GitHub Releases."
              : "也可直接前往 GitHub Releases 下载预编译的 macOS (.dmg) 或 Windows (.zip) 安装包。"}
          </p>
        </div>
      </section>
    </div>
  );
}
