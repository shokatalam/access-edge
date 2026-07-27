import trustImage from "../assets/images/garage_vehicle.png";
import { IconCheckCircle, IconLayers } from "../data/icons";

export default function Trust() {
  return (
    <section className="section trust">
      <div className="container">
        <div className="trust-visual">
          <div className="trust-image-wrap">
            <div className="trust-image-main">
              <img src={trustImage} alt="Access Edge Garage Door vehicle and team" className="trust-img-el" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="trust-content">
          <span className="eyebrow">Why Homeowners Trust Our Garage Door Services</span>
          <h2>Why Homeowners Trust Us</h2>
          <p>
            Homeowners trust us because we deliver expert installation and repair services with
            fast and reliable response times. We use high-quality, durable materials to ensure
            long-lasting results, and we maintain honest pricing with a strong focus on customer
            satisfaction and service excellence.
          </p>
          <div className="icon-chip-list">
            <span className="icon-chip">
              <span className="icon-chip-icon">
                <IconCheckCircle size={16} />
              </span>
              Expert installation and repair services
            </span>
            <span className="icon-chip">
              <span className="icon-chip-icon">
                <IconCheckCircle size={16} />
              </span>
              Fast and reliable response times
            </span>
            <span className="icon-chip">
              <span className="icon-chip-icon">
                <IconCheckCircle size={16} />
              </span>
              High-quality durable materials
            </span>
            <span className="icon-chip">
              <span className="icon-chip-icon">
                <IconCheckCircle size={16} />
              </span>
              Honest pricing and customer-focused service
            </span>
          </div>
          <div className="mission-card">
            <div className="mission-card-icon">
              <IconLayers size={24} />
            </div>
            <div className="mission-card-text">
              <strong>Our Mission:</strong>
              <span>Reliable Garage Door Solutions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
