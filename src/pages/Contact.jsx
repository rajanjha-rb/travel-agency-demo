import React, { useState } from "react";
import Section from "../components/ui/Section";
import {
  Phone, Mail, MapPin, Clock, ArrowRight,
  Send, CheckCircle, Globe, Shield, MessageCircle
} from "lucide-react";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

    :root {
      --primary:       #1a6b4a;
      --primary-light: #2d8a62;
      --primary-dark:  #0f4530;
      --gold:          #c9a84c;
      --gold-light:    #e8c97a;
      --cream:         #faf8f4;
      --charcoal:      #1c1c1c;
      --muted:         #6b7280;
      --border:        #e5e0d8;
    }

    .contact-page * { box-sizing: border-box; margin: 0; padding: 0; }
    .contact-page {
      font-family: 'DM Sans', sans-serif;
      color: var(--charcoal);
      background: #fff;
    }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    .fu-1 { animation: fadeUp 0.8s 0.1s ease both; }
    .fu-2 { animation: fadeUp 0.8s 0.25s ease both; }
    .fu-3 { animation: fadeUp 0.8s 0.4s ease both; }
    .fu-4 { animation: fadeUp 0.8s 0.55s ease both; }

    /* ── Hero ── */
    .ct-hero {
      position: relative;
      height: 58vh;
      min-height: 420px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      overflow: hidden;
    }
    .ct-hero-bg {
      position: absolute; inset: 0;
      background:
        linear-gradient(160deg, rgba(15,69,48,0.84) 0%, rgba(15,69,48,0.50) 55%, rgba(0,0,0,0.45) 100%),
        url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80')
        center/cover no-repeat;
    }
    .ct-hero-grain {
      position: absolute; inset: 0; opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-size: 128px;
    }
    .ct-hero-content {
      position: relative; z-index: 2;
      max-width: 700px; padding: 0 2rem;
    }
    .ct-hero-eyebrow {
      display: inline-flex; align-items: center; gap: 10px;
      font-size: 0.72rem; font-weight: 500; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--gold-light); margin-bottom: 1.4rem;
    }
    .ct-hero-eyebrow span { width: 28px; height: 1px; background: var(--gold-light); display: block; }
    .ct-hero h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.6rem, 5.5vw, 4.5rem);
      font-weight: 300; color: #fff; line-height: 1.1; margin-bottom: 1.2rem;
    }
    .ct-hero h1 em { font-style: italic; color: var(--gold-light); }
    .ct-hero p {
      font-size: 1rem; font-weight: 300;
      color: rgba(255,255,255,0.80); line-height: 1.8;
    }

    /* Floating response badge */
    .ct-hero-badge {
      position: absolute; bottom: 2.5rem; right: 5%;
      display: flex; align-items: center; gap: 10px;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.22);
      border-radius: 12px; padding: 14px 20px;
      color: #fff; font-size: 0.82rem;
    }
    .ct-hero-badge strong { display: block; font-size: 1.1rem; font-weight: 600; color: var(--gold-light); }

    /* ── Section helpers ── */
    .ct-section { padding: 5.5rem 2rem; }
    .ct-section-cream { background: var(--cream); }
    .ct-container { max-width: 1120px; margin: 0 auto; }
    .ct-eyebrow {
      display: inline-flex; align-items: center; gap: 10px;
      font-size: 0.7rem; font-weight: 500; letter-spacing: 0.2em;
      text-transform: uppercase; color: var(--primary); margin-bottom: 0.8rem;
    }
    .ct-eyebrow span { width: 22px; height: 1px; background: var(--primary); display: block; }

    /* ── Trust bar ── */
    .ct-trust-bar {
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      padding: 1.8rem 2rem;
      background: var(--cream);
    }
    .ct-trust-inner {
      max-width: 1000px; margin: 0 auto;
      display: flex; align-items: center; justify-content: center;
      gap: 3rem; flex-wrap: wrap;
    }
    .ct-trust-item {
      display: flex; align-items: center; gap: 9px;
      font-size: 0.82rem; color: var(--muted); font-weight: 400;
    }
    .ct-trust-item svg { color: var(--primary); }
    .ct-trust-item strong { color: var(--charcoal); font-weight: 500; }

    /* ── Main contact grid ── */
    .ct-main-grid {
      display: grid;
      grid-template-columns: 1fr 1.35fr;
      gap: 5rem;
      align-items: start;
    }
    @media (max-width: 860px) { .ct-main-grid { grid-template-columns: 1fr; gap: 3rem; } }

    /* ── Info side ── */
    .ct-info-heading {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2rem, 3.5vw, 2.8rem);
      font-weight: 400; color: var(--charcoal);
      line-height: 1.2; margin-bottom: 0.5rem;
    }
    .ct-info-heading em { font-style: italic; color: var(--primary); }
    .ct-info-divider { width: 40px; height: 2px; background: var(--gold); margin: 1rem 0 1.5rem; }
    .ct-info-sub {
      font-size: 0.95rem; font-weight: 300; color: var(--muted);
      line-height: 1.8; margin-bottom: 2.5rem;
    }

    .ct-contact-items { display: flex; flex-direction: column; gap: 0; }
    .ct-contact-item {
      display: flex; align-items: flex-start; gap: 1rem;
      padding: 1.4rem 0;
      border-bottom: 1px solid var(--border);
    }
    .ct-contact-item:first-child { border-top: 1px solid var(--border); }
    .ct-contact-icon {
      width: 42px; height: 42px; flex-shrink: 0;
      border-radius: 50%;
      background: rgba(26,107,74,0.08);
      display: flex; align-items: center; justify-content: center;
      color: var(--primary);
    }
    .ct-contact-item h4 {
      font-size: 0.72rem; font-weight: 500; letter-spacing: 0.12em;
      text-transform: uppercase; color: var(--muted); margin-bottom: 0.3rem;
    }
    .ct-contact-item p {
      font-size: 0.9rem; font-weight: 400; color: var(--charcoal); line-height: 1.7;
    }
    .ct-contact-item a {
      color: var(--primary); text-decoration: none; font-size: 0.9rem;
      transition: opacity 0.2s;
    }
    .ct-contact-item a:hover { opacity: 0.7; }

    /* Social links */
    .ct-socials { margin-top: 2rem; }
    .ct-socials p {
      font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase;
      color: var(--muted); margin-bottom: 0.75rem;
    }
    .ct-social-pills { display: flex; gap: 0.6rem; flex-wrap: wrap; }
    .ct-social-pill {
      display: inline-flex; align-items: center; gap: 6px;
      border: 1px solid var(--border); border-radius: 20px;
      padding: 6px 14px; font-size: 0.8rem; color: var(--charcoal);
      background: #fff; cursor: pointer; transition: all 0.18s;
      font-family: 'DM Sans', sans-serif;
    }
    .ct-social-pill:hover { border-color: var(--primary); color: var(--primary); }

    /* ── Form side ── */
    .ct-form-card {
      background: var(--cream);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 2.8rem;
    }
    @media (max-width: 480px) { .ct-form-card { padding: 1.8rem; } }

    .ct-form-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.9rem; font-weight: 500;
      color: var(--charcoal); margin-bottom: 0.3rem;
    }
    .ct-form-sub {
      font-size: 0.88rem; font-weight: 300; color: var(--muted);
      margin-bottom: 2rem; line-height: 1.6;
    }

    .ct-form { display: flex; flex-direction: column; gap: 1.4rem; }

    .ct-form-row {
      display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem;
    }
    @media (max-width: 560px) { .ct-form-row { grid-template-columns: 1fr; } }

    .ct-field { display: flex; flex-direction: column; gap: 6px; }
    .ct-field label {
      font-size: 0.7rem; font-weight: 500; letter-spacing: 0.14em;
      text-transform: uppercase; color: var(--muted);
    }
    .ct-field input,
    .ct-field select,
    .ct-field textarea {
      border: none;
      border-bottom: 1px solid var(--border);
      background: transparent;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.92rem; color: var(--charcoal);
      padding: 8px 0;
      outline: none;
      transition: border-color 0.2s;
      width: 100%;
    }
    .ct-field input::placeholder,
    .ct-field textarea::placeholder { color: #bbb; font-weight: 300; }
    .ct-field input:focus,
    .ct-field select:focus,
    .ct-field textarea:focus { border-bottom-color: var(--primary); }
    .ct-field textarea { resize: none; min-height: 90px; }

    /* Budget toggle */
    .ct-budget-pills { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 4px; }
    .ct-budget-pill {
      padding: 6px 14px; border-radius: 20px;
      border: 1px solid var(--border); background: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 0.8rem;
      color: var(--muted); cursor: pointer; transition: all 0.18s;
    }
    .ct-budget-pill:hover { border-color: var(--primary); color: var(--primary); }
    .ct-budget-pill.selected {
      background: var(--primary); color: #fff; border-color: var(--primary);
    }

    .ct-submit-btn {
      display: flex; align-items: center; justify-content: center; gap: 8px;
      width: 100%; background: var(--primary); color: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 0.92rem;
      font-weight: 500; letter-spacing: 0.06em;
      padding: 15px 24px; border: none; border-radius: 3px;
      cursor: pointer; transition: background 0.2s, transform 0.15s;
      margin-top: 0.5rem;
    }
    .ct-submit-btn:hover { background: var(--primary-dark); transform: translateY(-1px); }
    .ct-submit-btn:disabled { background: var(--muted); cursor: not-allowed; transform: none; }

    .ct-form-note {
      text-align: center; font-size: 0.78rem; color: var(--muted); font-weight: 300;
      display: flex; align-items: center; justify-content: center; gap: 5px;
    }
    .ct-form-note svg { color: var(--primary); }

    /* Success state */
    .ct-success {
      display: flex; flex-direction: column; align-items: center;
      justify-content: center; text-align: center;
      padding: 3rem 1rem; gap: 1rem;
    }
    .ct-success svg { color: var(--primary); }
    .ct-success h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem; font-weight: 500; color: var(--charcoal);
    }
    .ct-success p { font-size: 0.9rem; font-weight: 300; color: var(--muted); line-height: 1.7; }

    /* ── FAQ strip ── */
    .faq-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px;
      background: var(--border); border: 1px solid var(--border);
      border-radius: 4px; overflow: hidden;
    }
    @media (max-width: 768px) { .faq-grid { grid-template-columns: 1fr; } }
    .faq-cell {
      background: #fff; padding: 2rem 1.75rem;
      transition: background 0.2s;
    }
    .faq-cell:hover { background: var(--cream); }
    .faq-cell h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.1rem; font-weight: 600; color: var(--charcoal);
      margin-bottom: 0.6rem;
    }
    .faq-cell p { font-size: 0.85rem; font-weight: 300; color: var(--muted); line-height: 1.75; }

    /* ── CTA ── */
    .ct-cta {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, #2d8a62 100%);
      padding: 6rem 2rem; text-align: center;
    }
    .ct-cta-pattern {
      position: absolute; inset: 0; opacity: 0.04;
      background-image: repeating-linear-gradient(
        45deg, transparent, transparent 12px,
        rgba(255,255,255,1) 12px, rgba(255,255,255,1) 13px
      );
    }
    .ct-cta h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.2rem, 4.5vw, 3.4rem); font-weight: 300;
      color: #fff; margin-bottom: 1rem; position: relative;
    }
    .ct-cta h2 em { font-style: italic; color: var(--gold-light); }
    .ct-cta p { color: rgba(255,255,255,0.72); font-weight: 300; margin-bottom: 2rem; position: relative; }
    .ct-cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; position: relative; }
    .btn-gold-lg {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--gold); color: var(--primary-dark);
      font-family: 'DM Sans', sans-serif; font-size: 0.92rem; font-weight: 500;
      letter-spacing: 0.05em; padding: 14px 32px; border-radius: 3px;
      border: none; cursor: pointer; transition: background 0.2s, transform 0.15s;
    }
    .btn-gold-lg:hover { background: var(--gold-light); transform: translateY(-1px); }
    .btn-ghost-lg {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 0.92rem; font-weight: 400;
      letter-spacing: 0.05em; padding: 13px 28px; border-radius: 3px;
      border: 1px solid rgba(255,255,255,0.42); cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
    }
    .btn-ghost-lg:hover { border-color: #fff; background: rgba(255,255,255,0.08); }
  `}</style>
);

const budgets = ["Under $1K", "$1K – $3K", "$3K – $7K", "$7K+"];

const faqs = [
  { q: "How quickly will you respond?", a: "Our specialists reply within 24 hours on business days. For urgent inquiries, please call us directly." },
  { q: "Can I customise a package?", a: "Absolutely. Every itinerary is built from scratch around your preferences, timeline, and budget." },
  { q: "Do you handle group travel?", a: "Yes — we specialise in corporate retreats, family groups, and bespoke group tours of all sizes." },
];

/* ══════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════ */
const Contact = () => {
  const [budget, setBudget] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  return (
    <main className="contact-page pt-20">
      <GlobalStyles />

      {/* ──────────── HERO ──────────── */}
      <section className="ct-hero">
        <div className="ct-hero-bg" />
        <div className="ct-hero-grain" />
        <div className="ct-hero-content">
          <div className="ct-hero-eyebrow fu-1"><span />We're Here to Help<span /></div>
          <h1 className="fu-2">Let's Start Planning<br /><em>Your Journey</em></h1>
          <p className="fu-3">
            Whether it's a luxury escape, honeymoon, or corporate retreat —
            our team is ready to craft something extraordinary for you.
          </p>
        </div>
        <div className="ct-hero-badge fu-3">
          <Clock size={18} color="var(--gold-light)" />
          <div>
            <strong>Within 24hrs</strong>
            Guaranteed response time
          </div>
        </div>
      </section>

      {/* ──────────── TRUST BAR ──────────── */}
      <div className="ct-trust-bar">
        <div className="ct-trust-inner">
          {[
            { icon: <Clock size={14} />,         label: <><strong>24hr</strong> response guarantee</> },
            { icon: <Shield size={14} />,         label: <><strong>100%</strong> secure & confidential</> },
            { icon: <Globe size={14} />,          label: <><strong>50+</strong> destinations covered</> },
            { icon: <MessageCircle size={14} />,  label: <><strong>Dedicated</strong> travel consultant</> },
          ].map((t, i) => (
            <div className="ct-trust-item" key={i}>{t.icon}<span>{t.label}</span></div>
          ))}
        </div>
      </div>

      {/* ──────────── MAIN CONTACT SECTION ──────────── */}
      <section className="ct-section">
        <div className="ct-container">
          <div className="ct-main-grid">

            {/* ── Left: Info ── */}
            <div>
              <div className="ct-eyebrow"><span />Reach Us</div>
              <h2 className="ct-info-heading">Get In <em>Touch</em></h2>
              <div className="ct-info-divider" />
              <p className="ct-info-sub">
                We'd love to hear about your travel vision. Reach us through any
                of the channels below and one of our specialists will follow up personally.
              </p>

              <div className="ct-contact-items">
                {[
                  {
                    icon: <MapPin size={18} />,
                    label: "Office Address",
                    content: <>Durbar Marg, Ward No. 1<br />Kathmandu, Nepal</>
                  },
                  {
                    icon: <Phone size={18} />,
                    label: "Phone",
                    content: <><a href="tel:+97798XXXXXXXX">+977 98XX-XXXXXX</a><br /><a href="tel:+977011234567">+977 01-XXXXXXX</a></>
                  },
                  {
                    icon: <Mail size={18} />,
                    label: "Email",
                    content: <><a href="mailto:info@yourtravelcompany.com">info@yourtravelcompany.com</a><br /><a href="mailto:support@yourtravelcompany.com">support@yourtravelcompany.com</a></>
                  },
                  {
                    icon: <Clock size={18} />,
                    label: "Working Hours",
                    content: <>Sunday – Friday: 9:00 AM – 6:00 PM<br />Saturday: Closed</>
                  },
                ].map((item, i) => (
                  <div className="ct-contact-item" key={i}>
                    <div className="ct-contact-icon">{item.icon}</div>
                    <div>
                      <h4>{item.label}</h4>
                      <p>{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ct-socials">
                <p>Follow Us</p>
                <div className="ct-social-pills">
                  {["Instagram", "Facebook", "LinkedIn", "TripAdvisor"].map(s => (
                    <button className="ct-social-pill" key={s}>{s}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div className="ct-form-card">
              {submitted ? (
                <div className="ct-success">
                  <CheckCircle size={52} strokeWidth={1.4} />
                  <h3>Message Received!</h3>
                  <p>
                    Thank you for reaching out. One of our travel specialists
                    will get back to you within 24 hours with a tailored response.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    style={{
                      marginTop: "0.5rem",
                      background: "transparent", border: "1px solid var(--border)",
                      borderRadius: "3px", padding: "10px 24px",
                      fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem",
                      color: "var(--muted)", cursor: "pointer"
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="ct-form-title">Send a Message</h3>
                  <p className="ct-form-sub">Fill in the details below and we'll get back to you promptly.</p>

                  <form className="ct-form" onSubmit={handleSubmit}>
                    <div className="ct-form-row">
                      <div className="ct-field">
                        <label>First Name</label>
                        <input type="text" placeholder="e.g. Priya" required />
                      </div>
                      <div className="ct-field">
                        <label>Last Name</label>
                        <input type="text" placeholder="e.g. Sharma" required />
                      </div>
                    </div>

                    <div className="ct-form-row">
                      <div className="ct-field">
                        <label>Email Address</label>
                        <input type="email" placeholder="you@email.com" required />
                      </div>
                      <div className="ct-field">
                        <label>Phone (Optional)</label>
                        <input type="tel" placeholder="+977 ..." />
                      </div>
                    </div>

                    <div className="ct-field">
                      <label>Travel Interest</label>
                      <select>
                        <option value="">Select an interest</option>
                        <option>Luxury Vacation</option>
                        <option>Honeymoon Package</option>
                        <option>Corporate Travel</option>
                        <option>Group Tour</option>
                        <option>Custom Itinerary</option>
                        <option>Adventure Trek</option>
                      </select>
                    </div>

                    <div className="ct-field">
                      <label>Approximate Budget</label>
                      <div className="ct-budget-pills">
                        {budgets.map(b => (
                          <button
                            key={b} type="button"
                            className={`ct-budget-pill ${budget === b ? "selected" : ""}`}
                            onClick={() => setBudget(b)}
                          >{b}</button>
                        ))}
                      </div>
                    </div>

                    <div className="ct-field">
                      <label>Your Message</label>
                      <textarea placeholder="Tell us about your travel plans — destination, dates, group size..." required />
                    </div>

                    <button type="submit" className="ct-submit-btn" disabled={loading}>
                      {loading
                        ? "Sending…"
                        : <><Send size={15} /> Submit Inquiry</>
                      }
                    </button>

                    <p className="ct-form-note">
                      <Shield size={12} />
                      Your details are secure and never shared with third parties.
                    </p>
                  </form>
                </>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ──────────── FAQ STRIP ──────────── */}
      <section className="ct-section ct-section-cream">
        <div className="ct-container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="ct-eyebrow" style={{ justifyContent: "center" }}><span />Common Questions</div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 400, color: "var(--charcoal)"
            }}>Frequently Asked</h2>
          </div>
          <div className="faq-grid">
            {faqs.map((f, i) => (
              <div className="faq-cell" key={i}>
                <h4>{f.q}</h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── CTA ──────────── */}
      <section className="ct-cta">
        <div className="ct-cta-pattern" />
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
          <h2>Ready to <em>Start Planning?</em></h2>
          <p>Our travel consultants respond within 24 hours and are ready to bring your vision to life.</p>
          <div className="ct-cta-btns">
            <button className="btn-gold-lg"><Phone size={15} /> Call Us Now</button>
            <button className="btn-ghost-lg"><Mail size={15} /> Email Us Directly</button>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Contact;