import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Fill in every field before sending.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(form.email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  if (sent) {
    return (
      <section className="page-section">
        <div className="page-head">
          <p className="eyebrow">Contact</p>
          <h1>Message sent.</h1>
          <p className="page-sub">Thanks, {form.name.trim()} — this is a demo form, so nothing was actually emailed, but the flow is fully wired up.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-head">
        <p className="eyebrow">Contact</p>
        <h1>Get in touch.</h1>
        <p className="page-sub">Questions about Orbit or found a bug? Send a note.</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} />
        </div>

        {error && <p className="field-error" role="alert">{error}</p>}

        <button type="submit" className="btn btn-primary">Send message</button>
      </form>
    </section>
  );
}
