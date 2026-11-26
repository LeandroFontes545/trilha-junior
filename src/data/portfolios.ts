export type PortfolioMilestone = {
  title: string;
  tasks: string[];
  deliverable: string;
};

export type PortfolioTrail = {
  id: string;
  stack: string;
  title: string;
  goal: string;
  weeks: string;
  githubRepoName: string;
  whyRecruitersCare: string;
  milestones: PortfolioMilestone[];
  readmeChecklist: string[];
  pushSteps: string[];
  demoIdeas: string[];
};

export const PORTFOLIO_TRAILS: PortfolioTrail[] = [
  {
    id: "js-ts",
    stack: "JavaScript / TypeScript",
    title: "App web com TypeScript + testes",
    goal: "Mostrar domínio de JS moderno, tipagem e UI responsiva — stack nº 1 em vagas junior.",
    weeks: "2–3 semanas",
    githubRepoName: "portfolio-taskflow-ts",
    whyRecruitersCare:
      "Recrutadores abrem o README e o histórico de commits. Um CRUD tipado com deploy vale mais que 10 tutoriais.",
    milestones: [
      {
        title: "Scaffold e Git",
        tasks: [
          "Crie o repo no GitHub com o nome sugerido",
          "Inicie Vite + React + TypeScript (ou Next.js)",
          "Faça o primeiro commit: 'chore: scaffold do projeto'",
        ],
        deliverable: "Repo público com README inicial e .gitignore",
      },
      {
        title: "Funcionalidade core",
        tasks: [
          "Implemente lista de tarefas com criar/editar/concluir/filtrar",
          "Persista no localStorage ou JSON Server",
          "Tipagem estrita (sem any) nos modelos e props",
        ],
        deliverable: "App usável no browser com commits pequenos e claros",
      },
      {
        title: "Qualidade e polish",
        tasks: [
          "Adicione 3–5 testes (Vitest/Jest) nas regras de negócio",
          "Trate empty/loading/error states",
          "Layout mobile-first limpo",
        ],
        deliverable: "Badge de testes no README + screenshots",
      },
      {
        title: "Deploy",
        tasks: [
          "Publique na Vercel ou Netlify",
          "Cole a URL no README e no about do repo",
          "Tag v1.0.0 no GitHub",
        ],
        deliverable: "Demo live + código versionado",
      },
    ],
    readmeChecklist: [
      "Problema que o app resolve (1 parágrafo)",
      "Stack e por que escolheu",
      "Como rodar localmente (npm install / npm run dev)",
      "Link da demo e prints",
      "O que você aprenderia a melhorar na v2",
    ],
    pushSteps: [
      "git init && git branch -M main",
      "git remote add origin https://github.com/SEU_USER/portfolio-taskflow-ts.git",
      "git add . && git commit -m \"feat: app de tarefas tipado\"",
      "git push -u origin main",
    ],
    demoIdeas: [
      "Tema claro/escuro",
      "Filtro por tags",
      "Exportar lista em JSON",
    ],
  },
  {
    id: "python",
    stack: "Python",
    title: "API REST + CLI de automação",
    goal: "Provar Python para backend, scripts e dados — perfil forte para junior e IA.",
    weeks: "2–3 semanas",
    githubRepoName: "portfolio-api-automator-py",
    whyRecruitersCare:
      "Python aparece em backend, dados e chatbots. Uma API com testes e um README técnico abre portas.",
    milestones: [
      {
        title: "API mínima",
        tasks: [
          "Crie FastAPI ou Flask com endpoints CRUD (ex.: livros ou despesas)",
          "Use Pydantic/schemas e status codes corretos",
          "Documente com /docs (Swagger) se FastAPI",
        ],
        deliverable: "API rodando local + commits 'feat: endpoints ...'",
      },
      {
        title: "Persistência",
        tasks: [
          "SQLite + SQLAlchemy ou SQLModel",
          "Migrations simples ou script de seed",
          "Arquivo .env.example (sem secrets reais)",
        ],
        deliverable: "Dados persistem entre reinícios",
      },
      {
        title: "CLI + testes",
        tasks: [
          "Script CLI (argparse/typer) que consome a API ou o banco",
          "pytest cobrindo happy path e erro 404",
          "requirements.txt ou pyproject.toml",
        ],
        deliverable: "CI opcional com GitHub Actions rodando pytest",
      },
      {
        title: "Publicar",
        tasks: [
          "Push do repo público",
          "Deploy free (Render/Railway/Fly) ou Docker Compose local documentado",
          "GIF ou print do Swagger no README",
        ],
        deliverable: "Repo pronto para link no currículo",
      },
    ],
    readmeChecklist: [
      "Arquitetura em 5 linhas (API → DB → CLI)",
      "Endpoints principais em tabela",
      "Como instalar e rodar testes",
      "Decisões técnicas (por que FastAPI, etc.)",
      "Roadmap v2",
    ],
    pushSteps: [
      "Crie o repositório vazio no GitHub",
      "git remote add origin …/portfolio-api-automator-py.git",
      "Commits por feature (não um mega-commit)",
      "git push -u origin main && liberar Actions se usar CI",
    ],
    demoIdeas: [
      "Endpoint de estatísticas (totais)",
      "Import CSV via CLI",
      "Rate limit simples",
    ],
  },
  {
    id: "sql",
    stack: "SQL / Dados",
    title: "Warehouse mini + consultas de negócio",
    goal: "Mostrar modelagem, joins e respostas a perguntas de negócio — diferencial em full-stack e dados.",
    weeks: "1–2 semanas",
    githubRepoName: "portfolio-sql-analytics",
    whyRecruitersCare:
      "Poucos juniors mostram SQL bem documentado. Um repo com schema + queries + insights se destaca.",
    milestones: [
      {
        title: "Modelo",
        tasks: [
          "Defina um domínio (e-commerce, streaming ou finanças pessoais)",
          "Crie schema.sql com 4–6 tabelas normalizadas",
          "seed.sql com dados realistas",
        ],
        deliverable: "Banco PostgreSQL/SQLite reproduzível",
      },
      {
        title: "Consultas",
        tasks: [
          "10 queries em /queries com nomes claros",
          "Inclua JOIN, GROUP BY, window function e CTE",
          "Comente o que cada query responde em negócio",
        ],
        deliverable: "Pasta queries/ numerada e documentada",
      },
      {
        title: "Análise",
        tasks: [
          "Um markdown INSIGHTS.md com 3 achados",
          "Diagrama ER (Mermaid no README)",
          "Script run.sh para recriar o banco",
        ],
        deliverable: "Repo completo sem código de app (SQL puro ok)",
      },
    ],
    readmeChecklist: [
      "Domínio e perguntas de negócio",
      "Como subir o banco",
      "Lista das 10 queries e o insight de cada uma",
      "Diagrama ER",
    ],
    pushSteps: [
      "Organize pastas: schema/, seed/, queries/, docs/",
      "Commit inicial com schema + seed",
      "Commits seguintes por grupo de queries",
      "Push e fixe o README no perfil GitHub",
    ],
    demoIdeas: [
      "View materializada simples",
      "Índices e EXPLAIN de uma query lenta",
      "Dashboard em Metabase/Observable apontando para o SQL",
    ],
  },
  {
    id: "java",
    stack: "Java",
    title: "API Spring Boot com testes",
    goal: "Portfólio alinhado a vagas enterprise/bancos onde Java ainda é rei.",
    weeks: "2–4 semanas",
    githubRepoName: "portfolio-spring-api",
    whyRecruitersCare:
      "Java junior com Spring, JPA e testes mostra maturidade de backend corporativo.",
    milestones: [
      {
        title: "Bootstrap",
        tasks: [
          "Spring Initializr: Web, JPA, H2/Postgres, Validation",
          "Entidade + Repository + Service + Controller",
          "DTO de entrada/saída (não exponha a entidade)",
        ],
        deliverable: "CRUD funcionando com Postman/Insomnia collection",
      },
      {
        title: "Regras e erros",
        tasks: [
          "Validação Bean Validation",
          "Handler global de erros (404/400)",
          "Camada de serviço com regra de negócio (ex.: saldo não negativo)",
        ],
        deliverable: "API previsível e mensagens claras",
      },
      {
        title: "Testes",
        tasks: [
          "@WebMvcTest ou @SpringBootTest em 2 fluxos",
          "README com curl de exemplo",
          "Dockerfile opcional",
        ],
        deliverable: "mvn test verde documentado",
      },
    ],
    readmeChecklist: [
      "Como rodar com Maven/Gradle",
      "Endpoints e exemplos curl",
      "Modelo de dados",
      "O que faria em produção (auth, observability)",
    ],
    pushSteps: [
      "Repo público portfolio-spring-api",
      "Não commitar target/ nem .idea/",
      "Push da collection Postman em /docs",
      "Release tag v0.1.0",
    ],
    demoIdeas: [
      "Paginação e filtro",
      "Flyway migrations",
      "Actuator /health",
    ],
  },
  {
    id: "fullstack",
    stack: "Fullstack",
    title: "Produto completo: front + API + DB",
    goal: "Um app deployado de ponta a ponta — o formato que mais conversa com vagas fullstack junior.",
    weeks: "3–5 semanas",
    githubRepoName: "portfolio-fullstack-saas-lite",
    whyRecruitersCare:
      "Fullstack junior precisa provar que integra camadas. Um monolito bem cortado (ou monorepo) com deploy é o ouro do portfólio.",
    milestones: [
      {
        title: "Escopo enxuto",
        tasks: [
          "Escolha um problema único (ex.: encurtador de URL, board Kanban, habit tracker)",
          "Escreva 5 user stories no README",
          "Defina stack: Next.js + API Routes/Prisma OU React + Node/Express + Postgres",
        ],
        deliverable: "Issue #1 no GitHub com o escopo fechado",
      },
      {
        title: "Backend",
        tasks: [
          "Schema do banco + migrations",
          "Auth simples (magic link, session cookie ou JWT básico) OU modo demo sem auth",
          "Endpoints cobrindo as user stories",
        ],
        deliverable: "API testável + seed",
      },
      {
        title: "Frontend",
        tasks: [
          "Telas: lista, detalhe, criar/editar",
          "Estados empty/loading/error",
          "Feedback visual de sucesso/falha",
        ],
        deliverable: "Fluxo completo na UI",
      },
      {
        title: "Ship",
        tasks: [
          "Deploy front+back (Vercel/Render)",
          "Variáveis no painel de host (.env.example no repo)",
          "README com arquitetura e link live",
        ],
        deliverable: "URL pública no about do GitHub",
      },
    ],
    readmeChecklist: [
      "Diagrama simples (cliente → API → DB)",
      "User stories cobertas",
      "Setup local e variáveis de ambiente",
      "Link da demo e credenciais de demo se houver",
      "Limitações conhecidas",
    ],
    pushSteps: [
      "Use branches feature/* e abra PRs mesmo sozinho (histórico profissional)",
      "Commits Conventional Commits (feat/fix/docs)",
      "Proteja main com PR opcional",
      "Pin o repo no perfil GitHub",
    ],
    demoIdeas: [
      "Modo dark",
      "Página /health",
      "Seed com dados de demonstração",
    ],
  },
  {
    id: "chatbot-ia",
    stack: "Chatbots + IA",
    title: "Chatbot com RAG no seu domínio",
    goal: "Peça central do currículo para quem quer junior + IA/conversacional.",
    weeks: "2–3 semanas",
    githubRepoName: "portfolio-rag-chatbot",
    whyRecruitersCare:
      "Chatbot com fontes citadas e README honesto sobre limites do modelo impressiona mais que demos genéricas.",
    milestones: [
      {
        title: "Base de conhecimento",
        tasks: [
          "Escolha um domínio (seu README + 5 artigos ou FAQ fictício)",
          "Chunk + embeddings (OpenAI/HF) ou solução local",
          "Guarde vetores em pasta/arquivo ou DB simples",
        ],
        deliverable: "Script de indexação versionado",
      },
      {
        title: "Bot",
        tasks: [
          "UI de chat (Next.js ou Gradio/Streamlit)",
          "Prompt com system + contexto recuperado",
          "Mostre as fontes usadas na resposta",
        ],
        deliverable: "Conversa funcional end-to-end",
      },
      {
        title: "Produção junior",
        tasks: [
          "Trate 'não sei' quando o contexto for fraco",
          ".env.example + avisos de custo de API",
          "Deploy e gravação curta (30s) da demo",
        ],
        deliverable: "Repo + demo + vídeo/GIF no README",
      },
    ],
    readmeChecklist: [
      "O que o bot sabe / não sabe",
      "Arquitetura RAG em 4 blocos",
      "Como indexar e como chatear",
      "Custos e rate limits",
      "Próximos passos (tools, memória)",
    ],
    pushSteps: [
      "Nunca commitar chaves de API",
      "Separe /indexer e /app se fizer sentido",
      "Tag v1 com o dataset de exemplo",
      "Link no currículo como 'Chatbot RAG — domínio X'",
    ],
    demoIdeas: [
      "Histórico de sessão",
      "Botão 'por que essa resposta?'",
      "Avaliação 👍/👎 salva em CSV",
    ],
  },
  {
    id: "go",
    stack: "Go",
    title: "API HTTP simples em Go",
    goal: "Mostrar Go com uma API fácil de ler, testar e containerizar — linguagem querida em cloud e DevOps.",
    weeks: "1–2 semanas",
    githubRepoName: "portfolio-go-api",
    whyRecruitersCare:
      "Go parece difícil, mas o código fica curto e claro. Uma API com Dockerfile já diferencia o perfil junior.",
    milestones: [
      {
        title: "Hello API",
        tasks: [
          "Instale Go e rode 'A Tour of Go'",
          "Crie um servidor com net/http ou chi/gin",
          "Endpoints: GET /health e GET/POST /items",
        ],
        deliverable: "API responde no localhost",
      },
      {
        title: "Organização",
        tasks: [
          "Separe handlers, modelos e main",
          "go test em 2 funções",
          "README em português fácil",
        ],
        deliverable: "go test ./... verde",
      },
      {
        title: "Docker + GitHub",
        tasks: [
          "Dockerfile multi-stage simples",
          "Push do repo público",
          "Opcional: GitHub Action rodando testes",
        ],
        deliverable: "Imagem docker build ok + repo no perfil",
      },
    ],
    readmeChecklist: [
      "O que a API faz (1 parágrafo)",
      "Como instalar Go e rodar",
      "Como testar (curl de exemplo)",
      "Como buildar o Docker",
    ],
    pushSteps: [
      "git init && crie o repo portfolio-go-api",
      "Commits pequenos: feat, test, docker",
      "Não versionar binários",
      "Fixe o repo no perfil",
    ],
    demoIdeas: [
      "Middleware de log",
      "JSON de erro padronizado",
      "Endpoint /metrics básico",
    ],
  },
  {
    id: "apis",
    stack: "APIs (REST / SOAP / Webhooks)",
    title: "Mini hub de integrações",
    goal: "Mostrar REST no dia a dia, um endpoint SOAP simples (ou mock) e um receptor de Webhooks — o trio que aparece em vagas de integração.",
    weeks: "2–3 semanas",
    githubRepoName: "portfolio-apis-rest-soap-webhooks",
    whyRecruitersCare:
      "Quem entende REST + Webhooks resolve a maioria das integrações. SOAP no README mostra preparo para legado enterprise.",
    milestones: [
      {
        title: "API REST",
        tasks: [
          "Crie CRUD REST (Node/Express, FastAPI ou Go)",
          "Documente rotas, status codes e exemplos curl",
          "Teste com Postman ou Bruno e exporte a collection",
        ],
        deliverable: "API REST no ar + collection no repo",
      },
      {
        title: "SOAP (legado)",
        tasks: [
          "Exponha ou consuma um serviço SOAP simples (XML)",
          "Explique no README: envelope, WSDL e quando SOAP ainda aparece",
          "Compare em 5 linhas REST vs SOAP",
        ],
        deliverable: "Pasta /soap com exemplo e notas",
      },
      {
        title: "Webhooks",
        tasks: [
          "Endpoint POST /webhooks/demo que valida uma assinatura HMAC",
          "Logue o payload e responda 200 rápido",
          "Simule retentativas (script ou README com curl)",
        ],
        deliverable: "Receptor de webhook testável",
      },
    ],
    readmeChecklist: [
      "Tabela REST vs SOAP vs Webhooks (quando usar cada um)",
      "Como subir a API e testar",
      "Como validar a assinatura do webhook",
      "Limitações e próximos passos",
    ],
    pushSteps: [
      "Repo público portfolio-apis-rest-soap-webhooks",
      "Pastas: rest/, soap/, webhooks/, docs/",
      "Commits por tipo de integração",
      "Fixe no perfil GitHub",
    ],
    demoIdeas: [
      "OpenAPI/Swagger da API REST",
      "Replay de webhook com firma inválida (deve falhar)",
      "Docker Compose subindo tudo",
    ],
  },
  {
    id: "devsecops",
    stack: "DevOps / DevSecOps",
    title: "App web com pipeline seguro",
    goal: "Ciclo DevSecOps fácil de explicar: app → Docker → CI/CD → scans (SAST/deps/DAST) → métricas.",
    weeks: "2–4 semanas",
    githubRepoName: "portfolio-devsecops-pipeline",
    whyRecruitersCare:
      "Poucos juniors mostram segurança no pipeline. Um repo com evidências de scans e monitoramento se destaca.",
    milestones: [
      {
        title: "App e requisitos",
        tasks: [
          "Escolha uma app simples (lista de tarefas ou API)",
          "Rode local e documente o que ela faz",
          "Anote requisitos e ameaças básicas no README",
        ],
        deliverable: "App local + seção de requisitos no README",
      },
      {
        title: "Docker",
        tasks: [
          "Escreva Dockerfile e rode com docker ps",
          "Use .dockerignore",
          "Documente portas e volumes",
        ],
        deliverable: "Container estável da aplicação",
      },
      {
        title: "CI/CD + segurança",
        tasks: [
          "Pipeline GitLab CI ou GitHub Actions",
          "SAST + auditoria de dependências",
          "DAST com OWASP ZAP Baseline (quando a app estiver no ar)",
        ],
        deliverable: "Pipeline verde com scans anexados",
      },
      {
        title: "Monitoramento",
        tasks: [
          "Exponha /metrics (Prometheus) ou healthcheck",
          "Dashboard simples no Grafana (opcional)",
          "Um alerta de queda da aplicação",
        ],
        deliverable: "Prints/evidências no /docs do repo",
      },
    ],
    readmeChecklist: [
      "Arquitetura em linguagem fácil (app, CI, scans, métricas)",
      "Como rodar local e com Docker",
      "O que cada job do pipeline faz",
      "Problemas encontrados e como resolveu",
    ],
    pushSteps: [
      "Repo público portfolio-devsecops-pipeline",
      "Pastas: app/, ci/, monitoring/, docs/",
      "Nunca commitar SECRET_KEY nem .env real",
      "Fixe o repo no perfil GitHub",
    ],
    demoIdeas: [
      "Corrigir achados do SAST",
      "Alerta de login suspeito",
      "Docker Compose com app + Prometheus + Grafana",
    ],
  },
];

export function toMarkdownPortfolios(
  trails: PortfolioTrail[] = PORTFOLIO_TRAILS,
): string {
  const lines = [
    "# Trilhas de Portfólio — GitHub",
    "",
    "Projetos práticos por linguagem/stack para subir no GitHub e mostrar em processos junior.",
    "",
  ];

  trails.forEach((t) => {
    lines.push(
      `## ${t.stack}: ${t.title}`,
      "",
      `- Repo sugerido: \`${t.githubRepoName}\``,
      `- Tempo: ${t.weeks}`,
      `- Objetivo: ${t.goal}`,
      `- Por que importa: ${t.whyRecruitersCare}`,
      "",
      "### Marcos",
      "",
    );
    t.milestones.forEach((m, i) => {
      lines.push(`${i + 1}. **${m.title}** — entrega: ${m.deliverable}`);
      m.tasks.forEach((task) => lines.push(`   - ${task}`));
      lines.push("");
    });
    lines.push("### README checklist", "");
    t.readmeChecklist.forEach((item) => lines.push(`- [ ] ${item}`));
    lines.push("", "### Push no GitHub", "");
    t.pushSteps.forEach((s) => lines.push(`- ${s}`));
    lines.push("", "### Ideias extra", "");
    t.demoIdeas.forEach((d) => lines.push(`- ${d}`));
    lines.push("");
  });

  return lines.join("\n");
}
