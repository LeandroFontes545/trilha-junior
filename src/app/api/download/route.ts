import { courses, toMarkdownGuide } from "@/data/courses";
import { STUDY_MATERIALS } from "@/data/materials";
import { PORTFOLIO_TRAILS, toMarkdownPortfolios } from "@/data/portfolios";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "md";

  if (format === "json") {
    return new Response(
      JSON.stringify(
        { courses, portfolios: PORTFOLIO_TRAILS, materials: STUDY_MATERIALS },
        null,
        2,
      ),
      {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Disposition":
            'attachment; filename="trilha-junior-cursos.json"',
        },
      },
    );
  }

  if (format === "portfolios") {
    return new Response(toMarkdownPortfolios(), {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="trilha-junior-portfolios-github.md"',
      },
    });
  }

  return new Response(toMarkdownGuide(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="trilha-junior-guia-cursos.md"',
    },
  });
}
