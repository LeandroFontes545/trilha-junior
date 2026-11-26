export type StudyMaterial = {
  id: string;
  title: string;
  plainSummary: string;
  whatYouLearn: string[];
  downloadUrl: string;
  pagesHint: string;
  sourceLabel: string;
};

export const STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: "enunciado-hackersdobem",
    title: "Enunciado — Estudo de Caso Hackers do Bem",
    plainSummary:
      "O enunciado oficial do estudo de caso: o que pedir do Task Manager, como pensar requisitos, Docker, pipeline e segurança. Bom para começar sem se perder.",
    whatYouLearn: [
      "O que é SDLC e DevOps em linguagem simples",
      "Separar requisitos funcionais e não funcionais",
      "Pensar ameaças antes de codar",
      "Passos: app Flask → Docker → CI/CD → segurança",
    ],
    downloadUrl: "/materiais/enunciado-estudo-caso-hackersdobem.pdf",
    pagesHint: "6 páginas",
    sourceLabel: "Especialização DevSecOps · Hackers do Bem",
  },
  {
    id: "relatorio-tecnico",
    title: "Relatório técnico — Estudo de Caso DevSecOps",
    plainSummary:
      "Relatório completo do Task Manager com CI/CD, segurança e monitoramento. Mostra o que entregar e como documentar evidências.",
    whatYouLearn: [
      "Tabela de requisitos (RF e RNF)",
      "Casos de uso e ameaças",
      "Pipeline com build, testes e scans",
      "Prometheus, Grafana e alertas",
    ],
    downloadUrl: "/materiais/relatorio-tecnico-estudo-caso-devsecops.pdf",
    pagesHint: "20 páginas",
    sourceLabel: "Leandro Fontes · Junho/2026",
  },
  {
    id: "documentacao-tecnica",
    title: "Documentação técnica — Task Manager DevSecOps",
    plainSummary:
      "Manual de consulta com problemas reais, causas, correções e comandos. Ideal quando algo quebra (Docker, Bandit, ZAP, GitLab).",
    whatYouLearn: [
      "Rodar Flask + SQLite sem dor",
      "Dockerfile e docker ps",
      "GitLab CI, Bandit, pip-audit e OWASP ZAP",
      "Métricas em /metrics com Prometheus/Grafana",
    ],
    downloadUrl:
      "/materiais/documentacao-tecnica-devsecops-task-manager.pdf",
    pagesHint: "24 páginas",
    sourceLabel: "Leandro Fontes · guia de consulta",
  },
];
