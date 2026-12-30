import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MdMailOutline, MdPhone, MdCheckCircle, MdErrorOutline, MdContentCopy, MdCheck } from 'react-icons/md';
import { personal, socialLinks } from '../data/data';
import Section from './Section';

const empty = { name: '', email: '', subject: '', message: '', website: '' };
const fields = [{ name: 'name', label: 'Your name', placeholder: 'Your full name', autoComplete: 'name' }, { name: 'email', label: 'Email address', placeholder: 'you@example.com', type: 'email', autoComplete: 'email' }, { name: 'subject', label: 'Subject', placeholder: 'A website, an internship, a slow laptop…' }, { name: 'message', label: 'Your message', placeholder: 'What do you need, and by when?' }];

// The last part of a profile URL is the username; a bare site URL has none.
const profileName = (href) => new URL(href).pathname.split('/').filter(Boolean).pop();
const channels = [
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}`, icon: MdMailOutline },
  { label: 'Phone', value: personal.phone, href: `tel:${personal.phoneHref}`, icon: MdPhone },
  ...socialLinks.map(({ label, href, icon }) => ({ label, href, icon, value: profileName(href) || 'View profile', external: true })),
].filter(({ value }) => value);

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);
  const lastSent = useRef(0);
  const inFlight = useRef(false);
  const form = useRef(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
    } catch {
      const helper = document.createElement('textarea');
      helper.value = personal.email;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try { document.execCommand('copy'); } catch { /* Copying is optional. */ }
      helper.remove();
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 2000);
  }
  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Please enter a valid email address.';
    if (values.subject.trim().length < 3) next.subject = 'Please add a subject (at least 3 characters).';
    if (values.message.trim().length < 10) next.message = 'Please write a message of at least 10 characters.';
    setErrors(next);
    setStatus({ type: '', message: '' });
    if (Object.keys(next).length) { form.current?.elements.namedItem(Object.keys(next)[0])?.focus(); return; }
    if (values.website) { setStatus({ type: 'error', message: 'Your message could not be submitted. Please contact me by email.' }); return; }
    if (Date.now() - lastSent.current < 60000) { setStatus({ type: 'error', message: 'Please wait a minute before sending another message.' }); return; }
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!service || !template || !key) { setStatus({ type: 'error', message: `The form is awaiting EmailJS setup. You can email ${personal.email} directly.` }); return; }
    setSending(true);
    inFlight.current = true;
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(service, template, { from_name: values.name.trim(), from_email: values.email.trim(), subject: values.subject.trim(), message: values.message.trim() }, key);
      lastSent.current = Date.now();
      setValues(empty);
      setStatus({ type: 'success', message: 'Message sent. Thank you for reaching out — I’ll be in touch!' });
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again or use the email link.' });
    } finally { setSending(false); inFlight.current = false; }
  }
  return (
    <Section id="contact" label="Contact" note="Need something built or fixed? Send me a project, an opportunity, or a computer problem you’re stuck on.">
      <h3 className="text-base font-semibold">Reach me directly</h3>
      <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
        {channels.map(({ label, value, href, icon: Icon, external }) => (
          <li key={label} className="flex min-h-[72px] items-center gap-3.5 rounded-xl border border-line px-4 py-3 transition-colors duration-200 hover:border-ink">
            <Icon aria-hidden="true" size={20} className="shrink-0" />
            <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="min-w-0 flex-1">
              <span className="block text-sm text-muted">{label}</span>
              <span className="block text-[15px] font-medium leading-6 [overflow-wrap:anywhere]">{value}</span>
            </a>
            {label === 'Email' && <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address" className="icon-button -mr-2">{copied ? <MdCheck size={18} /> : <MdContentCopy size={17} />}</button>}
          </li>
        ))}
      </ul>
      <span role="status" className="sr-only">{copied ? 'Email address copied to clipboard' : ''}</span>
      <h3 className="mb-5 mt-12 text-base font-semibold">Or send a message</h3>
          <form ref={form} onSubmit={submit} noValidate className="relative">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map(({ name, label, ...props }) => {
                const Element = name === 'message' ? 'textarea' : 'input';
                return <div key={name} className={name === 'subject' || name === 'message' ? 'sm:col-span-2' : ''}><label htmlFor={name} className="mb-2 block text-sm font-medium">{label}</label><Element {...props} id={name} name={name} required maxLength={name === 'message' ? 5000 : 200} rows={name === 'message' ? 6 : undefined} disabled={sending} value={values[name]} onChange={(event) => { setValues({ ...values, [name]: event.target.value }); if (errors[name]) setErrors({ ...errors, [name]: undefined }); }} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} className={`form-input ${errors[name] ? 'border-brand-red' : ''}`} />{errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-brand-red dark:text-[#FF8A80]">{errors[name]}</p>}</div>;
              })}
            </div>
            <div aria-hidden="true" className="absolute -left-[9999px]"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" value={values.website} onChange={(event) => setValues({ ...values, website: event.target.value })} tabIndex={-1} autoComplete="off" /></div>
            <button type="submit" disabled={sending} className="button-primary mt-6 w-full sm:w-auto disabled:cursor-wait disabled:opacity-60">{sending ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper motion-reduce:animate-none" />Sending message…</> : 'Send message'}</button>
            <div aria-live="polite" aria-atomic="true"><AnimatePresence mode="wait">{status.message && <motion.div key={status.message} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className={`mt-4 flex items-start gap-2 text-sm leading-6 ${status.type === 'error' ? 'text-brand-red dark:text-[#FF8A80]' : ''}`}>{status.type === 'success' ? <MdCheckCircle className="mt-0.5 shrink-0" size={18} /> : <MdErrorOutline className="mt-0.5 shrink-0" size={18} />}{status.message}</motion.div>}</AnimatePresence></div>
          </form>
    </Section>
  );
}
