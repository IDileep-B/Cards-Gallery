import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import styles from './Card.module.css';

const Card = ({ card }) => {
  const { id, title, category, description, image } = card;

  return (
    <div className={styles.cardContainer}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.cardImage} loading="lazy" />
        <span className={styles.categoryBadge}>{category}</span>
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
        <Link to={`/gallery/${id}`} className={styles.actionBtn}>
          <span>View Details</span>
          <span className={styles.btnIcon}>
            <FiArrowRight />
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Card;
