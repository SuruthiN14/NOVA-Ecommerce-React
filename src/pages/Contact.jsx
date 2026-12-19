import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSent(true); };
  return <main className="page-shell">
    <div className="page-intro"><p className="eyebrow">WE'RE HERE TO HELP</p><h1>Let's <em>connect.</em></h1><p>Have a question or feedback? Send us a note using the form below.</p></div>
    <div className="contact-layout"><div className="contact-note"><h2>Say hello.</h2><p>We'd love to hear from you. This demo contact form shows a confirmation message; it does not send data to a server.</p><div className="contact-detail"><span>Email</span><strong>hello@nova.example</strong></div><div className="contact-detail"><span>Response time</span><strong>Usually within 2 business days</strong></div></div>
      <form className="contact-form" onSubmit={submit}><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Enter your name"/></label><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>Your message<textarea required rows="5" name="message" value={form.message} onChange={update} placeholder="How can we help?"/></label><button className="primary-button" type="submit">Send message ↗</button>{sent && <p className="success-message">Thanks, {form.name}! Your demo message has been recorded on this page.</p>}</form>
    </div>
  </main>;
}