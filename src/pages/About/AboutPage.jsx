import './AboutPage.scss';

const team = [
  { name: 'Ramesh Kumar', role: 'Master Tailor & Founder', exp: '38 Years', initials: 'RK' },
  { name: 'Suresh Kumar', role: 'Head of Bespoke', exp: '22 Years', initials: 'SK' },
  { name: 'Amit Sharma', role: 'Wedding Specialist', exp: '15 Years', initials: 'AS' },
  { name: 'Rohan Kapoor', role: 'Fabric Consultant', exp: '10 Years', initials: 'RK' },
];

const milestones = [
  { year: '1985', title: 'Founded', desc: 'Kumar Sons Tailors opens its doors in Ludhiana with a single master tailor and a vision for excellence.' },
  { year: '1995', title: 'Expansion', desc: 'Expanded our showroom and introduced bespoke consultation services to meet growing demand.' },
  { year: '2005', title: 'Award Recognition', desc: 'Received the Best Tailor Award from the Punjab Fashion Council for outstanding craftsmanship.' },
  { year: '2015', title: 'Wedding Collection', desc: 'Launched our exclusive wedding and bridal wear line, serving over 500 couples annually.' },
  { year: '2024', title: 'Digital Evolution', desc: 'Launched our digital presence to bring bespoke tailoring to clients across India.' },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1600&q=80')` }} />
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <span className="section-label">Our Story</span>
          <h1 className="page-hero__title">About Us</h1>
          <div className="divider-gold" />
          <p className="page-hero__subtitle">38 years of passion, precision, and perfection.</p>
        </div>
      </div>

      {/* Brand Story */}
      <section className="about-story section-padding">
        <div className="container">
          <div className="about-story__grid">
            <div className="about-story__left">
              <span className="section-label">Our Heritage</span>
              <h2 className="section-title">A Legacy of<br /><em>Craftsmanship</em></h2>
              <div className="divider-gold" />
              <p>Founded in 1985 by master tailor Ramesh Kumar, Kumar Sons Tailors began as a humble workshop in the heart of Ludhiana. With nothing but extraordinary skill, an eye for perfection, and an unwavering commitment to quality, Ramesh transformed a small atelier into one of Punjab's most respected tailoring houses.</p>
              <p>Today, led by the second generation of the Kumar family, we continue that legacy with pride. We blend time-honored techniques passed down through generations with contemporary design sensibility to create garments that are both timeless and modern.</p>
              <p>Every suit, shirt, and garment that leaves our workshop carries with it decades of expertise, the finest materials from around the world, and above all — a deeply personal touch that no machine can replicate.</p>
            </div>
            <div className="about-story__right">
              <div className="about-story__image">
                <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&q=80" alt="Our Workshop" />
                <div className="about-story__badge">
                  <span className="badge-big">38</span>
                  <span>Years of<br />Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="about-timeline section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">Milestones of <em>Excellence</em></h2>
            <div className="divider-gold centered" />
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-item__content">
                  <span className="timeline-item__year">{m.year}</span>
                  <h3 className="timeline-item__title">{m.title}</h3>
                  <p className="timeline-item__desc">{m.desc}</p>
                </div>
                <div className="timeline-item__dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label">The Craftsmen</span>
            <h2 className="section-title">Meet Our <em>Experts</em></h2>
            <div className="divider-gold centered" />
            <p className="section-subtitle" style={{ margin: '1rem auto', textAlign: 'center' }}>
              Our team of master tailors brings decades of combined experience in bespoke tailoring.
            </p>
          </div>
          <div className="team-grid">
            {team.map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-card__avatar">{member.initials}</div>
                <div className="team-card__exp">{member.exp}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values section-padding">
        <div className="about-values__bg" />
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label">What We Stand For</span>
            <h2 className="section-title">Our <em>Values</em></h2>
            <div className="divider-gold centered" />
          </div>
          <div className="values-grid">
            {[
              { icon: '🎯', title: 'Precision', desc: 'Every measurement, every cut, every stitch is executed with absolute precision.' },
              { icon: '💎', title: 'Quality', desc: 'We source only the finest fabrics and materials from premium mills worldwide.' },
              { icon: '🤝', title: 'Integrity', desc: 'Honest pricing, transparent processes, and relationships built on trust.' },
              { icon: '🔥', title: 'Passion', desc: 'Tailoring is not just our profession — it is our passion and our calling.' },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <span className="value-card__icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
