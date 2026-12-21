"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [sent,setSent]=useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setSent(true); e.currentTarget.reset(); }
  return <form onSubmit={submit} className="form-grid">
    <div className="field"><label htmlFor="contact-name">Name *</label><input id="contact-name" name="name" required /></div>
    <div className="field"><label htmlFor="contact-email">Email *</label><input id="contact-email" name="email" type="email" required /></div>
    <div className="field field-full"><label htmlFor="subject">Subject</label><input id="subject" name="subject" /></div>
    <div className="field field-full"><label htmlFor="contact-message">Message *</label><textarea id="contact-message" name="message" required /></div>
    <div className="field-full"><button className="btn btn-navy" type="submit">Send Message <Send size={16}/></button>{sent&&<div className="success" role="status">Message noted in this demo. No email or backend has been configured.</div>}</div>
  </form>;
}
