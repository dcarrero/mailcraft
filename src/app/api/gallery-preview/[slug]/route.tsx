import { NextRequest } from "next/server";
import { render } from "@react-email/render";
import { getGalleryTemplateBySlug } from "@/lib/templates/loader";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const template = await getGalleryTemplateBySlug(slug);

  if (!template) {
    return new Response("Not found", { status: 404 });
  }

  const { component: Component } = template;

  let html: string;
  try {
    html = await render(<Component />);
  } catch {
    html = "<p>Error rendering template</p>";
  }

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
