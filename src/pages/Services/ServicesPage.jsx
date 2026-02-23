import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import "./ServicesPage.scss";
import royalBlue from "../../assets/royal-blue.jpg";

const services = [
  {
    id: 1,
    icon: "🤵",
    title: "Bespoke Suits",
    tagline: "The Ultimate Expression of Style",
    desc: "A truly bespoke suit begins with a blank canvas. Every element — from the cut and silhouette to the lining and buttons — is chosen and crafted specifically for you. Our master tailors take over 30 measurements to ensure an impeccable fit.",
    features: [
      "30+ custom measurements",
      "Hand-stitched canvas construction",
      "Choice of 500+ premium fabrics",
      "Unlimited fittings included",
      "6-8 week turnaround",
    ],
    price: "Starting from ₹35,000",
    image: royalBlue,
  },
  {
    id: 2,
    icon: "💍",
    title: "Wedding & Groom",
    tagline: "Dressed for Your Most Important Day",
    desc: "Your wedding day deserves extraordinary attire. We create stunning sherwanis, bandhgalas, and contemporary fusion suits that blend tradition with modern elegance. Each piece is a work of art, adorned with intricate handwork and premium embellishments.",
    features: [
      "Traditional & contemporary styles",
      "Hand embroidery available",
      "Coordinating groomsmen outfits",
      "Rush service available",
      "Dedicated wedding consultant",
    ],
    price: "Starting from ₹55,000",
    image: royalBlue,
  },
  {
    id: 3,
    icon: "🏢",
    title: "Corporate Luxury",
    tagline: "Dress for the Position You Aspire To",
    desc: "In the boardroom, first impressions are everything. Our corporate tailoring service creates power suits and professional wardrobes that command respect and project authority. We work with executives and professionals to build complete, versatile wardrobes.",
    features: [
      "Complete wardrobe packages",
      "Business travel consultation",
      "Wrinkle-resistant fabric options",
      "Express alterations service",
      "Corporate account discounts",
    ],
    price: "Starting from ₹28,000",
    image: royalBlue,
  },
  {
    id: 4,
    icon: "👔",
    title: "Shirt Tailoring",
    tagline: "The Foundation of Every Great Outfit",
    desc: "A perfectly tailored shirt elevates every outfit. Choose from our curated selection of premium Egyptian cotton, Italian linen, and Swiss poplin fabrics. From collar style to cuff detail, every element is customized to your preference.",
    features: [
      "100+ premium fabrics",
      "15+ collar styles",
      "Custom monogramming",
      "Perfect sleeve length",
      "2-3 week turnaround",
    ],
    price: "Starting from ₹4,500",
    image: royalBlue,
  },
  {
    id: 5,
    icon: "✂️",
    title: "Expert Alterations",
    tagline: "Perfect Fit, Every Time",
    desc: "Even the finest ready-to-wear garment needs adjustments. Our expert alteration service transforms ill-fitting clothes into perfectly tailored pieces. From simple hemming to complex structural adjustments, we handle it all with precision.",
    features: [
      "Same-day service available",
      "All garment types accepted",
      "Shape restoration",
      "Zipper & button replacement",
      "Competitive pricing",
    ],
    price: "Starting from ₹500",
    image: royalBlue,
  },
  {
    id: 6,
    icon: "🧶",
    title: "Fabric Consultation",
    tagline: "Discover the World's Finest Textiles",
    desc: "Not sure what fabric best suits your needs? Our fabric experts guide you through our extensive collection of premium textiles sourced from the world's finest mills. We help you understand weight, weave, and care requirements for each fabric.",
    features: [
      "500+ fabric swatches",
      "Italian & English mill fabrics",
      "Seasonal fabric guidance",
      "Pattern & color matching",
      "Complimentary consultation",
    ],
    price: "Complimentary Service",
    image: royalBlue,
  },
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      <div className="page-hero">
        <div
          className="page-hero__bg"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80')`,
          }}
        />
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <span className="section-label">Our Expertise</span>
          <h1 className="page-hero__title">Tailoring Services</h1>
          <div className="divider-gold" />
          <p className="page-hero__subtitle">
            From consultation to delivery, every service is crafted with
            excellence.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: "5rem 2rem" }}>
        <div className="services-list">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`service-detail ${i % 2 === 1 ? "reverse" : ""}`}
            >
              <div className="service-detail__image">
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="service-detail__price-badge">{s.price}</div>
              </div>
              <div className="service-detail__content">
                <span className="service-detail__icon">{s.icon}</span>
                <span className="section-label">{s.tagline}</span>
                <h2 className="service-detail__title">{s.title}</h2>
                <div className="divider-gold" />
                <p className="service-detail__desc">{s.desc}</p>
                <ul className="service-detail__features">
                  {s.features.map((f, j) => (
                    <li key={j}>
                      <FiCheck className="check-icon" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="service-detail__actions">
                  <Link to="/booking" className="btn btn-primary">
                    Book This Service <FiArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
