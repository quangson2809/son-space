'use server';

import { submitContact } from '../../../contact/submit-contact';

export async function sendContactMessage(form: FormData) {
  return submitContact(form);
}
