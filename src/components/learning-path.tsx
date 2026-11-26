import { LEARNING_PATH } from "@/data/courses";

type Step = { step: number; title: string; detail: string };

type LearningPathProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  steps?: Step[];
};

export function LearningPath({
  id = "trilha",
  eyebrow = "Rota recomendada",
  title = "Rota fácil até DevOps, DevSecOps e portfólio",
  description = "Ordem sugerida em linguagem simples: do básico ao pipeline com segurança, usando também Go e o estudo de caso Task Manager.",
  steps = LEARNING_PATH,
}: LearningPathProps) {
  return (
    <section
      id={id}
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm font-medium tracking-wide text-teal-700">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 text-slate-600">{description}</p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.step}
            className="path-step relative rounded-2xl border border-slate-200/70 bg-white/70 p-4 backdrop-blur-sm"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span className="font-display text-3xl font-semibold text-teal-700/90">
              {String(step.step).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
