import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    name: "Arjun Mehta",
    role: "CEO, Mehta Enterprises",
    quote:
      "Kumar Sons transformed my entire wardrobe. The attention to detail is extraordinary — every suit fits like a second skin. I wouldn't trust anyone else with my professional appearance.",
    rating: 5,
  },
  {
    name: "Rajveer Singh",
    role: "Groom, Wedding 2024",
    quote:
      "My wedding sherwani was nothing short of a masterpiece. The team understood my vision perfectly and executed it with breathtaking precision. Truly magical craftsmanship.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Fashion Blogger",
    quote:
      "I've been to tailors across India, and Kumar Sons stands in a league of their own. The fabric quality, the stitching, the finishing — all absolutely world-class.",
    rating: 5,
  },
  {
    name: "Vikram Bhatia",
    role: "Director, Legal Affairs",
    quote:
      "As someone who spends long hours in meetings, having clothes that fit perfectly and remain comfortable is crucial. Kumar Sons delivers exactly that — every single time.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () =>
    setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  const t = testimonials[active];

  return (
    <section className="testimonials">
      <div className="testimonials__bg" />
      <div className="container">
        <div className="testimonials__header">
          <span className="section-label">Client Stories</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="divider-gold centered" />
        </div>

        <div className="testimonials__carousel">
          <div className="testimonials__quote-mark">"</div>
          <blockquote className="testimonials__text" key={active}>
            {t.quote}
          </blockquote>
          <div className="testimonials__stars">{"★".repeat(t.rating)}</div>
          <div className="testimonials__author">
            <div className="testimonials__avatar">
              {t.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <p className="testimonials__name">{t.name}</p>
              <p className="testimonials__role">{t.role}</p>
            </div>
          </div>

          <div className="testimonials__controls">
            <button onClick={prev} className="testimonials__btn">
              <FiChevronLeft size={20} />
            </button>
            <div className="testimonials__dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`dot${i === active ? " active" : ""}`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            <button onClick={next} className="testimonials__btn">
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
