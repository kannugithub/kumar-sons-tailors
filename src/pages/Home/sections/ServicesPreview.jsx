import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const services = [
  {
    icon: '🤵',
    title: 'Bespoke Suits',
    desc: 'Entirely custom-made suits crafted to your exact measurements and style preferences.',
    color: '#c9a84c',
  },
  {
    icon: '👔',
    title: 'Shirt Tailoring',
    desc: 'Perfect-fit custom shirts in premium fabrics from around the world.',
    color: '#2855a0',
  },
  {
    icon: '💍',
    title: 'Wedding & Groom',
    desc: 'Make your special day unforgettable with bespoke wedding attire.',
    color: '#c9a84c',
  },
  {
    icon: '🏢',
    title: 'Corporate Luxury',
    desc: 'Elevated corporate wardrobes that command presence and authority.',
    color: '#2855a0',
  },
  {
    icon: '✂️',
    title: 'Alterations',
    desc: 'Expert alterations to ensure any garment fits you perfectly.',
    color: '#c9a84c',
  },
  {
    icon: '🧶',
    title: 'Fabric Consultation',
    desc: 'Expert guidance on premium fabrics, patterns, and styling options.',
    color: '#2855a0',
  },
];

export default function ServicesPreview() {
  return (
    <section className="services-preview section-padding">
      <div className="container">
        <div className="services-preview__header">
          <div>
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Our Expertise</h2>
            <div className="divider-gold" />
            <p className="section-subtitle">
              From bespoke suits to intricate alterations, every service is delivered with unparalleled attention to detail and craftsmanship.
            </p>
          </div>
          <Link to="/services" className="btn btn-outline">
            All Services <FiArrowRight size={16} />
          </Link>
        </div>

        <div className="services-preview__grid">
          {services.map((service, i) => (
            <div key={i} className="service-card" style={{ '--accent': service.color }}>
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.desc}</p>
              <Link to="/services" className="service-card__link">
                Learn More <FiArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
