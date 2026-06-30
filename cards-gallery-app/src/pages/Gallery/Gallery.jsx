import React, { useState } from 'react';
import { cardData } from '../../data/cardData';
import Card from '../../components/Card/Card';
import { FiSearch, FiRefreshCw } from 'react-icons/fi';
import styles from './Gallery.module.css';

const Gallery = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Extract unique categories (including 'All')
  const categories = ['All', ...new Set(cardData.map((card) => card.category))];

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  // Filter logic
  const filteredCards = cardData.filter((card) => {
    const matchesCategory = selectedCategory === 'All' || card.category === selectedCategory;
    const matchesSearch =
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`container py-5 mt-5 fade-in`}>
      {/* Page Header */}
      <div className="text-center mb-5 mt-3">
        <span className={styles.badgeLabel}>Our Collection</span>
        <h1 className={styles.pageTitle}>Interactive Card Gallery</h1>
        <p className={`${styles.pageSubtitle} mx-auto`}>
          Filter and search through our curated list of cards. Hover to zoom images and lift cards. Click details to learn more.
        </p>
      </div>

      {/* Controls: Search and Filter */}
      <div className={`${styles.controlsWrapper} p-4 mb-5`}>
        <div className="row g-4 align-items-center">
          {/* Search Box */}
          <div className="col-lg-4 col-md-5">
            <div className={styles.searchContainer}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search cards..."
                value={searchQuery}
                onChange={handleSearchChange}
                className={`form-control ${styles.searchInput}`}
              />
            </div>
          </div>

          {/* Categories Filter */}
          <div className="col-lg-8 col-md-7">
            <div className="d-flex flex-wrap gap-2 justify-content-md-start justify-content-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`btn ${
                    selectedCategory === category
                      ? styles.activeCategoryBtn
                      : styles.categoryBtn
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredCards.length > 0 ? (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {filteredCards.map((card) => (
            <div key={card.id} className="col">
              <Card card={card} />
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-5">
          <div className={styles.noResultsIcon}>
            <FiSearch size={48} />
          </div>
          <h3 className="fw-bold mt-3">No matching cards found</h3>
          <p className="text-secondary max-width-400 mx-auto">
            Try adjusting your search query or selecting a different category filter.
          </p>
          <button onClick={resetFilters} className="btn btn-primary mt-3 d-inline-flex align-items-center gap-2">
            <FiRefreshCw /> Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
