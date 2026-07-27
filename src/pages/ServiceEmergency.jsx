import React from "react";
import { Link } from "react-router-dom";
import "./ServicePages.css";
import { IconClock, IconTruck, IconWrench, IconShield } from "../data/icons";
import emergencyImg from "../assets/images/service/emergency service.png";

const benefits = [
  {
    icon: <IconClock size={24} />,
    title: "Professional Installation",
    text: "Professional Installation",
  },
  {
    icon: <IconTruck size={24} />,
    title: "Secure & Durable",
    text: "Secure & Durable",
  },
  {
    icon: <IconWrench size={24} />,
    title: "Residential & Commercial Projects",
    text: "Residential & Commercial Projects",
  },
  {
    icon: <IconShield size={24} />,
    title: "Complete Door Solutions",
    text: "Complete Door Solutions",
  },
];

const emergencyServices = [
  "Broken garage door springs",
  "Garage door off-track issues",
  "Opener failure or malfunction",
  "Doors stuck open or closed",
  "Sudden system breakdowns",
];

const faqs = [
  { q: "Do you offer 24/7 emergency repair for garage doors in Atlanta?", a: "Yes, we provide 24/7 garage door repair in Atlanta for urgent situations. Our team is available around the clock to handle any emergency." },
  { q: "How quickly can you arrive for emergency service?", a: "We aim to respond as quickly as possible and often provide same-day service. Our technicians are strategically located to reach you promptly." },
  { q: "What should I do if my garage door is stuck?", a: "Avoid forcing the door and contact our professionals for safe and reliable repair. Forcing a stuck door can cause further damage or injury." },
  { q: "Can you fix broken springs during an emergency?", a: "Yes, we provide immediate spring repair and replacement services. Our fully stocked trucks carry springs for nearly every make and model." },
  { q: "How much does emergency garage door repair cost in Atlanta?", a: "Emergency garage door repair typically costs between $150 and $400 depending on the issue. We offer affordable pricing with fast service and provide a clear quote before any work begins." },
];

export default function ServiceEmergency() {
  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div className="service-page">
      {/* ════════ HERO ════════ */}
      <section
        className="page-hero sv-hero"
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(10,26,60,.75) 50%,rgba(10,26,60,.55)), url(/images/hero-emergency.webp)`,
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
            Emergency Service
          </div>
          <h1>Emergency Garage Door Repair Atlanta GA</h1>
          <p className="page-hero-sub">
            Need urgent help? We provide fast and reliable emergency garage door repair for residential and commercial properties. At Access Edge Garage Door, our technicians are available for emergency garage door service in Atlanta, delivering quick and professional solutions when you need immediate assistance.
          </p>
          <div className="sv-hero-stats">
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">24/7</span>
              <span className="sv-hero-stat-label">Always Available</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">Same-Day</span>
              <span className="sv-hero-stat-label">Service Available</span>
            </div>
            <div className="sv-hero-stat-divider" />
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">4.9★</span>
              <span className="sv-hero-stat-label">Avg. Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ SERVICES OVERVIEW ════════ */}
      <section className="section sv-services" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Our Services</span>
            <h2>Same-Day & 24/7 Garage Door Repair Services</h2>
          </div>
          <div className="sv-services-card">
            <div className="sv-services-grid">
              <div className="sv-services-image">
                <img src={emergencyImg} alt="24/7 emergency garage door repair" loading="lazy" />
              </div>
              <div className="sv-services-content">
                <p className="sv-services-intro">Garage door problems can happen anytime. That's why we offer same-day garage door repair in Atlanta and emergency services to handle urgent issues quickly and safely.</p>
                <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Our emergency services include:</p>
                <ul className="sv-services-list">
                  {emergencyServices.map((s, i) => (
                    <li key={i}>
                      <span className="sv-svc-icon">⚠</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="sv-services-footnote">We focus on providing rapid garage door repair in Atlanta to restore your door's safety and performance without delay.</p>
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
            <Link to="/opener-repair-and-installation" className="btn btn--primary" style={{ textAlign: "center" }}>Opener Repair and Installation</Link>
            <Link to="/new-garage-door-installation" className="btn btn--primary" style={{ textAlign: "center" }}>New Garage Door Installation</Link>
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
            <h2>Your Trusted Emergency Service Partner</h2>
          </div>
          <div className="overview-content">
            <p>Our skilled technicians handle both residential and commercial emergency situations using high-quality parts and proven techniques. With fast response, transparent pricing, and dependable support, we ensure a smooth and hassle-free experience.</p>
            <p>Get fast and affordable emergency repair for your garage door in Atlanta, GA, today. Call now or request your free estimate for same-day service.</p>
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
          backgroundImage: `linear-gradient(rgba(10,20,40,.85), rgba(10,20,40,.85)), url(/images/hero-emergency.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="sv-cta-orb sv-cta-orb--1" />
        <div className="sv-cta-orb sv-cta-orb--2" />
        <div className="container">
          <h2>Emergency? We Are Standing By 24/7</h2>
          <p>Garage door emergency? Do not wait. Call Access Edge Garage Door 24/7 at 470-666-4097 for fast, reliable emergency service in Atlanta.</p>
          <a href="tel:4706664097" className="btn btn-orange">Call 470-666-4097 Now →</a>
        </div>
      </section>
    </div>
  );
}
