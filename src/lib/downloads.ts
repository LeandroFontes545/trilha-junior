import { courses, toMarkdownGuide } from "@/data/courses";
import { PORTFOLIO_TRAILS, toMarkdownPortfolios } from "@/data/portfolios";

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function downloadGuideMarkdown() {
  triggerDownload(
    "trilha-junior-guia-cursos.md",
    toMarkdownGuide(),
    "text/markdown;charset=utf-8",
  );
}

export function downloadGuideJson() {
  triggerDownload(
    "trilha-junior-cursos.json",
    JSON.stringify({ courses, portfolios: PORTFOLIO_TRAILS }, null, 2),
    "application/json;charset=utf-8",
  );
}

export function downloadPortfoliosMarkdown() {
  triggerDownload(
    "trilha-junior-portfolios-github.md",
    toMarkdownPortfolios(),
    "text/markdown;charset=utf-8",
  );
}
