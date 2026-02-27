import React, { useState } from "react";
import Section from "../components/ui/Section";
import {
  MapPin, Clock, Star, ArrowRight, ChevronRight,
  Check, Heart, Shield, Users, Globe, Award,
  Phone, Compass, Plane, Coffee
} from "lucide-react";

/* ─────────────────────────────────────────────
   Global styles — unified design system
───────────────────────────────────────────── */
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

    .pkg-page * { box-sizing: border-box; margin: 0; padding: 0; }
    .pkg-page {
      font-family: 'DM Sans', sans-serif;
      color: var(--charcoal);
      background: #fff;
    }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .fu-1 { animation: fadeUp 0.8s 0.1s ease both; }
    .fu-2 { animation: fadeUp 0.8s 0.25s ease both; }
    .fu-3 { animation: fadeUp 0.8s 0.4s ease both; }
    .fu-4 { animation: fadeUp 0.8s 0.55s ease both; }

    /* ── Hero ── */
    .pkg-hero {
      position: relative;
      height: 82vh;
      min-height: 560px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      overflow: hidden;
    }
    .pkg-hero-bg {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(160deg, rgba(15,69,48,0.80) 0%, rgba(15,69,48,0.40) 55%, rgba(0,0,0,0.42) 100%),
        url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80')
        center/cover no-repeat;
    }
    .pkg-hero-grain {
      position: absolute;
      inset: 0;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-size: 128px;
    }
    .pkg-hero-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
      padding: 0 2rem;
    }
    .pkg-hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--gold-light);
      margin-bottom: 1.4rem;
    }
    .pkg-hero-eyebrow span { width: 28px; height: 1px; background: var(--gold-light); display: block; }
    .pkg-hero h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.8rem, 6.5vw, 5.2rem);
      font-weight: 300;
      color: #fff;
      line-height: 1.1;
      margin-bottom: 1.4rem;
    }
    .pkg-hero h1 em { font-style: italic; color: var(--gold-light); }
    .pkg-hero p {
      font-size: 1.05rem;
      font-weight: 300;
      color: rgba(255,255,255,0.82);
      line-height: 1.8;
      margin-bottom: 2.2rem;
    }
    .pkg-hero-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .btn-gold {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--gold); color: var(--primary-dark);
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 500;
      letter-spacing: 0.05em; padding: 14px 30px; border-radius: 3px;
      border: none; cursor: pointer; transition: background 0.2s, transform 0.15s;
    }
    .btn-gold:hover { background: var(--gold-light); transform: translateY(-1px); }
    .btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 400;
      letter-spacing: 0.05em; padding: 13px 28px; border-radius: 3px;
      border: 1px solid rgba(255,255,255,0.42); cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
    }
    .btn-ghost:hover { border-color: #fff; background: rgba(255,255,255,0.08); }

    /* Floating badges */
    .pkg-hero-badges {
      position: absolute;
      bottom: 3rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      justify-content: center;
      z-index: 3;
    }
    .hero-badge-pill {
      display: flex; align-items: center; gap: 8px;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.22);
      border-radius: 40px;
      padding: 9px 18px;
      font-size: 0.8rem; color: #fff; white-space: nowrap;
    }
    .hero-badge-pill svg { color: var(--gold-light); }

    /* ── Section helpers ── */
    .pkg-section { padding: 6rem 2rem; }
    .pkg-section-cream { background: var(--cream); }
    .pkg-container { max-width: 1120px; margin: 0 auto; }
    .pkg-eyebrow {
      display: inline-flex; align-items: center; gap: 10px;
      font-size: 0.7rem; font-weight: 500; letter-spacing: 0.2em;
      text-transform: uppercase; color: var(--primary); margin-bottom: 0.8rem;
    }
    .pkg-eyebrow span { width: 22px; height: 1px; background: var(--primary); display: block; }
    .pkg-section-header { text-align: center; margin-bottom: 4rem; }
    .pkg-section-header h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2rem, 4vw, 3rem); font-weight: 400;
      color: var(--charcoal); margin-bottom: 0.6rem;
    }
    .pkg-section-header p { font-size: 0.95rem; font-weight: 300; color: var(--muted); }

    /* ── Intro strip ── */
    .intro-strip {
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      padding: 3.5rem 2rem;
    }
    .intro-inner {
      max-width: 900px; margin: 0 auto; text-align: center;
    }
    .intro-inner h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(1.8rem, 3.5vw, 2.6rem);
      font-weight: 400; color: var(--charcoal); margin-bottom: 1rem;
    }
    .intro-inner h2 em { font-style: italic; color: var(--primary); }
    .intro-inner p {
      font-size: 1rem; font-weight: 300; color: var(--muted);
      line-height: 1.85; max-width: 680px; margin: 0 auto;
    }
    .intro-divider {
      width: 48px; height: 2px; background: var(--gold);
      margin: 1.2rem auto 1.4rem;
    }

    /* ── Package rows ── */
    .pkg-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
      padding: 4.5rem 0;
      border-bottom: 1px solid var(--border);
    }
    .pkg-row:last-child { border-bottom: none; }
    .pkg-row.reverse { direction: rtl; }
    .pkg-row.reverse > * { direction: ltr; }
    @media (max-width: 860px) {
      .pkg-row, .pkg-row.reverse { grid-template-columns: 1fr; gap: 2.5rem; direction: ltr; }
    }

    /* Image side */
    .pkg-img-wrap { position: relative; }
    .pkg-img-wrap img {
      width: 100%; height: 460px; object-fit: cover;
      border-radius: 4px; display: block;
      transition: transform 0.6s ease;
    }
    .pkg-img-wrap:hover img { transform: scale(1.02); }
    .pkg-img-wrap { overflow: hidden; border-radius: 4px; }

    .pkg-img-accent {
      position: absolute;
      bottom: -18px; right: -18px;
      width: 120px; height: 120px;
      background: rgba(26,107,74,0.12);
      border-radius: 4px;
      z-index: -1;
    }
    .pkg-img-overlay-badge {
      position: absolute;
      top: 18px; left: 18px;
      background: rgba(255,255,255,0.94);
      backdrop-filter: blur(8px);
      border-radius: 4px;
      padding: 10px 14px;
      display: flex; align-items: center; gap: 8px;
      font-size: 0.82rem; font-weight: 500; color: var(--charcoal);
    }
    .pkg-img-overlay-badge svg { color: var(--gold); }

    .pkg-tag {
      position: absolute;
      bottom: 18px; right: 18px;
      background: var(--gold);
      color: var(--primary-dark);
      font-size: 0.7rem; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      padding: 5px 12px; border-radius: 2px;
    }

    /* Content side */
    .pkg-content { }
    .pkg-meta {
      display: flex; align-items: center; gap: 1.2rem;
      flex-wrap: wrap; margin-bottom: 1rem;
    }
    .pkg-meta-item {
      display: flex; align-items: center; gap: 5px;
      font-size: 0.8rem; color: var(--muted); font-weight: 400;
    }
    .pkg-meta-item svg { color: var(--primary); }
    .pkg-meta-stars {
      display: flex; align-items: center; gap: 3px;
      font-size: 0.82rem; font-weight: 500; color: var(--charcoal);
    }
    .pkg-content h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      font-weight: 400; color: var(--charcoal);
      line-height: 1.2; margin-bottom: 0.5rem;
    }
    .pkg-content h3 em { font-style: italic; color: var(--primary); }
    .pkg-divider { width: 40px; height: 2px; background: var(--gold); margin: 1rem 0 1.2rem; }
    .pkg-content p {
      font-size: 0.95rem; font-weight: 300; color: var(--muted);
      line-height: 1.85; margin-bottom: 1.5rem;
    }

    /* Includes list */
    .pkg-includes {
      list-style: none;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 0.5rem 1rem; margin-bottom: 2rem;
    }
    @media (max-width: 480px) { .pkg-includes { grid-template-columns: 1fr; } }
    .pkg-includes li {
      display: flex; align-items: center; gap: 8px;
      font-size: 0.85rem; color: var(--charcoal); font-weight: 400;
    }
    .pkg-includes li svg {
      flex-shrink: 0;
      width: 16px; height: 16px;
      background: rgba(26,107,74,0.10);
      color: var(--primary);
      border-radius: 50%;
      padding: 3px;
    }

    .pkg-footer {
      display: flex; align-items: center;
      justify-content: space-between; flex-wrap: wrap; gap: 1rem;
      border-top: 1px solid var(--border); padding-top: 1.5rem;
    }
    .pkg-price small {
      display: block; font-size: 0.7rem; letter-spacing: 0.1em;
      text-transform: uppercase; color: var(--muted);
    }
    .pkg-price strong {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2.2rem; font-weight: 400; color: var(--primary); line-height: 1;
    }
    .pkg-price strong sub {
      font-size: 0.8rem; font-family: 'DM Sans', sans-serif;
      font-weight: 300; color: var(--muted); vertical-align: baseline;
    }
    .pkg-btns { display: flex; gap: 10px; flex-wrap: wrap; }
    .btn-primary-sm {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--primary); color: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 0.85rem;
      font-weight: 500; letter-spacing: 0.05em;
      padding: 11px 22px; border-radius: 3px; border: none;
      cursor: pointer; transition: background 0.2s;
    }
    .btn-primary-sm:hover { background: var(--primary-dark); }
    .btn-outline-sm {
      display: inline-flex; align-items: center; gap: 6px;
      background: transparent; color: var(--primary);
      font-family: 'DM Sans', sans-serif; font-size: 0.85rem;
      font-weight: 400; letter-spacing: 0.05em;
      padding: 10px 20px; border-radius: 3px;
      border: 1px solid var(--primary); cursor: pointer;
      transition: all 0.2s;
    }
    .btn-outline-sm:hover { background: var(--primary); color: #fff; }

    /* ── Add-ons / Inclusions grid ── */
    .inclusions-grid {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px;
      background: var(--border); border: 1px solid var(--border);
      border-radius: 4px; overflow: hidden;
    }
    @media (max-width: 768px) { .inclusions-grid { grid-template-columns: repeat(2, 1fr); } }
    .inclusion-cell {
      background: #fff; padding: 2rem 1.5rem;
      display: flex; flex-direction: column; align-items: center;
      text-align: center; gap: 0.75rem; transition: background 0.2s;
    }
    .inclusion-cell:hover { background: var(--cream); }
    .inclusion-icon {
      width: 48px; height: 48px;
      border-radius: 50%; border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      color: var(--primary);
    }
    .inclusion-cell h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.1rem; font-weight: 600; color: var(--charcoal);
    }
    .inclusion-cell p { font-size: 0.82rem; font-weight: 300; color: var(--muted); line-height: 1.65; }

    /* ── Testimonial highlight ── */
    .testimonial-band {
      background: var(--charcoal);
      padding: 5rem 2rem;
      position: relative; overflow: hidden;
    }
    .testimonial-band::before {
      content: '"';
      font-family: 'Cormorant Garamond', serif;
      font-size: 22rem; font-weight: 300;
      color: rgba(255,255,255,0.03);
      position: absolute; top: -4rem; left: 2rem;
      line-height: 1; pointer-events: none;
    }
    .testimonial-band-inner {
      max-width: 780px; margin: 0 auto;
      text-align: center; position: relative;
    }
    .testimonial-band blockquote {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(1.4rem, 3vw, 2rem);
      font-weight: 300; font-style: italic;
      color: rgba(255,255,255,0.88); line-height: 1.6;
      margin-bottom: 2rem;
    }
    .testimonial-band-stars {
      display: flex; justify-content: center; gap: 4px; margin-bottom: 1.2rem;
    }
    .testimonial-band-author {
      display: flex; align-items: center; justify-content: center; gap: 12px;
    }
    .testimonial-band-author img {
      width: 44px; height: 44px; border-radius: 50%; object-fit: cover;
      border: 2px solid rgba(255,255,255,0.2);
    }
    .testimonial-band-author strong {
      display: block; font-size: 0.9rem; font-weight: 500; color: #fff;
    }
    .testimonial-band-author span { font-size: 0.78rem; color: rgba(255,255,255,0.5); }

    /* ── Stats band ── */
    .stats-band {
      background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, var(--primary-light) 100%);
      padding: 4rem 2rem; position: relative; overflow: hidden;
    }
    .stats-band::before {
      content: '';
      position: absolute; inset: 0; opacity: 0.04;
      background-image: repeating-linear-gradient(
        45deg, transparent, transparent 12px,
        rgba(255,255,255,1) 12px, rgba(255,255,255,1) 13px
      );
    }
    .stats-inner {
      max-width: 1000px; margin: 0 auto;
      display: grid; grid-template-columns: repeat(4, 1fr);
      position: relative;
    }
    @media (max-width: 640px) { .stats-inner { grid-template-columns: repeat(2, 1fr); } }
    .stat-cell {
      text-align: center; padding: 1.5rem 1rem;
      border-right: 1px solid rgba(255,255,255,0.18);
    }
    .stat-cell:last-child { border-right: none; }
    .stat-cell h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 3rem; font-weight: 300;
      color: var(--gold-light); line-height: 1; margin-bottom: 0.4rem;
    }
    .stat-cell p { font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.6); }

    /* ── Partner strip ── */
    .pkg-partner-strip {
      padding: 2rem 2rem;
      background: var(--cream);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .pkg-partner-inner {
      max-width: 1100px; margin: 0 auto;
      display: flex; align-items: center;
      justify-content: center; gap: 3rem; flex-wrap: wrap;
    }
    .pkg-partner-label { font-size: 0.7rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
    .pkg-partner-logos { display: flex; gap: 2.5rem; align-items: center; flex-wrap: wrap; justify-content: center; }
    .pkg-partner-logo {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1rem; font-weight: 600; letter-spacing: 0.12em;
      color: #aaa; text-transform: uppercase; white-space: nowrap;
    }

    /* ── CTA ── */
    .pkg-cta {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, #2d8a62 100%);
      padding: 7rem 2rem; text-align: center;
    }
    .pkg-cta-pattern {
      position: absolute; inset: 0; opacity: 0.04;
      background-image: repeating-linear-gradient(
        45deg, transparent, transparent 12px,
        rgba(255,255,255,1) 12px, rgba(255,255,255,1) 13px
      );
    }
    .pkg-cta h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;
      color: #fff; margin-bottom: 1rem; position: relative;
    }
    .pkg-cta h2 em { font-style: italic; color: var(--gold-light); }
    .pkg-cta p { color: rgba(255,255,255,0.72); font-weight: 300; font-size: 1rem; margin-bottom: 2.5rem; position: relative; }
    .pkg-cta-cards {
      display: flex; justify-content: center; gap: 1rem;
      margin-bottom: 2.5rem; flex-wrap: wrap; position: relative;
    }
    .pkg-cta-chip {
      display: flex; align-items: center; gap: 7px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.18);
      border-radius: 40px; padding: 8px 18px;
      font-size: 0.82rem; color: rgba(255,255,255,0.88);
    }
    .pkg-cta-chip svg { color: var(--gold-light); }
  `}</style>
);

/* ─── Package data ─── */
const packages = [
  {
    id: 1,
    title: "Bali Private Luxury",
    titleEm: "Escape",
    tag: "Most Popular",
    location: "Bali, Indonesia",
    duration: "7 Days / 6 Nights",
    price: "$2,450",
    rating: "4.9",
    reviews: 128,
    description:
      "Immerse yourself in the ultimate Bali retreat — curated villa stays, private temple ceremonies, sunrise treks through terraced rice paddies, and bespoke spa rituals crafted for total renewal.",
    includes: [
      "Private pool villa accommodation",
      "Daily gourmet breakfast",
      "Private airport transfers",
      "Guided temple & cultural tours",
      "Sunset boat cruise",
      "In-villa spa treatment",
    ],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    title: "Swiss Alps Signature",
    titleEm: "Experience",
    tag: "Premium",
    location: "Switzerland",
    duration: "5 Days / 4 Nights",
    price: "$3,200",
    rating: "4.8",
    reviews: 94,
    description:
      "A masterfully designed alpine journey combining first-class rail travel, luxury mountain chalets, private ski instruction, and fine Swiss dining against a backdrop of legendary snow-capped peaks.",
    includes: [
      "Boutique chalet accommodation",
      "Swiss First Class rail passes",
      "Private ski or hiking guide",
      "Fondue & alpine cuisine dinners",
      "Airport limousine transfers",
      "Scenic Jungfraujoch excursion",
    ],
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Santorini Honeymoon",
    titleEm: "Collection",
    tag: "Couples",
    location: "Santorini, Greece",
    duration: "6 Days / 5 Nights",
    price: "$2,800",
    rating: "4.9",
    reviews: 156,
    description:
      "The quintessential romantic escape — cliffside infinity suites, private caldera sailing at sunset, exclusive wine-tasting among ancient vineyards, and candlelit dinners carved into the volcanic rock.",
    includes: [
      "Cliffside suite with caldera view",
      "Private catamaran sunset sail",
      "Wine tasting & vineyard tour",
      "Candlelit private dinner",
      "Couples' volcanic mud spa",
      "Airport helicopter transfer",
    ],
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=80",
  },
];

const inclusions = [
  { icon: <Plane size={18} />,   title: "Flights & Transfers",   desc: "Business class upgrades and private airport transfers throughout." },
  { icon: <Coffee size={18} />,  title: "Dining Experiences",     desc: "Curated meals from local gems to Michelin-starred tables." },
  { icon: <Compass size={18} />, title: "Guided Excursions",      desc: "Expert local guides with intimate, exclusive-access experiences." },
  { icon: <Shield size={18} />,  title: "Full Travel Insurance",  desc: "Comprehensive coverage for every person, every destination." },
];

/* ══════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════ */
const Packages = () => {
  const [liked, setLiked] = useState({});
  const toggleLike = (id) => setLiked(p => ({ ...p, [id]: !p[id] }));

  return (
    <main className="pkg-page pt-20">
      <GlobalStyles />

      {/* ──────────── HERO ──────────── */}
      <section className="pkg-hero">
        <div className="pkg-hero-bg" />
        <div className="pkg-hero-grain" />
        <div className="pkg-hero-content">
          <div className="pkg-hero-eyebrow fu-1"><span />Signature Collection · 2025<span /></div>
          <h1 className="fu-2">
            Journeys Crafted for<br /><em>Those Who Seek More</em>
          </h1>
          <p className="fu-3">
            Bespoke travel packages combining world-class accommodations, curated
            excursions, and seamless service — designed for the discerning traveler.
          </p>
          <div className="pkg-hero-btns fu-4">
            <button className="btn-gold">Explore Collection <ArrowRight size={15} /></button>
            <button className="btn-ghost">Speak to a Specialist</button>
          </div>
        </div>
        <div className="pkg-hero-badges fu-4">
          {[
            { icon: <Award size={13} />,  label: "Luxury Certified" },
            { icon: <Users size={13} />,  label: "10K+ Happy Travelers" },
            { icon: <Globe size={13} />,  label: "50+ Destinations" },
          ].map((b, i) => (
            <div className="hero-badge-pill" key={i}>{b.icon}{b.label}</div>
          ))}
        </div>
      </section>

      {/* ──────────── PARTNER STRIP ──────────── */}
      <div className="pkg-partner-strip">
        <div className="pkg-partner-inner">
          <div className="pkg-partner-label">Trusted Partners</div>
          <div className="pkg-partner-logos">
            {["Marriott","Four Seasons","Virtuoso","ATAS","IATA","Abercrombie & Kent"].map(p => (
              <div className="pkg-partner-logo" key={p}>{p}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ──────────── INTRO ──────────── */}
      <div className="intro-strip">
        <div className="intro-inner">
          <div className="pkg-eyebrow"><span />Our Promise</div>
          <h2>Curated Experiences.<br /><em>Exceptional Standards.</em></h2>
          <div className="intro-divider" />
          <p>
            Each package is a living itinerary — thoughtfully built around you, refined
            over years of expertise, and delivered with the kind of service that turns
            a trip into a story you'll tell for decades.
          </p>
        </div>
      </div>

      {/* ──────────── ALL INCLUSIONS ──────────── */}
      <section className="pkg-section">
        <div className="pkg-container">
          <div className="pkg-section-header">
            <div className="pkg-eyebrow"><span />Every Package Includes</div>
            <h2>Built-in Excellence</h2>
            <p>Every package ships with these premium inclusions as standard.</p>
          </div>
          <div className="inclusions-grid">
            {inclusions.map((inc, i) => (
              <div className="inclusion-cell" key={i}>
                <div className="inclusion-icon">{inc.icon}</div>
                <h4>{inc.title}</h4>
                <p>{inc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── PACKAGES LIST ──────────── */}
      <section className="pkg-section pkg-section-cream">
        <div className="pkg-container">
          <div className="pkg-section-header">
            <div className="pkg-eyebrow"><span />The Collection</div>
            <h2>Signature Packages</h2>
            <p>Handcrafted journeys for travelers who expect the extraordinary.</p>
          </div>

          {packages.map((pkg, index) => (
            <div className={`pkg-row ${index % 2 !== 0 ? "reverse" : ""}`} key={pkg.id}>

              {/* Image */}
              <div className="pkg-img-wrap">
                <img src={pkg.image} alt={pkg.title} loading="lazy" />
                <div className="pkg-img-overlay-badge">
                  <Star size={13} fill="var(--gold)" color="var(--gold)" />
                  {pkg.rating} · {pkg.reviews} reviews
                </div>
                <div className="pkg-tag">{pkg.tag}</div>
                <div className="pkg-img-accent" />
              </div>

              {/* Content */}
              <div className="pkg-content">
                <div className="pkg-meta">
                  <span className="pkg-meta-item"><MapPin size={13} />{pkg.location}</span>
                  <span className="pkg-meta-item"><Clock size={13} />{pkg.duration}</span>
                  <span className="pkg-meta-stars">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={12} fill="var(--gold)" color="var(--gold)" />
                    ))}
                    <span style={{ marginLeft: 4, color: "var(--muted)", fontWeight: 300 }}>
                      {pkg.rating}
                    </span>
                  </span>
                </div>

                <h3>{pkg.title} <em>{pkg.titleEm}</em></h3>
                <div className="pkg-divider" />
                <p>{pkg.description}</p>

                <ul className="pkg-includes">
                  {pkg.includes.map((item, j) => (
                    <li key={j}>
                      <Check size={13} style={{ color: "var(--primary)", flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="pkg-footer">
                  <div className="pkg-price">
                    <small>Starting from</small>
                    <strong>{pkg.price} <sub>/ person</sub></strong>
                  </div>
                  <div className="pkg-btns">
                    <button
                      onClick={() => toggleLike(pkg.id)}
                      style={{
                        width: 40, height: 40, borderRadius: "50%",
                        border: "1px solid var(--border)", background: "#fff",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        cursor: "pointer", flexShrink: 0,
                        color: liked[pkg.id] ? "#e05252" : "var(--muted)"
                      }}
                      aria-label="Save"
                    >
                      <Heart size={15} fill={liked[pkg.id] ? "#e05252" : "none"} color={liked[pkg.id] ? "#e05252" : "var(--muted)"} />
                    </button>
                    <button className="btn-outline-sm">View Details</button>
                    <button className="btn-primary-sm">
                      Request Proposal <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ──────────── TESTIMONIAL BAND ──────────── */}
      <div className="testimonial-band">
        <div className="testimonial-band-inner">
          <div className="testimonial-band-stars">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--gold)" color="var(--gold)" />)}
          </div>
          <blockquote>
            "The Santorini Honeymoon package exceeded every expectation.
            From the helicopter arrival to the private caldera dinner — every single
            detail was crafted with genuine care and extraordinary taste."
          </blockquote>
          <div className="testimonial-band-author">
            <img src="https://i.pravatar.cc/80?img=47" alt="Reviewer" />
            <div>
              <strong>Priya & Arjun S.</strong>
              <span>Santorini Honeymoon Collection · 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* ──────────── STATS BAND ──────────── */}
      <div className="stats-band">
        <div className="stats-inner">
          {[
            { num: "500+", label: "Packages Completed" },
            { num: "50+",  label: "Global Destinations" },
            { num: "98%",  label: "Client Satisfaction" },
            { num: "10+",  label: "Years of Excellence" },
          ].map((s, i) => (
            <div className="stat-cell" key={i}>
              <h3>{s.num}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ──────────── CTA ──────────── */}
      <section className="pkg-cta">
        <div className="pkg-cta-pattern" />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
          <h2>Let's Design Your <em>Next Journey</em></h2>
          <p>
            Speak with our travel specialists to craft a personalized itinerary
            tailored exclusively to you — no templates, no shortcuts.
          </p>
          <div className="pkg-cta-cards">
            {[
              { icon: <Phone   size={14} />, label: "Response within 24hrs" },
              { icon: <Heart   size={14} />, label: "Entirely bespoke" },
              { icon: <Shield  size={14} />, label: "100% secure booking" },
            ].map((c, i) => (
              <div className="pkg-cta-chip" key={i}>{c.icon}{c.label}</div>
            ))}
          </div>
          <button className="btn-gold" style={{ fontSize: "0.95rem", padding: "15px 38px" }}>
            Start Planning <ArrowRight size={16} />
          </button>
        </div>
      </section>

    </main>
  );
};

export default Packages;