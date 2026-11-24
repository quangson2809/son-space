import { getPayload } from 'payload';
import config from '../src/payload.config';

const email = process.env.PW15_OWNER_EMAIL;
const password = process.env.PW15_OWNER_PASSWORD;
if (!email || !password) throw new Error('Provide owner credentials privately through server environment.');
if (process.env.VERCEL_ENV === 'production') throw new Error('Production bootstrap is outside PW-15.');
const payload = await getPayload({ config });
try {
  const existing = await payload.count({ collection: 'users', overrideAccess: true });
  if (existing.totalDocs !== 0) throw new Error('Owner already exists; refusing to replace accounts.');
  await payload.create({
    collection: 'users', data: { email, password }, overrideAccess: true,
    context: { pw15PrivateBootstrap: true },
  });
  console.log('PW-15 owner created. Credentials were not logged.');
} finally {
  await payload.destroy();
}
