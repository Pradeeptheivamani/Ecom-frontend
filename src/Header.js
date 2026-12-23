import React, { useState } from "react";
import "./Header.css";
import Cart from "./Cart";
import { Link, useNavigate } from "react-router";
import {
  FiClock,
  FiHeart,
  FiMail,
  FiPhone,
  FiPlus,
  FiSearch,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";

const Header = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const navi = useNavigate();

  const handleToggleSearch = () => {
    setShowSearch(!showSearch);
  };

  const handleSearch = () => {
    navi(`/Shop?search=${encodeURIComponent(searchText)}`);
  };

  return (
    <>
      <div className="scroll-container">
        <div className="scroll-text">
          Free shipping. Easy Exchange Available. 200/- Advance Required For Confirmation
        </div>
      </div>

      <div className="header-container">
        <div className="logo">
          <img
            height="50px"
            alt="Shopping Zone Logo"
            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
          />
        </div>

        <div className="menu">
          <Link to="/" style={{ color: "white" }}>HOME</Link>
          <Link to="/Shop" style={{ color: "white" }}>SHOP</Link>
          <Link to="/Category" style={{ color: "white" }}>CATEGORY</Link>
        </div>

        <div className="icons" style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          {showSearch && (
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              style={{ padding: "4px 8px", borderRadius: "5px", border: "none" }}
            />
          )}

          <FiSearch
            size={22}
            color="white"
            style={{ cursor: "pointer" }}
            onClick={handleToggleSearch}
          />
          <Link to="/Login">
            <FiUser size={22} color="white" />
          </Link>
          <Link to="/Wishlist">
            <FiHeart size={22} color="white" />
          </Link>

          {/* Bag icon opens the Cart drawer directly */}
          <FiShoppingBag
            size={22}
            color="white"
            style={{ cursor: "pointer" }}
            onClick={() => setCartOpen(true)}
          />

          <Link
            to="/add-Product"
            style={{ color: "white", display: "flex", alignItems: "center" }}
          >
            <FiPlus size={22} color="white" />
          </Link>
        </div>
      </div>

      {/* Render the Cart Drawer */}
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-column">
          <h4 className="footer-heading">CUSTOMER CARE</h4>
          <div className="footer-care-list">
            <div className="footer-care-item">
              <div className="footer-icon-box">
                <FiClock size={20} color="#000000" />
              </div>
              <div className="footer-care-text">
                <span className="footer-care-label">STORE HOURS</span>
                <span className="footer-care-value">11:00 - 8:00, Monday - Saturday</span>
              </div>
            </div>

            <div className="footer-care-item">
              <div className="footer-icon-box">
                <FiPhone size={20} color="#000000" />
              </div>
              <div className="footer-care-text">
                <span className="footer-care-label">CALL US</span>
                <a href="tel:9825390920" className="footer-care-value footer-link">
                  9825390920
                </a>
              </div>
            </div>

            <div className="footer-care-item">
              <div className="footer-icon-box">
                <FiMail size={20} color="#000000" />
              </div>
              <div className="footer-care-text">
                <span className="footer-care-label">EMAIL US</span>
                <a href="mailto:shoppingzone980@gmail.com" className="footer-care-value footer-link">
                  shoppingzone980@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">HELP &amp; INFORMATION</h4>
          <ul className="footer-links-list">
            <li><a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a></li>
            <li><a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
            <li><a href="#faq" onClick={(e) => e.preventDefault()}>Frequently Asked Questions</a></li>
            <li><a href="#support" onClick={(e) => e.preventDefault()}>Support</a></li>
            <li><a href="#contact" onClick={(e) => e.preventDefault()}>Contact us</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">STAY CONNECTED</h4>
          <p className="footer-connected-text">
            Follow us on social media and stay up to date.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">© 2026 shoppingzone. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Header;
