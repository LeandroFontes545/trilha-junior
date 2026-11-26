import { LEARNING_PATH } from "@/data/courses";

export function LearningPath() {
  return (
    <section
      id="trilha"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm font-medium tracking-wide text-teal-700">
          Rota recomendada
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Seis passos até o portfólio no GitHub
        </h2>
        <p className="mt-2 text-slate-600">
          Siga nesta ordem se você está começando do zero. Cada passo fecha um
          gap típico de vagas junior — inclusive fullstack e publicação no
          GitHub.
        </p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LEARNING_PATH.map((step, i) => (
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
