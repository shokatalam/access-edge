import React from "react";
import { Link } from "react-router-dom";
import "./ServicePages.css";
import { IconAward, IconShield, IconLightning, IconDollar, IconWrench, IconGarage, IconStar } from "../data/icons";
import installationImg from "../assets/images/service/installation.jpeg";

const benefits = [
  {
    icon: <IconAward size={24} />,
    title: "Professional Installation",
    text: "Our experienced team ensures every installation is completed with precision, safety, and attention to detail for long-lasting performance.",
  },
  {
    icon: <IconShield size={24} />,
    title: "Secure & Durable",
    text: "We use high-quality materials and proven techniques to deliver garage doors that are built to last and provide reliable security.",
  },
  {
    icon: <IconLightning size={24} />,
    title: "Residential & Commercial Projects",
    text: "From single-family homes to commercial properties, we handle installations of all sizes with the same commitment to quality.",
  },
  {
    icon: <IconDollar size={24} />,
    title: "Complete Door Solutions",
    text: "Beyond installation, we offer repair, replacement, and customization services backed by dependable after-sales support and maintenance.",
  },
];

const features = [
  {
    icon: <IconWrench size={28} />,
    title: "Professional Installation",
    text: "Our experienced team ensures every installation is completed with precision, safety, and attention to detail for long-lasting performance.",
  },
  {
    icon: <IconShield size={28} />,
    title: "Secure & Durable",
    text: "We use high-quality materials and proven techniques to deliver garage doors that are built to last and provide reliable security.",
  },
  {
    icon: <IconGarage size={28} />,
    title: "Residential & Commercial Projects",
    text: "From single-family homes to commercial properties, we handle installations of all sizes with the same commitment to quality.",
  },
  {
    icon: <IconStar size={28} />,
    title: "Complete Door Solutions",
    text: "Beyond installation, we offer repair, replacement, and customization services backed by dependable after-sales support and maintenance.",
  },
];

const faqs = [
  { q: "What types of garage doors do you install?", a: "We install a wide range of garage doors in Atlanta, including residential and commercial doors, insulated garage doors, roll-up doors, overhead systems, and custom designs to match your property." },
  { q: "Do you offer installation of custom garage doors?", a: "Yes, we provide custom garage door installation in Atlanta, GA, allowing you to choose designs, materials, and features that fit your style and functional needs." },
  { q: "How long does garage door installation take?", a: "A standard garage door installation in Atlanta typically takes 4 to 6 hours, depending on the door type, size, and any custom requirements." },
  { q: "Do you provide repair and maintenance services?", a: "Yes, we offer complete garage door repair and maintenance services in Atlanta, including spring replacement, opener repair, and routine servicing to keep your door working smoothly." },
  { q: "Are your garage doors durable and weather-resistant?", a: "Yes, we install high-quality garage doors designed for durability and weather resistance, ensuring long-lasting performance, safety, and protection in all conditions." },
];

export default function ServiceInstallation() {
  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div className="service-page">
      {/* ════════ HERO ════════ */}
      <section
        className="page-hero sv-hero"
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(10,26,60,.75) 50%,rgba(10,26,60,.55)), url(/images/hero-installation.webp)`,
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
            Atlanta's Trusted Installers
          </div>
          <h1>Professional Garage Door Installation in Atlanta, GA</h1>
          <p className="page-hero-sub">
            Upgrade your property with reliable garage door installation services in Atlanta, GA. At Access Edge Garage Door, we provide durable, secure, and high-quality door solutions for both residential and commercial needs. Whether you need a new installation or full replacement, our experienced installers deliver precise, safe, and long-lasting results tailored to your property.
          </p>
          <div className="sv-hero-stats">
            <div className="sv-hero-stat">
              <span className="sv-hero-stat-num">500+</span>
              <span className="sv-hero-stat-label">Doors Installed</span>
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
            <h2>Professional Garage Door Installation Services in Atlanta</h2>
          </div>
          <div className="sv-services-card">
            <div className="sv-services-grid">
              <div className="sv-services-image">
                <img src={installationImg} alt="Professional garage door installation" loading="lazy" />
              </div>
              <div className="sv-services-content">
                <p className="sv-services-intro">We specialize in garage door installation across Atlanta, offering complete solutions from consultation to final setup. Every project is completed with accuracy, safety, and long-term performance in mind.</p>
                <ul className="sv-services-list">
                  <li><span className="sv-svc-icon">01</span>Residential garage door installations</li>
                  <li><span className="sv-svc-icon">02</span>Commercial garage door installations</li>
                  <li><span className="sv-svc-icon">03</span>Garage door replacement services</li>
                  <li><span className="sv-svc-icon">04</span>Custom garage door solutions</li>
                </ul>
                <p className="sv-services-footnote">In addition to installation, we offer repair, replacement, and customization services. Whether you need a modern entrance door, a heavy-duty industrial gate, or a stylish interior door, we deliver solutions that combine functionality with design — all backed by dependable after-sales support and maintenance.</p>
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
            {features.map((f, i) => (
              <div key={i} className="sv-feature-card">
                <span className="sv-feature-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="sv-feature-icon">
                  {f.icon}
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ WHY CHOOSE ACCESS EDGE GARAGE DOOR ════════ */}
      <section className="section sv-why-bottom" data-reveal="fade-up" style={{ background: "var(--light)", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-title">
            <span className="eyebrow">Why Choose Access Edge Garage Door</span>
            <h2>Your Trusted Garage Door Partner</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
            maxWidth: "960px",
            margin: "0 auto"
          }}>
            <div style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "2rem",
              boxShadow: "0 4px 20px rgba(10,26,60,0.08)",
              border: "1px solid var(--border)"
            }}>
              <div className="sv-benefit-icon-circle" style={{ background: "var(--orange)", marginBottom: "1.25rem" }}>
                <div className="benefit-icon"><IconAward size={24} /></div>
              </div>
              <h3 style={{ color: "var(--navy)", marginBottom: "0.75rem", fontSize: "1.2rem" }}>Reliable & Affordable Services</h3>
              <p style={{ color: "var(--gray)", lineHeight: 1.7 }}>
                Access Edge Garage Door is a trusted garage door company in Atlanta, known for delivering reliable and affordable services for both residential and commercial properties. Our team of professional garage door installers is committed to providing high-quality workmanship using durable materials to ensure long-lasting performance.
              </p>
            </div>
            <div style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "2rem",
              boxShadow: "0 4px 20px rgba(10,26,60,0.08)",
              border: "1px solid var(--border)"
            }}>
              <div className="sv-benefit-icon-circle" style={{ background: "var(--orange)", marginBottom: "1.25rem" }}>
                <div className="benefit-icon"><IconLightning size={24} /></div>
              </div>
              <h3 style={{ color: "var(--navy)", marginBottom: "0.75rem", fontSize: "1.2rem" }}>Flexible Scheduling & Free Estimates</h3>
              <p style={{ color: "var(--gray)", lineHeight: 1.7 }}>
                We offer flexible scheduling, including same-day service options, to meet your needs quickly and efficiently. With free estimates and transparent pricing, you can expect a smooth, hassle-free experience from start to finish.
              </p>
            </div>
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
          backgroundImage: `linear-gradient(rgba(10,20,40,.85), rgba(10,20,40,.85)), url(/images/installation-bg.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="sv-cta-orb sv-cta-orb--1" />
        <div className="sv-cta-orb sv-cta-orb--2" />
        <div className="container">
          <h2>Ready to Transform Your Home?</h2>
          <p>Ready to transform your home with a beautiful, energy-efficient garage door? Call Access Edge Garage Door for your free consultation and quote today.</p>
          <Link to="/contact" className="btn btn-orange">Get Your Free Quote →</Link>
        </div>
      </section>
    </div>
  );
}
