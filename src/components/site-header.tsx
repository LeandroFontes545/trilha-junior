import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <a href="#topo" className="font-display text-lg font-semibold tracking-tight text-white">
          Trilha Junior
        </a>
        <nav className="flex items-center gap-2 sm:gap-3">
          <a
            href="#trilha"
            className="hidden text-sm text-teal-50/85 transition hover:text-white sm:inline"
          >
            Trilha
          </a>
          <a
            href="#red-team"
            className="hidden text-sm text-teal-50/85 transition hover:text-white sm:inline"
          >
            Red Team
          </a>
          <a
            href="#cursos"
            className="hidden text-sm text-teal-50/85 transition hover:text-white sm:inline"
          >
            Cursos
          </a>
          <a
            href="#materiais"
            className="hidden text-sm text-teal-50/85 transition hover:text-white md:inline"
          >
            Materiais
          </a>
          <a
            href="#portfolio"
            className="hidden text-sm text-teal-50/85 transition hover:text-white sm:inline"
          >
            Portfólio
          </a>
          <a
            href="/api/download?format=md"
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-9 gap-1.5 bg-white text-teal-950 hover:bg-teal-50",
            )}
          >
            <Download className="size-3.5" />
            Baixar guia
          </a>
        </nav>
      </div>
    </header>
  );
}
