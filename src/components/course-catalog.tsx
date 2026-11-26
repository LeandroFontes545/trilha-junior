"use client";

import { useDeferredValue, useMemo, useState } from "react";
import {
  CATEGORY_META,
  courses,
  type Course,
  type CourseCategory,
} from "@/data/courses";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Search,
  Sparkles,
} from "lucide-react";

type Filter = CourseCategory | "todos";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "fundamentos", label: "Fundamentos" },
  { value: "linguagens", label: "Linguagens" },
  { value: "fullstack", label: "Fullstack" },
  { value: "apis", label: "APIs" },
  { value: "devops", label: "DevOps" },
  { value: "ia", label: "IA" },
  { value: "chatbots", label: "Chatbots" },
  { value: "redteam", label: "Red Team" },
];

function levelLabel(level: Course["level"]) {
  if (level === "iniciante") return "Iniciante";
  if (level === "intermediario") return "Intermediário";
  return "Avançado";
}

export function CourseCatalog() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return courses
      .filter((c) => (filter === "todos" ? true : c.category === filter))
      .filter((c) => {
        if (!q) return true;
        const hay = [
          c.title,
          c.provider,
          c.why,
          c.language,
          c.aiFocus ?? "",
          ...c.tags,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => a.pathOrder - b.pathOrder);
  }, [filter, deferredQuery]);

  return (
    <section
      id="cursos"
      className="relative mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-6"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-teal-700">
            Catálogo curado
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Cursos para junior, IA, chatbots e Red Team
          </h2>
          <p className="mt-2 text-slate-600">
            Cada item tem link de acesso e link de download/material. Ordem
            alinhada à trilha sugerida.
          </p>
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar curso, stack, tag…"
            className="h-11 border-slate-200 bg-white/80 pl-9"
            aria-label="Buscar cursos"
          />
        </div>
      </div>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as Filter)}
        className="mb-8"
      >
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-slate-100/80 p-1">
          {FILTERS.map((f) => (
            <TabsTrigger
              key={f.value}
              value={f.value}
              className="px-3 py-1.5 data-active:bg-white data-active:text-slate-900 data-active:shadow-sm"
            >
              {f.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filter !== "todos" && (
        <p className="mb-6 text-sm text-slate-600">
          <span className="font-medium text-slate-800">
            {CATEGORY_META[filter].label}:
          </span>{" "}
          {CATEGORY_META[filter].blurb}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/50 px-6 py-16 text-center">
          <Sparkles className="mx-auto mb-3 size-8 text-teal-600" />
          <p className="font-medium text-slate-800">Nenhum curso encontrado</p>
          <p className="mt-1 text-sm text-slate-500">
            Tente outro termo ou limpe o filtro.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setQuery("");
              setFilter("todos");
            }}
          >
            Limpar busca
          </Button>
        </div>
      ) : (
        <ul className="grid gap-4">
          {filtered.map((course, index) => (
            <li
              key={course.id}
              className="course-row group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-teal-300/70 hover:shadow-lg hover:shadow-teal-900/5 sm:p-6"
              style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-teal-50 text-teal-800"
                    >
                      #{course.pathOrder}
                    </Badge>
                    <Badge variant="outline">
                      {CATEGORY_META[course.category].label}
                    </Badge>
                    <Badge variant="outline">{levelLabel(course.level)}</Badge>
                    <Badge
                      className={
                        course.employability === "muito-alta"
                          ? "bg-amber-500 text-white"
                          : "bg-slate-700 text-white"
                      }
                    >
                      Empregabilidade{" "}
                      {course.employability === "muito-alta"
                        ? "muito alta"
                        : "alta"}
                    </Badge>
                    {course.updated && (
                      <Badge
                        variant="outline"
                        className="border-rose-200 bg-rose-50 text-rose-800"
                      >
                        Atualizado: {course.updated}
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {course.provider} · {course.language} · {course.duration}
                  </p>
                  <p className="mt-3 max-w-3xl text-slate-700">{course.why}</p>
                  {course.aiFocus && (
                    <p className="mt-2 max-w-3xl text-sm text-slate-600">
                      <span className="font-medium text-rose-700">
                        IA no curso:
                      </span>{" "}
                      {course.aiFocus}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:w-56 lg:flex-col">
                  <a
                    href={course.accessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-10 justify-center gap-2 bg-teal-700 text-white hover:bg-teal-800",
                    )}
                  >
                    Acessar curso
                    <ExternalLink className="size-4" />
                  </a>
                  <a
                    href={course.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-auto min-h-10 justify-center gap-2 whitespace-normal border-slate-300 px-3 py-2 text-center",
                    )}
                  >
                    <Download className="size-4 shrink-0" />
                    <span className="text-left text-xs leading-snug sm:text-sm">
                      {course.downloadLabel}
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 opacity-60" />
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
