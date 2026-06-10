import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="copyright">
      <p>
        &copy; 2026 GUSTO del Cibo. Made with love in Italy. |{" "}
        <Link to="/contact">Contact Us</Link>
      </p>
    </footer>
  );
}

export default Footer;
