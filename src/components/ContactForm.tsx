import type { FormEvent } from "react";

const EMAILJS = {
  serviceId: "service_brheuja",
  templateId: "template_8xa6b9b",
  publicKey: "Q5Ejh-2Aa4WLCUMhe",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector<HTMLParagraphElement>(".form-status");
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const setStatus = (text: string, state: string) => {
    if (status) { status.textContent = text; status.dataset["state"] = state; }
  };

  if (String(data.get("company") ?? "")) return; // honeypot
  if (!name || name.length > 100) return setStatus("Please enter your name.", "error");
  if (!EMAIL_RE.test(email) || email.length > 255) return setStatus("Please enter a valid email.", "error");
  if (!message || message.length > 2000) return setStatus("Please write a message (max 2000 characters).", "error");

  if (button) button.disabled = true;
  setStatus("Sending…", "loading");
  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS.serviceId,
        template_id: EMAILJS.templateId,
        user_id: EMAILJS.publicKey,
        template_params: { name, email, message, from_name: name, from_email: email, reply_to: email, title: "Portfolio contact" },
      }),
    });
    if (!res.ok) throw new Error(await res.text());
    form.reset();
    setStatus("Message sent — I'll get back to you soon.", "success");
  } catch {
    setStatus("Something went wrong. Please try again in a moment.", "error");
  } finally {
    if (button) button.disabled = false;
  }
}

export function ContactForm() {
  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label><span>Name</span><input name="name" type="text" maxLength={100} required autoComplete="name" /></label>
        <label><span>Email</span><input name="email" type="email" maxLength={255} required autoComplete="email" /></label>
      </div>
      <label><span>Message</span><textarea name="message" rows={5} maxLength={2000} required /></label>
      <input className="form-honeypot" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-footer">
        <button type="submit" className="action-primary">Send message</button>
        <p className="form-status" role="status" aria-live="polite" />
      </div>
    </form>
  );
}
