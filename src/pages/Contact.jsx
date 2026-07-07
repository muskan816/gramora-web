import React, { useState, useCallback } from 'react';
import { useReveal } from '../hooks/useReveal.js';
import { MailIcon, PhoneIcon, PinIcon, ClockIcon } from '../components/Icons.jsx';

const TOPICS = ['General question', 'Partnership / sourcing', 'Press', 'Feedback on the app'];

export const Contact = React.memo(function Contact() {
  const containerRef = useReveal();
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

      const subject = encodeURIComponent(`Message from ${form.name} via Gramora site`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:hello@gramora.app?subject=${subject}&body=${body}`;

      setSubmitted(true);
      setForm({ name: '', email: '', topic: TOPICS[0], message: '' });
    },
    [form]
  );

  return (
    <div ref={containerRef}>
      <section className="page-hero">
        <div className="container reveal">
          <span className="eyebrow">Get in touch</span>
          <h1>Questions, partnerships, feedback.</h1>
          <p>We&apos;re a small team building this in public — a real message reaches a real person.</p>
        </div>
      </section>

      <section>
        <div className="container contact-grid">
          <div className="reveal">
            <div className="contact-card">
              <div className="contact-detail">
                <MailIcon />
                <div>
                  <strong>Email</strong>
                  <span>hello@gramora.app</span>
                </div>
              </div>
              <div className="contact-detail">
                <PhoneIcon />
                <div>
                  <strong>Phone</strong>
                  <span>+91 90000 00000</span>
                </div>
              </div>
              <div className="contact-detail">
                <PinIcon />
                <div>
                  <strong>Based in</strong>
                  <span>Dehradun, Uttarakhand</span>
                </div>
              </div>
              <div className="contact-detail">
                <ClockIcon />
                <div>
                  <strong>Response time</strong>
                  <span>Usually within 1–2 working days</span>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="topic">Topic</label>
                <select id="topic" name="topic" value={form.topic} onChange={handleChange}>
                  {TOPICS.map((topic) => (
                    <option key={topic}>{topic}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required value={form.message} onChange={handleChange} />
              </div>
              <button type="submit" className="btn btn-primary">Send message</button>
              <p className="form-note">
                This opens your email app with the message pre-filled — this site doesn&apos;t store anything you
                type here.
              </p>
              <div className={`form-success${submitted ? ' show' : ''}`}>
                Your email app should now be open with this message ready to send.
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
});
