import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

function Header() {
  // Controls the mobile dropdown menu (open / closed).
  const [menuOpen, setMenuOpen] = useState(false);
  const { wishlist } = useWishlist();

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header>
      <Link to="/" className="logo" onClick={closeMenu}>
        GUSTO
      </Link>

      <div className="bx bx-menu" id="menu-icon" onClick={toggleMenu}></div>

      <ul className={menuOpen ? "navbar active" : "navbar"}>
        <li>
          <NavLink to="/" onClick={closeMenu} end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/menu" onClick={closeMenu}>
            Menu
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink to="/wishlist" onClick={closeMenu}>
            Wishlist
            {wishlist.length > 0 ? (
              <span className="badge">{wishlist.length}</span>
            ) : null}
          </NavLink>
        </li>
      </ul>
    </header>
  );
}

export default Header;
