import { useDispatch, useSelector } from 'react-redux';
import {
  updateFormField, resetForm,
  submitBookingStart, submitBookingSuccess, submitBookingError,
  selectFormData, selectBookingStatus
} from '../../store/bookingSlice';
import toast from 'react-hot-toast';
import { FiCalendar, FiUser, FiMail, FiPhone, FiMapPin, FiMessageSquare } from 'react-icons/fi';
import './BookingPage.scss';

const services = [
  'Bespoke Suit', 'Wedding & Groom', 'Corporate Tailoring',
  'Shirt Tailoring', 'Alterations', 'Fabric Consultation', 'Other',
];

const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM',
  '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM',
];

export default function BookingPage() {
  const dispatch = useDispatch();
  const formData = useSelector(selectFormData);
  const status = useSelector(selectBookingStatus);

  const handleChange = (field) => (e) =>
    dispatch(updateFormField({ field, value: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.service || !formData.date) {
      toast.error('Please fill all required fields.');
      return;
    }
    dispatch(submitBookingStart());
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    dispatch(submitBookingSuccess());
    toast.success('🎉 Appointment booked! We\'ll contact you within 24 hours.');
  };

  return (
    <div className="booking-page">
      <div className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1594938298603-c8148c4b2d74?w=1600&q=80')` }} />
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <span className="section-label">Book Now</span>
          <h1 className="page-hero__title">Appointment</h1>
          <div className="divider-gold" />
          <p className="page-hero__subtitle">Your bespoke journey begins with a single consultation.</p>
        </div>
      </div>

      <div className="container booking-container">
        <div className="booking-grid">
          <div className="booking-info">
            <span className="section-label">What to Expect</span>
            <h2 className="section-title">Your Tailoring <em>Session</em></h2>
            <div className="divider-gold" />

            <div className="booking-steps">
              {[
                { icon: '👋', title: 'Welcome & Intro', desc: 'Meet your dedicated tailor and discuss your needs and preferences.' },
                { icon: '📏', title: 'Measurements', desc: 'Precise measurements taken by our expert team for a perfect fit.' },
                { icon: '🧶', title: 'Fabric Selection', desc: 'Browse our curated collection of premium fabrics from world-class mills.' },
                { icon: '✅', title: 'Confirmation', desc: 'Receive a detailed quote and timeline for your bespoke garment.' },
              ].map((step, i) => (
                <div key={i} className="booking-step">
                  <span className="booking-step__icon">{step.icon}</span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="booking-contact-info">
              <h4>Or reach us directly</h4>
              <div className="booking-contact-item">
                <FiPhone className="contact-icon" />
                <a href="tel:+911234567890">+91 12345 67890</a>
              </div>
              <div className="booking-contact-item">
                <FiMail className="contact-icon" />
                <a href="mailto:appointments@kumarsonstailors.com">appointments@kumarsonstailors.com</a>
              </div>
              <div className="booking-contact-item">
                <FiMapPin className="contact-icon" />
                <span>123 Tailors Lane, Ludhiana, Punjab 141001</span>
              </div>
            </div>
          </div>

          <div className="booking-form-wrapper">
            {status === 'success' ? (
              <div className="booking-success">
                <div className="booking-success__icon">✦</div>
                <h3>Appointment Confirmed!</h3>
                <p>Thank you for choosing Kumar Sons Tailors. Our team will contact you within 24 hours to confirm your appointment details.</p>
                <button className="btn btn-outline" onClick={() => dispatch(resetForm())}>
                  Book Another
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <div className="booking-form__header">
                  <span className="section-label">Appointment Details</span>
                  <h3>Book Your Session</h3>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label><FiUser size={14} /> Full Name *</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange('name')}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label><FiPhone size={14} /> Phone *</label>
                    <input
                      type="tel"
                      placeholder="+91 00000 00000"
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label><FiMail size={14} /> Email Address *</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange('email')}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Service Required *</label>
                  <select value={formData.service} onChange={handleChange('service')} required>
                    <option value="">Select a service</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label><FiCalendar size={14} /> Preferred Date *</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={handleChange('date')}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Preferred Time</label>
                    <select value={formData.time} onChange={handleChange('time')}>
                      <option value="">Select time</option>
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label><FiMapPin size={14} /> Location / Branch</label>
                  <input
                    type="text"
                    placeholder="Ludhiana Main Branch"
                    value={formData.location}
                    onChange={handleChange('location')}
                  />
                </div>

                <div className="form-group">
                  <label><FiMessageSquare size={14} /> Additional Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your style preferences, occasion, fabric preferences, etc."
                    value={formData.notes}
                    onChange={handleChange('notes')}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Booking...' : '✦ Confirm Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
