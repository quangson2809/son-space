import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import type { Payload } from 'payload';

/** Computes deterministic MD5 fingerprints for a fixed list of database tables. */
export async function tableFingerprint(payload: Payload, tables: readonly string[]) {
  const parts = tables.map(table => {
    assert.match(table, /^[a-z_]+$/);
    return `'${table}',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from ${table} t)`;
  });
  return (await payload.db.pool.query(`select jsonb_build_object(${parts.join(',')}) as fingerprint`)).rows[0].fingerprint;
}

/** Verifies RLS is enabled and direct anon/authenticated SELECT grants are absent. */
export async function assertTableRLS(payload: Payload, tables: readonly string[]) {
  const security = (await payload.db.pool.query(
    `select relname, relrowsecurity,
      has_table_privilege('anon', oid, 'SELECT') as anon_read,
      has_table_privilege('authenticated', oid, 'SELECT') as authenticated_read
    from pg_class where relnamespace='public'::regnamespace and relname = any($1::text[])`,
    [tables],
  )).rows;
  assert.equal(security.length, tables.length);
  assert.ok(security.every(row => row.relrowsecurity && !row.anon_read && !row.authenticated_read));
}

/** Creates an isolated temporary owner account using the private bootstrap context. */
export async function createFixtureOwner(payload: Payload, prefix: string) {
  const email = `${prefix}-${randomUUID()}@fixture.invalid`;
  const password = randomBytes(36).toString('base64url');
  const owner = await payload.create({
    collection: 'users',
    data: { email, password },
    overrideAccess: true,
    context: { pw15PrivateBootstrap: true },
  });
  return { owner, user: { ...owner, collection: 'users' as const }, email, password };
}
