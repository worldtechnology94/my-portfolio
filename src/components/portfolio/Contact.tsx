import { useState } from 'react';
import { links, profile } from '@/data/site';
import PatchField from './PatchField';

const Contact = () => {
  const [copied, setCopied] = useState('');
  const [opened, setOpened] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied('Copied');
    } catch {
      setCopied('Could not copy');
    }
    setTimeout(() => setCopied(''), 2000);
  };

  // The site has no server, so the form drafts a real email instead of pretending to send one.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get('message')}\n\n${data.get('name')}`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(data.get('subject')))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact">
      <div className="band contact">
        <PatchField quiet />
        <div className="wrap contact-grid">
          <div>
            <h2 className="title">Let's work together</h2>
            <p className="lede">
              Tell me about a role, a research idea or a product you want built. I usually reply within 24 hours.
            </p>
            <ul className="reach">
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button type="button" className="text-link" onClick={copy} aria-live="polite">{copied || 'Copy'}</button>
              </li>
              <li><a href={profile.phoneHref}>{profile.phone}</a></li>
              <li><span>{profile.location}</span></li>
            </ul>
            <div className="profiles">
              {links.map((l) => (
                <a key={l.label} className="text-link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              ))}
              <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent('30-minute call')}`}>Ask for a 30-minute call</a>
            </div>
          </div>
          <form className="form" onSubmit={submit}>
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Subject<input name="subject" required /></label>
            <label>Message<textarea name="message" required /></label>
            <button type="submit" className="btn">Write the email</button>
            <p className="soft" role="status">
              {opened
                ? `Your draft should now be open in your email app. If nothing opened, write to ${profile.email}.`
                : 'This opens a ready-to-send draft in your email app.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
