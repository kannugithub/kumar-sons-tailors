// import { useState, useEffect } from "react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { toggleCart } from "../../store/cartSlice";
// import { toggleNav, closeNav, selectNavOpen } from "../../store/uiSlice";
// import { selectCartCount } from "../../store/cartSlice";
// import { FiShoppingBag } from "react-icons/fi";
// import logo from "../../assets/logo.png";
// import "./Navbar.scss";

// const navLinks = [
//   { path: "/", label: "Home" },
//   { path: "/services", label: "Services" },
//   { path: "/collections", label: "Collections" },
//   { path: "/about", label: "About" },
//   { path: "/contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const dispatch = useDispatch();
//   const navOpen = useSelector(selectNavOpen);
//   const cartCount = useSelector(selectCartCount);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     document.body.style.overflow = navOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [navOpen]);

//   const handleNavLinkClick = () => dispatch(closeNav());

//   return (
//     <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
//       <Link to="/" className="navbar__logo" onClick={handleNavLinkClick}>
//         <img src={logo} alt="Kumar Sons Tailors" />
//         <div className="navbar__logo-text">
//           <span>Kumar Sons</span>
//           <span>Tailors</span>
//         </div>
//       </Link>

//       <nav className="navbar__nav">
//         {navLinks.map((link) => (
//           <NavLink
//             key={link.path}
//             to={link.path}
//             className={({ isActive }) =>
//               `navbar__link${isActive ? " active" : ""}`
//             }
//             end={link.path === "/"}
//           >
//             {link.label}
//           </NavLink>
//         ))}
//       </nav>

//       <div className="navbar__actions">
//         <button
//           className="navbar__cart-btn"
//           onClick={() => dispatch(toggleCart())}
//         >
//           <FiShoppingBag size={16} />
//           <span>Cart</span>
//           {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
//         </button>
//         <button
//           className="navbar__book-btn"
//           onClick={() => {
//             navigate("/booking");
//             dispatch(closeNav());
//           }}
//         >
//           Book Appointment
//         </button>
//         <button
//           className={`navbar__hamburger${navOpen ? " open" : ""}`}
//           onClick={() => dispatch(toggleNav())}
//           aria-label="Toggle navigation"
//         >
//           <span />
//           <span />
//           <span />
//         </button>
//       </div>

//       <div className={`navbar__mobile-menu${navOpen ? " open" : ""}`}>
//         {navLinks.map((link, i) => (
//           <NavLink
//             key={link.path}
//             to={link.path}
//             end={link.path === "/"}
//             onClick={handleNavLinkClick}
//             style={{ animationDelay: `${i * 0.08}s` }}
//           >
//             {link.label}
//           </NavLink>
//         ))}
//         <div className="mobile-divider" />
//         <button
//           className="btn btn-primary mobile-cta"
//           onClick={() => {
//             navigate("/booking");
//             dispatch(closeNav());
//           }}
//         >
//           Book Appointment
//         </button>
//       </div>
//     </header>
//   );
// }

import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "../../store/cartSlice";
import { toggleNav, closeNav, selectNavOpen } from "../../store/uiSlice";
import { selectCartCount } from "../../store/cartSlice";
import { FiShoppingBag } from "react-icons/fi";
import logo from "../../assets/logo.png";
import "./Navbar.scss";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/collections", label: "Collections" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const dispatch = useDispatch();
  const navOpen = useSelector(selectNavOpen);
  const cartCount = useSelector(selectCartCount);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  const handleNavLinkClick = () => dispatch(closeNav());

  return (
    <header
      className={`navbar ${scrolled ? "scrolled" : ""} ${navOpen ? "menu-open" : ""}`}
    >
      <Link to="/" className="navbar__logo" onClick={handleNavLinkClick}>
        <img src={logo} alt="Kumar Sons Tailors" />
        <div className="navbar__logo-text">
          <span>Kumar Sons</span>
          <span>Tailors</span>
        </div>
      </Link>

      <nav className="navbar__nav">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `navbar__link${isActive ? " active" : ""}`
            }
            end={link.path === "/"}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="navbar__actions">
        <button
          className="navbar__cart-btn"
          onClick={() => dispatch(toggleCart())}
        >
          <FiShoppingBag size={16} />
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
        <button
          className="navbar__book-btn"
          onClick={() => {
            navigate("/booking");
            dispatch(closeNav());
          }}
        >
          Book Appointment
        </button>
        <button
          className={`navbar__hamburger${navOpen ? " open" : ""}`}
          onClick={() => dispatch(toggleNav())}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar__mobile-menu${navOpen ? " open" : ""}`}>
        {navLinks.map((link, i) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            onClick={handleNavLinkClick}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            {link.label}
          </NavLink>
        ))}
        <div className="mobile-divider" />
        <button
          className="btn btn-primary mobile-cta"
          onClick={() => {
            navigate("/booking");
            dispatch(closeNav());
          }}
        >
          Book Appointment
        </button>
      </div>
    </header>
  );
}
