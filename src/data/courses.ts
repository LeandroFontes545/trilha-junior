import { toMarkdownPortfolios } from "@/data/portfolios";

export type CourseCategory =
  | "fundamentos"
  | "linguagens"
  | "fullstack"
  | "ia"
  | "chatbots";

export type CourseLevel = "iniciante" | "intermediario" | "avancado";

export type Course = {
  id: string;
  title: string;
  provider: string;
  language: string;
  category: CourseCategory;
  level: CourseLevel;
  employability: "alta" | "muito-alta";
  duration: string;
  why: string;
  accessUrl: string;
  downloadUrl: string;
  downloadLabel: string;
  tags: string[];
  pathOrder: number;
};

export const CATEGORY_META: Record<
  CourseCategory,
  { label: string; blurb: string }
> = {
  fundamentos: {
    label: "Fundamentos Junior",
    blurb:
      "Base sólida para entrar no mercado: lógica, Git, web e pensamento de produto.",
  },
  linguagens: {
    label: "Linguagens com alta empregabilidade",
    blurb:
      "JavaScript/TypeScript, Python, SQL e Java — as stacks mais pedidas em vagas junior.",
  },
  fullstack: {
    label: "Fullstack",
    blurb:
      "Front + back + banco + deploy: o perfil mais pedido em vagas junior generalistas.",
  },
  ia: {
    label: "Inteligência Artificial",
    blurb:
      "Do prompt engineering ao machine learning aplicado, com foco em portfólio junior.",
  },
  chatbots: {
    label: "Desenvolvedor de Chatbots",
    blurb:
      "Trilha prática para construir assistentes com LLMs, APIs e frameworks de conversação.",
  },
};

export const LEARNING_PATH = [
  {
    step: 1,
    title: "Fundamentos",
    detail: "Lógica, Git, HTML/CSS e um primeiro projeto web.",
  },
  {
    step: 2,
    title: "Linguagem principal",
    detail: "JavaScript/TypeScript + Python (dupla com mais vagas junior).",
  },
  {
    step: 3,
    title: "Dados e SQL",
    detail: "Consultas, modelagem básica e leitura de requisitos.",
  },
  {
    step: 4,
    title: "Fullstack",
    detail: "Una front, API e banco num app deployado.",
  },
  {
    step: 5,
    title: "IA aplicada",
    detail: "Prompts, embeddings e um projeto com modelo pronto (API).",
  },
  {
    step: 6,
    title: "Portfólio no GitHub",
    detail: "Publique 1 projeto por stack e fixe no perfil.",
  },
];

export const courses: Course[] = [
  {
    id: "cs50",
    title: "CS50: Introduction to Computer Science",
    provider: "Harvard / edX",
    language: "Inglês (legendas)",
    category: "fundamentos",
    level: "iniciante",
    employability: "muito-alta",
    duration: "10–12 semanas",
    why: "Referência mundial para base de CS. Recrutadores reconhecem o certificado.",
    accessUrl: "https://cs50.harvard.edu/x/",
    downloadUrl: "https://cs50.harvard.edu/x/2024/",
    downloadLabel: "Aulas e materiais oficiais",
    tags: ["lógica", "C", "Python", "SQL", "certificado"],
    pathOrder: 1,
  },
  {
    id: "odin-foundations",
    title: "The Odin Project — Foundations",
    provider: "The Odin Project",
    language: "Inglês",
    category: "fundamentos",
    level: "iniciante",
    employability: "muito-alta",
    duration: "4–8 semanas",
    why: "Trilha gratuita e hands-on de HTML, CSS, Git e JavaScript — ideal para junior web.",
    accessUrl: "https://www.theodinproject.com/paths/foundations/courses/foundations",
    downloadUrl:
      "https://github.com/TheOdinProject/curriculum/archive/refs/heads/main.zip",
    downloadLabel: "Baixar currículo (ZIP)",
    tags: ["HTML", "CSS", "Git", "JavaScript"],
    pathOrder: 2,
  },
  {
    id: "git-github",
    title: "Git e GitHub para iniciantes",
    provider: "freeCodeCamp",
    language: "Inglês / PT (comunidade)",
    category: "fundamentos",
    level: "iniciante",
    employability: "muito-alta",
    duration: "4–6 horas",
    why: "Controle de versão é requisito em praticamente toda vaga junior.",
    accessUrl: "https://www.freecodecamp.org/news/git-and-github-for-beginners/",
    downloadUrl: "https://education.github.com/git-cheat-sheet-education.pdf",
    downloadLabel: "Baixar cheat sheet (PDF)",
    tags: ["Git", "GitHub", "colaboração"],
    pathOrder: 3,
  },
  {
    id: "js-eloquent",
    title: "Eloquent JavaScript (livro completo)",
    provider: "Marijn Haverbeke",
    language: "Inglês (há tradução PT)",
    category: "linguagens",
    level: "iniciante",
    employability: "muito-alta",
    duration: "livro completo",
    why: "JavaScript é a linguagem nº 1 em vagas front e full-stack junior.",
    accessUrl: "https://eloquentjavascript.net/",
    downloadUrl: "https://eloquentjavascript.net/Eloquent_js.pdf",
    downloadLabel: "Baixar livro (PDF)",
    tags: ["JavaScript", "livro", "gratuito"],
    pathOrder: 4,
  },
  {
    id: "js-fcc",
    title: "JavaScript Algorithms and Data Structures",
    provider: "freeCodeCamp",
    language: "Inglês",
    category: "linguagens",
    level: "iniciante",
    employability: "muito-alta",
    duration: "≈ 300 horas (ritmo livre)",
    why: "Certificação gratuita com muitos exercícios — ótimo para entrevistas técnicas.",
    accessUrl:
      "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/",
    downloadUrl:
      "https://github.com/freeCodeCamp/freeCodeCamp/archive/refs/heads/main.zip",
    downloadLabel: "Baixar conteúdo (GitHub ZIP)",
    tags: ["JavaScript", "algoritmos", "certificado"],
    pathOrder: 5,
  },
  {
    id: "ts-handbook",
    title: "TypeScript Handbook",
    provider: "Microsoft",
    language: "Inglês",
    category: "linguagens",
    level: "intermediario",
    employability: "muito-alta",
    duration: "1–2 semanas",
    why: "TypeScript domina vagas React/Node modernas; handbook oficial é a fonte canônica.",
    accessUrl: "https://www.typescriptlang.org/docs/handbook/intro.html",
    downloadUrl:
      "https://github.com/microsoft/TypeScript-Website/archive/refs/heads/v2.zip",
    downloadLabel: "Baixar docs (ZIP)",
    tags: ["TypeScript", "tipos", "web"],
    pathOrder: 6,
  },
  {
    id: "python-automate",
    title: "Automate the Boring Stuff with Python",
    provider: "Al Sweigart",
    language: "Inglês",
    category: "linguagens",
    level: "iniciante",
    employability: "muito-alta",
    duration: "livro + projetos",
    why: "Python é top em backend, dados e IA — excelente para junior e chatbots.",
    accessUrl: "https://automatetheboringstuff.com/",
    downloadUrl: "https://automatetheboringstuff.com/2e/chapter0/",
    downloadLabel: "Ler / baixar capítulos online",
    tags: ["Python", "automação", "livro"],
    pathOrder: 7,
  },
  {
    id: "cs50p",
    title: "CS50’s Introduction to Programming with Python",
    provider: "Harvard",
    language: "Inglês",
    category: "linguagens",
    level: "iniciante",
    employability: "muito-alta",
    duration: "9 semanas",
    why: "Curso estruturado, projetos reais e reconhecimento forte no currículo.",
    accessUrl: "https://cs50.harvard.edu/python/",
    downloadUrl: "https://cs50.harvard.edu/python/2024/",
    downloadLabel: "Materiais e problem sets",
    tags: ["Python", "projetos", "Harvard"],
    pathOrder: 8,
  },
  {
    id: "sql-fcc",
    title: "Relational Database / SQL",
    provider: "freeCodeCamp",
    language: "Inglês",
    category: "linguagens",
    level: "iniciante",
    employability: "muito-alta",
    duration: "≈ 300 horas (ritmo livre)",
    why: "SQL aparece em quase toda vaga junior de backend, dados e full-stack.",
    accessUrl: "https://www.freecodecamp.org/learn/relational-database/",
    downloadUrl: "https://sqlbolt.com/",
    downloadLabel: "Praticar no SQLBolt (gratuito)",
    tags: ["SQL", "PostgreSQL", "dados"],
    pathOrder: 9,
  },
  {
    id: "java-mooc",
    title: "Java Programming I & II (MOOC)",
    provider: "University of Helsinki",
    language: "Inglês",
    category: "linguagens",
    level: "iniciante",
    employability: "alta",
    duration: "≈ 14 semanas",
    why: "Java continua forte em bancos, governo e enterprise — boa porta de entrada junior.",
    accessUrl: "https://java-programming.mooc.fi/",
    downloadUrl: "https://java-programming.mooc.fi/",
    downloadLabel: "Acessar curso completo gratuito",
    tags: ["Java", "OOP", "enterprise"],
    pathOrder: 10,
  },
  {
    id: "elements-ai",
    title: "Elements of AI",
    provider: "University of Helsinki / MinnaLearn",
    language: "Inglês / PT disponível",
    category: "ia",
    level: "iniciante",
    employability: "alta",
    duration: "6 semanas (leve)",
    why: "Introdução conceitual gratuita — ótimo para alinhar vocabulário de IA no currículo.",
    accessUrl: "https://www.elementsofai.com/",
    downloadUrl: "https://course.elementsofai.com/",
    downloadLabel: "Começar / materiais do curso",
    tags: ["IA", "conceitos", "certificado"],
    pathOrder: 11,
  },
  {
    id: "google-ml-crash",
    title: "Machine Learning Crash Course",
    provider: "Google",
    language: "Inglês",
    category: "ia",
    level: "iniciante",
    employability: "muito-alta",
    duration: "≈ 15 horas",
    why: "Curso oficial Google com exercícios TensorFlow — credibilidade alta para junior.",
    accessUrl: "https://developers.google.com/machine-learning/crash-course",
    downloadUrl:
      "https://developers.google.com/machine-learning/crash-course/downloads",
    downloadLabel: "Baixar materiais / slides",
    tags: ["ML", "TensorFlow", "Google"],
    pathOrder: 12,
  },
  {
    id: "prompt-deeplearning",
    title: "ChatGPT Prompt Engineering for Developers",
    provider: "DeepLearning.AI / OpenAI",
    language: "Inglês",
    category: "ia",
    level: "iniciante",
    employability: "muito-alta",
    duration: "≈ 1–2 horas",
    why: "Habilidade imediata para chatbot e automação — curto e altamente aplicável.",
    accessUrl: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/",
    downloadUrl:
      "https://github.com/dl-ai/course-material/archive/refs/heads/main.zip",
    downloadLabel: "Materiais no GitHub (quando disponíveis)",
    tags: ["prompts", "LLM", "OpenAI"],
    pathOrder: 13,
  },
  {
    id: "hf-nlp",
    title: "Hugging Face NLP Course",
    provider: "Hugging Face",
    language: "Inglês (comunidade PT)",
    category: "ia",
    level: "intermediario",
    employability: "muito-alta",
    duration: "4–6 semanas",
    why: "Padrão da indústria para transformers, fine-tuning e deploy de modelos.",
    accessUrl: "https://huggingface.co/learn/nlp-course/",
    downloadUrl:
      "https://github.com/huggingface/course/archive/refs/heads/main.zip",
    downloadLabel: "Baixar curso (ZIP)",
    tags: ["NLP", "transformers", "Hugging Face"],
    pathOrder: 14,
  },
  {
    id: "fastai",
    title: "Practical Deep Learning for Coders",
    provider: "fast.ai",
    language: "Inglês",
    category: "ia",
    level: "intermediario",
    employability: "alta",
    duration: "≈ 7 aulas + labs",
    why: "Abordagem prática top-down — você treina modelos reais cedo, ótimo para portfólio.",
    accessUrl: "https://course.fast.ai/",
    downloadUrl: "https://github.com/fastai/fastbook/archive/refs/heads/master.zip",
    downloadLabel: "Baixar fastbook (ZIP)",
    tags: ["deep learning", "PyTorch", "projetos"],
    pathOrder: 15,
  },
  {
    id: "langchain-academy",
    title: "LangChain Academy — Introduction",
    provider: "LangChain",
    language: "Inglês",
    category: "chatbots",
    level: "iniciante",
    employability: "muito-alta",
    duration: "algumas horas",
    why: "Framework dominante para agents e chatbots com tools, memória e RAG.",
    accessUrl: "https://academy.langchain.com/",
    downloadUrl:
      "https://github.com/langchain-ai/langchain-academy/archive/refs/heads/main.zip",
    downloadLabel: "Baixar notebooks (ZIP)",
    tags: ["LangChain", "agents", "RAG"],
    pathOrder: 16,
  },
  {
    id: "rasa",
    title: "Rasa Developer Certification / Docs Path",
    provider: "Rasa",
    language: "Inglês",
    category: "chatbots",
    level: "intermediario",
    employability: "alta",
    duration: "1–2 semanas",
    why: "Stack open-source consolidada para chatbots conversacionais em produção.",
    accessUrl: "https://rasa.com/docs/",
    downloadUrl:
      "https://github.com/RasaHQ/rasa/archive/refs/heads/main.zip",
    downloadLabel: "Baixar código / exemplos (ZIP)",
    tags: ["Rasa", "NLU", "diálogo"],
    pathOrder: 17,
  },
  {
    id: "openai-cookbook",
    title: "OpenAI Cookbook — Chat & Assistants",
    provider: "OpenAI",
    language: "Inglês",
    category: "chatbots",
    level: "intermediario",
    employability: "muito-alta",
    duration: "contínuo",
    why: "Receitas oficiais para APIs de chat, function calling e assistants — base de quase todo bot comercial.",
    accessUrl: "https://cookbook.openai.com/",
    downloadUrl:
      "https://github.com/openai/openai-cookbook/archive/refs/heads/main.zip",
    downloadLabel: "Baixar cookbook (ZIP)",
    tags: ["OpenAI", "API", "assistants"],
    pathOrder: 18,
  },
  {
    id: "hf-agents",
    title: "Hugging Face Agents Course",
    provider: "Hugging Face",
    language: "Inglês",
    category: "chatbots",
    level: "intermediario",
    employability: "muito-alta",
    duration: "algumas semanas",
    why: "Ensina agents, tools e chatbots modernos — alinhado ao que empresas pedem hoje.",
    accessUrl: "https://huggingface.co/learn/agents-course/",
    downloadUrl:
      "https://github.com/huggingface/agents-course/archive/refs/heads/main.zip",
    downloadLabel: "Baixar curso (ZIP)",
    tags: ["agents", "chatbots", "tools"],
    pathOrder: 19,
  },
  {
    id: "dialogflow",
    title: "Dialogflow CX — Getting Started",
    provider: "Google Cloud",
    language: "Inglês / PT (console)",
    category: "chatbots",
    level: "iniciante",
    employability: "alta",
    duration: "1 semana",
    why: "Plataforma enterprise comum em contact centers — diferencial em vagas de chatbot.",
    accessUrl: "https://cloud.google.com/dialogflow/cx/docs/quickstart",
    downloadUrl:
      "https://cloud.google.com/dialogflow/cx/docs/samples",
    downloadLabel: "Samples e quickstarts",
    tags: ["Dialogflow", "GCP", "NLU"],
    pathOrder: 20,
  },
  {
    id: "fullstack-open",
    title: "Full Stack Open",
    provider: "University of Helsinki",
    language: "Inglês",
    category: "fullstack",
    level: "intermediario",
    employability: "muito-alta",
    duration: "≈ 12–15 semanas (ritmo livre)",
    why: "Referência gratuita de fullstack moderno: React, Node, REST, GraphQL, TypeScript e CI.",
    accessUrl: "https://fullstackopen.com/en/",
    downloadUrl:
      "https://github.com/fullstack-hy2020/fullstack-hy2020.github.io/archive/refs/heads/master.zip",
    downloadLabel: "Baixar materiais do curso (ZIP)",
    tags: ["React", "Node", "MongoDB", "TypeScript", "CI"],
    pathOrder: 21,
  },
  {
    id: "odin-fullstack-js",
    title: "The Odin Project — Full Stack JavaScript",
    provider: "The Odin Project",
    language: "Inglês",
    category: "fullstack",
    level: "iniciante",
    employability: "muito-alta",
    duration: "vários meses (projetos)",
    why: "Trilha hands-on até Node/Express e bancos — excelente para portfólio GitHub.",
    accessUrl: "https://www.theodinproject.com/paths/full-stack-javascript",
    downloadUrl:
      "https://github.com/TheOdinProject/curriculum/archive/refs/heads/main.zip",
    downloadLabel: "Baixar currículo (ZIP)",
    tags: ["JavaScript", "Node", "Express", "projetos"],
    pathOrder: 22,
  },
  {
    id: "fcc-backend",
    title: "Back End Development and APIs",
    provider: "freeCodeCamp",
    language: "Inglês",
    category: "fullstack",
    level: "iniciante",
    employability: "muito-alta",
    duration: "≈ 300 horas (ritmo livre)",
    why: "Fecha o lado servidor (Node, Express, Mongo) para completar o perfil fullstack junior.",
    accessUrl:
      "https://www.freecodecamp.org/learn/back-end-development-and-apis/",
    downloadUrl:
      "https://github.com/freeCodeCamp/freeCodeCamp/archive/refs/heads/main.zip",
    downloadLabel: "Baixar conteúdo (GitHub ZIP)",
    tags: ["Node", "Express", "APIs", "MongoDB"],
    pathOrder: 23,
  },
  {
    id: "nextjs-learn",
    title: "Next.js Learn (App Router)",
    provider: "Vercel",
    language: "Inglês",
    category: "fullstack",
    level: "intermediario",
    employability: "muito-alta",
    duration: "1–2 semanas",
    why: "Next.js é a stack fullstack mais pedida em startups; o curso oficial cobre UI, dados e deploy.",
    accessUrl: "https://nextjs.org/learn",
    downloadUrl: "https://github.com/vercel/next-learn/archive/refs/heads/main.zip",
    downloadLabel: "Baixar next-learn (ZIP)",
    tags: ["Next.js", "React", "App Router", "deploy"],
    pathOrder: 24,
  },
  {
    id: "mdn-web",
    title: "MDN — Learn Web Development",
    provider: "Mozilla MDN",
    language: "Inglês / PT parcial",
    category: "fullstack",
    level: "iniciante",
    employability: "alta",
    duration: "contínuo",
    why: "Base canônica de HTML/CSS/JS e client-server — consulta permanente no dia a dia fullstack.",
    accessUrl: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    downloadUrl:
      "https://github.com/mdn/content/archive/refs/heads/main.zip",
    downloadLabel: "Baixar conteúdo MDN (ZIP)",
    tags: ["HTML", "CSS", "JavaScript", "HTTP"],
    pathOrder: 25,
  },
];

export function getCoursesByCategory(category: CourseCategory | "todos") {
  if (category === "todos") {
    return [...courses].sort((a, b) => a.pathOrder - b.pathOrder);
  }
  return courses
    .filter((c) => c.category === category)
    .sort((a, b) => a.pathOrder - b.pathOrder);
}

export function toMarkdownGuide(list: Course[] = courses): string {
  const lines = [
    "# Trilha Junior — Guia de Cursos",
    "",
    "Seleção curada para começar como desenvolvedor junior e desenvolvedor de chatbots,",
    "com foco em linguagens de alta empregabilidade, fullstack e IA.",
    "",
    "## Ordem sugerida",
    ...LEARNING_PATH.map(
      (s) => `${s.step}. **${s.title}** — ${s.detail}`,
    ),
    "",
  ];

  (Object.keys(CATEGORY_META) as CourseCategory[]).forEach((cat) => {
    const meta = CATEGORY_META[cat];
    lines.push(`## ${meta.label}`, "", meta.blurb, "");
    list
      .filter((c) => c.category === cat)
      .sort((a, b) => a.pathOrder - b.pathOrder)
      .forEach((c) => {
        lines.push(
          `### ${c.title}`,
          `- Provedor: ${c.provider}`,
          `- Nível: ${c.level}`,
          `- Duração: ${c.duration}`,
          `- Por quê: ${c.why}`,
          `- Acessar: ${c.accessUrl}`,
          `- Download: ${c.downloadUrl}`,
          "",
        );
      });
  });

  lines.push(
    "---",
    "",
    toMarkdownPortfolios(),
    "---",
    "Gerado por Trilha Junior. Preferência por cursos gratuitos ou com material baixável.",
    "",
  );
  return lines.join("\n");
}
