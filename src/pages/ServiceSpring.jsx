import React from "react";
import { Link } from "react-router-dom";
import "./ServicePages.css";
import { IconWrench, IconShield, IconStar, IconLightning } from "../data/icons";
import springImg from "../assets/images/service/spring.jpeg";

const benefits = [
  {
    icon: <IconWrench size={24} />,
    title: "Professional Installation",
    text: "Professional Installation",
  },
  {
    icon: <IconShield size={24} />,
    title: "Secure & Durable",
    text: "Secure & Durable",
  },
  {
    icon: <IconStar size={24} />,
    title: "Residential & Commercial Projects",
    text: "Residential & Commercial Projects",
  },
  {
    icon: <IconLightning size={24} />,
    title: "Complete Door Solutions",
    text: "Complete Door Solutions",
  },
];

const springServices = [
  "Broken garage door spring replacement",
  "Garage door torsion spring replacement",
  "Garage door extension spring replacement",
  "Spring adjustment and balancing",
];

const faqs = [
  { q: "What causes garage door springs to break?", a: "Garage door springs can break due to wear and tear, rust, or excessive tension from frequent use." },
  { q: "How long does spring replacement take?", a: "Most garage door springs are replaced within 1 to 2 hours." },
  { q: "How long does door installation take?", a: "Standard garage door installation typically takes 4 to 6 hours depending on the door type, size, and any custom requirements." },
  { q: "Do you provide repair and maintenance services?", a: "Absolutely. We offer repair, replacement, and regular maintenance for all door types." },
  { q: "Are your doors weatherproof and secure?", a: "Yes, our doors are designed for durability, weather resistance, and enhanced security." },
];

export default function ServiceSpring() {
  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div className="service-page">
      {/* ════════ HERO ════════ */}
      <section
        className="page-hero sv-hero"
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(10,26,60,.75) 50%,rgba(10,26,60,.55)), url(/images/hero-spring.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="sv-hero-orb sv-hero-orb--1" />
        <div className="sv-hero-orb sv-hero-orb--2" />
        <div className="sv-hero-orb sv-hero-orb--3" />
        <div className="sv-hero-grid" />
        <div className="container">
          <div className="sv-hero-badge">
            <span className="sv-hero-badge-dot" />
            Spring Replacement
          </div>
          <h1>Garage Door Spring Replacement Atlanta GA: Fast & Reliable Service</h1>
          <p className="page-hero-sub">
            Get expert garage door spring replacement in Atlanta, GA, for safe, smooth, and reliable operation. At Access Edge Garage Door, we provide fast and professional solutions for broken or worn-out garage door springs.
          </p>
          <div className="sv-hero-stats">
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">5000+</span>
              <span className="sv-hero-stat-label">Springs Replaced</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">4.9★</span>
              <span className="sv-hero-stat-label">Avg. Rating</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">1–2 Hour</span>
              <span className="sv-hero-stat-label">Typical Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ SERVICES OVERVIEW ════════ */}
      <section className="section sv-services" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Our Services</span>
            <h2>Professional Garage Door Spring Repair & Replacement Services</h2>
          </div>
          <div className="sv-services-card">
            <div className="sv-services-grid">
              <div className="sv-services-image">
                <img src={springImg} alt="Professional garage door spring replacement" loading="lazy" />
              </div>
              <div className="sv-services-content">
                <p className="sv-services-intro">We specialize in garage door spring service in Atlanta, offering complete solutions for all types of spring issues. Broken or damaged springs can affect your garage door's performance and safety, which is why we provide precise and secure replacement services.</p>
                <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Our services include:</p>
                <ul className="sv-services-list">
                  {springServices.map((s, i) => (
                    <li key={i}>
                      <span className="sv-svc-icon">{String(i + 1).padStart(2, "0")}</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="sv-services-footnote">We use high-quality components to ensure durability, smooth operation, and long-term performance.</p>
                <p className="sv-services-footnote" style={{ marginTop: 16 }}>In addition to installation, we offer repair, replacement, and customization services. Whether you need a modern entrance door, a heavy-duty industrial gate, or a stylish interior door, we deliver solutions that combine functionality with design — all backed by dependable after-sales support and maintenance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ FEATURES ════════ */}
      <section className="section sv-features" data-reveal="fade-up">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Features</span>
            <h2>Features Include</h2>
          </div>
          <div className="sv-features-grid">
            {benefits.map((b, i) => (
              <div key={i} className="sv-feature-card">
                <span className="sv-feature-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="sv-feature-icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ FAQS ════════ */}
      <section className="section sv-faq" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">FAQs</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`faq-item sv-faq-item${openFaq === i ? " sv-faq-item--open" : ""}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="faq-item-head sv-faq-item-head">
                  <span>{f.q}</span>
                  <span className="faq-toggle sv-faq-toggle">+</span>
                </div>
                <div className="faq-answer sv-faq-answer">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CTA ════════ */}
      <section
        className="cta-banner sv-cta"
        data-reveal="fade-up"
        style={{
          backgroundImage: `linear-gradient(rgba(10,20,40,.85), rgba(10,20,40,.85)), url(/images/cta-spring.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="sv-cta-orb sv-cta-orb--1" />
        <div className="sv-cta-orb sv-cta-orb--2" />
        <div className="container">
          <h2>Broken Spring? We Can Help</h2>
          <p>Get fast and affordable garage door spring replacement in Atlanta, GA, today. Call now or request your free estimate for same-day service.</p>
          <Link to="/contact" className="btn btn-orange">Get Your Free Quote →</Link>
        </div>
      </section>
    </div>
  );
}
