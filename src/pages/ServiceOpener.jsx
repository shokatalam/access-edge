import React from "react";
import { Link } from "react-router-dom";
import "./ServicePages.css";
import { IconTag, IconRemote, IconBattery, IconQuiet } from "../data/icons";
import openerImg from "../assets/images/service/opener repair.jpg";

const benefits = [
  {
    icon: <IconTag size={24} />,
    title: "Professional Installation",
    text: "Professional Installation",
  },
  {
    icon: <IconRemote size={24} />,
    title: "Secure & Durable",
    text: "Secure & Durable",
  },
  {
    icon: <IconBattery size={24} />,
    title: "Residential & Commercial Projects",
    text: "Residential & Commercial Projects",
  },
  {
    icon: <IconQuiet size={24} />,
    title: "Complete Door Solutions",
    text: "Complete Door Solutions",
  },
];

const openerServices = [
  "Garage door opener repair",
  "Garage door opener installation Atlanta",
  "Garage door opener replacement",
  "Automatic garage door opener repair",
  "Remote and keypad programming",
  "Sensor and motor repair",
];

const faqs = [
  { q: "What types of garage door openers do you repair?", a: "We repair all types of garage door openers, including automatic and smart systems." },
  { q: "Do you offer same-day opener repair in Atlanta?", a: "Yes, we provide same-day and emergency garage door opener repair in Atlanta for urgent issues." },
  { q: "How long does opener installation take?", a: "Most garage door opener installations are completed within 2 to 4 hours." },
  { q: "Can you replace old garage door openers?", a: "Yes, we provide complete garage door opener replacement services." },
  { q: "Do you provide maintenance services?", a: "Yes, we offer maintenance and adjustment services to keep your opener working smoothly." },
];

export default function ServiceOpener() {
  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div className="service-page">
      {/* ════════ HERO ════════ */}
      <section
        className="page-hero sv-hero"
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(10,26,60,.75) 50%,rgba(10,26,60,.55)), url(/images/hero-opener.webp)`,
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
            Opener Repair and Installation
          </div>
          <h1>Garage Door Opener Repair & Installation Atlanta, GA</h1>
          <p className="page-hero-sub">
            Get expert garage door opener repair in Atlanta, GA, and professional installation services for smooth, secure, and reliable operation. At Access Edge Garage Door, we provide fast and affordable solutions for residential and commercial properties. Whether your opener is not working, making noise, or completely unresponsive, our experienced technicians deliver efficient and long-lasting results.
          </p>
          <div className="sv-hero-stats">
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">2000+</span>
              <span className="sv-hero-stat-label">Openers Installed</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">4.9★</span>
              <span className="sv-hero-stat-label">Avg. Rating</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">Wi-Fi</span>
              <span className="sv-hero-stat-label">Smart Setup Included</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ SERVICES OVERVIEW ════════ */}
      <section className="section sv-services" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Our Services</span>
            <h2>Professional Garage Door Opener Services in Atlanta</h2>
          </div>
          <div className="sv-services-card">
            <div className="sv-services-grid">
              <div className="sv-services-image">
                <img src={openerImg} alt="Professional garage door opener repair and installation" loading="lazy" />
              </div>
              <div className="sv-services-content">
                <p className="sv-services-intro">We specialize in garage door opener repair and installation services in Atlanta, ensuring your system operates safely and efficiently.</p>
                <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Our services include:</p>
                <ul className="sv-services-list">
                  {openerServices.map((s, i) => (
                    <li key={i}>
                      <span className="sv-svc-icon">{String(i + 1).padStart(2, "0")}</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="sv-services-footnote">We use high-quality parts and advanced tools to ensure reliable performance and long-term durability.</p>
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
            <Link to="/garage-door-repairs" className="btn btn--primary" style={{ textAlign: "center" }}>Garage Door Repairs</Link>
            <Link to="/spring-replacement" className="btn btn--primary" style={{ textAlign: "center" }}>Spring Replacement</Link>
            <Link to="/new-garage-door-installation" className="btn btn--primary" style={{ textAlign: "center" }}>New Garage Door Installation</Link>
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
            <h2>Your Opener Repair & Installation Experts</h2>
          </div>
          <div className="overview-content">
            <p>Access Edge Garage Door is a trusted garage door opener repair company in Atlanta, known for reliable and affordable services. Our skilled technicians handle both repair and installation projects using high-quality parts and proven techniques. With same-day service, transparent pricing, and excellent customer support, we ensure a hassle-free experience.</p>
            <p>Get fast and affordable garage door opener repair and installation in Atlanta, GA, today. Call now or request your free estimate for same-day service.</p>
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
          backgroundImage: `linear-gradient(rgba(10,20,40,.85), rgba(10,20,40,.85)), url(/images/cta-opener.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="sv-cta-orb sv-cta-orb--1" />
        <div className="sv-cta-orb sv-cta-orb--2" />
        <div className="container">
          <h2>Opener Issues? We'll Fix It</h2>
          <p>Get fast and affordable garage door opener repair and installation in Atlanta, GA, today. Call now or request your free estimate for same-day service.</p>
          <Link to="/contact" className="btn btn-orange">Get Your Free Quote →</Link>
        </div>
      </section>
    </div>
  );
}
