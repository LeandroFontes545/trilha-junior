import { courses, toMarkdownGuide } from "@/data/courses";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "md";

  if (format === "json") {
    return new Response(JSON.stringify(courses, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="trilha-junior-cursos.json"',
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
