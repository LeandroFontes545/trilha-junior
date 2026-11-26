import { CourseCatalog } from "@/components/course-catalog";
import { LearningPath } from "@/components/learning-path";
import { PortfolioTrails } from "@/components/portfolio-trails";
import { SiteHeader } from "@/components/site-header";
import { RED_TEAM_PATH } from "@/data/courses";
import { StudyMaterials } from "@/components/study-materials";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Download, ListOrdered } from "lucide-react";

export default function Home() {
  return (
    <main id="topo" className="flex-1">
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#062e2b] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hero-mesh"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-3xl hero-code-panel opacity-40 sm:opacity-55"
        />
        <div
          aria-hidden
          className="absolute -top-24 -left-16 size-[28rem] rounded-full bg-teal-400/20 blur-3xl hero-orb"
        />
        <div
          aria-hidden
          className="absolute right-[-10%] bottom-[-20%] size-[32rem] rounded-full bg-cyan-300/15 blur-3xl hero-orb-delayed"
        />

        <SiteHeader />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-20 pt-28 sm:px-6">
          <p className="font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-8xl">
            Trilha Junior
          </p>
          <h1 className="mt-5 max-w-2xl text-2xl font-medium leading-snug text-teal-50/95 sm:text-3xl md:text-4xl">
            Junior, Go, DevOps e DevSecOps — em linguagem fácil.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-teal-100/75 sm:text-lg">
            Cursos, trilhas de portfólio no GitHub e os PDFs do estudo de caso
            Task Manager (Docker, CI/CD, Bandit, ZAP, Prometheus).
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cursos"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 gap-2 bg-amber-400 text-teal-950 hover:bg-amber-300",
              )}
            >
              <ListOrdered className="size-4" />
              Ver cursos
            </a>
            <a
              href="/api/download?format=md"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 border-teal-200/40 bg-white/5 text-white hover:bg-white/10 hover:text-white",
              )}
            >
              <Download className="size-4" />
              Baixar guia (Markdown)
            </a>
            <a
              href="/api/download?format=json"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-11 gap-2 text-teal-100 hover:bg-white/10 hover:text-white",
              )}
            >
              Baixar JSON
            </a>
          </div>
        </div>
      </section>

      <div className="relative bg-[linear-gradient(180deg,#f3faf8_0%,#eef6f4_40%,#f8fafc_100%)]">
        <LearningPath />
        <LearningPath
          id="red-team"
          eyebrow="Trilha Red Team com IA"
          title="Cinco passos até atacar sistemas de IA como profissional"
          description="Todos os cursos são de 2025 em diante e incluem IA. Pratique apenas em labs, CTFs ou com autorização por escrito do dono do sistema."
          steps={RED_TEAM_PATH}
        />
        <StudyMaterials />
        <CourseCatalog />
        <PortfolioTrails />

        <footer className="border-t border-slate-200/80 px-4 py-10 text-center text-sm text-slate-500 sm:px-6">
          <p>
            Trilha Junior · Go, DevOps, DevSecOps e portfólios GitHub · PDFs do
            estudo de caso inclusos.
          </p>
          <p className="mt-2">
            <a
              href="/api/download?format=md"
              className="font-medium text-teal-700 underline-offset-2 hover:underline"
            >
              Download do guia completo
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
