import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/images/navbar_logo.png"; // logoni shu yerdan oladi

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header >
     <nav className="navbar">
        <div className="container">

          <img src={logo} alt="logo" className="logo" />

          <ul className={`nav-list ${open ? "show" : ""}`}>
            <li><Link to="/" onClick={() => setOpen(false)}>HOME</Link></li>
            <li><Link to="/about" onClick={() => setOpen(false)}>ABOUT US</Link></li>
            <li><Link to="/create" onClick={() => setOpen(false)}>CREATE YOUR PLAN</Link></li>
          </ul>

          <button className={`hamburger ${open ? "active" : ""}`} onClick={() => setOpen(!open)}>
            <span></span><span></span><span></span>
          </button>

        </div>
      </nav>
    </header>
  );
}

export default Header;
