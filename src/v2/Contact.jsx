import { useState } from "react";
import emailjs from "@emailjs/browser";

import { links } from "./content";

const EMPTY = { name: "", email: "", subject: "", message: "" };
const {
  VITE_APP_EMAILJS_SERVICE_ID: SERVICE,
  VITE_APP_EMAILJS_TEMPLATE_ID: TEMPLATE,
  VITE_APP_EMAILJS_PUBLIC_KEY: KEY,
} = import.meta.env;

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");

  const change = ({ target }) => setForm((old) => ({ ...old, [target.name]: target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!SERVICE || !TEMPLATE || !KEY) {
      setStatus("failed");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE,
        TEMPLATE,
        {
          from_name: form.name,
          to_name: "Oheneba",
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        KEY
      );
      setForm(EMPTY);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  const field = (name, label, props = {}) => (
    <label className={`field field-${name}`}>
      <span>{label}</span>
      {name === "message" ? (
        <textarea name={name} rows='4' required value={form[name]} onChange={change} {...props} />
      ) : (
        <input name={name} required value={form[name]} onChange={change} {...props} />
      )}
    </label>
  );

  return (
    <section className='contact' id='contact'>
      <div className='wrap contact-grid'>
        <div>
          <h2>
            Let's talk
          </h2>
          <p className='lead'>
            Research, a role, a project, or just a good idea. I'd love to hear about it.
          </p>
          <ul className='contact-links'>
            <li>
              <a href={`mailto:${links.email}`}>{links.email}</a>
            </li>
            <li>
              <a href={links.linkedin} target='_blank' rel='noopener noreferrer'>
                LinkedIn
              </a>
            </li>
            <li>
              <a href={links.github} target='_blank' rel='noopener noreferrer'>
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={submit}>
          {field("name", "Your name", { autoComplete: "name" })}
          {field("email", "Your email", { type: "email", autoComplete: "email" })}
          {field("subject", "Subject")}
          {field("message", "Message")}
          <button className='button' type='submit' disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className='form-status' role='status'>
            {status === "sent" && "Sent. Thank you, I'll get back to you soon."}
            {status === "failed" && (
              <>
                That didn't send. Please email me at{" "}
                <a href={`mailto:${links.email}`}>{links.email}</a> instead.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
