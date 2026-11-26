"use client";

import { buttonVariants } from "@/components/ui/button";
import {
  downloadGuideJson,
  downloadGuideMarkdown,
} from "@/lib/downloads";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";

type Variant = "hero" | "header" | "footer";

export function DownloadButtons({ variant = "hero" }: { variant?: Variant }) {
  if (variant === "header") {
    return (
      <button
        type="button"
        onClick={downloadGuideMarkdown}
        className={cn(
          buttonVariants({ size: "sm" }),
          "h-9 gap-1.5 bg-white text-teal-950 hover:bg-teal-50",
        )}
      >
        <Download className="size-3.5" />
        Baixar guia
      </button>
    );
  }

  if (variant === "footer") {
    return (
      <button
        type="button"
        onClick={downloadGuideMarkdown}
        className="font-medium text-teal-700 underline-offset-2 hover:underline"
      >
        Download do guia completo
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={downloadGuideMarkdown}
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-11 gap-2 border-teal-200/40 bg-white/5 text-white hover:bg-white/10 hover:text-white",
        )}
      >
        <Download className="size-4" />
        Baixar guia (Markdown)
      </button>
      <button
        type="button"
        onClick={downloadGuideJson}
        className={cn(
          buttonVariants({ variant: "ghost", size: "lg" }),
          "h-11 gap-2 text-teal-100 hover:bg-white/10 hover:text-white",
        )}
      >
        Baixar JSON
      </button>
    </>
  );
}
