import assert from 'node:assert/strict';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';

// Sửa đúng fixture do lần kiểm V1 đầu để sót; không phải công cụ xóa hồ sơ tổng quát.
const marker = 'Fixture V1 2ddf90b9-455b-46b5-bdbd-756d19de13e7';
const payload = await getPayload({ config });
const client = await payload.db.pool.connect();
try {
  await client.query('BEGIN');
  const record = await client.query('SELECT id, name, introduction, created_at FROM site_profile WHERE id=$1 FOR UPDATE', [1]);
  if (record.rows.length === 0) {
    assert.equal(Number((await client.query('SELECT count(*) n FROM _site_profile_v WHERE version_name = ANY($1::text[])', [[marker, marker + ' PRIVATE']])).rows[0].n), 0);
    console.log('V1_FIXTURE_REPAIR PASS: the known fixture is already absent.');
  } else {
    const doc = record.rows[0];
    assert.equal(doc.name, marker, 'Do not modify an owner profile');
    assert.equal(doc.introduction, marker);
    assert.equal(new Date(doc.created_at).toISOString(), '2026-11-24T17:57:01.088Z');
    const versions = await client.query('DELETE FROM _site_profile_v WHERE version_name = ANY($1::text[]) RETURNING id', [[marker, marker + ' PRIVATE']]);
    assert.equal(versions.rowCount, 3, 'Only the three known fixture revisions may be removed');
    const profile = await client.query('DELETE FROM site_profile WHERE id=$1 AND name=$2 AND introduction=$2', [1, marker]);
    assert.equal(profile.rowCount, 1);
    console.log('V1_FIXTURE_REPAIR PASS: removed the one known synthetic profile and three fixture revisions.');
  }
  await client.query('COMMIT');
} catch (error) {
  await client.query('ROLLBACK');
  throw error;
} finally {
  client.release();
  await payload.destroy();
}
