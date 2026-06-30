import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'; 
import styles from './Navbar.module.css';
import logo from '../../assets/Aura.jpg';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const toggleCollapse = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top py-3">
      <div className="container">
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center gap-2"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="AuraGallery Logo"
            className={styles.logoImage}
          />
          <span>AuraGallery</span>
        </Link>

        {/* Action Buttons for Mobile */}
        <div className="d-flex align-items-center gap-2 order-lg-last">
          <button
            onClick={toggleTheme}
            className={styles.themeToggle}
            aria-label="Toggle Light/Dark Theme"
          >
            {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>

          <button
            className="navbar-toggler p-2 border-0"
            type="button"
            onClick={toggleCollapse}
            aria-controls="navbarNav"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        <div
          className={`collapse navbar-collapse ${isOpen ? 'show' : ''} ${styles.navbarCollapse}`}
          id="navbarNav"
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3 text-center">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active ' + styles.activeLink : ''}`
                }
                onClick={closeMenu}
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/gallery"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active ' + styles.activeLink : ''}`
                }
                onClick={closeMenu}
              >
                Gallery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active ' + styles.activeLink : ''}`
                }
                onClick={closeMenu}
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active ' + styles.activeLink : ''}`
                }
                onClick={closeMenu}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
