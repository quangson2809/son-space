import { getPayload } from 'payload';
import config from '../payload.config';

type PayloadInstance = Awaited<ReturnType<typeof getPayload>>;
type AuthenticatedUser = NonNullable<Awaited<ReturnType<PayloadInstance['auth']>>['user']>;

export async function withPrivateReader<T>(
  requestHeaders: Headers,
  read: (payload: PayloadInstance, user: AuthenticatedUser) => Promise<T>,
): Promise<T | null> {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: requestHeaders });
  if (!user) return null;

  try {
    return await read(payload, user);
  } catch (error) {
    if ((error as { status?: number }).status === 404) return null;
    throw error;
  }
}
