import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Global Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import WhatsAppButton from './components/WhatsAppButton';
import PageTransition from './components/PageTransition';

// Page Views
import Home from './pages/Home';
import Services from './pages/Services';
import Realisations from './pages/Realisations';
import Contact from './pages/Contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  return (
    <>
      {/* Dynamic Cursor */}
      <CustomCursor />

      {/* Global Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader key="loader" finishLoading={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Layout Content */}
      {!isLoading && (
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <Navbar />

          {/* Main Routing Content with Page Transitions */}
          <main className="flex-1 w-full">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <PageTransition>
                      <Home />
                    </PageTransition>
                  }
                />
                <Route
                  path="/services"
                  element={
                    <PageTransition>
                      <Services />
                    </PageTransition>
                  }
                />
                <Route
                  path="/realisations"
                  element={
                    <PageTransition>
                      <Realisations />
                    </PageTransition>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <PageTransition>
                      <Contact />
                    </PageTransition>
                  }
                />
              </Routes>
            </AnimatePresence>
          </main>

          {/* Footer */}
          <Footer />

          {/* Floater Action WhatsApp */}
          <WhatsAppButton />
        </div>
      )}
    </>
  );
}
