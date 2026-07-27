import React from "react";
import { Link } from "react-router-dom";
import "./ServicePages.css";
import { IconLightning, IconWrench, IconClipboard, IconShield } from "../data/icons";
import repairsImg from "../assets/images/service/repair.jpg";

const benefits = [
  {
    icon: <IconLightning size={24} />,
    title: "Professional Installation",
    text: "Professional Installation",
  },
  {
    icon: <IconWrench size={24} />,
    title: "Secure & Durable",
    text: "Secure & Durable",
  },
  {
    icon: <IconClipboard size={24} />,
    title: "Residential & Commercial Projects",
    text: "Residential & Commercial Projects",
  },
  {
    icon: <IconShield size={24} />,
    title: "Complete Door Solutions",
    text: "Complete Door Solutions",
  },
];

const repairServices = [
  "Garage door spring repair",
  "Garage door opener repair",
  "Cable and roller replacement",
  "Overhead door repair",
  "Off-track garage door repair",
];

const faqs = [
  { q: "What types of garage doors do you repair?", a: "We repair all types of residential and commercial garage doors, including insulated, overhead, roll-up, and custom systems." },
  { q: "Do you offer same-day garage door repair in Atlanta?", a: "Yes, we provide same-day and emergency repair services for urgent garage door issues." },
  { q: "How long does garage door repair take?", a: "Most repairs can be completed within a few hours, depending on the issue and required parts." },
  { q: "Do you provide maintenance services?", a: "Yes, we offer routine maintenance services to keep your garage door working smoothly and prevent future problems." },
  { q: "Are your repairs durable and long-lasting?", a: "Yes, we use high-quality parts and professional techniques to ensure reliable and long-lasting repair results." },
];

export default function ServiceRepairs() {
  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div className="service-page">
      {/* ════════ HERO ════════ */}
      <section
        className="page-hero sv-hero"
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(10,26,60,.75) 50%,rgba(10,26,60,.55)), url(/images/hero-repairs.webp)`,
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
            Garage Door Repairs
          </div>
          <h1>Garage Door Repair Atlanta GA for Fast & Reliable Service</h1>
          <p className="page-hero-sub">
            Get expert garage door repair in Atlanta, GA, for residential and commercial properties. At Access Edge Garage Door, we provide rapid, affordable, and professional repair solutions to restore your garage door's safety and performance. Whether your door is stuck, noisy, or not working properly, our skilled specialists in garage door repair are ready to resolve the issue quickly and efficiently.
          </p>
          <div className="sv-hero-stats">
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">1000+</span>
              <span className="sv-hero-stat-label">Repairs Completed</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">4.9★</span>
              <span className="sv-hero-stat-label">Avg. Rating</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">Same-Day</span>
              <span className="sv-hero-stat-label">Service Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ SERVICES OVERVIEW ════════ */}
      <section className="section sv-services" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Our Services</span>
            <h2>Professional Garage Door Repair Services in Atlanta</h2>
          </div>
          <div className="sv-services-card">
            <div className="sv-services-grid">
              <div className="sv-services-image">
                <img src={repairsImg} alt="Professional garage door repair services" loading="lazy" />
              </div>
              <div className="sv-services-content">
                <p className="sv-services-intro">We offer comprehensive services for garage door repair in Atlanta, handling all types of issues with precision and care. From minor fixes to major repairs, our team ensures smooth and long-lasting results.</p>
                <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Our repair services include:</p>
                <ul className="sv-services-list">
                  {repairServices.map((s, i) => (
                    <li key={i}>
                      <span className="sv-svc-icon">{String(i + 1).padStart(2, "0")}</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="sv-services-footnote">All repairs are completed using high-quality parts to ensure durability, safety, and reliable performance.</p>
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

      {/* ════════ ALL SERVICES LINKS ════════ */}
      <section className="section sv-all-services" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">All Services</span>
            <h2>Our Complete Range of Services</h2>
          </div>
          <div className="sv-all-services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", maxWidth: "800px", margin: "0 auto" }}>
            <Link to="/new-garage-door-installation" className="btn btn--primary" style={{ textAlign: "center" }}>New Garage Door Installation</Link>
            <Link to="/spring-replacement" className="btn btn--primary" style={{ textAlign: "center" }}>Spring Replacement</Link>
            <Link to="/opener-repair-and-installation" className="btn btn--primary" style={{ textAlign: "center" }}>Opener Repair and Installation</Link>
            <Link to="/emergency-service" className="btn btn--primary" style={{ textAlign: "center" }}>Emergency Service</Link>
          </div>
          <p style={{ textAlign: "center", marginTop: "1.5rem", color: "var(--orange)", fontWeight: 600, fontSize: "0.8rem", letterSpacing: "1px", textTransform: "uppercase" }}>Reliable garage door opener installation</p>
          <div style={{ textAlign: "center", marginTop: "1rem" }}>
            <p style={{ fontWeight: 700, fontSize: "1.1rem" }}>Call us Now:</p>
            <a href="tel:4706664097" style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--orange)", textDecoration: "none" }}>4706664097</a>
          </div>
        </div>
      </section>

      {/* ════════ WHY CHOOSE ACCESS EDGE GARAGE DOOR ════════ */}
      <section className="section overview-section sv-overview" data-reveal="fade-up">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Why Choose Access Edge Garage Door</span>
            <h2>Reliable Garage Door Repair Solutions in Atlanta</h2>
          </div>
          <div className="overview-content">
            <p>At Access Edge Garage Door, we specialize in repairing garage doors in Atlanta, providing fast and dependable solutions for all types of issues. From broken springs and opener problems to off-track doors, our skilled technicians ensure your garage door operates safely and efficiently.</p>
            <p>Our focus is on delivering long-lasting repairs using high-quality components, helping you avoid future breakdowns and costly replacements.</p>
            <p>Access Edge Garage Door is a trusted company for garage door repairs in Atlanta, known for reliable and affordable services. Our experienced technicians handle both residential and commercial repairs using high-quality parts and proven techniques. With same-day service, transparent pricing, and a commitment to customer satisfaction, we ensure a hassle-free experience every time.</p>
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
          backgroundImage: `linear-gradient(rgba(10,20,40,.85), rgba(10,20,40,.85)), url(/images/cta-repairs.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="sv-cta-orb sv-cta-orb--1" />
        <div className="sv-cta-orb sv-cta-orb--2" />
        <div className="container">
          <h2>Need Fast Garage Door Repair?</h2>
          <p>Get fast and affordable garage door repair in Atlanta, GA, today. Call now or request your free estimate for same-day service.</p>
          <Link to="/contact" className="btn btn-orange">Get Your Free Quote →</Link>
        </div>
      </section>
    </div>
  );
}
