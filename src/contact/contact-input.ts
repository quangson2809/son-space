import { contactSettings as settings } from '../config/contact';

export type ContactValues = { name: string; email: string; organization: string; topic: string; message: string; submissionID: string };
export type ContactResult = { status: 'idle' | 'error' | 'success'; message: string; errors?: Partial<Record<keyof ContactValues, string>>; values?: ContactValues };
export const initialContactResult: ContactResult = { status: 'idle', message: '' };

export function parseContactInput(form: FormData): { values: ContactValues; errors: NonNullable<ContactResult['errors']>; trap: boolean } {
  const text = (key: string) => { const value = form.get(key); return typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : ''; };
  const values = { name: text('name'), email: text('email').toLowerCase(), organization: text('organization'),
    topic: text('topic'), message: text('message'), submissionID: text('submissionID') };
  const errors: NonNullable<ContactResult['errors']> = {};
  for (const key of ['name', 'email', 'organization', 'message'] as const) {
    if (values[key].length > settings.limits[key]) errors[key] = settings.form.tooLong;
  }
  for (const key of ['name', 'message'] as const) if (!values[key]) errors[key] = settings.form[key].required;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = settings.form.email.required;
  if (!settings.topics.some(topic => topic.value === values.topic)) errors.topic = settings.form.topic.required;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(values.submissionID)) errors.submissionID = settings.form.expired;
  return { values, errors, trap: Boolean(text('website')) };
}
