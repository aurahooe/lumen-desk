import { readFileSync } from "fs";
import { join } from "path";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const path = join(process.cwd(), "data", "dispatch.json");
    const raw = readFileSync(path, "utf8");
    const data = JSON.parse(raw);
    return Response.json(data, {
      headers: {
        "Cache-Control": "no-store, max-age=0, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
        "CDN-Cache-Control": "no-store",
      },
    });
  } catch (e) {
    return Response.json(
      {
        headline: "The lamp is still on.",
        body: "Write at your desk. Keep a page private, or mark it public so it lands on the front table. Every hour this room turns over.",
        pulses: [],
      },
      { status: 500 }
    );
  }
}
