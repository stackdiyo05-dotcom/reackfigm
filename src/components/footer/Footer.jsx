import React from "react";
import "./Footer.css"; 
import logo from "../../assets/images/footerlogo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">

        {/* LOGO */}
        <div className="footer-logo">
          <a href="/">
            <img src={logo} alt="Coffee Roasters logo" className="footer-logo-img" />
          </a>
        </div>

        {/* NAVIGATION */}
        <nav className="footer-nav">
          <ul className="footer-links">
            <li><a href="/" className="footer-link">Home</a></li>
            <li><a href="/about" className="footer-link">About Us</a></li>
            <li><a href="/create" className="footer-link">Create Your Plan</a></li>
          </ul>
        </nav>

        {/* SOCIAL ICONS */}
        <nav className="footer-social">
          <ul className="social-links">
            <li><a href="#"><i className="fa-brands fa-square-facebook"></i></a></li>
            <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
            <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
          </ul>
        </nav>

      </div>
    </footer>
  );
};

export default Footer;
