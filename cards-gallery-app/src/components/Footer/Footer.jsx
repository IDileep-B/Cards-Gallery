import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiLayers } from 'react-icons/fi';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row justify-content-between align-items-center g-4">
          <div className="col-md-4 text-center text-md-start">
            <Link to="/" className="d-flex align-items-center justify-content-center justify-content-md-start gap-2 mb-2">
              <span className={styles.footerLogoIcon}>
                <FiLayers />
              </span>
              <span className={styles.footerBrand}>AuraGallery</span>
            </Link>
            <p className={styles.footerDesc}>
              A premium, fully responsive React gallery application featuring React Router, CSS Modules, and dynamic page state.
            </p>
          </div>

          <div className="col-md-4 text-center">
            <ul className="list-inline mb-0">
              <li className="list-inline-item mx-2">
                <Link to="/" className={styles.footerLink}>Home</Link>
              </li>
              <li className="list-inline-item mx-2">
                <Link to="/gallery" className={styles.footerLink}>Gallery</Link>
              </li>
              <li className="list-inline-item mx-2">
                <Link to="/about" className={styles.footerLink}>About</Link>
              </li>
              <li className="list-inline-item mx-2">
                <Link to="/contact" className={styles.footerLink}>Contact</Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3 mb-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="GitHub">
                <FiGithub />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="mailto:student@example.com" className={styles.socialIcon} aria-label="Email">
                <FiMail />
              </a>
            </div>
            <p className={styles.footerCopyright}>
              &copy; {currentYear} AuraGallery. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
