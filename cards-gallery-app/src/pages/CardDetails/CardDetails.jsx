import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { cardData } from '../../data/cardData';
import { FiArrowLeft, FiTag, FiCalendar, FiClock } from 'react-icons/fi';
import styles from './CardDetails.module.css';

const CardDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the card by ID
  const card = cardData.find((item) => item.id === parseInt(id));

  // If card is not found, show error state
  if (!card) {
    return (
      <div className="container py-5 mt-5 text-center">
        <h2 className="fw-bold mt-5">Card Not Found</h2>
        <p className="text-secondary">The item you are looking for does not exist or has been removed.</p>
        <Link to="/gallery" className="btn btn-primary mt-3">
          Back to Gallery
        </Link>
      </div>
    );
  }

  const { title, category, description, fullDescription, image, details } = card;

  return (
    <div className={`container py-5 mt-5 fade-in`}>
      {/* Back Button Link */}
      <div className="mb-4 mt-3">
        <Link to="/gallery" className={styles.backBtn}>
          <FiArrowLeft size={18} />
          <span>Back to Gallery</span>
        </Link>
      </div>

      <div className="row g-5">
        {/* Large Image Column */}
        <div className="col-lg-6">
          <div className={styles.imageContainer}>
            <img src={image} alt={title} className={styles.largeImage} />
            <span className={styles.categoryBadge}>{category}</span>
          </div>
        </div>

        {/* Info Column */}
        <div className="col-lg-6">
          <div className={styles.detailsContent}>
            <h1 className={styles.cardTitle}>{title}</h1>
            <p className={styles.shortDescription}>{description}</p>
            
            <div className={styles.divider}></div>
            
            <h3 className={styles.sectionHeading}>Overview</h3>
            <p className={styles.fullDescription}>{fullDescription}</p>

            <div className={styles.divider}></div>

            {/* Additional Information Section */}
            <h3 className={styles.sectionHeading}>Additional Information</h3>
            <div className={`row g-3 ${styles.infoGrid}`}>
              {Object.entries(details).map(([key, value]) => (
                <div key={key} className="col-sm-6">
                  <div className={styles.infoCard}>
                    <span className={styles.infoKey}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className={styles.infoValue}>{value}</span>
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

export default CardDetails;
