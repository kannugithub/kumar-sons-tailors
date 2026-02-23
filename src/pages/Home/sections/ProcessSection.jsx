const steps = [
  { num: '01', icon: '💬', title: 'Consultation', desc: 'We begin with an in-depth consultation to understand your style, occasion, and preferences.' },
  { num: '02', icon: '📐', title: 'Measurement', desc: 'Precise measurements are taken by our expert tailors to ensure a perfect, personalized fit.' },
  { num: '03', icon: '✂️', title: 'Craft', desc: 'Your garment is meticulously crafted by hand using the finest fabrics and techniques.' },
  { num: '04', icon: '🎁', title: 'Deliver', desc: 'Your bespoke piece is delivered, fitted, and finished to absolute perfection.' },
];

export default function ProcessSection() {
  return (
    <section className="process section-padding">
      <div className="container">
        <div className="process__header">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">The Tailoring <em>Journey</em></h2>
          <div className="divider-gold centered" />
        </div>

        <div className="process__steps">
          {steps.map((step, i) => (
            <div key={i} className="process-step">
              <div className="process-step__number">{step.num}</div>
              <div className="process-step__icon">{step.icon}</div>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__desc">{step.desc}</p>
              {i < steps.length - 1 && <div className="process-step__connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
