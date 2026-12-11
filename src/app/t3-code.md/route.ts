import { T3_CODE_MARKDOWN } from "@/lib/t3-code-markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(T3_CODE_MARKDOWN, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
