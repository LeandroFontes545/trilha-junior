export type CourseCategory =
  | "fundamentos"
  | "linguagens"
  | "ia"
  | "chatbots"
  | "redteam";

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
  updated?: string;
  aiFocus?: string;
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
  redteam: {
    label: "Red Team",
    blurb:
      "Só cursos atualizados em 2025 ou depois, todos com IA: atacar LLMs, agentes e RAG, e usar IA na operação ofensiva. Pratique só em labs ou com autorização por escrito.",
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
    title: "IA aplicada",
    detail: "Prompts, embeddings e um projeto com modelo pronto (API).",
  },
  {
    step: 5,
    title: "Chatbot de portfólio",
    detail: "Bot com memória, tools e deploy — peça central do currículo.",
  },
];

export const RED_TEAM_PATH = [
  {
    step: 1,
    title: "Fundamentos de AI Red Team",
    detail: "Como LLMs falham: Microsoft AI Red Teaming 101 e OWASP LLM Top 10 2025.",
  },
  {
    step: 2,
    title: "Prompt injection na prática",
    detail: "Labs de Web LLM attacks, Gandalf e AI Hacking 101 da TCM.",
  },
  {
    step: 3,
    title: "Metodologia e ATLAS",
    detail: "Trilha AI Red Teamer (HTB + Google), MITRE ATLAS e CTFs no Crucible.",
  },
  {
    step: 4,
    title: "Automação e IA corporativa",
    detail: "PyRIT, garak e promptfoo; ataques a Copilot e M365 (CAIRTP).",
  },
  {
    step: 5,
    title: "Operações avançadas",
    detail: "OSAI (OffSec) e SANS SEC535/536/565: agentes, MCP e C2 com IA.",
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
    id: "ms-ai-red-teaming-101",
    title: "AI Red Teaming 101",
    provider: "Microsoft AI Red Team",
    language: "Inglês",
    category: "redteam",
    level: "iniciante",
    employability: "muito-alta",
    duration: "série em episódios (≈ 3 horas)",
    why: "Curso gratuito do time que testa os modelos e o Copilot da Microsoft. Vai do básico até automatizar ataques com PyRIT.",
    accessUrl: "https://learn.microsoft.com/en-us/security/ai-red-team/training",
    downloadUrl:
      "https://download.microsoft.com/download/5b4d1684-798f-4040-ae80-eb8e1a1b3411/AI-Red-Teaming-101.pptx",
    downloadLabel: "Baixar slides oficiais (PPTX)",
    tags: ["prompt injection", "multi-turn", "PyRIT", "gratuito"],
    pathOrder: 21,
    updated: "2025–2026",
    aiFocus:
      "Prompt injection direta e indireta, ataques multi-turn (Crescendo, Skeleton Key) e automação com PyRIT.",
  },
  {
    id: "owasp-llm-top10-2025",
    title: "OWASP Top 10 for LLM 2025 + GenAI Red Teaming Guide",
    provider: "OWASP Gen AI Security Project",
    language: "Inglês (traduções da comunidade)",
    category: "redteam",
    level: "iniciante",
    employability: "muito-alta",
    duration: "≈ 1 semana de estudo",
    why: "Referência padrão de mercado para riscos de LLM. O guia de red teaming ensina a planejar e reportar testes em sistemas de IA.",
    accessUrl: "https://genai.owasp.org/llm-top-10/",
    downloadUrl:
      "https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/",
    downloadLabel: "Baixar Top 10 LLM 2025 (PDF)",
    tags: ["OWASP", "LLM", "metodologia", "gratuito"],
    pathOrder: 22,
    updated: "2025 (edição atual)",
    aiFocus:
      "Prompt injection, vazamento de system prompt, excessive agency, envenenamento de dados e de vetores (RAG).",
  },
  {
    id: "portswigger-llm-attacks",
    title: "Web LLM Attacks — Web Security Academy",
    provider: "PortSwigger",
    language: "Inglês",
    category: "redteam",
    level: "iniciante",
    employability: "muito-alta",
    duration: "≈ 1–2 semanas",
    why: "Labs gratuitos dos criadores do Burp Suite: explorar chatbots que chamam APIs, uma das falhas mais comuns em apps reais hoje.",
    accessUrl: "https://portswigger.net/web-security/llm-attacks",
    downloadUrl: "https://portswigger.net/web-security/all-labs",
    downloadLabel: "Lista completa de labs gratuitos",
    tags: ["web", "Burp Suite", "LLM APIs", "gratuito"],
    pathOrder: 23,
    updated: "2026 (atualização contínua)",
    aiFocus:
      "Abuso de APIs expostas ao LLM, prompt injection indireta e output inseguro levando a XSS.",
  },
  {
    id: "lakera-gandalf",
    title: "Gandalf — desafio de prompt injection",
    provider: "Lakera",
    language: "Inglês",
    category: "redteam",
    level: "iniciante",
    employability: "alta",
    duration: "algumas horas",
    why: "Jogo gratuito para treinar a intuição de jailbreak e extração de segredos contra defesas que ficam mais fortes a cada nível.",
    accessUrl: "https://gandalf.lakera.ai/",
    downloadUrl: "https://gandalf.lakera.ai/baseline",
    downloadLabel: "Começar pelo nível 1",
    tags: ["jailbreak", "CTF", "guardrails", "gratuito"],
    pathOrder: 24,
    updated: "2025–2026",
    aiFocus: "Jailbreak, bypass de guardrails e extração de dados sensíveis do modelo.",
  },
  {
    id: "tcm-ai-hacking",
    title: "AI 100: Fundamentals + AI Hacking 101 (certificação PAPA)",
    provider: "TCM Security",
    language: "Inglês",
    category: "redteam",
    level: "iniciante",
    employability: "muito-alta",
    duration: "2 cursos on-demand + exame",
    why: "Pentest de aplicações com LLM do jeito prático da TCM, com a certificação PAPA (Practical AI Pentest Associate).",
    accessUrl: "https://tcm-sec.com/academy/ai-hacking-101/",
    downloadUrl: "https://certifications.tcm-sec.com/papa/",
    downloadLabel: "Detalhes da certificação PAPA",
    tags: ["pentest de IA", "PAPA", "LLM", "pago"],
    pathOrder: 25,
    updated: "2026",
    aiFocus:
      "Como LLMs funcionam, engenharia social contra o modelo, prompt injection com encoding e ofuscação.",
  },
  {
    id: "htb-ai-red-teamer",
    title: "HTB Academy — AI Red Teamer (com Google)",
    provider: "Hack The Box + Google",
    language: "Inglês",
    category: "redteam",
    level: "intermediario",
    employability: "muito-alta",
    duration: "12 módulos (≈ 2–3 meses)",
    why: "Trilha completa de carreira alinhada ao Secure AI Framework (SAIF) do Google, com labs práticos em apps reais de IA.",
    accessUrl: "https://academy.hackthebox.com/path/preview/ai-red-teamer",
    downloadUrl: "https://academy.hackthebox.com/catalogue",
    downloadLabel: "Catálogo de módulos",
    tags: ["SAIF", "Google", "labs", "freemium"],
    pathOrder: 26,
    updated: "2025–2026",
    aiFocus:
      "Fundamentos de ML, prompt injection, ataques a dados e modelos, evasão e riscos de deploy.",
  },
  {
    id: "mitre-atlas",
    title: "MITRE ATLAS — táticas e técnicas contra IA",
    provider: "MITRE",
    language: "Inglês",
    category: "redteam",
    level: "intermediario",
    employability: "muito-alta",
    duration: "≈ 1–2 semanas",
    why: "O \"ATT&CK da IA\". Mapear achados em ATLAS é o que diferencia um relatório profissional de AI Red Team.",
    accessUrl: "https://atlas.mitre.org/",
    downloadUrl:
      "https://github.com/mitre-atlas/atlas-data/archive/refs/heads/main.zip",
    downloadLabel: "Baixar base ATLAS (ZIP)",
    tags: ["ATLAS", "TTPs", "estudos de caso", "gratuito"],
    pathOrder: 27,
    updated: "v2026.10",
    aiFocus:
      "Matriz de táticas contra sistemas de IA e estudos de caso de ataques reais.",
  },
  {
    id: "dreadnode-crucible",
    title: "Crucible — CTF de AI Red Team",
    provider: "Dreadnode",
    language: "Inglês",
    category: "redteam",
    level: "intermediario",
    employability: "alta",
    duration: "contínuo",
    why: "Dezenas de desafios gratuitos que exigem código (Python) para atacar modelos — ótimo para portfólio e write-ups.",
    accessUrl: "https://crucible.dreadnode.io/",
    downloadUrl: "https://crucible.dreadnode.io/challenges",
    downloadLabel: "Lista de desafios",
    tags: ["CTF", "adversarial ML", "Python", "gratuito"],
    pathOrder: 28,
    updated: "2026",
    aiFocus:
      "Prompt injection, evasão de classificadores, extração e inversão de modelos.",
  },
  {
    id: "ai-redteam-tooling",
    title: "Ferramentas de AI Red Team: PyRIT, garak e promptfoo",
    provider: "Microsoft / NVIDIA / promptfoo",
    language: "Inglês",
    category: "redteam",
    level: "intermediario",
    employability: "muito-alta",
    duration: "2–3 semanas",
    why: "As três ferramentas open source mais usadas para automatizar testes em LLMs e agentes. Saber operá-las é pedido em vagas.",
    accessUrl: "https://github.com/Azure/PyRIT",
    downloadUrl: "https://github.com/Azure/PyRIT/archive/refs/heads/main.zip",
    downloadLabel: "Baixar PyRIT (ZIP) — veja também garak e promptfoo",
    tags: ["PyRIT", "garak", "promptfoo", "gratuito"],
    pathOrder: 29,
    updated: "2026 (commits em nov/2026)",
    aiFocus:
      "Scans automatizados de jailbreak, vazamento e alucinação; red teaming de agentes mapeado ao OWASP LLM.",
  },
  {
    id: "altered-cairtp",
    title: "AI Red Team Tactics for M365, Copilot and Enterprise AI (CAIRTP)",
    provider: "Altered Security",
    language: "Inglês",
    category: "redteam",
    level: "intermediario",
    employability: "muito-alta",
    duration: "curso + lab online",
    why: "Dos criadores da CRTP: ataques a IA corporativa (Copilot, M365, Azure), onde as empresas mais estão expostas agora.",
    accessUrl: "https://www.alteredsecurity.com/cairtp",
    downloadUrl: "https://www.alteredsecurity.com/cairtp-bootcamp",
    downloadLabel: "Versão bootcamp ao vivo",
    tags: ["Copilot", "M365", "Azure", "pago"],
    pathOrder: 30,
    updated: "2026",
    aiFocus:
      "Envenenamento de contexto do Copilot, abuso de permissões e exfiltração via IA corporativa.",
  },
  {
    id: "offsec-ai-300",
    title: "AI-300: OffSec AI Red Teamer (OSAI)",
    provider: "OffSec",
    language: "Inglês",
    category: "redteam",
    level: "avancado",
    employability: "muito-alta",
    duration: "50–100 horas + exame de 24 h",
    why: "Dos criadores da OSCP: certificação prática de AI Red Team com exame de 24 horas em ambiente corporativo simulado.",
    accessUrl: "https://www.offsec.com/courses/ai-300/",
    downloadUrl: "https://www.offsec.com/courses/ai-300/",
    downloadLabel: "Syllabus e materiais (após matrícula)",
    tags: ["OSAI", "multi-agente", "OffSec", "pago"],
    pathOrder: 31,
    updated: "2026",
    aiFocus:
      "Exploração de IA generativa, LLMs, pipelines de dados e ambientes multi-agente.",
  },
  {
    id: "sans-sec535",
    title: "SEC535: Offensive AI — Attack Tools and Techniques",
    provider: "SANS Institute",
    language: "Inglês",
    category: "redteam",
    level: "avancado",
    employability: "muito-alta",
    duration: "curso intensivo + labs",
    why: "Foco em usar IA como arma do Red Team: recon, OSINT e engenharia social automatizados, como adversários reais já fazem.",
    accessUrl:
      "https://www.sans.org/cyber-security-courses/offensive-ai-attack-tools-techniques/",
    downloadUrl:
      "https://www.sans.org/cyber-security-courses/offensive-ai-attack-tools-techniques/",
    downloadLabel: "Syllabus completo",
    tags: ["IA ofensiva", "OSINT", "phishing", "pago"],
    pathOrder: 32,
    updated: "2026",
    aiFocus:
      "Recon e OSINT com IA, phishing gerado por IA e bypass de guardrails — com módulo de ética e OPSEC.",
  },
  {
    id: "sans-sec536",
    title: "SEC536: Adversarial AI — Penetration Testing AI Systems",
    provider: "SANS Institute",
    language: "Inglês",
    category: "redteam",
    level: "avancado",
    employability: "muito-alta",
    duration: "2 dias + labs",
    why: "Pentest de sistemas de IA em ambiente de produção simulado, incluindo agentes e servidores MCP — o tema mais novo da área.",
    accessUrl: "https://www.sans.org/cyber-security-courses/adversarial-ai",
    downloadUrl: "https://www.sans.org/cyber-security-courses/adversarial-ai",
    downloadLabel: "Syllabus e datas",
    tags: ["agentes", "MCP", "RAG", "pago"],
    pathOrder: 33,
    updated: "2026",
    aiFocus:
      "RAG, envenenamento de memória, plan injection e tool poisoning em agentes/MCP, roubo e envenenamento de modelos.",
  },
  {
    id: "sans-sec565",
    title: "SEC565: Red Team Operations and Adversary Emulation (GRTP)",
    provider: "SANS Institute",
    language: "Inglês",
    category: "redteam",
    level: "avancado",
    employability: "muito-alta",
    duration: "6 dias + labs",
    why: "Curso clássico de operações Red Team, reformulado com IA. As técnicas de rede e Active Directory continuam valendo em ambientes atuais.",
    accessUrl:
      "https://www.sans.org/cyber-security-courses/red-team-operations-adversary-emulation/",
    downloadUrl:
      "https://www.sans.org/cyber-security-courses/red-team-operations-adversary-emulation/",
    downloadLabel: "Syllabus e demo do curso",
    tags: ["C2", "MCP", "emulação", "pago"],
    pathOrder: 34,
    updated: "2026",
    aiFocus:
      "Operações de C2 com MCP, evasão desenvolvida com IA e restauração de ferramentas assistida por IA.",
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
    "Seleção curada para começar como desenvolvedor junior, desenvolvedor de chatbots",
    "e Red Team com IA, com foco em linguagens de alta empregabilidade e IA.",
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
          ...(c.updated ? [`- Atualizado: ${c.updated}`] : []),
          ...(c.aiFocus ? [`- IA no curso: ${c.aiFocus}`] : []),
          `- Acessar: ${c.accessUrl}`,
          `- Download: ${c.downloadUrl}`,
          "",
        );
      });
    if (cat === "redteam") {
      lines.push(
        "#### Ordem sugerida — Red Team com IA",
        ...RED_TEAM_PATH.map(
          (s) => `${s.step}. **${s.title}** — ${s.detail}`,
        ),
        "",
      );
    }
  });

  lines.push(
    "---",
    "Gerado por Trilha Junior. Preferência por cursos gratuitos ou com material baixável.",
    "",
  );
  return lines.join("\n");
}
