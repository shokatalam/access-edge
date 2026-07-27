import { useState } from "react";
import { IconArrowRight, IconShieldCheck } from "../data/icons";

const faqs = [
  {
    q: "How quickly can you repair a garage door in Atlanta?",
    a: "We offer rapid response times across Atlanta and surrounding areas. Often, we provide same-day garage door repair depending on your location and service availability.",
  },
  {
    q: "Do you offer 24/7 emergency services for garage doors in Atlanta?",
    a: "Yes, we provide 24/7 emergency repair services for garage doors in Atlanta, GA, to help with urgent issues such as broken springs, damaged openers, or doors that won't open or close.",
  },
  {
    q: "Do you serve areas outside of Atlanta?",
    a: "Yes, we serve multiple cities across the greater Atlanta area including Marietta, Smyrna, Roswell, Alpharetta, Sandy Springs, and surrounding locations. If you're nearby, there's a strong chance we can assist you.",
  },
  {
    q: "Are your garage door technicians licensed and experienced?",
    a: "Yes, our team consists of experienced and licensed garage door technicians in Atlanta, ensuring safe, reliable, and high-quality service every time.",
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? " faq-item--open" : ""}`} onClick={() => setOpen(!open)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setOpen(!open)} aria-expanded={open}>
      <div className="faq-item-head">
        {q}
        <span className="faq-item-toggle">+</span>
      </div>
      <div className="faq-item-answer">{a}</div>
    </div>
  );
}

export default function FaqBook() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    propertyType: "",
    serviceType: "",
    date: "",
    info: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking submitted:", form);
    alert("Thanks! Your request has been submitted.");
  };

  const fields = [
    { name: "firstName", label: "First Name", type: "text", col: 1 },
    { name: "lastName", label: "Last Name", type: "text", col: 2 },
    { name: "phone", label: "Telephone", type: "tel", col: 1 },
    { name: "email", label: "Email", type: "email", col: 2 },
    { name: "propertyType", label: "Property Type", type: "text", col: 1 },
    { name: "serviceType", label: "Service Type", type: "text", col: 2 },
    { name: "date", label: "Preferred Date", type: "text", col: 1 },
    { name: "info", label: "Additional Information", type: "textarea", col: 2 },
  ];

  return (
    <section className="section faq-book">
      <div className="container">
        <div className="faq-col">
          <span className="eyebrow">FAQS</span>
          <h2>Frequently Asked Questions</h2>
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
        <div className="book-col">
          <span className="eyebrow">TAKE 1 MINUTE TODAY</span>
          <h2>Book Your Service Today</h2>
          <p style={{ color: "var(--gray)", marginBottom: 20 }}>
            Tired of waiting around? We make it easy. Book your service in just a few clicks.
          </p>
          <div className="book-card">
            <form className="book-form" onSubmit={handleSubmit}>
              <div className="row">
                <div className="form-group">
                  <label className="form-label" htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" name="firstName" placeholder="John" value={form.firstName} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" name="lastName" placeholder="Doe" value={form.lastName} onChange={handleChange} />
                </div>
              </div>
              <div className="row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Telephone</label>
                  <input type="tel" id="phone" name="phone" placeholder="(404) 555-0123" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                </div>
              </div>
              <div className="row">
                <div className="form-group">
                  <label className="form-label" htmlFor="propertyType">Property Type</label>
                  <input type="text" id="propertyType" name="propertyType" placeholder="Residential / Commercial" value={form.propertyType} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="serviceType">Service Type</label>
                  <input type="text" id="serviceType" name="serviceType" placeholder="Repair / Installation" value={form.serviceType} onChange={handleChange} />
                </div>
              </div>
              <div className="row">
                <div className="form-group">
                  <label className="form-label" htmlFor="date">Preferred Date</label>
                  <input type="text" id="date" name="date" placeholder="MM/DD/YYYY" value={form.date} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="info">Additional Information</label>
                  <textarea id="info" name="info" placeholder="Tell us about your issue..." value={form.info} onChange={handleChange} />
                </div>
              </div>
              <button type="submit" className="btn btn--primary">
                BOOK APPOINTMENT
                <IconArrowRight size={16} />
              </button>
            </form>
            <div className="form-trust">
              <IconShieldCheck size={18} />
              We respond within 30 minutes during business hours
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
