import React from "react";
import { Link } from "react-router-dom";
import "./AboutPage.css";
import { IconAlarm, IconHammer, IconHandshake, IconNeighborhood, IconShield, IconStar, IconLightning, IconLock, IconCheckCircle, IconArrowRight, IconClock, IconWrench, IconShield as IconShield2, IconDollar } from "../data/icons";
import GoogleReviews from "../components/GoogleReviews";

/* ── About Section Images ── */
import aboutStoryImg from "../assets/images/garage_image.png";
import aboutMissionImg from "../assets/images/service/installation.jpeg";
import aboutStatsImg from "../assets/images/garage_door_image.png";
import aboutValuesImg from "../assets/images/garage_vehicle.png";
import aboutTrustImg from "../assets/images/logo.png";
import whyChooseUsImg from "../assets/images/garage_vehicle.png";

const values = [
  {
    icon: <IconAlarm size={24} />,
    title: "24/7 Emergency Garage Door Repairs",
    text: "24/7 garage door repairs for safety and reliability.",
  },
  {
    icon: <IconHammer size={24} />,
    title: "Experts You Can Trust Forever",
    text: "Trusted experts delivering lasting garage door quality.",
  },
  {
    icon: <IconHandshake size={24} />,
    title: "Customized Garage Door Solutions",
    text: "Personalized solutions ensuring secure, smooth garage doors.",
  },
  {
    icon: <IconNeighborhood size={24} />,
    title: "Affordable Pricing, Exceptional Value",
    text: "Quality garage door services at affordable prices.",
  },
];

const trustItems = [
  {
    icon: <IconShield size={24} />,
    title: "Expert installation and repair services",
    text: "",
  },
  {
    icon: <IconStar size={24} />,
    title: "Fast and dependable support",
    text: "",
  },
  {
    icon: <IconLightning size={24} />,
    title: "Long-lasting, quality-driven solutions",
    text: "",
  },
];

const faqs = [
  { q: "How long does a garage door installation take?", a: "The time required depends on the type and complexity of the project, but most installations are completed within a few hours." },
  { q: "What types of garage doors do you work with?", a: "We work with all types of residential and commercial garage doors, including steel, wood, aluminum, insulated, and custom designs." },
  { q: "Can you help with garage door automation?", a: "Yes, we provide garage door automation services including smart opener installation, remote programming, and sensor setup." },
  { q: "Are your technicians licensed and insured?", a: "Yes, absolutely. Every Access Edge technician is background-checked, fully trained, and covered by comprehensive liability insurance and workers' compensation. Your safety and property protection are our top priorities." },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div className="service-page">
      {/* ════════ HERO ════════ */}
      <section
        className="page-hero ab-hero"
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(10,26,60,.75) 50%,rgba(10,26,60,.55)), url(/images/garage_vehicle.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="ab-hero-orb ab-hero-orb--1" />
        <div className="ab-hero-orb ab-hero-orb--2" />
        <div className="ab-hero-orb ab-hero-orb--3" />
        <div className="ab-hero-grid" />
        <div className="container">
          <div className="ab-hero-badge">
            <span className="ab-hero-badge-dot" />
            Home / About
          </div>
          <h1>About Us</h1>
          <p className="page-hero-sub">
            We are a local provider of garage door services focused on delivering reliable solutions that keep garage door systems operating safely and efficiently. We prioritize quality workmanship, careful attention to detail, and reliable service in our work.
          </p>
          <div className="ab-hero-tags" style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginTop: "20px" }}>
            <span className="about-tag">Garage door repair and installation experts</span>
            <span className="about-tag">Trusted</span>
            <span className="about-tag">Local Garage Door Service</span>
          </div>
        </div>
      </section>

      {/* ════════ ABOUT US ════════ */}
      <section className="section ab-story" data-reveal="fade-up">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">ABOUT US</span>
            <h2>Reliable Solutions for Secure Operation</h2>
          </div>
          <div className="ab-story-grid">
            <div className="ab-story-image-wrap">
              <div className="ab-story-image-frame">
                <div className="ab-story-image-accent" />
                <img
                  src={aboutStoryImg}
                  alt="Access Edge Garage Door team and service vehicle"
                  onError={(e) => { e.target.style.display = "none"; e.target.parentNode.innerHTML = '<div class=\"ab-section-img-ph\">📖 Our Story</div>'; }}
                />
                <div className="ab-story-image-badge">
                  <IconStar size={14} />
                  <span>Since 2013</span>
                </div>
              </div>
            </div>
            <div className="ab-story-content">
              <p>We provide practical and dependable solutions focused on safe and smooth garage door operation. Every project is handled with care to ensure proper function and long-term reliability.</p>
              <div className="icon-chip-list" style={{ marginTop: "20px" }}>
                <span className="icon-chip">
                  <span className="icon-chip-icon"><IconCheckCircle size={16} /></span>
                  Expert service guaranteed
                </span>
                <span className="icon-chip">
                  <span className="icon-chip-icon"><IconCheckCircle size={16} /></span>
                  Durable doors
                </span>
                <span className="icon-chip">
                  <span className="icon-chip-icon"><IconCheckCircle size={16} /></span>
                  24/7 emergency support
                </span>
                <span className="icon-chip">
                  <span className="icon-chip-icon"><IconCheckCircle size={16} /></span>
                  Trusted professional
                </span>
              </div>
              <Link to="/contact" className="btn btn--primary" style={{ marginTop: "20px" }}>
                Contact Us <IconArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ WHY CHOOSE US — Premium Design ════════ */}
      <section className="ab-why-choose" data-reveal="fade-up" style={{
        background: "linear-gradient(135deg, #0a1a3c 0%, #122b5a 50%, #1a3a6a 100%)",
        position: "relative",
        overflow: "hidden",
        padding: "80px 0"
      }}>
        {/* Decorative orbs */}
        <div style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,107,0,0.12) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute",
          bottom: "-15%",
          left: "-5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        {/* Grid pattern overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none"
        }} />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-title" style={{ marginBottom: "50px" }}>
            <span className="eyebrow" style={{ color: "rgba(255,255,255,0.5)" }}>WHY CHOOSE US</span>
            <h2 style={{ color: "#fff", fontSize: "2rem" }}>Why We're the Right Choice for You</h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            alignItems: "center",
            maxWidth: "1100px",
            margin: "0 auto"
          }}>
            {/* Image Column */}
            <div style={{
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              height: "420px"
            }}>
              <img
                src={whyChooseUsImg}
                alt="Access Edge Garage Door service"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block"
                }}
              />
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(10,26,60,0.4) 0%, transparent 60%)"
              }} />
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                background: "linear-gradient(135deg, var(--orange), var(--gold))",
                color: "#fff",
                padding: "8px 18px",
                borderRadius: "100px",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "1px",
                textTransform: "uppercase"
              }}>
                🏆 Trusted Since 2013
              </div>
            </div>

            {/* Cards Column */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px"
            }}>
              {values.map((v, i) => {
                const featureIcons = [
                  <svg key="clock" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
                  <svg key="wrench" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
                  <svg key="shield" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
                  <svg key="dollar" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                ];
                return (
                  <div
                    key={i}
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "16px",
                      padding: "24px 20px",
                      transition: "all 0.35s cubic-bezier(.22,1,.36,1)",
                      cursor: "default"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-6px)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                      e.currentTarget.style.borderColor = "var(--orange)";
                      e.currentTarget.style.boxShadow = "0 12px 40px rgba(255,107,0,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "14px",
                      background: "linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,215,0,0.1))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--orange)",
                      marginBottom: "14px"
                    }}>
                      {featureIcons[i]}
                    </div>
                    <h3 style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: "6px",
                      lineHeight: "1.3"
                    }}>{v.title}</h3>
                    <p style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.65)",
                      lineHeight: "1.6",
                      margin: 0
                    }}>{v.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ════════ WHY HOMEOWNERS TRUST ════════ */}
      <section className="section ab-trust" data-reveal="fade-up">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Why Homeowners Trust Our Garage Door Services</span>
            <h2>Trusted Support You Can Count On</h2>
          </div>
          <div className="ab-trust-grid">
            <div className="ab-trust-image-wrap">
              <div className="ab-trust-image-frame">
                <div className="ab-trust-image-accent" />
                <img
                  src={aboutTrustImg}
                  alt="Access Edge Garage Door logo and brand"
                  onError={(e) => { e.target.style.display = "none"; e.target.parentNode.innerHTML = '<div class=\"ab-section-img-ph\">🛡️ Why Trust Us</div>'; }}
                />
                <div className="ab-trust-image-badge">
                  <IconShield size={14} />
                  <span>Licensed & Insured</span>
                </div>
              </div>
            </div>
            <div className="ab-trust-content">
              <p>We focus on providing consistent and dependable service with attention to detail in every job. We prioritize quality workmanship and guarantee safe, smooth, and long-lasting performance for every project.</p>
              <div className="icon-chip-list" style={{ marginTop: "16px" }}>
                {trustItems.map((t, i) => (
                  <span key={i} className="icon-chip">
                    <span className="icon-chip-icon"><IconCheckCircle size={16} /></span>
                    {t.title}
                  </span>
                ))}
              </div>
              <div className="mission-card" style={{ marginTop: "20px" }}>
                <div className="mission-card-icon">
                  <IconStar size={24} />
                </div>
                <div className="mission-card-text">
                  <strong>Our Mission:</strong>
                  <span>Reliable Garage Door Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ GOOGLE REVIEWS ════════ */}
      <GoogleReviews
        title="Our Happy Clients!"
        subtitle="Access Edge Garage Door Technologies"
      />

      {/* ════════ FAQS ════════ */}
      <section className="section ab-faq" data-reveal="fade-up">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">FAQ'S</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`faq-item ab-faq-item${openFaq === i ? " ab-faq-item--open" : ""}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="faq-item-head ab-faq-item-head">
                  <span>{f.q}</span>
                  <span className="faq-toggle ab-faq-toggle">+</span>
                </div>
                <div className="faq-answer ab-faq-answer">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CTA ════════ */}
      <section
        className="cta-banner ab-cta"
        style={{
          backgroundImage: `linear-gradient(rgba(10,20,40,.85), rgba(10,20,40,.85)), url(/images/cta-about.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="ab-cta-orb ab-cta-orb--1" />
        <div className="ab-cta-orb ab-cta-orb--2" />
        <div className="container">
          <h2>Experience the Access Edge Difference</h2>
          <p>Call us today to schedule your service and see why Atlanta homeowners trust Access Edge Garage Door.</p>
          <Link to="/contact" className="btn btn-orange">Get in Touch →</Link>
        </div>
      </section>
    </div>
  );
}
