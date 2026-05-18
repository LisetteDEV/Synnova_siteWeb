import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme }    from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileOpen]);

  const links = [
    { label: t('nav.accueil'), href: '/' },
    { label: t('nav.apropos'), href: '/about' },
    { label: t('nav.univers'), href: '/univers'  },
    { label: t('nav.galerie'), href: '/galerie'  },
    { label: t('nav.contact'), href: '/contact'  },
  ];

  /* ── tokens ── */
  const bg     = darkMode ? 'rgba(26, 26, 26, 0.98)' : 'rgba(255, 255, 255, 0.98)';
  const border = darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)';
  const logo   = darkMode ? '#FFFFFF' : '#1A1A1A';
  const link   = darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)';
  const linkHv = darkMode ? '#FFFFFF' : '#1A1A1A';
  const textMain = darkMode ? '#FFFFFF' : '#1A1A1A';

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: bg,
        borderBottom: scrolled ? `1px solid ${border}` : '1px solid transparent',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        height: mobileOpen ? '100vh' : 80,
        transition: 'all 0.3s ease',
        display: 'flex', flexDirection: 'column',
        overflow: mobileOpen ? 'hidden' : 'visible'
      }}
    >
      <div style={{
        maxWidth: 1400, width: '100%', margin: '0 auto',
        padding: '0 30px',
        height: 80,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
        transition: 'all 0.3s ease'
      }}>

        {/* ── LOGO ── */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.4rem', fontWeight: 800,
            color: logo, textDecoration: 'none',
            letterSpacing: '-0.03em', flexShrink: 0,
            display: 'flex', alignItems: 'center', gap: 10
          }}
        >
          <div style={{ width: 32, height: 32, background: '#F0A500', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1A1A1A', fontSize: '1rem', fontWeight: 'bold' }}>S</div>
          <span>Synnova</span>
        </Link>

        {/* ── DESKTOP LINKS ── */}
        <div style={{
          alignItems: 'center',
          gap: 8,
          background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
          padding: '4px 6px',
          borderRadius: 999,
          border: `1px solid ${border}`
        }} className="nav-desktop">
          {links.map((lnk) => (
            <NavLink key={lnk.href} href={lnk.href} color={link} hoverColor={linkHv}>
              {lnk.label}
            </NavLink>
          ))}
        </div>

        {/* ── RIGHT ACTIONS ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          
          <div className="nav-desktop" style={{ alignItems: 'center', gap: 16 }}>
            {/* Language */}
            <button
              onClick={() => setLanguage(l => l === 'fr' ? 'en' : 'fr')}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: '0.75rem', fontWeight: 700,
                color: textMain,
                background: 'transparent', border: 'none',
                cursor: 'pointer', opacity: 0.6, transition: 'opacity 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '1'}
              onMouseLeave={e => e.currentTarget.style.opacity = '0.6'}
            >
              <Globe size={14} />
              {language.toUpperCase()}
            </button>

            {/* Theme toggle */}
            <motion.button
              onClick={toggleDarkMode}
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              aria-label={darkMode ? "Activer le mode clair" : "Activer le mode sombre"}
              style={{
                width: 38, height: 38,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '50%', cursor: 'pointer', border: `1px solid ${border}`,
                background: 'transparent',
                color: darkMode ? '#fbbf24' : '#52525b',
                transition: 'color 0.3s'
              }}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            style={{
              width: 40, height: 40, borderRadius: '50%', border: 'none',
              background: '#F0A500',
              color: '#1A1A1A', cursor: 'pointer',
              display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(240, 165, 0, 0.3)',
              zIndex: 1200
            }}
            className="nav-mobile"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>

          {/* Desktop CTA */}
          <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} className="nav-desktop">
            <Link
              to="/contact"
              style={{
                padding: '10px 24px', borderRadius: 999,
                background: '#F0A500',
                color: '#1A1A1A',
                fontWeight: 800, fontSize: '0.85rem',
                textDecoration: 'none', display: 'block',
                boxShadow: '0 8px 20px rgba(240, 165, 0, 0.25)',
                fontFamily: "'DM Sans', sans-serif"
              }}
            >
              {t('nav.cta')}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── MOBILE MENU (Full Screen) ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              height: '100vh',
              background: bg,
              zIndex: 1100,
              display: 'flex', flexDirection: 'column',
              padding: '100px 30px 40px',
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {links.map((lnk, i) => (
                <motion.div key={lnk.href}>
                  <Link
                    to={lnk.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontSize: '1.5rem',
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 600,
                      color: textMain,
                      textDecoration: 'none',
                      display: 'flex', alignItems: 'center',
                      padding: '12px 10px',
                      borderRadius: 12,
                      background: 'transparent'
                    }}
                  >
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + (i * 0.05) }}
                    >
                      {lnk.label}
                    </motion.span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 40 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={toggleDarkMode}
                  style={{
                    flex: 1, height: 56, borderRadius: 16, border: `1px solid ${border}`,
                    background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                    color: textMain, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 600,
                    fontSize: '0.9rem'
                  }}
                >
                  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  {darkMode ? 'Mode Clair' : 'Mode Sombre'}
                </button>
                <button
                  onClick={() => setLanguage(l => l === 'fr' ? 'en' : 'fr')}
                  style={{
                    flex: 1, height: 56, borderRadius: 16, border: `1px solid ${border}`,
                    background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                    color: textMain, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 600,
                    fontSize: '0.9rem'
                  }}
                >
                  <Globe size={18} />
                  {language.toUpperCase()}
                </button>
              </div>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                style={{
                  height: 60, borderRadius: 16, background: '#F0A500', color: '#1A1A1A',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', textDecoration: 'none',
                  boxShadow: '0 10px 25px rgba(240, 165, 0, 0.3)'
                }}
              >
                {t('nav.cta')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


    </nav>
  );
};

/* Nav link with highlight */
const NavLink = ({ href, children, color, hoverColor }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={href}
      style={{
        padding: '8px 16px',
        color: hovered ? hoverColor : color,
        fontSize: '0.9rem', fontWeight: 600,
        textDecoration: 'none', borderRadius: 999,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        background: hovered ? 'rgba(240, 165, 0, 0.1)' : 'transparent',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </Link>
  );
};

export default Navbar;