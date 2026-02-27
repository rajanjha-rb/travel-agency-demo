import React, { useEffect, useRef, useState } from "react";
import Section from "../components/ui/Section";
import { Globe, Users, ShieldCheck, Award, MapPin, Phone, Star, ChevronRight, ArrowRight, Compass, Plane, Heart, Clock } from "lucide-react";

/* ─────────────────────────────────────────────
   Inline styles / animation keyframes injected
   once via a <style> tag so this file stays
   self-contained without an extra CSS import.
───────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

    :root {
      --primary: #1a6b4a;
      --primary-light: #2d8a62;
      --primary-dark: #0f4530;
      --gold: #c9a84c;
      --gold-light: #e8c97a;
      --cream: #faf8f4;
      --charcoal: #1c1c1c;
      --muted: #6b7280;
      --border: #e5e0d8;
    }

    .about-page * { box-sizing: border-box; margin: 0; padding: 0; }

    .about-page {
      font-family: 'DM Sans', sans-serif;
      color: var(--charcoal);
      background: #fff;
    }

    /* ── Heading font ── */
    .serif { font-family: 'Cormorant Garamond', Georgia, serif; }

    /* ── Fade-up animation ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes slideRight {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }
    @keyframes countUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .fade-up   { animation: fadeUp 0.8s ease forwards; }
    .fade-up-1 { animation: fadeUp 0.8s 0.1s ease both; }
    .fade-up-2 { animation: fadeUp 0.8s 0.25s ease both; }
    .fade-up-3 { animation: fadeUp 0.8s 0.4s ease both; }
    .fade-up-4 { animation: fadeUp 0.8s 0.55s ease both; }

    /* ── Hero ── */
    .hero {
      position: relative;
      min-height: 88vh;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(135deg, rgba(15,69,48,0.82) 0%, rgba(15,69,48,0.45) 60%, transparent 100%),
        url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80')
        center/cover no-repeat;
    }
    .hero-grain {
      position: absolute;
      inset: 0;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-size: 128px;
    }
    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
      padding: 0 2.5rem;
      margin-left: auto;
      margin-right: auto;
      text-align: center;
    }
    .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 0.75rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--gold-light);
      margin-bottom: 1.5rem;
    }
    .hero-eyebrow span { width: 32px; height: 1px; background: var(--gold-light); display: block; }
    .hero h1 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(3rem, 7vw, 5.5rem);
      font-weight: 300;
      color: #fff;
      line-height: 1.1;
      letter-spacing: -0.01em;
      margin-bottom: 1.75rem;
    }
    .hero h1 em {
      font-style: italic;
      color: var(--gold-light);
    }
    .hero p {
      font-size: 1.1rem;
      font-weight: 300;
      color: rgba(255,255,255,0.82);
      line-height: 1.8;
      max-width: 580px;
      margin: 0 auto 2.5rem;
    }
    .hero-cta-group { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--gold);
      color: var(--primary-dark);
      font-weight: 500;
      font-size: 0.88rem;
      letter-spacing: 0.05em;
      padding: 14px 28px;
      border-radius: 2px;
      border: none;
      cursor: pointer;
      transition: background 0.2s, transform 0.2s;
      text-decoration: none;
    }
    .btn-primary:hover { background: var(--gold-light); transform: translateY(-1px); }
    .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      color: #fff;
      font-weight: 400;
      font-size: 0.88rem;
      letter-spacing: 0.05em;
      padding: 13px 28px;
      border-radius: 2px;
      border: 1px solid rgba(255,255,255,0.45);
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      text-decoration: none;
    }
    .btn-outline:hover { border-color: #fff; background: rgba(255,255,255,0.07); }

    /* Floating badge */
    .hero-badge {
      position: absolute;
      bottom: 3rem;
      right: 5%;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.22);
      border-radius: 12px;
      padding: 16px 22px;
      display: flex;
      align-items: center;
      gap: 12px;
      color: #fff;
      font-size: 0.82rem;
    }
    .hero-badge strong { display: block; font-size: 1.2rem; font-weight: 600; color: var(--gold-light); }

    /* Scroll hint */
    .scroll-hint {
      position: absolute;
      bottom: 2.5rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      color: rgba(255,255,255,0.5);
      font-size: 0.7rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }
    @keyframes scrollBounce {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(6px); }
    }
    .scroll-hint::after {
      content: '';
      display: block;
      width: 1px;
      height: 40px;
      background: rgba(255,255,255,0.3);
      animation: scrollBounce 1.8s ease-in-out infinite;
    }

    /* ── Section wrapper ── */
    .section { padding: 6rem 2rem; }
    .section-cream { background: var(--cream); }
    .container { max-width: 1100px; margin: 0 auto; }
    .section-label {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--primary);
      margin-bottom: 1rem;
    }
    .section-label span { width: 24px; height: 1px; background: var(--primary); display: block; }

    /* ── Who We Are ── */
    .who-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
    }
    @media (max-width: 768px) { .who-grid { grid-template-columns: 1fr; gap: 2.5rem; } }

    .who-text h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.4rem, 4vw, 3.4rem);
      font-weight: 400;
      color: var(--charcoal);
      line-height: 1.2;
      margin-bottom: 1.5rem;
    }
    .who-text h2 em { font-style: italic; color: var(--primary); }
    .who-text p {
      font-size: 1rem;
      font-weight: 300;
      color: var(--muted);
      line-height: 1.9;
      margin-bottom: 1rem;
    }
    .who-text .divider {
      width: 48px;
      height: 2px;
      background: var(--gold);
      margin-bottom: 1.5rem;
    }
    .who-img-wrap {
      position: relative;
    }
    .who-img-wrap img {
      width: 100%;
      height: 440px;
      object-fit: cover;
      border-radius: 4px;
      display: block;
    }
    .who-img-accent {
      position: absolute;
      bottom: -20px;
      left: -20px;
      width: 140px;
      height: 140px;
      background: var(--primary);
      border-radius: 4px;
      z-index: -1;
    }
    .who-img-badge {
      position: absolute;
      top: 24px;
      left: -28px;
      background: #fff;
      border-radius: 8px;
      padding: 14px 18px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.12);
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.82rem;
      font-weight: 500;
      color: var(--charcoal);
    }
    .who-img-badge strong { font-size: 1.5rem; font-weight: 700; color: var(--primary); display: block; }
    @media (max-width: 768px) { .who-img-badge { left: 12px; top: 12px; } .who-img-accent { display: none; } }

    /* ── Stats ── */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0;
    }
    @media (max-width: 640px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
    .stat-item {
      padding: 3rem 2rem;
      text-align: center;
      border-right: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .stat-item:last-child { border-right: none; }
    @media (max-width: 640px) {
      .stat-item:nth-child(2) { border-right: none; }
      .stat-item:nth-child(3) { border-bottom: none; }
      .stat-item:nth-child(4) { border-right: none; border-bottom: none; }
    }
    .stat-item h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 3.2rem;
      font-weight: 300;
      color: var(--primary);
      line-height: 1;
      margin-bottom: 0.5rem;
    }
    .stat-item p { font-size: 0.82rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }

    /* ── Values ── */
    .values-header { text-align: center; margin-bottom: 4rem; }
    .values-header h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.2rem, 4vw, 3rem);
      font-weight: 400;
      color: var(--charcoal);
      margin-bottom: 0.75rem;
    }
    .values-header p { color: var(--muted); font-weight: 300; font-size: 1rem; }
    .values-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }
    @media (max-width: 900px) { .values-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 500px) { .values-grid { grid-template-columns: 1fr; } }
    .value-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 4px;
      padding: 2.2rem 1.75rem;
      transition: box-shadow 0.25s, transform 0.25s;
    }
    .value-card:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.08); transform: translateY(-4px); }
    .value-icon {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: rgba(26,107,74,0.08);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.2rem;
    }
    .value-card h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--charcoal);
      margin-bottom: 0.6rem;
    }
    .value-card p { font-size: 0.9rem; font-weight: 300; color: var(--muted); line-height: 1.75; }

    /* ── Team Section ── */
    .team-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }
    @media (max-width: 768px) { .team-grid { grid-template-columns: 1fr; max-width: 360px; margin: 0 auto; } }
    .team-card { text-align: center; }
    .team-card img {
      width: 100%;
      height: 300px;
      object-fit: cover;
      border-radius: 4px;
      filter: grayscale(20%);
      transition: filter 0.3s;
      display: block;
    }
    .team-card:hover img { filter: grayscale(0%); }
    .team-card h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.3rem;
      font-weight: 500;
      color: var(--charcoal);
      margin-top: 1.2rem;
      margin-bottom: 0.2rem;
    }
    .team-card span { font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--primary); }

    /* ── Testimonials ── */
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    @media (max-width: 768px) { .testimonials-grid { grid-template-columns: 1fr; } }
    .testimonial-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 4px;
      padding: 2rem;
      position: relative;
    }
    .testimonial-card::before {
      content: '"';
      font-family: 'Cormorant Garamond', serif;
      font-size: 5rem;
      color: var(--gold);
      opacity: 0.25;
      position: absolute;
      top: 0.5rem;
      left: 1.25rem;
      line-height: 1;
    }
    .stars { display: flex; gap: 3px; margin-bottom: 1rem; }
    .testimonial-card p {
      font-size: 0.95rem;
      font-weight: 300;
      color: var(--muted);
      line-height: 1.8;
      margin-bottom: 1.5rem;
      font-style: italic;
    }
    .testimonial-author { display: flex; align-items: center; gap: 12px; }
    .testimonial-author img {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      object-fit: cover;
    }
    .testimonial-author strong { font-size: 0.9rem; font-weight: 500; color: var(--charcoal); display: block; }
    .testimonial-author span { font-size: 0.78rem; color: var(--muted); }

    /* ── Destinations Strip ── */
    .destinations-strip {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0;
    }
    @media (max-width: 768px) { .destinations-strip { grid-template-columns: repeat(2, 1fr); } }
    .dest-item {
      position: relative;
      height: 260px;
      overflow: hidden;
      cursor: pointer;
    }
    .dest-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .dest-item:hover img { transform: scale(1.07); }
    .dest-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 55%);
      display: flex;
      align-items: flex-end;
      padding: 1rem;
    }
    .dest-overlay span {
      color: #fff;
      font-size: 0.85rem;
      font-weight: 500;
      letter-spacing: 0.08em;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    /* ── Process ── */
    .process-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2rem;
    }
    @media (max-width: 768px) { .process-grid { grid-template-columns: repeat(2, 1fr); } }
    .process-step { text-align: center; }
    .process-num {
      font-family: 'Cormorant Garamond', serif;
      font-size: 3.5rem;
      font-weight: 300;
      color: rgba(26,107,74,0.12);
      line-height: 1;
      margin-bottom: 1rem;
    }
    .process-icon {
      width: 56px;
      height: 56px;
      border: 1px solid var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.2rem;
      color: var(--primary);
    }
    .process-step h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--charcoal);
      margin-bottom: 0.5rem;
    }
    .process-step p { font-size: 0.88rem; font-weight: 300; color: var(--muted); line-height: 1.75; }

    /* ── CTA ── */
    .cta-section {
      position: relative;
      overflow: hidden;
      background:
        linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, #2d8a62 100%);
      padding: 7rem 2rem;
      text-align: center;
    }
    .cta-pattern {
      position: absolute;
      inset: 0;
      opacity: 0.04;
      background-image: repeating-linear-gradient(
        45deg,
        transparent,
        transparent 12px,
        rgba(255,255,255,1) 12px,
        rgba(255,255,255,1) 13px
      );
    }
    .cta-section h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.4rem, 5vw, 4rem);
      font-weight: 300;
      color: #fff;
      line-height: 1.2;
      margin-bottom: 1.2rem;
      position: relative;
    }
    .cta-section h2 em { font-style: italic; color: var(--gold-light); }
    .cta-section p {
      color: rgba(255,255,255,0.75);
      font-weight: 300;
      font-size: 1.05rem;
      margin-bottom: 2.5rem;
      position: relative;
    }
    .cta-cards {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
      position: relative;
    }
    .cta-card {
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 8px;
      padding: 1rem 1.5rem;
      color: #fff;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .cta-card svg { color: var(--gold-light); }

    .partner-strip {
      padding: 2.5rem 2rem;
      background: var(--cream);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .partner-inner {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3rem;
      flex-wrap: wrap;
    }
    .partner-label { font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
    .partner-logos { display: flex; gap: 2.5rem; align-items: center; flex-wrap: wrap; justify-content: center; }
    .partner-logo {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      color: #aaa;
      text-transform: uppercase;
      white-space: nowrap;
    }

  `}</style>
);

/* ─── Reusable SectionLabel ─── */
const SectionLabel = ({ children }) => (
  <div className="section-label">
    <span />
    {children}
  </div>
);

/* ─── Value cards data ─── */
const values = [
  { icon: <Globe size={22} color="var(--primary)" />, title: "Global Expertise", body: "Access to 50+ worldwide destinations with deeply vetted local partners on the ground." },
  { icon: <Users size={22} color="var(--primary)" />, title: "Personalized Service", body: "Every itinerary is bespoke — crafted around your goals, pace, and personal preferences." },
  { icon: <ShieldCheck size={22} color="var(--primary)" />, title: "Trust & Transparency", body: "Clear pricing, ethical practices, and secure booking from inquiry to departure." },
  { icon: <Award size={22} color="var(--primary)" />, title: "Excellence", body: "Uncompromising commitment to premium quality at every touchpoint of your journey." },
];

/* ─── Testimonials data ─── */
const testimonials = [
  { quote: "The attention to detail was extraordinary. From the moment we landed to check-out, every element exceeded our expectations.", name: "Priya & Arjun S.", location: "Tokyo & Kyoto, Japan", avatar: "https://i.pravatar.cc/80?img=47" },
  { quote: "Our Africa safari was absolutely flawless. The team anticipated every need before we even realized we had one.", name: "Marcus R.", location: "Serengeti, Tanzania", avatar: "https://i.pravatar.cc/80?img=12" },
  { quote: "I've traveled with many agencies but none matched the warmth and expertise of this team. Truly a cut above the rest.", name: "Sofia M.", location: "Amalfi Coast, Italy", avatar: "https://i.pravatar.cc/80?img=32" },
];

/* ─── Destination data ─── */
const destinations = [
  { name: "Santorini, Greece", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80" },
  { name: "Bali, Indonesia",   img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80" },
  { name: "Serengeti, Africa", img: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80" },
  { name: "Kyoto, Japan",      img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80" },
  { name: "Patagonia, Chile",  img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80" },
];

/* ─── Process steps ─── */
const steps = [
  { num: "01", icon: <Phone size={20} />, title: "Consultation", body: "We begin with a deep-dive conversation about your travel vision, budget, and timeline." },
  { num: "02", icon: <Compass size={20} />, title: "Itinerary Design", body: "Our specialists craft a tailored route with curated stays, experiences, and transfers." },
  { num: "03", icon: <ShieldCheck size={20} />, title: "Booking & Confirmation", body: "We handle all reservations, logistics, and documentation end-to-end for you." },
  { num: "04", icon: <Plane size={20} />, title: "Travel & Support", body: "24/7 in-destination support ensures every moment unfolds exactly as envisioned." },
];

/* ══════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════ */
const About = () => {
  return (
    <main className="about-page pt-20">
      <GlobalStyles />

      {/* ──────────── HERO ──────────── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="hero-eyebrow fade-up-1"><span />Est. 2014 · Premium Travel<span /></div>
          <h1 className="fade-up-2">
            Crafting <em>Extraordinary</em><br />Journeys Since 2014
          </h1>
          <p className="fade-up-3">
            We design curated travel experiences for discerning individuals, couples,
            and corporate clients seeking seamless, unforgettable escapes across the globe.
          </p>
          <div className="hero-cta-group fade-up-4">
            <a href="#contact" className="btn-primary">Start Planning <ArrowRight size={15} /></a>
            <a href="#story"   className="btn-outline">Our Story</a>
          </div>
        </div>
        <div className="hero-badge fade-up-4">
          <Award size={20} color="var(--gold-light)" />
          <div>
            <strong>98%</strong>
            Client Satisfaction Rate
          </div>
        </div>
        <div className="scroll-hint">Scroll</div>
      </section>

      {/* ──────────── PARTNER STRIP ──────────── */}
      <div className="partner-strip">
        <div className="partner-inner">
          <div className="partner-label">Trusted Worldwide Partners</div>
          <div className="partner-logos">
            {["Marriott","Four Seasons","Virtuoso","ATAS","IATA","Abercrombie & Kent"].map(p => (
              <div className="partner-logo" key={p}>{p}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ──────────── WHO WE ARE ──────────── */}
      <section id="story" className="section">
        <div className="container">
          <div className="who-grid">
            <div className="who-text">
              <SectionLabel>Our Story</SectionLabel>
              <h2>We Believe Travel is <em>Transformative</em></h2>
              <div className="divider" />
              <p>
                Founded with a passion for travel and a relentless pursuit of excellence,
                our company specializes in premium vacation planning, international tours,
                and bespoke luxury escapes across six continents.
              </p>
              <p>
                We partner with trusted global suppliers — handpicked for quality
                accommodations, curated excursions, and world-class service. Our
                client-first philosophy means every detail is anticipated, and every
                journey becomes a story worth telling.
              </p>
              <p>
                With over a decade of experience and a community of 2,000+ returning
                travelers, we've built something rarer than a travel agency — a trusted
                companion for life's most meaningful escapes.
              </p>
            </div>
            <div className="who-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
                alt="Our travel team"
              />
              <div className="who-img-accent" />
              <div className="who-img-badge">
                <div>
                  <strong>10+</strong>
                  Years of Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────── STATS ──────────── */}
      <div style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="stats-grid container" style={{ maxWidth: "100%" }}>
          {[
            { num: "500+", label: "Successful Trips" },
            { num: "50+",  label: "Global Destinations" },
            { num: "98%",  label: "Client Satisfaction" },
            { num: "10+",  label: "Years of Experience" },
          ].map((s, i) => (
            <div className="stat-item" key={i}>
              <h3>{s.num}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ──────────── DESTINATIONS ──────────── */}
      <div className="destinations-strip">
        {destinations.map((d, i) => (
          <div className="dest-item" key={i}>
            <img src={d.img} alt={d.name} loading="lazy" />
            <div className="dest-overlay">
              <span><MapPin size={13} />{d.name}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ──────────── VALUES ──────────── */}
      <section className="section section-cream">
        <div className="container">
          <div className="values-header">
            <SectionLabel>What We Stand For</SectionLabel>
            <h2>Our Core Values</h2>
            <p>The principles that guide every journey we create.</p>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card" key={i}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── HOW WE WORK ──────────── */}
      <section className="section">
        <div className="container">
          <div className="values-header">
            <SectionLabel>The Process</SectionLabel>
            <h2>How We Craft Your Journey</h2>
            <p>A seamless four-step experience from first conversation to final memory.</p>
          </div>
          <div className="process-grid">
            {steps.map((s, i) => (
              <div className="process-step" key={i}>
                <div className="process-num">{s.num}</div>
                <div className="process-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── TEAM ──────────── */}
      <section className="section section-cream">
        <div className="container">
          <div className="values-header">
            <SectionLabel>The People</SectionLabel>
            <h2>Meet Our Travel Specialists</h2>
            <p>Passionate experts who have lived, explored, and curated each destination.</p>
          </div>
          <div className="team-grid">
            {[
              { name: "Amara Osei",    role: "Luxury Africa Expert",  img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" },
              { name: "Kenji Watanabe",role: "Asia & Pacific Lead",    img: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&w=400&q=80" },
              { name: "Lena Müller",   role: "Europe Concierge",       img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
            ].map((m, i) => (
              <div className="team-card" key={i}>
                <img src={m.img} alt={m.name} loading="lazy" />
                <h4>{m.name}</h4>
                <span>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── TESTIMONIALS ──────────── */}
      <section className="section">
        <div className="container">
          <div className="values-header">
            <SectionLabel>Client Stories</SectionLabel>
            <h2>What Our Travelers Say</h2>
            <p>Authentic experiences from the people who trust us with their adventures.</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="stars">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="var(--gold)" color="var(--gold)" />)}
                </div>
                <p>{t.quote}</p>
                <div className="testimonial-author">
                  <img src={t.avatar} alt={t.name} />
                  <div>
                    <strong>{t.name}</strong>
                    <span><MapPin size={10} style={{ display: "inline", marginRight: 3 }} />{t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── CTA ──────────── */}
      <section id="contact" className="cta-section">
        <div className="cta-pattern" />
        <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>
          <h2>Let's Plan Something <em>Extraordinary</em></h2>
          <p>
            Connect with our travel specialists and begin designing your next
            unforgettable journey — crafted entirely around you.
          </p>
          <div className="cta-cards">
            {[
              { icon: <Clock size={15} />,   label: "Response within 24hrs" },
              { icon: <Heart size={15} />,   label: "Tailored to you" },
              { icon: <ShieldCheck size={15} />, label: "100% secure booking" },
            ].map((c, i) => (
              <div className="cta-card" key={i}>{c.icon}{c.label}</div>
            ))}
          </div>
          <button className="btn-primary" style={{ fontSize: "0.95rem", padding: "16px 36px" }}>
            Contact a Specialist <ArrowRight size={16} />
          </button>
        </div>
      </section>

    </main>
  );
};

export default About;