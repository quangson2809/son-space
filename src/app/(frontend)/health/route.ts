import config from '@payload-config';
import { getPayload } from 'payload';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  try {
    const payload = await getPayload({ config });
    const result = await payload.db.pool.query(
      'select current_user, current_database(), (select ssl from pg_stat_ssl where pid = pg_backend_pid()) as ssl',
    );
    const row = result.rows[0];
    const ready = row.current_user === 'son_space_payload' && row.current_database === 'postgres' && row.ssl === true;
    return Response.json({ ready, database: ready ? 'connected' : 'unexpected-connection', tls: 'verify-full', upstreamTLS: row.ssl },
      { status: ready ? 200 : 503, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ ready: false, database: 'unavailable' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
