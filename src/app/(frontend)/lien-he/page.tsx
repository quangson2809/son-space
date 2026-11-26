import { randomUUID } from 'node:crypto';
import { StudioContact } from '../../../components/contact/StudioContact';
import { ContactForm } from '../../../components/contact/ContactForm';
import { publicMetadata } from '../../../content/metadata';
import { readSiteProfile } from '../../../content/read-site';
import { sendContactMessage } from './actions';

export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Kết nối', description: 'Bắt đầu một cuộc trò chuyện cùng Quang Sơn.', path: '/lien-he' });

export default async function ContactPage() {
  const profile = await readSiteProfile();
  return <StudioContact profile={profile}><ContactForm submissionID={randomUUID()} action={sendContactMessage} /></StudioContact>;
}
