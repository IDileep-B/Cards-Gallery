import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiHeart, FiCode, FiSmartphone, FiLayout } from 'react-icons/fi';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={`container py-5 mt-5 ${styles.homeContainer}`}>
      {/* Hero Section */}
      <section className={`${styles.heroSection} text-center fade-in`}>
        <div className={styles.heroBackgroundDecoration}></div>
        <span className={styles.badgeLabel}>Welcome to AuraGallery</span>
        <h1 className={styles.heroTitle}>
          Discover the Art of <br />
          <span className={styles.gradientText}>Responsive Interfaces</span>
        </h1>
        <p className={`${styles.heroSubtitle} mx-auto`}>
          A showcase of sleek cards, dynamic layouts, and modern front-end engineering. Toggle themes, search, and navigate seamlessly.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
          <Link to="/gallery" className="btn btn-primary btn-lg d-flex align-items-center gap-2">
            Explore Gallery <FiArrowRight />
          </Link>
          <Link to="/about" className="btn btn-outline-secondary btn-lg">
            About Project
          </Link>
        </div>
      </section>

      {/* Brief Description & Features Grid */}
      <section className={`${styles.featuresSection} mt-5 py-5 fade-in`}>
        <div className="text-center mb-5">
          <h2 className={styles.sectionTitle}>What Makes AuraGallery Special?</h2>
          <p className={styles.sectionSubtitle}>Designed with performance, visual hierarchy, and accessibility in mind.</p>
        </div>

        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiLayout />
              </div>
              <h3 className={styles.featureTitle}>Responsive Layouts</h3>
              <p className={styles.featureText}>
                Crafted using a mobile-first philosophy with Bootstrap Grids and Flexbox. Works seamlessly on phone, tablet, and desktop viewports.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiCode />
              </div>
              <h3 className={styles.featureTitle}>CSS Modules & Bootstrap</h3>
              <p className={styles.featureText}>
                Leverages the layout power of Bootstrap paired with scoped, local styling from CSS Modules, ensuring modular code isolation.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiHeart />
              </div>
              <h3 className={styles.featureTitle}>Interactive Details</h3>
              <p className={styles.featureText}>
                Enriched with transitions, custom theme toggle, responsive cards, category badges, dynamic route parameters, and list search.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
