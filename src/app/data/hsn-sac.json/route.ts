import { hsnData } from '@/content/tools/hsn';

/** /data/hsn-sac.json — the HSN/SAC list the HSN code finder downloads (D-084). Built once, served as a static file. */
export const dynamic = 'force-static';

export function GET() {
  const { hsn, sac } = hsnData();
  return Response.json(
    { hsn, sac },
    {
      headers: {
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
        'X-Robots-Tag': 'noindex',
      },
    },
  );
}
