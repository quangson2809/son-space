import { getPayload } from 'payload';
import config from '../payload.config';
import type { ContactMessage } from '../payload-types';
import { contactSettings as settings } from '../config/contact';
import { parseContactInput, type ContactResult, type ContactValues } from './contact-input';

export async function submitContact(form: FormData): Promise<ContactResult> {
  if (!(form instanceof FormData)) return { status: 'error', message: settings.form.invalid };
  const { values, errors, trap } = parseContactInput(form);
  const failure = (message: string, fieldErrors?: ContactResult['errors']): ContactResult => ({ status: 'error', message, errors: fieldErrors, values });
  if (trap) return failure(settings.form.failure);
  if (Object.keys(errors).length) return failure(errors.submissionID || settings.form.invalid, errors);
  try {
    const payload = await getPayload({ config });
    // Chỉ tra mã ngẫu nhiên của lượt gửi này; không trả bản ghi hoặc ID hộp thư ra ngoài.
    const duplicate = await payload.find({ collection: 'contact-messages', overrideAccess: true,
      where: { submissionID: { equals: values.submissionID } }, limit: 1, depth: 0 });
    const saved = duplicate.docs[0];
    if (saved) {
      const same = (Object.keys(values) as (keyof ContactValues)[]).every(key => (saved[key] || '') === values[key]);
      return same ? { status: 'success', message: settings.form.success } : failure(settings.form.expired);
    }
    const recent = await payload.count({ collection: 'contact-messages', overrideAccess: true,
      where: { and: [{ email: { equals: values.email } }, { createdAt: { greater_than: new Date(Date.now() - settings.rate.windowMs).toISOString() } }] } });
    if (recent.totalDocs >= settings.rate.maximum) return failure(settings.form.rateLimited);
    await payload.create({ collection: 'contact-messages', overrideAccess: false, context: { contactSubmission: true },
      data: { ...values, topic: values.topic as ContactMessage['topic'] } });
    return { status: 'success', message: settings.form.success };
  } catch {
    return failure(settings.form.failure);
  }
}
