import { STUDY_MATERIALS } from "@/data/materials";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookOpen, Download, ShieldCheck } from "lucide-react";

export function StudyMaterials() {
  return (
    <section
      id="materiais"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
    >
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 text-sm font-medium tracking-wide text-teal-700">
          Materiais do estudo de caso
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          DevSecOps na prática — PDFs para baixar
        </h2>
        <p className="mt-2 text-slate-600">
          Em linguagem simples: o enunciado Hackers do Bem, o relatório técnico e
          a documentação com erros e soluções do Task Manager (Flask, Docker,
          GitLab, Bandit, ZAP, Prometheus e Grafana).
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-3">
        {STUDY_MATERIALS.map((m) => (
          <li
            key={m.id}
            className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge className="gap-1 bg-teal-700 text-white">
                <ShieldCheck className="size-3.5" />
                DevSecOps
              </Badge>
              <Badge variant="outline">{m.pagesHint}</Badge>
            </div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900">
              {m.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500">{m.sourceLabel}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
              {m.plainSummary}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
              {m.whatYouLearn.map((item) => (
                <li key={item} className="flex gap-2">
                  <BookOpen className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={m.downloadUrl}
              download
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-5 h-10 justify-center gap-2 bg-amber-400 text-teal-950 hover:bg-amber-300",
              )}
            >
              <Download className="size-4" />
              Baixar PDF
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
