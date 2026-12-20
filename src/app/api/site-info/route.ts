import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(
    {
      siteUrl: getSiteUrl(),
      menuPath: "/menu",
      name: "Sheger Gebeta",
    },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}
