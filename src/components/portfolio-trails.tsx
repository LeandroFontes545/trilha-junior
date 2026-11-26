"use client";

import { useState } from "react";
import { PORTFOLIO_TRAILS, type PortfolioTrail } from "@/data/portfolios";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, GitBranch, FolderGit2 } from "lucide-react";

export function PortfolioTrails() {
  const [activeId, setActiveId] = useState(PORTFOLIO_TRAILS[0]?.id ?? "");
  const active: PortfolioTrail | undefined =
    PORTFOLIO_TRAILS.find((t) => t.id === activeId) ?? PORTFOLIO_TRAILS[0];

  if (!active) return null;

  return (
    <section
      id="portfolio"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
    >
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 text-sm font-medium tracking-wide text-teal-700">
          Portfólio no GitHub
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Trilhas de projeto por linguagem
        </h2>
        <p className="mt-2 text-slate-600">
          Um repo por stack, com marcos, checklist de README e passos de push —
          pensado para processos junior.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {PORTFOLIO_TRAILS.map((trail) => {
          const selected = trail.id === active.id;
          return (
            <button
              key={trail.id}
              type="button"
              onClick={() => setActiveId(trail.id)}
              className={cn(
                "rounded-xl border px-3 py-2 text-left text-sm transition",
                selected
                  ? "border-teal-600 bg-teal-700 text-white shadow-sm"
                  : "border-slate-200 bg-white/80 text-slate-700 hover:border-teal-300",
              )}
            >
              <span className="font-medium">{trail.stack}</span>
            </button>
          );
        })}
      </div>

      <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
        <div className="border-b border-slate-100 bg-[linear-gradient(120deg,#f0fdfa,transparent_55%)] p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-teal-700 text-white">{active.stack}</Badge>
            <Badge variant="outline">{active.weeks}</Badge>
            <Badge variant="secondary" className="gap-1 font-mono text-xs">
              <FolderGit2 className="size-3.5" />
              {active.githubRepoName}
            </Badge>
          </div>
          <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-slate-900">
            {active.title}
          </h3>
          <p className="mt-2 max-w-3xl text-slate-700">{active.goal}</p>
          <p className="mt-2 max-w-3xl text-sm text-slate-500">
            {active.whyRecruitersCare}
          </p>
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.4fr_1fr]">
          <ol className="space-y-0 p-5 sm:p-7">
            {active.milestones.map((m, i) => (
              <li
                key={m.title}
                className="relative border-l-2 border-teal-200 pb-6 pl-5 last:pb-0"
              >
                <span className="absolute top-0 -left-[9px] size-4 rounded-full border-2 border-teal-600 bg-white" />
                <p className="text-xs font-semibold tracking-wide text-teal-700 uppercase">
                  Marco {i + 1}
                </p>
                <h4 className="mt-1 font-semibold text-slate-900">{m.title}</h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                  {m.tasks.map((task) => (
                    <li key={task} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  Entrega:{" "}
                  <span className="font-normal text-slate-600">
                    {m.deliverable}
                  </span>
                </p>
              </li>
            ))}
          </ol>

          <aside className="space-y-6 border-t border-slate-100 bg-slate-50/70 p-5 sm:p-7 lg:border-t-0 lg:border-l">
            <div>
              <h4 className="flex items-center gap-2 font-semibold text-slate-900">
                <GitBranch className="size-4" />
                Checklist do README
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {active.readmeChecklist.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Push no GitHub</h4>
              <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm text-slate-600">
                {active.pushSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Ideias extra</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.demoIdeas.map((idea) => (
                  <span
                    key={idea}
                    className="rounded-md bg-white px-2 py-1 text-xs text-slate-600 ring-1 ring-slate-200"
                  >
                    {idea}
                  </span>
                ))}
              </div>
            </div>
            <a
              href={`https://github.com/new?name=${encodeURIComponent(active.githubRepoName)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-10 w-full justify-center gap-2 bg-slate-900 text-white hover:bg-slate-800",
              )}
            >
              <GitBranch className="size-4" />
              Criar repo {active.githubRepoName}
            </a>
          </aside>
        </div>
      </article>
    </section>
  );
}
