import React, { useState } from 'react';
import { FiSend, FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters long';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Process submission
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Auto-hide success modal/message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className={`container py-5 mt-5 fade-in`}>
      {/* Page Header */}
      <div className="text-center mb-5 mt-3">
        <span className={styles.badgeLabel}>Get In Touch</span>
        <h1 className={styles.pageTitle}>Contact Us</h1>
        <p className={`${styles.pageSubtitle} mx-auto`}>
          Have any questions or feedback? Fill out the form below, and we will get back to you shortly.
        </p>
      </div>

      <div className="row g-5 max-width-1000 mx-auto">
        {/* Left Column: Contact details info */}
        <div className="col-lg-5">
          <div className={styles.infoContainer}>
            <h2 className={styles.infoTitle}>Contact Details</h2>
            <p className={styles.infoText}>
              Feel free to reach out to us through the direct contact details or the social links below.
            </p>

            <div className={styles.detailsList}>
              <div className={styles.detailItem}>
                <span className={styles.detailIcon}>
                  <FiMail />
                </span>
                <div>
                  <span className={styles.detailLabel}>Email Address</span>
                  <a href="mailto:support@auragallery.com" className={styles.detailValue}>
                    dileepworks25@gmail.com
                  </a>
                </div>
              </div>

              <div className={styles.detailItem}>
                <span className={styles.detailIcon}>
                  <FiPhone />
                </span>
                <div>
                  <span className={styles.detailLabel}>Phone Number</span>
                  <a href="tel:+1234567890" className={styles.detailValue}>
                    +91 (741) 6199 806
                  </a>
                </div>
              </div>

              <div className={styles.detailItem}>
                <span className={styles.detailIcon}>
                  <FiMapPin />
                </span>
                <div>
                  <span className={styles.detailLabel}>Our Location</span>
                  <span className={styles.detailValue}>
                    Seven Hills Valley, India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="col-lg-7">
          <div className={styles.formCard}>
            {/* Success state overlay */}
            {isSuccess && (
              <div className={styles.successOverlay}>
                <div className="text-center p-4">
                  <FiCheckCircle className={styles.successIcon} />
                  <h3 className="fw-bold mt-3">Message Sent!</h3>
                  <p className="text-secondary mt-2">
                    Thank you for reaching out. We have successfully received your message.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="btn btn-primary mt-3"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Name Input */}
              <div className="mb-4">
                <label htmlFor="name" className={styles.formLabel}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control ${errors.name ? 'is-invalid ' + styles.errorInput : ''}`}
                  placeholder="Enter your name"
                  disabled={isSubmitting}
                />
                {errors.name && <div className="invalid-feedback mt-1">{errors.name}</div>}
              </div>

              {/* Email Input */}
              <div className="mb-4">
                <label htmlFor="email" className={styles.formLabel}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control ${errors.email ? 'is-invalid ' + styles.errorInput : ''}`}
                  placeholder="Enter your Email"
                  disabled={isSubmitting}
                />
                {errors.email && <div className="invalid-feedback mt-1">{errors.email}</div>}
              </div>

              {/* Message Textarea */}
              <div className="mb-4">
                <label htmlFor="message" className={styles.formLabel}>
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`form-control ${errors.message ? 'is-invalid ' + styles.errorInput : ''}`}
                  placeholder="Describe your message..."
                  disabled={isSubmitting}
                />
                {errors.message && <div className="invalid-feedback mt-1">{errors.message}</div>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn btn-primary w-100 ${styles.submitBtn}`}
              >
                {isSubmitting ? (
                  <span className="d-flex align-items-center justify-content-center gap-2">
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    <span>Sending Message...</span>
                  </span>
                ) : (
                  <span className="d-flex align-items-center justify-content-center gap-2">
                    <FiSend />
                    <span>Send Message</span>
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
