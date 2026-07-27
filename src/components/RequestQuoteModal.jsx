import { useState, useEffect, useCallback, useRef } from "react";
import { IconPhone, IconMail, IconCheck, IconArrowRight, IconCheckCircle } from "../data/icons";
import emailjs from "@emailjs/browser";
import "./RequestQuoteModal.css";

/* ── Inline Close (X) icon ── */
const IconX = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

/* ── Service options for dropdown ── */
const SERVICE_OPTIONS = [
  "Repair",
  "New Installation",
  "Emergency",
  "Other",
];

/* ── Validation helpers ── */
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validPhone = (v) => /^[\d\s\-\(\)\+]{7,15}$/.test(v.trim());

export default function RequestQuoteModal({ isOpen, onClose }) {
  /* ── EmailJS config from environment variables ── */
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  /* ── State ── */
  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null); // 'call' | 'form' | null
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
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | "success" | "error"
  const [ticketNumber, setTicketNumber] = useState("");
  const formRef = useRef(null);

  /* ── Reset state on open/close ── */
  useEffect(() => {
    if (!isOpen) {
      /* Delay reset so exit animation plays */
      const t = setTimeout(() => {
        setStep(1);
        setSelectedOption(null);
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
          setIsSubmitting(false);
          setSubmitStatus(null);
          setTicketNumber("");
      }, 350);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  /* ── Close on Escape key ── */
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  /* ── Lock body scroll when open ── */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* ── Option selection (Step 1) ── */
  const handleSelectOption = (opt) => {
    setSelectedOption(opt);
    if (opt === "form") {
      /* Move to step 2 immediately */
      setStep(2);
    }
    /* If 'call' — stay on step 1 to show call display */
  };

  /* ── Back to option selection ── */
  const handleBackToOptions = () => {
    setSelectedOption(null);
    setStep(1);
  };

  /* ── Form validation ── */
  const validate = () => {
    const errs = {};
    if (!formData.firstName.trim()) errs.firstName = "First name is required";
    if (!formData.lastName.trim()) errs.lastName = "Last name is required";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    else if (!validPhone(formData.phone)) errs.phone = "Enter a valid phone number";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!validEmail(formData.email.trim())) errs.email = "Enter a valid email address";
    if (formData.propertyType === "Property Type") errs.propertyType = "Select your property type";
    if (formData.serviceType === "Service Type") errs.serviceType = "Select a service type";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ── Form submission via EmailJS ── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      if (result.text === "OK") {
        setSubmitStatus("success");
        const ticket = `AEQ-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        setTicketNumber(ticket);
        setStep(3);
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

  /* ── Handle field changes ── */
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    /* Clear error on change */
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  /* ── Render helpers ── */

  /* Step indicator dots */
  const renderSteps = () => (
    <>
      <div className="rqm-steps">
        <span className={`rqm-step-dot ${step === 1 ? "active" : ""} ${step > 1 ? "done" : ""}`}>
          {step > 1 ? <IconCheck size={16} /> : 1}
        </span>
        <span className={`rqm-step-line ${step > 1 ? "done" : ""}`} />
        <span className={`rqm-step-dot ${step === 2 ? "active" : ""} ${step > 2 ? "done" : ""}`}>
          {step > 2 ? <IconCheck size={16} /> : 2}
        </span>
        <span className={`rqm-step-line ${step > 2 ? "done" : ""}`} />
        <span className={`rqm-step-dot ${step === 3 ? "active" : ""}`}>3</span>
      </div>
      <div className="rqm-step-labels">
        <span>Choose Method</span>
        <span>Inquiry Details</span>
        <span>Confirmation</span>
      </div>
    </>
  );

  /* Step 1 — Choose method */
  const renderStep1 = () => (
    <div className="rqm-step">
      <h2 className="rqm-heading">How Would You Like to Reach Us?</h2>
      <p className="rqm-sub">Choose the option that works best for you</p>

      <div className="rqm-options">
        {/* Call Us */}
        <button
          className={`rqm-option ${selectedOption === "call" ? "selected" : ""}`}
          onClick={() => handleSelectOption("call")}
          type="button"
        >
          <div className="rqm-option-icon"><IconPhone size={26} /></div>
          <span className="rqm-option-title">Call Us</span>
          <span className="rqm-option-desc">Speak directly with our team</span>
        </button>

        {/* Request Online */}
        <button
          className={`rqm-option ${selectedOption === "form" ? "selected" : ""}`}
          onClick={() => handleSelectOption("form")}
          type="button"
        >
          <div className="rqm-option-icon"><IconMail size={26} /></div>
          <span className="rqm-option-title">Request Online</span>
          <span className="rqm-option-desc">Fill out a quick form</span>
        </button>
      </div>

      {/* Call display */}
      {selectedOption === "call" && (
        <div className="rqm-call-display">
          <div className="rqm-call-number">
            <a href="tel:+14706664097" style={{ color: "inherit", textDecoration: "none" }}>
              470-666-4097
            </a>
          </div>
          <p className="rqm-call-hint">Call us Mon–Sat, 7 AM – 9 PM EST</p>
          <a href="tel:+14706664097" className="rqm-call-btn">
            <IconPhone size={20} />
            Call Now
          </a>
          <div className="rqm-actions" style={{ marginTop: 16 }}>
            <button className="rqm-btn rqm-btn-secondary" onClick={handleBackToOptions} type="button">
              Go Back
            </button>
          </div>
        </div>
      )}
    </div>
  );

  /* Step 2 — Form */
  const renderStep2 = () => (
    <div className="rqm-step">
      <h2 className="rqm-heading">Tell Us About Your Project</h2>
      <p className="rqm-sub">Fill in the details and we'll get back to you shortly</p>

      {/* Error message */}
      {submitStatus === "error" && (
        <div style={{
          background: "#f8d7da",
          color: "#721c24",
          padding: "12px 16px",
          borderRadius: "8px",
          marginBottom: "16px",
          fontWeight: 600,
          textAlign: "center",
          fontSize: "14px",
          border: "1px solid #f5c6cb"
        }}>
          ❌ Something went wrong. Please try again or call us at 470-666-4097.
        </div>
      )}

      <form className="rqm-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        {/* First Name */}
        <div className="rqm-field">
          <label>
            First Name <span className="rqm-required">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            placeholder="e.g. John"
            value={formData.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            className={errors.firstName ? "error" : ""}
          />
          <span className="rqm-error-msg">{errors.firstName}</span>
        </div>

        {/* Last Name */}
        <div className="rqm-field">
          <label>
            Last Name <span className="rqm-required">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            placeholder="e.g. Doe"
            value={formData.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            className={errors.lastName ? "error" : ""}
          />
          <span className="rqm-error-msg">{errors.lastName}</span>
        </div>

        {/* Email */}
        <div className="rqm-field">
          <label>
            Email Address <span className="rqm-required">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="e.g. john@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={errors.email ? "error" : ""}
          />
          <span className="rqm-error-msg">{errors.email}</span>
        </div>

        {/* Phone */}
        <div className="rqm-field">
          <label>
            Phone Number <span className="rqm-required">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="e.g. (470) 666-4097"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={errors.phone ? "error" : ""}
          />
          <span className="rqm-error-msg">{errors.phone}</span>
        </div>

        {/* Property Type */}
        <div className="rqm-field">
          <label>
            Property Type <span className="rqm-required">*</span>
          </label>
          <select
            name="propertyType"
            value={formData.propertyType}
            onChange={(e) => handleChange("propertyType", e.target.value)}
            className={errors.propertyType ? "error" : ""}
          >
            <option>Property Type</option>
            <option>Residential</option>
            <option>Commercial</option>
          </select>
          <span className="rqm-error-msg">{errors.propertyType}</span>
        </div>

        {/* Service Type */}
        <div className="rqm-field">
          <label>
            Service Needed <span className="rqm-required">*</span>
          </label>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={(e) => handleChange("serviceType", e.target.value)}
            className={errors.serviceType ? "error" : ""}
          >
            <option>Service Type</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <span className="rqm-error-msg">{errors.serviceType}</span>
        </div>

        {/* Preferred Date */}
        <div className="rqm-field">
          <label>Preferred Date</label>
          <input
            type="date"
            name="preferredDate"
            value={formData.preferredDate}
            onChange={(e) => handleChange("preferredDate", e.target.value)}
          />
        </div>

        {/* Preferred Time */}
        <div className="rqm-field">
          <label>Preferred Time</label>
          <input
            type="time"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={(e) => handleChange("preferredTime", e.target.value)}
          />
        </div>

        {/* Message */}
        <div className="rqm-field">
          <label>Message <span style={{ color: "var(--gray)", fontWeight: 400 }}>(optional)</span></label>
          <textarea
            name="message"
            placeholder="Tell us more about your garage door needs…"
            value={formData.message}
            onChange={(e) => handleChange("message", e.target.value)}
            rows={3}
          />
        </div>

        {/* Actions */}
        <div className="rqm-actions">
          <button
            type="button"
            className="rqm-btn rqm-btn-secondary"
            onClick={handleBackToOptions}
          >
            Back
          </button>
          <button
            type="submit"
            className="rqm-btn rqm-btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="rqm-spinner" />
                Sending…
              </>
            ) : (
              <>
                Submit Request
                <IconArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );

  /* Step 3 — Success */
  const renderStep3 = () => (
    <div className="rqm-step">
      <div className="rqm-success">
        <div className="rqm-success-icon">
          <IconCheckCircle size={36} />
        </div>
        <h3>Request Submitted!</h3>
        <p>
          Thank you for reaching out to Access Edge Garage Door.
          Our team will review your request and contact you shortly.
        </p>
        <div className="rqm-ticket">
          Reference: <strong>{ticketNumber}</strong>
        </div>
        <div className="rqm-actions">
          <button className="rqm-btn rqm-btn-success" onClick={onClose} type="button">
            Done
          </button>
        </div>
      </div>
    </div>
  );

  /* ── Don't render if closed ── */
  if (!isOpen) return null;

  return (
    <div className={`rqm-overlay ${isOpen ? "open" : ""}`} onClick={onClose}>
      <div
        className="rqm-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Request a Quote"
      >
        {/* Close button */}
        <button className="rqm-close" onClick={onClose} aria-label="Close modal" type="button">
          <IconX />
        </button>

        {/* Step indicator */}
        {renderSteps()}

        {/* Step content */}
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </div>
    </div>
  );
}
