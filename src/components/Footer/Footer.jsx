import { Link } from "react-router-dom";
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from "react-icons/fi";
import logo from "../../assets/logo.png";
import "./Footer.scss";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="footer__logo">
                <img src={logo} alt="Kumar Sons Tailors" />
                <div>
                  <span className="brand-name">Kumar Sons</span>
                  <span className="brand-sub">Tailors</span>
                </div>
              </div>
              <p>
                Crafting bespoke elegance for the discerning gentleman since
                1985. Every stitch tells a story of uncompromising quality and
                timeless style.
              </p>
              <div className="footer__social">
                <a href="#" aria-label="Instagram">
                  <FiInstagram />
                </a>
                <a href="#" aria-label="Facebook">
                  <FiFacebook />
                </a>
                <a href="#" aria-label="Twitter">
                  <FiTwitter />
                </a>
              </div>
            </div>

            <div className="footer__links">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/services">Our Services</Link>
                </li>
                <li>
                  <Link to="/collections">Collections</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/booking">Book Appointment</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className="footer__links">
              <h4>Our Services</h4>
              <ul>
                <li>
                  <Link to="/services">Bespoke Suits</Link>
                </li>
                <li>
                  <Link to="/services">Wedding & Groom</Link>
                </li>
                <li>
                  <Link to="/services">Corporate Tailoring</Link>
                </li>
                <li>
                  <Link to="/services">Shirt Tailoring</Link>
                </li>
                <li>
                  <Link to="/services">Alterations</Link>
                </li>
                <li>
                  <Link to="/services">Fabric Consultation</Link>
                </li>
              </ul>
            </div>

            <div className="footer__contact">
              <h4>Contact Info</h4>
              <ul>
                <li>
                  <FiMapPin />
                  <span>123 Tailors Lane, Abohar, Punjab 152116</span>
                </li>
                <li>
                  <FiPhone />
                  <a href="tel:+911234567890">+91 12345 67890</a>
                </li>
                <li>
                  <FiMail />
                  <a href="mailto:info@kumarsonstailors.com">
                    info@kumarsonstailors.com
                  </a>
                </li>
                <li>
                  <FiClock />
                  <span>Mon–Sat: 10am – 8pm</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>
            &copy; {year} Kumar Sons Tailors. All rights reserved. Crafted with
            ✦ and precision.
          </p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
