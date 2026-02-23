import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__overlay" />
        <div className="hero__pattern" />
      </div>

      <div className="container hero__content">
        <div className="hero__tag">
          <span className="hero__tag-dot" />
          <span>Est. 1985 — Abohar, Punjab</span>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">Craftsmanship</span>
          <span className="hero__title-line italic">Tailored to</span>
          <span className="hero__title-line gold">Perfection</span>
        </h1>

        <p className="hero__subtitle">
          Kumar Sons tailoring for the modern gentleman. Where tradition meets
          contemporary elegance — every stitch, every detail, every garment
          crafted uniquely for you.
        </p>

        <div className="hero__actions">
          <Link to="/booking" className="btn btn-primary">
            <FiCalendar size={16} />
            Book Appointment
          </Link>
          <Link to="/collections" className="btn btn-outline">
            View Collections
            <FiArrowRight size={16} />
          </Link>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-num">38+</span>
            <span className="hero__stat-label">Years of Excellence</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">10K+</span>
            <span className="hero__stat-label">Happy Clients</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">100%</span>
            <span className="hero__stat-label">Handcrafted</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll to explore</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
