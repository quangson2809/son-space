'use server';

import { submitContact } from '../../../contact/submit-contact';
import type { ContactResult } from '../../../contact/contact-input';

// React truyền state cũ trước FormData; dữ liệu đầu vào luôn được kiểm lại từ form.
export async function sendContactMessage(_previous: ContactResult, form: FormData) {
  return submitContact(form);
}
