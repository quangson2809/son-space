type PayloadInstance = Awaited<ReturnType<typeof import('payload').getPayload>>;

const tableNames = ['posts', '_posts_v', 'projects', '_projects_v', 'spaces', 'site_profile', '_site_profile_v', 'users', 'media', 'contact_messages'] as const;
type TableName = typeof tableNames[number];
const allowedTables = new Set<string>(tableNames);

export async function fingerprintTables(payload: PayloadInstance, names: readonly TableName[]) {
  if (!names.length || names.some(name => !allowedTables.has(name))) throw new Error('Invalid Preview fingerprint table.');
  const fields = names.map(name => `'${name}', (select md5(coalesce(jsonb_agg(to_jsonb(t) order by t.id)::text, '[]')) from public.${name} t)`);
  return (await payload.db.pool.query(`select jsonb_build_object(${fields.join(',')}) as fingerprint`)).rows[0].fingerprint as Record<string, string>;
}
