import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LanguageProvider }        from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';

const Home    = React.lazy(() => import('./pages/Home'));
const About   = React.lazy(() => import('./pages/About'));
const Univers = React.lazy(() => import('./pages/Univers'));
const Gallery = React.lazy(() => import('./pages/Gallery'));
const Contact = React.lazy(() => import('./pages/Contact'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

import Chatbot from './components/Chatbot';

/* Inner wrapper reads the theme and applies the class to the root div */
const AppShell = () => {
  const { darkMode } = useTheme();
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashDone = () => {
    setShowSplash(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : 'light'}`}>
      {showSplash && <SplashScreen onDone={handleSplashDone} />}
      <Navbar />
      <ScrollToTop />
      <React.Suspense fallback={<div style={{ height: '100vh', background: darkMode ? '#1A1A1A' : '#ffffff' }} />}>
        <Routes>
          <Route path="/"        element={<Home />}    />
          <Route path="/about"   element={<About />}   />
          <Route path="/univers" element={<Univers />} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </React.Suspense>
      <Footer />
      <Chatbot />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AppShell />
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;