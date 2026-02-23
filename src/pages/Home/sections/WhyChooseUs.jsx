const reasons = [
  { num: '01', title: 'Master Craftsmen', desc: 'Over three decades of tailoring expertise passed down through generations.' },
  { num: '02', title: 'Premium Fabrics', desc: 'Sourced from the finest mills in Italy, England, and across South Asia.' },
  { num: '03', title: 'Perfect Fit Guarantee', desc: 'We ensure every garment fits impeccably with unlimited adjustments.' },
  { num: '04', title: 'Timely Delivery', desc: 'We respect your time — all orders delivered on schedule, without compromise.' },
];

export default function WhyChooseUs() {
  return (
    <section className="why-choose section-padding">
      <div className="why-choose__bg" />
      <div className="container">
        <div className="why-choose__inner">
          <div className="why-choose__left">
            <span className="section-label">Why Kumar Sons</span>
            <h2 className="section-title">The Art of<br /><em>Bespoke Tailoring</em></h2>
            <div className="divider-gold" />
            <p className="section-subtitle">
              We don't just make clothes — we create wearable art. Each garment is a testament to decades of mastery, passion, and an unwavering pursuit of perfection.
            </p>
            <div className="why-choose__badge">
              <div className="badge-ring">
                <span className="badge-num">38</span>
                <span className="badge-text">Years</span>
              </div>
              <div>
                <p className="badge-title">Years of Excellence</p>
                <p className="badge-sub">Trusted by thousands of discerning clients</p>
              </div>
            </div>
          </div>

          <div className="why-choose__right">
            {reasons.map((r, i) => (
              <div key={i} className="reason-card">
                <span className="reason-num">{r.num}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
