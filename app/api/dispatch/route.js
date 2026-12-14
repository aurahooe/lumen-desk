export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const res = await fetch(
      `https://raw.githubusercontent.com/aurahooe/lumen-desk/main/data/dispatch.json?t=${Date.now()}`,
      { 
        cache: "no-store", 
        next: { revalidate: 0 },
        headers: { 
          "Cache-Control": "no-cache, no-store, must-revalidate",
          "User-Agent": "lumen-desk"
        } 
      }
    );
    if (!res.ok) throw new Error("fetch failed");
    const data = await res.json();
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
