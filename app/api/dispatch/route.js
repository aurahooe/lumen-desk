export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const res = await fetch(
      `https://api.github.com/repos/aurahooe/lumen-desk/contents/data/dispatch.json?ref=main&t=${Date.now()}`,
      { 
        cache: "no-store", 
        next: { revalidate: 0 },
        headers: { 
          "Cache-Control": "no-cache, no-store, must-revalidate",
          "Accept": "application/vnd.github.raw+json",
          "User-Agent": "lumen-desk"
        } 
      }
    );
    if (!res.ok) throw new Error("fetch failed");
    // Prefer raw if the Accept header works, else fall back to base64 decode
    const contentType = res.headers.get("content-type") || "";
    let data;
    if (contentType.includes("application/json") && !contentType.includes("vnd.github")) {
      data = await res.json();
    } else {
      const json = await res.json();
      const decoded = Buffer.from(json.content, "base64").toString("utf-8");
      data = JSON.parse(decoded);
    }
    return Response.json(data, {
      headers: {
        "Cache-Control": "no-store, max-age=0, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
        "CDN-Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json({
      headline: "The lamp is still on.",
      body: "Write at your desk. Keep a page private, or mark it public so it lands on the front table. Every hour this room turns over.",
      pulses: [],
    });
  }
}
