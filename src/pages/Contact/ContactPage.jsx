import { useState } from "react";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiSend,
} from "react-icons/fi";
import toast from "react-hot-toast";
import "./ContactPage.scss";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setForm({ name: "", email: "", subject: "", message: "" });
    toast.success("Message sent! We'll reply within 24 hours.");
  };

  return (
    <div className="contact-page">
      <div className="page-hero">
        <div
          className="page-hero__bg"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1502217625004-89c03571bcca?q=80&w=1170')`,
          }}
        />
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <span className="section-label">Get In Touch</span>
          <h1 className="page-hero__title">Contact Us</h1>
          <div className="divider-gold" />
          <p className="page-hero__subtitle">
            We'd love to hear from you. Reach out to start your tailoring
            journey.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: "5rem 2rem" }}>
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-label">Our Details</span>
            <h2 className="section-title">
              Let's <em>Connect</em>
            </h2>
            <div className="divider-gold" />
            <p
              style={{
                fontSize: "0.95rem",
                color: "var(--color-gray)",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}
            >
              Whether you have a question about our services, want to discuss a
              custom project, or simply want to say hello — we're here for you.
            </p>

            <div className="contact-details">
              {[
                {
                  icon: FiMapPin,
                  label: "Visit Us",
                  value: "123 Tailors Lane, Abohar, Punjab 152116",
                  link: null,
                },
                {
                  icon: FiPhone,
                  label: "Call Us",
                  value: "+91 12345 67890",
                  link: "tel:+911234567890",
                },
                {
                  icon: FiMail,
                  label: "Email Us",
                  value: "info@kumarsonstailors.com",
                  link: "mailto:info@kumarsonstailors.com",
                },
                {
                  icon: FiClock,
                  label: "Working Hours",
                  value: "Mon–Sat: 10:00 AM – 8:00 PM",
                  link: null,
                },
              ].map((item, i) => (
                <div key={i} className="contact-detail">
                  <div className="contact-detail__icon">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <span className="contact-detail__label">{item.label}</span>
                    {item.link ? (
                      <a href={item.link} className="contact-detail__value">
                        {item.value}
                      </a>
                    ) : (
                      <p className="contact-detail__value">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-social">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#" aria-label="Instagram">
                  <FiInstagram />
                </a>
                <a href="#" aria-label="Facebook">
                  <FiFacebook />
                </a>
                <a href="#" aria-label="Twitter">
                  <FiTwitter />
                </a>
              </div>
            </div>

            <div className="contact-map">
              <iframe
                title="Kumar Sons Tailors Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109677.10695985854!2d75.7870753648436!3d30.900965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a837462345a6b%3A0x3d7eeaa7b9c4af86!2sLudhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1708500000000!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{
                  border: 0,
                  borderRadius: "12px",
                  filter: "invert(90%) hue-rotate(180deg)",
                }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="booking-form__header">
                <span className="section-label">Send a Message</span>
                <h3>Write To Us</h3>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="How can we help?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="Tell us more..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
                disabled={sending}
              >
                {sending ? (
                  "Sending..."
                ) : (
                  <>
                    <FiSend size={16} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
