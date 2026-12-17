import data from '../../../data/dispatch.json';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  return Response.json(data, {
    headers: {
      "Cache-Control": "no-store, max-age=0, must-revalidate, proxy-revalidate",
      "Pragma": "no-cache",
      "Expires": "0",
      "CDN-Cache-Control": "no-store",
    },
  });
}
