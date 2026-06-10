import React, { useState } from "react";

function Contact() {
  // Simple controlled form state.
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const field = event.target.name;
    const value = event.target.value;
    setForm(function (current) {
      return { ...current, [field]: value };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    // There is no backend here, so we just show a confirmation message.
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div>
      <section className="contact page-top" id="contact">
        <div className="contact-box">
          <h3>GUSTO DEL CIBO</h3>
          <span>Connect With Us</span>
          <div className="social">
            <a href="#facebook">
              <i className="bx bxl-facebook"></i>
            </a>
            <a href="#twitter">
              <i className="bx bxl-twitter"></i>
            </a>
            <a href="#instagram">
              <i className="bx bxl-instagram"></i>
            </a>
          </div>
        </div>

        <div className="contact-box address">
          <h3>Contact</h3>
          <i className="bx bxs-map">
            <span>Tyre south Lebanon </span>
          </i>
          <i className="bx bxs-phone">
            <span>+961 71 059 771</span>
          </i>
          <i className="bx bxs-envelope">
            <span>Gusto@gmail.com</span>
          </i>
        </div>

        <div className="contact-box">
          <h3>Quick Links</h3>
          <li>
            <a href="#privacy">Privacy Policy</a>
          </li>
          <li>
            <a href="#disclaimer">Disclaimer</a>
          </li>
          <li>
            <a href="#terms">Terms Of Use</a>
          </li>
        </div>

        <div className="contact-box message-box">
          <h3>Send Us a Message</h3>

          {sent ? (
            <p className="thank-you">
              Thanks for reaching out! We'll get back to you soon.
            </p>
          ) : null}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="btn">
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
