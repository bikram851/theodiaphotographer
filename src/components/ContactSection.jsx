import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import './ContactSection.css';

const EVENT_TYPES = [
  'Wedding',
  'Pre-Wedding',
  'Portrait Session',
  'Fashion Editorial',
  'Nature & Travel Commission',
  'Cinematic Storytelling',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  eventType: 'Wedding',
  eventDate: '',
  location: '',
  message: '',
};

export default function ContactSection({ reducedMotion }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello The Odia Photographer! I'd love to inquire about a ${form.eventType} session.`
  );

  return (
    <section id="contact" className="contact" aria-label="Contact and Booking">
      <div className="editorial-container">
        <div className="contact__grid">
          <div>
            <span className="eyebrow">Inquiries &amp; Commissions</span>
            <h2 className="editorial-heading contact__title">
              Begin Your <em>Story</em>
            </h2>
            <p className="contact__lead">
              We accept a limited number of weddings and editorial commissions each season so
              every story receives unhurried dedication. Share your dates and vision below.
            </p>

            <div className="contact__channels">
              <a
                href={`https://wa.me/919876543210?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer noopener"
                className="contact__whatsapp"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight size={15} />
              </a>

              <div className="contact__direct">
                Studio Desk:{' '}
                <a href="mailto:hello@theodiaphotographer.com">hello@theodiaphotographer.com</a>
              </div>
              <div className="contact__direct">Bhubaneswar · Puri · Available Worldwide</div>
            </div>
          </div>

          <div className="contact__form-card">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="contact__success"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="contact__success-icon" aria-hidden="true">
                    <Check size={24} />
                  </div>
                  <h3
                    className="editorial-heading"
                    style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)' }}
                  >
                    Thank you, {form.name || 'friend'}.
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '38ch' }}>
                    Your {form.eventType.toLowerCase()} inquiry has been received. We respond to
                    every note personally within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="contact__whatsapp"
                    style={{ marginTop: '0.75rem', background: 'transparent', cursor: 'pointer' }}
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact__form"
                  onSubmit={handleSubmit}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="contact__field">
                    <label htmlFor="contact-name" className="contact__label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Ananya Mohanty"
                      value={form.name}
                      onChange={handleChange}
                      className="contact__input"
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-email" className="contact__label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="ananya@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className="contact__input"
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-event-type" className="contact__label">
                      Event Type
                    </label>
                    <select
                      id="contact-event-type"
                      name="eventType"
                      value={form.eventType}
                      onChange={handleChange}
                      className="contact__select"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-date" className="contact__label">
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      name="eventDate"
                      type="date"
                      value={form.eventDate}
                      onChange={handleChange}
                      className="contact__input"
                    />
                  </div>

                  <div className="contact__field contact__field--full">
                    <label htmlFor="contact-location" className="contact__label">
                      Location / Destination
                    </label>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      required
                      placeholder="Bhubaneswar, Puri, Udaipur, or Destination"
                      value={form.location}
                      onChange={handleChange}
                      className="contact__input"
                    />
                  </div>

                  <div className="contact__field contact__field--full">
                    <label htmlFor="contact-message" className="contact__label">
                      Tell Us About Your Vision
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      placeholder="Share your celebration details, mood, or editorial brief..."
                      value={form.message}
                      onChange={handleChange}
                      className="contact__textarea"
                    />
                  </div>

                  <div className="contact__field--full">
                    <button type="submit" className="contact__submit">
                      <span>Request Availability</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
