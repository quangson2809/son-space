'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { contactSettings as settings } from '../../config/contact';
import { initialContactResult, type ContactResult } from '../../contact/contact-input';
import '../studio/studio-button.css';

type Props = { submissionID: string; action: (form: FormData) => Promise<ContactResult> };
const fields = ['name', 'email', 'organization', 'topic', 'message'] as const;

export function ContactForm({ submissionID, action }: Props) {
  const [state, send, pending] = useActionState(async (_previous: ContactResult, data: FormData) => action(data), initialContactResult);
  const [values, setValues] = useState({ name: '', email: '', organization: '', topic: '', message: '' });
  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLElement>(null);
  useEffect(() => {
    if (state.status === 'success') confirmation.current?.focus();
    if (state.status === 'error') form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus();
  }, [state]);
  if (state.status === 'success') return <section ref={confirmation} tabIndex={-1} className="contact-form-success" role="status">
    <svg aria-hidden="true" viewBox="0 0 32 32" width="40" height="40" fill="none"><path d="m6 16 7 7L27 9" stroke="currentColor" strokeWidth="1.5" /></svg>
    <h2>{settings.form.successTitle}</h2><p>{state.message}</p>
  </section>;
  return <form ref={form} action={send} className="contact-form" aria-busy={pending}>
    <input type="hidden" name="submissionID" value={submissionID} />
    <div className="contact-trap" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <fieldset disabled={pending}><legend className="sr-only">{settings.form.submit}</legend>
      {fields.map((field, index) => {
        const definition = settings.form[field];
        const error = state.errors?.[field];
        const id = 'contact-' + field;
        const shared = { id, name: field, required: field !== 'organization', value: values[field],
          'aria-invalid': error ? true as const : undefined, 'aria-describedby': error ? id + '-error' : undefined };
        const change = (value: string) => setValues(previous => ({ ...previous, [field]: value }));
        return <div className="contact-field" key={field} data-studio-reveal>
          <span className="contact-field-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div><label htmlFor={id}>{definition.label}{field !== 'organization' && <span aria-hidden="true"> *</span>}</label>
            {field === 'message' ? <textarea {...shared} rows={5} maxLength={settings.limits.message} placeholder={definition.placeholder} onChange={event => change(event.target.value)} /> :
              field === 'topic' ? <select {...shared} onChange={event => change(event.target.value)}><option value="" disabled>{definition.placeholder}</option>{settings.topics.map(topic => <option key={topic.value} value={topic.value}>{topic.label}</option>)}</select> :
                <input {...shared} type={field === 'email' ? 'email' : 'text'} autoComplete={field === 'name' ? 'name' : field === 'email' ? 'email' : 'organization'}
                  maxLength={settings.limits[field]} placeholder={definition.placeholder} onChange={event => change(event.target.value)} />}
            {error && <p className="contact-field-error" id={id + '-error'}>{error}</p>}
          </div>
        </div>;
      })}
      <div className="contact-submit-row"><span className="contact-submit-line" aria-hidden="true" />
        <button type="submit" className="studio-button contact-submit" data-shape="circle" data-tone="contact" data-studio-magnetic disabled={pending}>
          <span className="studio-button-surface" data-studio-surface aria-hidden="true"><span className="studio-button-fill" data-studio-fill /></span>
          <span className="studio-button-content" data-studio-content><span>{pending ? settings.form.pending : settings.form.submit}</span>
            <svg className="studio-button-arrow" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" /></svg>
          </span>
        </button>
      </div>
    </fieldset>
    <p className="contact-form-note">{settings.form.note}</p>
    {state.status === 'error' && <p className="contact-form-error" role="alert">{state.message}</p>}
  </form>;
}
