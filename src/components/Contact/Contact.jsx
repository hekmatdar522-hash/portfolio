import React, { useState } from "react";
import "./Contact.scss";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: اربط هذا الفورم بخدمة إرسال بريد فعلية (EmailJS / Formspree / backend خاص بك)
    setSent(true);
    setForm(initialForm);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <p className="section-eyebrow mono">04 — تواصل</p>
        <h2 className="section-title">راسلني</h2>

        <div className="contact-terminal">
          <div className="terminal-titlebar mono">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="terminal-path">contact.sh</span>
          </div>

          <form className="terminal-body mono" onSubmit={handleSubmit}>
            <label>
              <span className="prompt">$</span> name --set
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="اسمك"
                required
              />
            </label>
            <label>
              <span className="prompt">$</span> email --set
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              <span className="prompt">$</span> message --write
              <textarea
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                placeholder="اكتب رسالتك هنا..."
                required
              />
            </label>

            <button type="submit" className="send-btn">
              ./send.sh
            </button>

            {sent && (
              <p className="success-line">
                ✓ تم استلام الرسالة (اربط هذا النموذج بخدمة إرسال فعلية)
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
