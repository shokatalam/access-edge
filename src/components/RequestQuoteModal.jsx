import { useState, useEffect, useCallback } from "react";
import { IconPhone, IconMail, IconCheck, IconArrowRight, IconCheckCircle } from "../data/icons";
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
  "New Garage Door Installation",
  "Garage Door Repairs",
  "Spring Replacement",
  "Opener Repair & Installation",
  "Emergency Service",
  "Other",
];

/* ── Validation helpers ── */
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function RequestQuoteModal({ isOpen, onClose }) {
  /* ── State ── */
  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null); // 'call' | 'form' | null
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");

  /* ── Reset state on open/close ── */
  useEffect(() => {
    if (!isOpen) {
      /* Delay reset so exit animation plays */
      const t = setTimeout(() => {
        setStep(1);
        setSelectedOption(null);
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
        setErrors({});
        setLoading(false);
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
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!validEmail(formData.email.trim())) errs.email = "Enter a valid email address";
    if (!formData.service) errs.service = "Please select a service";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ── Form submission (Step 2 → Step 3) ── */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    /* Simulate API call */
    setTimeout(() => {
      const ticket = `AEQ-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      setTicketNumber(ticket);
      setLoading(false);
      setStep(3);
    }, 1800);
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

      <form className="rqm-form" onSubmit={handleSubmit} noValidate>
        {/* Name */}
        <div className="rqm-field">
          <label>
            Full Name <span className="rqm-required">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={errors.name ? "error" : ""}
          />
          <span className="rqm-error-msg">{errors.name}</span>
        </div>

        {/* Email */}
        <div className="rqm-field">
          <label>
            Email Address <span className="rqm-required">*</span>
          </label>
          <input
            type="email"
            placeholder="e.g. john@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={errors.email ? "error" : ""}
          />
          <span className="rqm-error-msg">{errors.email}</span>
        </div>

        {/* Phone (optional) */}
        <div className="rqm-field">
          <label>Phone Number <span style={{ color: "var(--gray)", fontWeight: 400 }}>(optional)</span></label>
          <input
            type="tel"
            placeholder="e.g. (470) 666-4097"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
        </div>

        {/* Service */}
        <div className="rqm-field">
          <label>
            Service Needed <span className="rqm-required">*</span>
          </label>
          <select
            value={formData.service}
            onChange={(e) => handleChange("service", e.target.value)}
            className={errors.service ? "error" : ""}
          >
            <option value="">— Select a service —</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <span className="rqm-error-msg">{errors.service}</span>
        </div>

        {/* Message */}
        <div className="rqm-field">
          <label>Message <span style={{ color: "var(--gray)", fontWeight: 400 }}>(optional)</span></label>
          <textarea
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
            disabled={loading}
          >
            {loading ? (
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
