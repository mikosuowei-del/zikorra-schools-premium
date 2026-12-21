"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export default function AdmissionForm() {
  const [sent,setSent]=useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const data=new FormData(e.currentTarget);
    if(!data.get("name")||!data.get("phone")||!data.get("email")) return;
    setSent(true); e.currentTarget.reset();
  }
  return <form onSubmit={submit} className="form-grid" noValidate>
    <div className="field"><label htmlFor="parent-name">Parent / Guardian Name *</label><input id="parent-name" name="name" required /></div>
    <div className="field"><label htmlFor="phone">Phone Number *</label><input id="phone" name="phone" type="tel" required /></div>
    <div className="field"><label htmlFor="email">Email Address *</label><input id="email" name="email" type="email" required /></div>
    <div className="field"><label htmlFor="level">Preferred Entry Level</label><select id="level" name="level"><option>Early Years</option><option>Primary</option><option>Secondary</option></select></div>
    <div className="field field-full"><label htmlFor="message">How can we help?</label><textarea id="message" name="message" /></div>
    <div className="field-full"><button className="btn btn-navy" type="submit">Send Admission Enquiry <Send size={16}/></button>{sent&&<div className="success" role="status">Thank you. This demo form is ready for connection to a secure submission service.</div>}</div>
  </form>;
}
