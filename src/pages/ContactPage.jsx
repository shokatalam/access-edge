import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import "./ContactPage.css";

const cities = [
  "Atlanta", "Marietta", "Smyrna", "Kennesaw", "Roswell",
  "Alpharetta", "Sandy Springs", "Dunwoody", "Decatur", "Norcross",
  "Lawrenceville", "Duluth", "Johns Creek", "Peachtree City",
  "Fayetteville", "Stockbridge", "Lilburn", "Ellenwood",
  "Stone Mountain", "Tucker",
];

const processSteps = [
  { num: 1, title: "You Speak to a Real Person", text: "No automated menus, no voicemail loops. When you call, a friendly team member answers and listens to your needs." },
  { num: 2, title: "We Schedule at Your Convenience", text: "We offer same-day appointments whenever possible, and we work around your schedule — including early mornings, evenings, and weekends." },
  { num: 3, title: "A Technician Arrives Prepared", text: "Our trucks carry thousands of parts and tools so most repairs are completed in a single visit. No multiple trips, no waiting." },
];

export default function ContactPage() {
  // ── EmailJS config from environment variables ──
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // ── Form state ──
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    propertyType: "Property Type",
    serviceType: "Service Type",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  // ── UI state ──
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Restore persisted status from sessionStorage (survives page refresh)
  const [submitStatus, setSubmitStatus] = useState(() => {
    return sessionStorage.getItem("contact_submit_status") || null;
  }); // null | "success" | "error"
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  // ── Sync submitStatus to sessionStorage ──
  useEffect(() => {
    if (submitStatus) {
      sessionStorage.setItem("contact_submit_status", submitStatus);
    } else {
      sessionStorage.removeItem("contact_submit_status");
    }
  }, [submitStatus]);

  // ── Handle input changes ──
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    // Reset status when user edits
    if (submitStatus) setSubmitStatus(null);
  };

  // ── Validate form ──
  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[\d\s\-\(\)\+]{7,15}$/.test(formData.phone.trim()))
      newErrors.phone = "Enter a valid phone number";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      newErrors.email = "Enter a valid email address";

    if (formData.propertyType === "Property Type") newErrors.propertyType = "Select your property type";
    if (formData.serviceType === "Service Type") newErrors.serviceType = "Select a service type";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Handle form submit via EmailJS ──
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Send form data via EmailJS
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      if (result.text === "OK") {
        setSubmitStatus("success");
        // Clear form fields
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          propertyType: "Property Type",
          serviceType: "Service Type",
          preferredDate: "",
          preferredTime: "",
          message: "",
        });
        setErrors({});
      } else {
        setSubmitStatus("error");
      }
    } catch (err) {
      console.error("EmailJS error:", err);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Reset form to submit again ──
  const handleResetForm = () => {
    sessionStorage.removeItem("contact_submit_status");
    setSubmitStatus(null);
  };

  return (
    <div className="service-page">
      {/* ════════ HERO ════════ */}
      <section
        className="page-hero cp-hero"
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(10,26,60,.75) 50%,rgba(10,26,60,.55)), url(/images/garage_vehicle.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="cp-hero-orb cp-hero-orb--1" />
        <div className="cp-hero-orb cp-hero-orb--2" />
        <div className="cp-hero-orb cp-hero-orb--3" />
        <div className="cp-hero-grid" />
        <div className="container">
          <div className="cp-hero-badge">
            <span className="cp-hero-badge-dot" />
            Home / Contact
          </div>
          <h1>Contact Us</h1>
          <p className="page-hero-sub">
            Looking to contact a reliable garage door company in Atlanta? At Access Edge Garage Door, you can easily get garage door service in Atlanta with fast and professional support. Whether you need to call garage door experts in Atlanta for urgent repairs or want help from a local garage door company, our team is always ready to assist. We provide garage door service near you in Atlanta, ensuring quick response times and dependable solutions. Reach our garage door specialists in Atlanta today for expert service and a hassle-free experience.
          </p>
        </div>
      </section>

      {/* ════════ OUR INFORMATION ════════ */}
      <section className="section" data-reveal="fade-up">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">OUR INFORMATION</span>
            <h2>Reach Out to Us for any Inquiries or Support</h2>
          </div>
          <div className="cp-cards" data-reveal-stagger>
            <div className="cp-card">
              <div className="cp-card-icon">📍</div>
              <h3>Our Location</h3>
              <p>Atlanta, Metro Atlanta</p>
            </div>
            <div className="cp-card">
              <div className="cp-card-icon">📞</div>
              <h3>Phone Number</h3>
              <a href="tel:4706664097" className="cp-card-link">4706664097</a>
            </div>
            <div className="cp-card">
              <div className="cp-card-icon">📧</div>
              <h3>Email us at</h3>
              <a href="mailto:accessedgellc@gmail.com" className="cp-card-link">accessedgellc@gmail.com</a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ WHAT TO EXPECT ════════ */}
      <section className="section cp-process" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">What to Expect</span>
            <h2>What to Expect When You Contact Us</h2>
          </div>
          <div className="process-steps">
            {processSteps.map(s => (
              <div key={s.num} className="cp-step">
                <div className="cp-step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ BOOKING FORM ════════ */}
      <section className="section" data-reveal="fade-up">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Book Online</span>
            <h2>Request a Service</h2>
            <p>When you reach out to Access Edge Garage Door, you are contacting a local, licensed, and insured team that has earned the trust of hundreds of Atlanta homeowners. We respond fast, communicate clearly, and never surprise you with hidden fees.</p>
          </div>
          <div className="cp-form-wrap">
            {/* Success message */}
            {submitStatus === "success" && (
              <div className="cp-form-success" style={{
                background: "#d4edda",
                color: "#155724",
                padding: "24px 20px",
                borderRadius: "12px",
                marginBottom: "20px",
                fontWeight: 600,
                textAlign: "center",
                border: "1px solid #c3e6cb"
              }}>
                <div style={{ fontSize: "18px", marginBottom: "8px" }}>
                  ✅ Your request has been submitted successfully!
                </div>
                <div style={{ fontSize: "14px", fontWeight: 400, marginBottom: "16px", color: "#155724" }}>
                  We will contact you shortly.
                </div>
                <button
                  type="button"
                  onClick={handleResetForm}
                  style={{
                    background: "#155724",
                    color: "#fff",
                    border: "none",
                    padding: "10px 24px",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Submit Another Request →
                </button>
              </div>
            )}

            {/* Error message */}
            {submitStatus === "error" && (
              <div className="cp-form-error" style={{
                background: "#f8d7da",
                color: "#721c24",
                padding: "16px 20px",
                borderRadius: "12px",
                marginBottom: "20px",
                fontWeight: 600,
                textAlign: "center",
                border: "1px solid #f5c6cb"
              }}>
                ❌ Something went wrong. Please try again or call us at 470-666-4097.
              </div>
            )}

            {/* Only show the form when there is no success status */}
            {submitStatus !== "success" && (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className="cp-form-row">
                  <div className="cp-form-group">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      style={errors.firstName ? { borderColor: "#dc3545" } : {}}
                    />
                    {errors.firstName && <span className="cp-form-error-text" style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.firstName}</span>}
                  </div>
                  <div className="cp-form-group">
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      style={errors.lastName ? { borderColor: "#dc3545" } : {}}
                    />
                    {errors.lastName && <span className="cp-form-error-text" style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.lastName}</span>}
                  </div>
                </div>
                <div className="cp-form-row">
                  <div className="cp-form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      style={errors.phone ? { borderColor: "#dc3545" } : {}}
                    />
                    {errors.phone && <span className="cp-form-error-text" style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.phone}</span>}
                  </div>
                  <div className="cp-form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={errors.email ? { borderColor: "#dc3545" } : {}}
                    />
                    {errors.email && <span className="cp-form-error-text" style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.email}</span>}
                  </div>
                </div>
                <div className="cp-form-row">
                  <div className="cp-form-group">
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      style={errors.propertyType ? { borderColor: "#dc3545" } : {}}
                    >
                      <option>Property Type</option>
                      <option>Residential</option>
                      <option>Commercial</option>
                    </select>
                    {errors.propertyType && <span className="cp-form-error-text" style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.propertyType}</span>}
                  </div>
                  <div className="cp-form-group">
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      style={errors.serviceType ? { borderColor: "#dc3545" } : {}}
                    >
                      <option>Service Type</option>
                      <option>Repair</option>
                      <option>New Installation</option>
                      <option>Emergency</option>
                      <option>Other</option>
                    </select>
                    {errors.serviceType && <span className="cp-form-error-text" style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.serviceType}</span>}
                  </div>
                </div>
                <div className="cp-form-row">
                  <div className="cp-form-group">
                    <input
                      type="date"
                      name="preferredDate"
                      placeholder="Preferred Date"
                      value={formData.preferredDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="cp-form-group">
                    <input
                      type="time"
                      name="preferredTime"
                      placeholder="Preferred Time"
                      value={formData.preferredTime}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="cp-form-group" style={{ marginBottom: 14 }}>
                  <textarea
                    name="message"
                    placeholder="Tell us about your garage door issue (optional)"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
                <button
                  type="submit"
                  className="cp-form-submit"
                  disabled={isSubmitting}
                  style={isSubmitting ? { opacity: 0.7, cursor: "not-allowed" } : {}}
                >
                  {isSubmitting ? "⏳ Sending..." : "Submit Request →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ════════ SERVICE AREA ════════ */}
      <section className="section" data-reveal="fade-up" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Service Area</span>
            <h2>Communities We Serve</h2>
          </div>
          <div className="cp-area-grid">
            {cities.map(city => (
              <div key={city} className="cp-area-pill">{city}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CTA ════════ */}
      <section
        className="cta-banner sv-cta"
        style={{
          backgroundImage: `linear-gradient(rgba(10,20,40,.85), rgba(10,20,40,.85)), url(/images/cta-contact.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="sv-cta-orb sv-cta-orb--1" />
        <div className="sv-cta-orb sv-cta-orb--2" />
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Call us now at 470-666-4097 or fill out the form above. We are standing by to help with all your garage door needs.</p>
          <a href="tel:4706664097" className="btn btn-orange">Call 470-666-4097 →</a>
        </div>
      </section>
    </div>
  );
}
