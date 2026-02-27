import React, { useState } from "react";
import Section from "../components/ui/Section";
import {
  MapPin, Star, Globe, ShieldCheck, Headphones,
  ArrowRight, Search, Filter, Heart, Clock, Users,
  ChevronRight, Compass, Award
} from "lucide-react";

/* ─────────────────────────────────────────────
   Global styles — same design language as About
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

    .dest-page * { box-sizing: border-box; margin: 0; padding: 0; }
    .dest-page {
      font-family: 'DM Sans', sans-serif;
      color: var(--charcoal);
      background: #fff;
    }
    .dest-page .serif { font-family: 'Cormorant Garamond', Georgia, serif; }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    .fu-1 { animation: fadeUp 0.8s 0.1s ease both; }
    .fu-2 { animation: fadeUp 0.8s 0.25s ease both; }
    .fu-3 { animation: fadeUp 0.8s 0.4s ease both; }
    .fu-4 { animation: fadeUp 0.8s 0.55s ease both; }

    /* ── Hero ── */
    .d-hero {
      position: relative;
      height: 78vh;
      min-height: 520px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      overflow: hidden;
    }
    .d-hero-bg {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(160deg, rgba(15,69,48,0.78) 0%, rgba(15,69,48,0.42) 55%, rgba(0,0,0,0.38) 100%),
        url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80')
        center/cover no-repeat;
    }
    .d-hero-grain {
      position: absolute;
      inset: 0;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-size: 128px;
    }
    .d-hero-content {
      position: relative;
      z-index: 2;
      max-width: 780px;
      padding: 0 2rem;
    }
    .d-hero-eyebrow {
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
    .d-hero-eyebrow span { width: 28px; height: 1px; background: var(--gold-light); display: block; }
    .d-hero h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.8rem, 6.5vw, 5.2rem);
      font-weight: 300;
      color: #fff;
      line-height: 1.1;
      margin-bottom: 1.4rem;
    }
    .d-hero h1 em { font-style: italic; color: var(--gold-light); }
    .d-hero p {
      font-size: 1.05rem;
      font-weight: 300;
      color: rgba(255,255,255,0.82);
      line-height: 1.8;
      margin-bottom: 0;
    }

    /* Scroll hint */
    .d-scroll-hint {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      color: rgba(255,255,255,0.45);
      font-size: 0.68rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }
    @keyframes scrollBounce {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(6px); }
    }
    .d-scroll-hint::after {
      content: '';
      display: block;
      width: 1px;
      height: 38px;
      background: rgba(255,255,255,0.28);
      animation: scrollBounce 1.8s ease-in-out infinite;
    }

    /* ── Search bar ── */
    .search-bar-wrap {
      max-width: 1000px;
      margin: -42px auto 0;
      position: relative;
      z-index: 20;
      padding: 0 1.5rem;
    }
    .search-bar {
      background: #fff;
      border-radius: 6px;
      box-shadow: 0 16px 56px rgba(0,0,0,0.14);
      padding: 1.5rem 1.75rem;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr auto;
      gap: 1rem;
      align-items: center;
    }
    @media (max-width: 768px) {
      .search-bar { grid-template-columns: 1fr 1fr; }
      .search-bar button { grid-column: span 2; }
    }
    @media (max-width: 480px) {
      .search-bar { grid-template-columns: 1fr; }
      .search-bar button { grid-column: span 1; }
    }
    .search-field {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .search-field label {
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .search-field input,
    .search-field select {
      border: none;
      border-bottom: 1px solid var(--border);
      padding: 6px 0;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.92rem;
      color: var(--charcoal);
      background: transparent;
      outline: none;
      transition: border-color 0.2s;
    }
    .search-field input:focus,
    .search-field select:focus { border-bottom-color: var(--primary); }
    .search-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--primary);
      color: #fff;
      border: none;
      border-radius: 4px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.88rem;
      font-weight: 500;
      letter-spacing: 0.06em;
      padding: 14px 24px;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.2s, transform 0.15s;
    }
    .search-btn:hover { background: var(--primary-dark); transform: translateY(-1px); }

    /* ── Filter strip ── */
    .filter-strip {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      margin-bottom: 2.5rem;
    }
    .filter-label {
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      display: flex;
      align-items: center;
      gap: 5px;
      margin-right: 0.5rem;
    }
    .filter-btn {
      padding: 7px 18px;
      border-radius: 20px;
      font-size: 0.82rem;
      font-family: 'DM Sans', sans-serif;
      cursor: pointer;
      border: 1px solid var(--border);
      background: #fff;
      color: var(--muted);
      transition: all 0.18s;
    }
    .filter-btn:hover { border-color: var(--primary); color: var(--primary); }
    .filter-btn.active {
      background: var(--primary);
      color: #fff;
      border-color: var(--primary);
    }

    /* ── Destination cards ── */
    .dest-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.75rem;
    }
    @media (max-width: 960px) { .dest-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 580px) { .dest-grid { grid-template-columns: 1fr; } }

    .dest-card {
      border-radius: 6px;
      overflow: hidden;
      background: #fff;
      border: 1px solid var(--border);
      transition: box-shadow 0.25s, transform 0.25s;
      position: relative;
    }
    .dest-card:hover { box-shadow: 0 16px 48px rgba(0,0,0,0.10); transform: translateY(-5px); }

    .dest-card-img {
      height: 230px;
      overflow: hidden;
      position: relative;
    }
    .dest-card-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
      display: block;
    }
    .dest-card:hover .dest-card-img img { transform: scale(1.06); }

    .dest-card-badge {
      position: absolute;
      top: 14px;
      left: 14px;
      background: rgba(255,255,255,0.94);
      backdrop-filter: blur(6px);
      border-radius: 20px;
      padding: 5px 12px;
      font-size: 0.78rem;
      font-weight: 500;
      color: var(--charcoal);
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .dest-card-badge svg { color: var(--gold); }

    .dest-card-wishlist {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: rgba(255,255,255,0.9);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;
    }
    .dest-card-wishlist:hover { background: #fff; }
    .dest-card-wishlist svg { color: var(--muted); transition: color 0.2s; }
    .dest-card-wishlist:hover svg { color: #e05252; }
    .dest-card-wishlist.liked svg { color: #e05252; fill: #e05252; }

    .dest-card-tag {
      position: absolute;
      bottom: 14px;
      right: 14px;
      background: var(--gold);
      color: var(--primary-dark);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 4px 10px;
      border-radius: 2px;
    }

    .dest-card-body { padding: 1.4rem 1.5rem 1.6rem; }

    .dest-card-meta {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      color: var(--muted);
      margin-bottom: 0.5rem;
    }
    .dest-card-meta svg { color: var(--primary); }

    .dest-card-body h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.55rem;
      font-weight: 500;
      color: var(--charcoal);
      line-height: 1.2;
      margin-bottom: 0.6rem;
    }
    .dest-card-body p {
      font-size: 0.88rem;
      font-weight: 300;
      color: var(--muted);
      line-height: 1.75;
      margin-bottom: 1.2rem;
    }

    .dest-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid var(--border);
      padding-top: 1rem;
    }
    .dest-card-price { display: flex; flex-direction: column; }
    .dest-card-price small {
      font-size: 0.7rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .dest-card-price strong {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.65rem;
      font-weight: 500;
      color: var(--primary);
      line-height: 1.1;
    }
    .dest-card-price strong sub {
      font-size: 0.75rem;
      font-family: 'DM Sans', sans-serif;
      font-weight: 400;
      color: var(--muted);
      vertical-align: baseline;
    }
    .view-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--primary);
      color: #fff;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.82rem;
      font-weight: 500;
      letter-spacing: 0.05em;
      padding: 10px 18px;
      border: none;
      border-radius: 3px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .view-btn:hover { background: var(--primary-dark); }

    /* ── Featured card (first card wider) ── */
    .dest-card.featured { grid-column: span 2; }
    @media (max-width: 960px) { .dest-card.featured { grid-column: span 1; } }
    .dest-card.featured .dest-card-img { height: 300px; }

    /* ── Section helpers ── */
    .d-section { padding: 5.5rem 2rem; }
    .d-section-cream { background: var(--cream); }
    .d-container { max-width: 1140px; margin: 0 auto; }
    .section-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--primary);
      margin-bottom: 0.8rem;
    }
    .section-eyebrow span { width: 22px; height: 1px; background: var(--primary); display: block; }
    .section-header { text-align: center; margin-bottom: 3.5rem; }
    .section-header h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 400;
      color: var(--charcoal);
      margin-bottom: 0.6rem;
    }
    .section-header p { font-size: 0.95rem; font-weight: 300; color: var(--muted); }

    /* ── Why us ── */
    .why-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    @media (max-width: 640px) { .why-grid { grid-template-columns: 1fr; } }
    .why-card {
      border: 1px solid var(--border);
      border-radius: 4px;
      padding: 2.2rem 1.75rem;
      text-align: center;
      transition: box-shadow 0.25s, transform 0.25s;
    }
    .why-card:hover { box-shadow: 0 10px 36px rgba(0,0,0,0.07); transform: translateY(-4px); }
    .why-icon {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: rgba(26,107,74,0.08);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.2rem;
    }
    .why-card h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--charcoal);
      margin-bottom: 0.5rem;
    }
    .why-card p { font-size: 0.88rem; font-weight: 300; color: var(--muted); line-height: 1.75; }

    /* ── Stats band ── */
    .stats-band {
      background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, var(--primary-light) 100%);
      padding: 4.5rem 2rem;
      position: relative;
      overflow: hidden;
    }
    .stats-band::before {
      content: '';
      position: absolute;
      inset: 0;
      opacity: 0.04;
      background-image: repeating-linear-gradient(
        45deg, transparent, transparent 12px,
        rgba(255,255,255,1) 12px, rgba(255,255,255,1) 13px
      );
    }
    .stats-inner {
      max-width: 1000px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0;
      position: relative;
    }
    @media (max-width: 640px) { .stats-inner { grid-template-columns: repeat(2, 1fr); } }
    .stat-cell {
      text-align: center;
      padding: 1.5rem 1rem;
      border-right: 1px solid rgba(255,255,255,0.18);
    }
    .stat-cell:last-child { border-right: none; }
    @media (max-width: 640px) {
      .stat-cell:nth-child(2) { border-right: none; }
      .stat-cell:nth-child(3) { border-right: 1px solid rgba(255,255,255,0.18); border-top: 1px solid rgba(255,255,255,0.18); }
      .stat-cell:nth-child(4) { border-right: none; border-top: 1px solid rgba(255,255,255,0.18); }
    }
    .stat-cell h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 3rem;
      font-weight: 300;
      color: var(--gold-light);
      line-height: 1;
      margin-bottom: 0.4rem;
    }
    .stat-cell p { font-size: 0.78rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); }

    /* ── Experiences row (new section) ── */
    .exp-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1px;
      background: var(--border);
      border: 1px solid var(--border);
      border-radius: 6px;
      overflow: hidden;
    }
    @media (max-width: 768px) { .exp-row { grid-template-columns: repeat(2, 1fr); } }
    .exp-cell {
      background: #fff;
      padding: 2rem 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
      transition: background 0.2s;
      cursor: pointer;
    }
    .exp-cell:hover { background: var(--cream); }
    .exp-cell-icon {
      width: 44px;
      height: 44px;
      border: 1px solid var(--border);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
    }
    .exp-cell h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--charcoal);
    }
    .exp-cell p { font-size: 0.82rem; font-weight: 300; color: var(--muted); line-height: 1.65; }
    .exp-cell a {
      font-size: 0.78rem;
      color: var(--primary);
      letter-spacing: 0.05em;
      display: flex;
      align-items: center;
      gap: 4px;
      text-decoration: none;
      margin-top: auto;
    }
    .exp-cell a:hover { text-decoration: underline; }

    /* ── CTA ── */
    .d-cta {
      position: relative;
      overflow: hidden;
      background:
        linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, #2d8a62 100%);
      padding: 7rem 2rem;
      text-align: center;
    }
    .d-cta-pattern {
      position: absolute;
      inset: 0;
      opacity: 0.04;
      background-image: repeating-linear-gradient(
        45deg, transparent, transparent 12px,
        rgba(255,255,255,1) 12px, rgba(255,255,255,1) 13px
      );
    }
    .d-cta h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.4rem, 5vw, 3.8rem);
      font-weight: 300;
      color: #fff;
      margin-bottom: 1rem;
      position: relative;
    }
    .d-cta h2 em { font-style: italic; color: var(--gold-light); }
    .d-cta p { color: rgba(255,255,255,0.72); font-weight: 300; font-size: 1rem; margin-bottom: 2.5rem; position: relative; }
    .cta-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--gold);
      color: var(--primary-dark);
      font-family: 'DM Sans', sans-serif;
      font-size: 0.92rem;
      font-weight: 500;
      letter-spacing: 0.05em;
      padding: 15px 36px;
      border-radius: 3px;
      border: none;
      cursor: pointer;
      transition: background 0.2s, transform 0.15s;
      position: relative;
    }
    .cta-btn-primary:hover { background: var(--gold-light); transform: translateY(-2px); }

    /* partner strip */
    .d-partner-strip {
      padding: 2rem 2rem;
      background: var(--cream);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .d-partner-inner {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3rem;
      flex-wrap: wrap;
    }
    .d-partner-label { font-size: 0.7rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
    .d-partner-logos { display: flex; gap: 2.5rem; align-items: center; flex-wrap: wrap; justify-content: center; }
    .d-partner-logo {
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

/* ─── Data ─── */
const destinations = [
  {
    name: "Bali, Indonesia",
    title: "Tropical Paradise",
    price: "$1,200",
    priceNote: "per person",
    rating: "4.9",
    tag: "Most Popular",
    description: "Pristine beaches, ancient temples, lush rice terraces, and vibrant island culture await.",
    duration: "7 nights",
    guests: "Up to 8",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    name: "Swiss Alps, Switzerland",
    title: "Alpine Adventure",
    price: "$2,300",
    priceNote: "per person",
    rating: "4.8",
    tag: "Premium",
    description: "Snow-capped peaks, luxury ski resorts, and legendary scenic rail journeys.",
    duration: "5 nights",
    guests: "Up to 6",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Rome, Italy",
    title: "Historical Journey",
    price: "$1,500",
    priceNote: "per person",
    rating: "4.7",
    tag: "Cultural",
    description: "Ancient ruins, Renaissance masterpieces, and world-famous cuisine in the Eternal City.",
    duration: "6 nights",
    guests: "Up to 10",
    image: "https://images.unsplash.com/photo-1526483360412-f4dbaf036963?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Santorini, Greece",
    title: "Romantic Escape",
    price: "$1,900",
    priceNote: "per person",
    rating: "4.9",
    tag: "Couples",
    description: "White-washed villages, breathtaking caldera sunsets, and cliffside luxury stays.",
    duration: "5 nights",
    guests: "Up to 4",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Kathmandu, Nepal",
    title: "Cultural Heritage",
    price: "$900",
    priceNote: "per person",
    rating: "4.6",
    tag: "Adventure",
    description: "UNESCO heritage sites, Himalayan vistas, and authentic mountain traditions.",
    duration: "8 nights",
    guests: "Up to 12",
    image: "https://images.unsplash.com/photo-1544739313-6fadf14c6b5b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Cancún, Mexico",
    title: "Beach Escape",
    price: "$1,400",
    priceNote: "per person",
    rating: "4.8",
    tag: "Relaxation",
    description: "Crystal-clear Caribbean waters, vibrant coastal culture, and all-inclusive resorts.",
    duration: "6 nights",
    guests: "Up to 8",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80",
  },
];

const filters = ["All", "Adventure", "Luxury", "Romantic", "Cultural", "Beach"];

const experiences = [
  { icon: <Compass size={18} />, title: "Adventure Treks", desc: "Guided expeditions through untamed landscapes with expert naturalists." },
  { icon: <Award  size={18} />, title: "Luxury Escapes", desc: "Five-star retreats with bespoke amenities and private concierge." },
  { icon: <Heart  size={18} />, title: "Honeymoons",     desc: "Meticulously crafted romantic escapes for two." },
  { icon: <Globe  size={18} />, title: "Cultural Tours",  desc: "Immersive itineraries that reveal local heritage and traditions." },
];

/* ══════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════ */
const Destinations = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [liked, setLiked] = useState({});

  const toggleLike = (i) => setLiked(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <main className="dest-page pt-20">
      <GlobalStyles />

      {/* ──────────── HERO ──────────── */}
      <section className="d-hero">
        <div className="d-hero-bg" />
        <div className="d-hero-grain" />
        <div className="d-hero-content">
          <div className="d-hero-eyebrow fu-1"><span />50+ Destinations · Worldwide<span /></div>
          <h1 className="fu-2">Discover Your Next<br /><em>Extraordinary</em> Journey</h1>
          <p className="fu-3">Luxury travel experiences across six continents, crafted with precision and passion.</p>
        </div>
        <div className="d-scroll-hint">Explore</div>
      </section>

      {/* ──────────── SEARCH BAR ──────────── */}
      <div className="search-bar-wrap">
        <div className="search-bar">
          <div className="search-field">
            <label>Destination</label>
            <input type="text" placeholder="Where to?" />
          </div>
          <div className="search-field">
            <label>Travel Date</label>
            <input type="date" />
          </div>
          <div className="search-field">
            <label>Experience Type</label>
            <select>
              <option value="">All Experiences</option>
              <option>Adventure</option>
              <option>Luxury</option>
              <option>Romantic</option>
              <option>Cultural</option>
            </select>
          </div>
          <button className="search-btn">
            <Search size={16} /> Search
          </button>
        </div>
      </div>

      {/* ──────────── PARTNER STRIP ──────────── */}
      <div className="d-partner-strip" style={{ marginTop: "3rem" }}>
        <div className="d-partner-inner">
          <div className="d-partner-label">Trusted Partners</div>
          <div className="d-partner-logos">
            {["Marriott","Four Seasons","Virtuoso","ATAS","IATA","Abercrombie & Kent"].map(p => (
              <div className="d-partner-logo" key={p}>{p}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ──────────── DESTINATIONS GRID ──────────── */}
      <section className="d-section d-section-cream">
        <div className="d-container">
          <div className="section-header">
            <div className="section-eyebrow"><span />Curated Collection</div>
            <h2>Popular Destinations</h2>
            <p>Explore our most-booked travel experiences worldwide.</p>
          </div>

          {/* Filter strip */}
          <div className="filter-strip">
            <span className="filter-label"><Filter size={13} />Filter</span>
            {filters.map(f => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >{f}</button>
            ))}
          </div>

          {/* Cards */}
          <div className="dest-grid">
            {destinations.map((d, i) => (
              <div className={`dest-card ${i === 0 ? "featured" : ""}`} key={i}>
                <div className="dest-card-img">
                  <img src={d.image} alt={d.name} loading="lazy" />
                  <div className="dest-card-badge">
                    <Star size={12} fill="var(--gold)" color="var(--gold)" />
                    {d.rating}
                  </div>
                  <button
                    className={`dest-card-wishlist ${liked[i] ? "liked" : ""}`}
                    onClick={() => toggleLike(i)}
                    aria-label="Wishlist"
                  >
                    <Heart size={15} fill={liked[i] ? "#e05252" : "none"} color={liked[i] ? "#e05252" : "var(--muted)"} />
                  </button>
                  <div className="dest-card-tag">{d.tag}</div>
                </div>
                <div className="dest-card-body">
                  <div className="dest-card-meta">
                    <MapPin size={12} />
                    {d.name}
                    <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4 }}>
                      <Clock size={11} />{d.duration}
                    </span>
                  </div>
                  <h3>{d.title}</h3>
                  <p>{d.description}</p>
                  <div className="dest-card-footer">
                    <div className="dest-card-price">
                      <small>From</small>
                      <strong>{d.price} <sub>/ person</sub></strong>
                    </div>
                    <button className="view-btn">
                      View Details <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load more */}
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <button
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                border: "1px solid var(--primary)", color: "var(--primary)",
                background: "transparent", padding: "12px 32px",
                borderRadius: "3px", fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.88rem", letterSpacing: "0.06em",
                cursor: "pointer", transition: "all 0.2s"
              }}
              onMouseEnter={e => { e.target.style.background = "var(--primary)"; e.target.style.color = "#fff"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--primary)"; }}
            >
              Load More Destinations <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ──────────── EXPERIENCE TYPES ──────────── */}
      <section className="d-section">
        <div className="d-container">
          <div className="section-header">
            <div className="section-eyebrow"><span />How We Travel</div>
            <h2>Experience Categories</h2>
            <p>Every journey styled to match your vision and travel personality.</p>
          </div>
          <div className="exp-row">
            {experiences.map((e, i) => (
              <div className="exp-cell" key={i}>
                <div className="exp-cell-icon">{e.icon}</div>
                <h4>{e.title}</h4>
                <p>{e.desc}</p>
                <a href="#">Explore <ChevronRight size={12} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── WHY CHOOSE US ──────────── */}
      <section className="d-section d-section-cream">
        <div className="d-container">
          <div className="section-header">
            <div className="section-eyebrow"><span />Why Us</div>
            <h2>The Travel Company Difference</h2>
            <p>What makes us the trusted choice of 10,000+ discerning travelers.</p>
          </div>
          <div className="why-grid">
            {[
              { icon: <Globe size={22} color="var(--primary)" />, title: "Global Expertise", body: "Handpicked destinations across 50+ countries with deeply vetted local partners on the ground." },
              { icon: <ShieldCheck size={22} color="var(--primary)" />, title: "Secure Booking", body: "End-to-end encrypted payments, guaranteed reservations, and full financial protection." },
              { icon: <Headphones size={22} color="var(--primary)" />, title: "24/7 Support", body: "Your dedicated travel consultant is always reachable — before, during, and after your trip." },
            ].map((w, i) => (
              <div className="why-card" key={i}>
                <div className="why-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── STATS BAND ──────────── */}
      <div className="stats-band">
        <div className="stats-inner">
          {[
            { num: "120+", label: "Destinations" },
            { num: "10K+", label: "Happy Travelers" },
            { num: "15+",  label: "Years Experience" },
            { num: "4.9",  label: "Average Rating" },
          ].map((s, i) => (
            <div className="stat-cell" key={i}>
              <h3>{s.num}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ──────────── CTA ──────────── */}
      <section className="d-cta">
        <div className="d-cta-pattern" />
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
          <h2>Let's Plan Your <em>Dream</em> Vacation</h2>
          <p>Our travel specialists are ready to design your perfect getaway — entirely around you.</p>
          <button className="cta-btn-primary">
            Contact Our Experts <ArrowRight size={16} />
          </button>
        </div>
      </section>

    </main>
  );
};

export default Destinations;