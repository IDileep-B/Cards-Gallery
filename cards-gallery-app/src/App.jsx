import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

// Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';

// Pages
import Home from './pages/Home/Home';
import Gallery from './pages/Gallery/Gallery';
import CardDetails from './pages/CardDetails/CardDetails';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';

// Simple Not Found View
const NotFound = () => (
  <div className="container py-5 mt-5 text-center d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
    <h1 className="display-1 fw-bold text-muted">404</h1>
    <h2 className="fw-bold">Page Not Found</h2>
    <p className="text-secondary max-width-400 mt-2">
      Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
    </p>
    <a href="/" className="btn btn-primary mt-4">
      Back to Safety
    </a>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <Router>
        {/* ScrollToTop component will appear floating when scrolling */}
        <ScrollToTop />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Main Content Area (offset top for fixed navbar) */}
        <main className="flex-grow-1" style={{ paddingTop: '50px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:id" element={<CardDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback 404 Route */}
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
