import { Link } from 'react-router-dom';
import { FiCalendar, FiPhone } from 'react-icons/fi';

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-section__bg" />
      <div className="container">
        <div className="cta-section__content">
          <span className="section-label">Ready to Begin?</span>
          <h2 className="cta-section__title">
            Your Perfect Suit<br />Awaits <em>You</em>
          </h2>
          <p className="cta-section__text">
            Take the first step towards owning a garment that truly reflects who you are. Book your complimentary consultation today.
          </p>
          <div className="cta-section__actions">
            <Link to="/booking" className="btn btn-primary">
              <FiCalendar size={16} />
              Book Free Consultation
            </Link>
            <a href="tel:+911234567890" className="btn btn-outline">
              <FiPhone size={16} />
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
