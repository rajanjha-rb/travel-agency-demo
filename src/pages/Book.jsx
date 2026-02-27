import React, { useState } from "react";
import Section from "../components/ui/Section";
import {
  ShieldCheck, CreditCard, Calendar, Users, ArrowRight,
  CheckCircle, Lock, Phone, Star, MapPin, Clock,
  ChevronDown, ChevronUp, Plane, Gift, Check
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

    .book-page * { box-sizing: border-box; margin: 0; padding: 0; }
    .book-page {
      font-family: 'DM Sans', sans-serif;
      color: var(--charcoal);
      background: #fff;
    }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes shimmer {
      0%   { background-position: -400px 0; }
      100% { background-position: 400px 0; }
    }
    .fu-1 { animation: fadeUp 0.7s 0.1s ease both; }
    .fu-2 { animation: fadeUp 0.7s 0.22s ease both; }
    .fu-3 { animation: fadeUp 0.7s 0.34s ease both; }

    /* ── Hero ── */
    .bk-hero {
      position: relative;
      padding: 7rem 2rem 9rem;
      text-align: center;
      overflow: hidden;
    }
    .bk-hero-bg {
      position: absolute; inset: 0;
      background:
        linear-gradient(160deg, rgba(15,69,48,0.88) 0%, rgba(15,69,48,0.65) 55%, rgba(0,0,0,0.50) 100%),
        url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80')
        center/cover no-repeat;
    }
    .bk-hero-grain {
      position: absolute; inset: 0; opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-size: 128px;
    }
    .bk-hero-content { position: relative; z-index: 2; max-width: 680px; margin: 0 auto; }
    .bk-hero-eyebrow {
      display: inline-flex; align-items: center; gap: 10px;
      font-size: 0.72rem; font-weight: 500; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--gold-light); margin-bottom: 1.4rem;
    }
    .bk-hero-eyebrow span { width: 26px; height: 1px; background: var(--gold-light); display: block; }
    .bk-hero h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.6rem, 5.5vw, 4.4rem);
      font-weight: 300; color: #fff; line-height: 1.1; margin-bottom: 1.2rem;
    }
    .bk-hero h1 em { font-style: italic; color: var(--gold-light); }
    .bk-hero p {
      font-size: 1rem; font-weight: 300;
      color: rgba(255,255,255,0.80); line-height: 1.8;
    }

    /* Progress steps */
    .bk-steps {
      position: absolute; bottom: 0; left: 0; right: 0;
      background: rgba(255,255,255,0.10);
      backdrop-filter: blur(12px);
      border-top: 1px solid rgba(255,255,255,0.15);
    }
    .bk-steps-inner {
      max-width: 700px; margin: 0 auto;
      display: flex; align-items: stretch;
    }
    .bk-step {
      flex: 1; display: flex; align-items: center; gap: 10px;
      padding: 1rem 1.5rem; position: relative;
      font-size: 0.8rem; color: rgba(255,255,255,0.55);
    }
    .bk-step.active { color: #fff; }
    .bk-step.done { color: var(--gold-light); }
    .bk-step-num {
      width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0;
      border: 1px solid rgba(255,255,255,0.3);
      display: flex; align-items: center; justify-content: center;
      font-size: 0.75rem; font-weight: 500;
    }
    .bk-step.active .bk-step-num { background: var(--gold); border-color: var(--gold); color: var(--primary-dark); font-weight: 600; }
    .bk-step.done .bk-step-num { background: transparent; border-color: var(--gold-light); color: var(--gold-light); }
    .bk-step-label { display: flex; flex-direction: column; }
    .bk-step-label small { font-size: 0.65rem; opacity: 0.6; letter-spacing: 0.1em; text-transform: uppercase; }
    .bk-step-divider {
      width: 1px; background: rgba(255,255,255,0.15);
      align-self: stretch; margin: 0.5rem 0;
    }
    @media (max-width: 540px) {
      .bk-step-label span { display: none; }
      .bk-step { padding: 1rem; gap: 0; justify-content: center; }
    }

    /* ── Layout ── */
    .bk-section { padding: 4rem 2rem 5rem; }
    .bk-container { max-width: 1100px; margin: 0 auto; }
    .bk-grid {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 3rem;
      align-items: start;
    }
    @media (max-width: 900px) { .bk-grid { grid-template-columns: 1fr; } }

    /* ── Form card ── */
    .bk-form-card {
      background: var(--cream);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 2.8rem;
    }
    @media (max-width: 480px) { .bk-form-card { padding: 1.6rem; } }

    .bk-form-section-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.4rem; font-weight: 500; color: var(--charcoal);
      margin-bottom: 1.6rem; padding-bottom: 0.8rem;
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; gap: 10px;
    }
    .bk-form-section-title svg { color: var(--primary); }

    .bk-form { display: flex; flex-direction: column; gap: 1.8rem; }
    .bk-form-block { display: flex; flex-direction: column; gap: 1.3rem; }

    .bk-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; }
    @media (max-width: 560px) { .bk-form-row { grid-template-columns: 1fr; } }

    .bk-field { display: flex; flex-direction: column; gap: 6px; }
    .bk-field label {
      font-size: 0.7rem; font-weight: 500; letter-spacing: 0.14em;
      text-transform: uppercase; color: var(--muted);
    }
    .bk-field input,
    .bk-field select,
    .bk-field textarea {
      border: none; border-bottom: 1px solid var(--border);
      background: transparent; font-family: 'DM Sans', sans-serif;
      font-size: 0.92rem; color: var(--charcoal);
      padding: 8px 0; outline: none; transition: border-color 0.2s; width: 100%;
    }
    .bk-field input::placeholder,
    .bk-field textarea::placeholder { color: #bbb; font-weight: 300; }
    .bk-field input:focus,
    .bk-field select:focus,
    .bk-field textarea:focus { border-bottom-color: var(--primary); }
    .bk-field textarea { resize: none; min-height: 80px; }

    /* Traveler counter */
    .traveler-counter {
      display: flex; align-items: center; gap: 1rem; padding: 4px 0;
    }
    .tc-label { flex: 1; }
    .tc-label span { font-size: 0.9rem; color: var(--charcoal); display: block; }
    .tc-label small { font-size: 0.78rem; color: var(--muted); }
    .tc-controls { display: flex; align-items: center; gap: 12px; }
    .tc-btn {
      width: 30px; height: 30px; border-radius: 50%;
      border: 1px solid var(--border); background: #fff;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 1rem; color: var(--primary);
      transition: all 0.18s; font-family: 'DM Sans', sans-serif;
      line-height: 1;
    }
    .tc-btn:hover { border-color: var(--primary); background: rgba(26,107,74,0.06); }
    .tc-btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .tc-count { font-size: 1rem; font-weight: 500; min-width: 20px; text-align: center; }
    .tc-divider { border: none; border-top: 1px solid var(--border); margin: 0.5rem 0; }

    /* Add-ons */
    .addon-list { display: flex; flex-direction: column; gap: 0.7rem; margin-top: 0.3rem; }
    .addon-item {
      display: flex; align-items: center; gap: 12px;
      padding: 12px 14px; border: 1px solid var(--border);
      border-radius: 4px; cursor: pointer; background: #fff;
      transition: border-color 0.18s, background 0.18s;
    }
    .addon-item:hover { border-color: var(--primary-light); }
    .addon-item.checked { border-color: var(--primary); background: rgba(26,107,74,0.04); }
    .addon-check {
      width: 20px; height: 20px; border-radius: 4px;
      border: 1.5px solid var(--border); background: #fff;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; transition: all 0.18s;
    }
    .addon-item.checked .addon-check { background: var(--primary); border-color: var(--primary); }
    .addon-text { flex: 1; }
    .addon-text span { font-size: 0.88rem; font-weight: 500; color: var(--charcoal); display: block; }
    .addon-text small { font-size: 0.78rem; color: var(--muted); }
    .addon-price { font-size: 0.88rem; font-weight: 500; color: var(--primary); white-space: nowrap; }

    /* Section divider */
    .bk-section-divider {
      border: none; border-top: 1px solid var(--border); margin: 0.4rem 0;
    }

    /* Submit area */
    .bk-submit-area { margin-top: 0.5rem; }
    .bk-submit-btn {
      width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
      background: var(--primary); color: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 0.95rem; font-weight: 500;
      letter-spacing: 0.06em; padding: 16px; border: none; border-radius: 3px;
      cursor: pointer; transition: background 0.2s, transform 0.15s;
    }
    .bk-submit-btn:hover { background: var(--primary-dark); transform: translateY(-1px); }
    .bk-submit-btn:disabled { background: var(--muted); cursor: not-allowed; transform: none; }
    .bk-form-note {
      margin-top: 0.9rem; text-align: center;
      font-size: 0.78rem; color: var(--muted); font-weight: 300;
      display: flex; align-items: center; justify-content: center; gap: 5px;
    }
    .bk-form-note svg { color: var(--primary); }

    /* Success */
    .bk-success {
      display: flex; flex-direction: column; align-items: center;
      text-align: center; padding: 3rem 1rem; gap: 1rem;
    }
    .bk-success svg { color: var(--primary); }
    .bk-success h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2rem; font-weight: 500; color: var(--charcoal);
    }
    .bk-success p { font-size: 0.9rem; font-weight: 300; color: var(--muted); line-height: 1.7; max-width: 380px; }
    .bk-ref {
      background: rgba(26,107,74,0.07); border-radius: 4px;
      padding: 12px 20px; font-size: 0.88rem; color: var(--primary);
      font-weight: 500; letter-spacing: 0.05em;
    }

    /* ── Summary card ── */
    .bk-summary {
      background: #fff; border: 1px solid var(--border);
      border-radius: 6px; overflow: hidden;
      position: sticky; top: 100px;
    }
    .bk-summary-img {
      width: 100%; height: 200px; object-fit: cover; display: block;
    }
    .bk-summary-body { padding: 1.6rem; }
    .bk-summary-tag {
      display: inline-block; background: var(--gold);
      color: var(--primary-dark); font-size: 0.68rem; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      padding: 4px 10px; border-radius: 2px; margin-bottom: 0.7rem;
    }
    .bk-summary h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.45rem; font-weight: 500; color: var(--charcoal);
      margin-bottom: 0.3rem;
    }
    .bk-summary-meta {
      display: flex; gap: 1rem; flex-wrap: wrap;
      font-size: 0.78rem; color: var(--muted); margin-bottom: 1.2rem;
    }
    .bk-summary-meta span { display: flex; align-items: center; gap: 4px; }
    .bk-summary-meta svg { color: var(--primary); }
    .bk-summary-stars { display: flex; align-items: center; gap: 3px; margin-bottom: 1.4rem; }
    .bk-summary-stars span { font-size: 0.78rem; color: var(--muted); margin-left: 4px; }

    .bk-summary-rows { display: flex; flex-direction: column; gap: 0; }
    .bk-summary-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 0.7rem 0; border-bottom: 1px solid var(--border);
      font-size: 0.85rem;
    }
    .bk-summary-row:last-child { border-bottom: none; }
    .bk-summary-row span:first-child { color: var(--muted); font-weight: 300; }
    .bk-summary-row span:last-child { font-weight: 500; color: var(--charcoal); }
    .bk-summary-total {
      display: flex; justify-content: space-between; align-items: center;
      padding: 1rem 0 0.5rem; margin-top: 0.5rem;
      border-top: 2px solid var(--charcoal);
    }
    .bk-summary-total span:first-child {
      font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase;
      color: var(--charcoal); font-weight: 500;
    }
    .bk-summary-total strong {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2rem; font-weight: 400; color: var(--primary); line-height: 1;
    }

    .bk-trust-items { margin-top: 1.4rem; display: flex; flex-direction: column; gap: 0.7rem; }
    .bk-trust-item {
      display: flex; align-items: center; gap: 10px;
      font-size: 0.82rem; color: var(--muted);
    }
    .bk-trust-item svg { color: var(--primary); flex-shrink: 0; }

    /* Payment methods */
    .bk-pay-methods {
      margin-top: 1.4rem; padding-top: 1.2rem;
      border-top: 1px solid var(--border);
    }
    .bk-pay-label {
      font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase;
      color: var(--muted); margin-bottom: 0.7rem;
    }
    .bk-pay-icons { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .bk-pay-icon {
      padding: 5px 10px; border: 1px solid var(--border);
      border-radius: 4px; font-size: 0.72rem; font-weight: 600;
      color: var(--muted); background: #fff; letter-spacing: 0.05em;
    }

    /* ── CTA ── */
    .bk-cta {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, #2d8a62 100%);
      padding: 5.5rem 2rem; text-align: center;
    }
    .bk-cta-pattern {
      position: absolute; inset: 0; opacity: 0.04;
      background-image: repeating-linear-gradient(
        45deg, transparent, transparent 12px,
        rgba(255,255,255,1) 12px, rgba(255,255,255,1) 13px
      );
    }
    .bk-cta h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 300;
      color: #fff; margin-bottom: 0.9rem; position: relative;
    }
    .bk-cta h2 em { font-style: italic; color: var(--gold-light); }
    .bk-cta p { color: rgba(255,255,255,0.72); font-weight: 300; margin-bottom: 2rem; position: relative; }
    .bk-cta-btn {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--gold); color: var(--primary-dark);
      font-family: 'DM Sans', sans-serif; font-size: 0.92rem; font-weight: 500;
      letter-spacing: 0.05em; padding: 14px 32px; border-radius: 3px;
      border: none; cursor: pointer; transition: background 0.2s, transform 0.15s;
      position: relative;
    }
    .bk-cta-btn:hover { background: var(--gold-light); transform: translateY(-1px); }
  `}</style>
);

/* ─── Add-ons data ─── */
const addons = [
  { label: "Travel Insurance",    desc: "Full coverage for trip cancellation, medical & delays", price: "+$120", icon: <ShieldCheck size={14} /> },
  { label: "Airport Pickup",      desc: "Private luxury transfer from airport to hotel",          price: "+$80",  icon: <Plane size={14} /> },
  { label: "Welcome Gift Pack",   desc: "Curated local gifts & personalised welcome note",        price: "+$50",  icon: <Gift size={14} /> },
];

/* ══════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════ */
const Book = () => {
  const [adults, setAdults]     = useState(2);
  const [children, setChildren] = useState(0);
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);

  const toggleAddon = (i) => setSelected(p => ({ ...p, [i]: !p[i] }));

  const basePrice   = 2450;
  const addonPrices = [120, 80, 50];
  const addonTotal  = addonPrices.reduce((sum, p, i) => sum + (selected[i] ? p : 0), 0);
  const travelers   = adults + children;
  const total       = (basePrice * adults) + addonTotal;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  return (
    <main className="book-page pt-20">
      <GlobalStyles />

      {/* ──────────── HERO ──────────── */}
      <section className="bk-hero">
        <div className="bk-hero-bg" />
        <div className="bk-hero-grain" />
        <div className="bk-hero-content">
          <div className="bk-hero-eyebrow fu-1"><span />Secure Reservation<span /></div>
          <h1 className="fu-2">Book Your <em>Journey</em></h1>
          <p className="fu-3">
            Secure your travel experience in just a few simple steps.
            Your details are encrypted and your reservation is guaranteed.
          </p>
        </div>

        {/* Progress steps */}
        <div className="bk-steps">
          <div className="bk-steps-inner">
            {[
              { n: "01", label: "Your Details",  sub: "Step 1" },
              { n: "02", label: "Add-Ons",       sub: "Step 2" },
              { n: "03", label: "Confirmation",  sub: "Step 3" },
            ].map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="bk-step-divider" />}
                <div className={`bk-step ${i === 0 ? "active" : ""}`}>
                  <div className="bk-step-num">
                    {i === 0 ? s.n : <span style={{ opacity: 0.5 }}>{s.n}</span>}
                  </div>
                  <div className="bk-step-label">
                    <small>{s.sub}</small>
                    <span>{s.label}</span>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── MAIN SECTION ──────────── */}
      <section className="bk-section">
        <div className="bk-container">
          <div className="bk-grid">

            {/* ── LEFT: Form ── */}
            <div className="bk-form-card">
              {submitted ? (
                <div className="bk-success">
                  <CheckCircle size={56} strokeWidth={1.2} />
                  <h3>Booking Confirmed!</h3>
                  <p>
                    Your reservation for the Bali Private Luxury Escape has been received.
                    A confirmation email will arrive within the next few minutes.
                  </p>
                  <div className="bk-ref">Booking Ref: TC-{Math.floor(100000 + Math.random() * 900000)}</div>
                  <p style={{ fontSize: "0.82rem" }}>
                    One of our travel specialists will contact you within 24 hours to confirm all details.
                  </p>
                </div>
              ) : (
                <form className="bk-form" onSubmit={handleSubmit}>

                  {/* Traveler Information */}
                  <div>
                    <h3 className="bk-form-section-title"><Users size={17} />Traveler Information</h3>
                    <div className="bk-form-block">
                      <div className="bk-form-row">
                        <div className="bk-field">
                          <label>First Name</label>
                          <input type="text" placeholder="e.g. Priya" required />
                        </div>
                        <div className="bk-field">
                          <label>Last Name</label>
                          <input type="text" placeholder="e.g. Sharma" required />
                        </div>
                      </div>
                      <div className="bk-form-row">
                        <div className="bk-field">
                          <label>Email Address</label>
                          <input type="email" placeholder="you@email.com" required />
                        </div>
                        <div className="bk-field">
                          <label>Phone Number</label>
                          <input type="tel" placeholder="+977 ..." />
                        </div>
                      </div>
                      <div className="bk-field">
                        <label>Nationality</label>
                        <input type="text" placeholder="e.g. Nepali" />
                      </div>
                    </div>
                  </div>

                  <hr className="bk-section-divider" />

                  {/* Trip Details */}
                  <div>
                    <h3 className="bk-form-section-title"><Calendar size={17} />Trip Details</h3>
                    <div className="bk-form-block">
                      <div className="bk-form-row">
                        <div className="bk-field">
                          <label>Departure Date</label>
                          <input type="date" required />
                        </div>
                        <div className="bk-field">
                          <label>Return Date</label>
                          <input type="date" />
                        </div>
                      </div>

                      {/* Traveler counter */}
                      <div className="bk-field">
                        <label>Travelers</label>
                        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 0 }}>
                          {[
                            { label: "Adults", sub: "Age 18+", count: adults, set: setAdults, min: 1 },
                            { label: "Children", sub: "Ages 2–17", count: children, set: setChildren, min: 0 },
                          ].map((t, i) => (
                            <React.Fragment key={i}>
                              {i > 0 && <hr className="tc-divider" />}
                              <div className="traveler-counter">
                                <div className="tc-label">
                                  <span>{t.label}</span>
                                  <small>{t.sub}</small>
                                </div>
                                <div className="tc-controls">
                                  <button type="button" className="tc-btn" disabled={t.count <= t.min} onClick={() => t.set(v => v - 1)}>−</button>
                                  <span className="tc-count">{t.count}</span>
                                  <button type="button" className="tc-btn" onClick={() => t.set(v => v + 1)}>+</button>
                                </div>
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr className="bk-section-divider" />

                  {/* Add-ons */}
                  <div>
                    <h3 className="bk-form-section-title"><Gift size={17} />Optional Add-Ons</h3>
                    <div className="addon-list">
                      {addons.map((a, i) => (
                        <div
                          key={i}
                          className={`addon-item ${selected[i] ? "checked" : ""}`}
                          onClick={() => toggleAddon(i)}
                        >
                          <div className="addon-check">
                            {selected[i] && <Check size={11} color="#fff" strokeWidth={3} />}
                          </div>
                          <div className="addon-text">
                            <span>{a.label}</span>
                            <small>{a.desc}</small>
                          </div>
                          <div className="addon-price">{a.price}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <hr className="bk-section-divider" />

                  {/* Special Requests */}
                  <div>
                    <h3 className="bk-form-section-title" style={{ fontSize: "1.1rem" }}>Special Requests</h3>
                    <div className="bk-field">
                      <label>Notes for our team</label>
                      <textarea placeholder="Dietary needs, accessibility requirements, room preferences..." />
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="bk-submit-area">
                    <button type="submit" className="bk-submit-btn" disabled={loading}>
                      {loading ? "Processing…" : <><Lock size={15} />Confirm Booking · ${total.toLocaleString()}</>}
                    </button>
                    <p className="bk-form-note">
                      <ShieldCheck size={12} />
                      256-bit SSL encrypted · Your data is never shared
                    </p>
                  </div>

                </form>
              )}
            </div>

            {/* ── RIGHT: Summary ── */}
            <div className="bk-summary">
              <img
                src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80"
                alt="Bali Private Escape"
                className="bk-summary-img"
              />
              <div className="bk-summary-body">
                <div className="bk-summary-tag">Most Popular</div>
                <h3>Bali Private Luxury Escape</h3>
                <div className="bk-summary-meta">
                  <span><MapPin size={11} />Bali, Indonesia</span>
                  <span><Clock size={11} />7 Days / 6 Nights</span>
                </div>
                <div className="bk-summary-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="var(--gold)" color="var(--gold)" />
                  ))}
                  <span>4.9 · 128 reviews</span>
                </div>

                <div className="bk-summary-rows">
                  <div className="bk-summary-row">
                    <span>Base price</span>
                    <span>${basePrice.toLocaleString()} / person</span>
                  </div>
                  <div className="bk-summary-row">
                    <span>Adults</span>
                    <span>{adults} × ${basePrice.toLocaleString()}</span>
                  </div>
                  {children > 0 && (
                    <div className="bk-summary-row">
                      <span>Children</span>
                      <span>{children} × $0 <span style={{ fontSize: "0.72rem", color: "var(--primary)" }}>(free)</span></span>
                    </div>
                  )}
                  {addonTotal > 0 && (
                    <div className="bk-summary-row">
                      <span>Add-ons</span>
                      <span>+${addonTotal}</span>
                    </div>
                  )}
                </div>

                <div className="bk-summary-total">
                  <span>Total</span>
                  <strong>${total.toLocaleString()}</strong>
                </div>

                <div className="bk-trust-items">
                  <div className="bk-trust-item">
                    <ShieldCheck size={15} />
                    Secure & encrypted booking
                  </div>
                  <div className="bk-trust-item">
                    <CreditCard size={15} />
                    Flexible payment options
                  </div>
                  <div className="bk-trust-item">
                    <Phone size={15} />
                    24/7 support included
                  </div>
                </div>

                <div className="bk-pay-methods">
                  <p className="bk-pay-label">Accepted Payments</p>
                  <div className="bk-pay-icons">
                    {["VISA","MC","AMEX","PayPal","Bank"].map(p => (
                      <div className="bk-pay-icon" key={p}>{p}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ──────────── CTA ──────────── */}
      <section className="bk-cta">
        <div className="bk-cta-pattern" />
        <div style={{ position: "relative", maxWidth: 640, margin: "0 auto" }}>
          <h2>Need Help <em>Before Booking?</em></h2>
          <p>Our travel consultants are available to guide you through every detail — no pressure, just expert advice.</p>
          <button className="bk-cta-btn"><Phone size={15} />Contact Support <ArrowRight size={15} /></button>
        </div>
      </section>

    </main>
  );
};

export default Book;