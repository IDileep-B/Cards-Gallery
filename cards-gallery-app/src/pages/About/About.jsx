import React from 'react';
import { FiUser, FiInfo, FiLayers, FiCheckCircle } from 'react-icons/fi';
import styles from './About.module.css';

const About = () => {
  const student = {
    name: 'Dileep B',
    id: 'CGH2776',
    course: 'Python & React Full Stack Developer',
    batch: 'React & Frontend Frameworks - 2026',
    email: 'dileepworks25@gmail.com'
  };

  const technologies = [
    { name: 'React', version: 'v18.x', desc: 'Component architecture, state, and context management' },
    { name: 'React Router DOM', version: 'v6.x', desc: 'Dynamic, client-side declarative routing' },
    { name: 'CSS Modules', version: 'Native', desc: 'Scoped component-level CSS for clean styling bounds' },
    { name: 'Bootstrap', version: 'v5.x', desc: 'Responsive grid, navigation navbar, and baseline spacing' },
    { name: 'Vite', version: 'v5.x / latest', desc: 'Next-generation lightning-fast frontend dev server and bundler' },
    { name: 'React Icons', version: 'v5.x', desc: 'Clean vector-based iconography across the app' }
  ];

  return (
    <div className={`container py-5 mt-5 fade-in`}>
      {/* Page Header */}
      <div className="text-center mb-5 mt-3">
        <span className={styles.badgeLabel}>Project Info</span>
        <h1 className={styles.pageTitle}>About AuraGallery</h1>
        <p className={`${styles.pageSubtitle} mx-auto`}>
          Detailed project documentation, student credentials, and technical stacks utilized in the assessment.
        </p>
      </div>

      <div className="row g-5">
        {/* Left Column: Student Details */}
        <div className="col-lg-5">
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div className={styles.avatarIcon}>
                <FiUser />
              </div>
              <h2 className={styles.profileName}>{student.name}</h2>
              <span className={styles.profileRole}>Developer / Student</span>
            </div>
            <div className={styles.profileBody}>
              <div className={styles.profileItem}>
                <span className={styles.itemKey}>Student ID</span>
                <span className={styles.itemVal}>{student.id}</span>
              </div>
              <div className={styles.profileItem}>
                <span className={styles.itemKey}>Course</span>
                <span className={styles.itemVal}>{student.course}</span>
              </div>
              <div className={styles.profileItem}>
                <span className={styles.itemKey}>Batch</span>
                <span className={styles.itemVal}>{student.batch}</span>
              </div>
              <div className={styles.profileItem}>
                <span className={styles.itemKey}>Contact Email</span>
                <span className={styles.itemVal}>{student.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Project Information & Technologies Used */}
        <div className="col-lg-7">
          {/* Project Details */}
          <div className={`${styles.infoSection} mb-5`}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className={styles.sectionIcon}>
                <FiInfo />
              </span>
              <h2 className={styles.sectionHeading}>Project Overview</h2>
            </div>
            <p className={styles.infoText}>
              AuraGallery is a responsive React Application designed to test fundamentals of single-page React apps. It implements client-side route routing using React Router DOM, dynamic data fetching via URL params, state persistence (Theme Context), visual cards layout, live filters, and custom CSS Module animations.
            </p>
            <p className={styles.infoText}>
              The application targets fully fluid screens, supporting responsive breakpoints from small mobile viewports (375px) up to ultra-wide desktop monitors (1440px+).
            </p>
          </div>

          {/* Tech Stack List */}
          <div className={styles.infoSection}>
            <div className="d-flex align-items-center gap-2 mb-4">
              <span className={styles.sectionIcon}>
                <FiLayers />
              </span>
              <h2 className={styles.sectionHeading}>Technologies Used</h2>
            </div>

            <div className="row g-3">
              {technologies.map((tech) => (
                <div key={tech.name} className="col-12">
                  <div className={styles.techItem}>
                    <FiCheckCircle className={styles.techCheck} />
                    <div className={styles.techDetails}>
                      <div className="d-flex align-items-baseline gap-2">
                        <h4 className={styles.techName}>{tech.name}</h4>
                        <span className={styles.techVersion}>{tech.version}</span>
                      </div>
                      <p className={styles.techDesc}>{tech.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
