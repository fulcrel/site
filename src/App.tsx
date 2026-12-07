import { useEffect, useState } from "react";
import { ExternalLink, Globe } from "lucide-react";
import type { Lang } from "./data/vettia-demo";
import { HomePage } from "./pages/HomePage";
import { MindskillPage } from "./pages/MindskillPage";
import { VettiaPage } from "./pages/VettiaPage";

function normalizeRoute(pathname: string): "/" | "/vettia" | "/mindskill" {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/vettia") return "/vettia";
  if (clean === "/mindskill") return "/mindskill";
  return "/";
}

export function App() {
  const [route, setRoute] = useState<"/" | "/vettia" | "/mindskill">(() =>
    normalizeRoute(window.location.pathname)
  );
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("fulcrel_lang");
    if (saved === "en" || saved === "zh") return saved;
    return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
  });

  const navigate = (next: string) => {
    const target = normalizeRoute(next);
    if (window.location.pathname !== target) {
      window.history.pushState({}, "", target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onPop = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    localStorage.setItem("fulcrel_lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    if (route === "/vettia") {
      document.title =
        lang === "zh" ? "Vettia — 面向 AI 时代的开源技术一面平台 | Fulcrel" : "Vettia — AI-Era Technical Screening | Fulcrel";
    } else if (route === "/mindskill") {
      document.title =
        lang === "zh" ? "Mindskill — 可审计 AI Agent 人格编译器 | Fulcrel" : "Mindskill — Auditable AI Persona Compiler | Fulcrel";
    } else {
      document.title =
        lang === "zh" ? "Fulcrel — 以 AI 为支点" : "Fulcrel — AI as the Fulcrum";
    }
  }, [lang, route]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
              className="flex items-center gap-2.5 font-extrabold tracking-tight text-slate-900"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900">
                <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M9 22L16 10l7 12H9z"
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  <line x1="7" y1="22" x2="25" y2="22" stroke="#34d399" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-base">Fulcrel</span>
            </a>

            <nav className="flex items-center gap-1 text-xs font-semibold">
              {[
                { path: "/", label: lang === "en" ? "Overview" : "首页" },
                { path: "/vettia", label: "Vettia" },
                { path: "/mindskill", label: "Mindskill" },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    route === item.path
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((l) => (l === "en" ? "zh" : "en"))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Globe className="h-3.5 w-3.5 text-slate-500" />
              {lang === "en" ? "中文" : "EN"}
            </button>
            <a
              href="https://github.com/fulcrel"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex"
            >
              GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {route === "/" && <HomePage lang={lang} onNavigate={navigate} />}
        {route === "/vettia" && <VettiaPage lang={lang} />}
        {route === "/mindskill" && <MindskillPage lang={lang} />}
      </main>

      <footer className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:px-6">
          <div>
            <strong className="text-slate-800">Fulcrel</strong> ·{" "}
            {lang === "en"
              ? "AI as the fulcrum — freeing human energy to create greater value."
              : "以 AI 为支点，释放人的精力去创造更大价值。"}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="https://github.com/fulcrel" target="_blank" rel="noreferrer" className="hover:text-slate-900">
              GitHub
            </a>
            <a href="mailto:hello@fulcrel.com" className="hover:text-slate-900">
              hello@fulcrel.com
            </a>
            <a href="mailto:security@fulcrel.com" className="hover:text-slate-900">
              security@fulcrel.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
