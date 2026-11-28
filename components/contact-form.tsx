"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ message: string; error: boolean } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (!response.ok) {
        throw new Error("Could not send enquiry.");
      }

      form.reset();
      setStatus({ message: "Your enquiry has been sent. We’ll be in touch soon.", error: false });
    } catch {
      setStatus({ message: "Could not send your enquiry. Please try again or email rvm@rvmaritime.com.", error: true });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Name<input type="text" name="name" placeholder="Your name" maxLength={120} required /></label>
      <label>Email<input type="email" name="email" placeholder="you@example.com" maxLength={254} required /></label>
      <label>
        Service Required
        <select name="service" defaultValue="Ship agency">
          <option>Ship agency</option>
          <option>Ship recycling support</option>
          <option>Marine spares</option>
          <option>Ship chandling</option>
          <option>Cargo or tank services</option>
          <option>Other maritime support</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={4} placeholder="Vessel name, port, ETA, and requirements" maxLength={5000} required /></label>
      <div className="contact-form-trap" aria-hidden="true">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" disabled={sending}>{sending ? "Sending…" : "Send Enquiry"}</button>
      {status && <p className={`contact-form-note${status.error ? " is-error" : ""}`} role={status.error ? "alert" : "status"}>{status.message}</p>}
    </form>
  );
}
