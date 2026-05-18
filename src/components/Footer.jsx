import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTiktok, FaLinkedinIn, FaFacebookF } from "react-icons/fa6";
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { darkMode } = useTheme();
  const { t } = useLanguage();
  
  const accent = '#F0A500';
  const textMuted = darkMode ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)';
  const border = darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

  const socials = [
    { name: 'Instagram', icon: <FaInstagram size={18} />, url: 'https://instagram.com/_synnova' },
    { name: 'TikTok', icon: <FaTiktok size={18} />, url: 'https://tiktok.com/@_synnova' },
    { name: 'LinkedIn', icon: <FaLinkedinIn size={18} />, url: 'https://bj.linkedin.com/in/synnova-belvine-kybarance-tocloe-3882a9232' },
    { name: 'Facebook', icon: <FaFacebookF size={18} />, url: 'https://facebook.com/synnovalumiere' }
  ];

  return (
    <footer style={{ 
      padding: '80px 20px 40px', 
      background: darkMode ? '#1A1A1A' : '#ffffff',
      borderTop: `1px solid ${border}`,
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Logo / Name */}
        <div style={{ 
          fontFamily: "'Playfair Display', serif", 
          fontSize: '1.8rem', 
          fontWeight: 800, 
          marginBottom: 10,
          color: darkMode ? '#fff' : '#1A1A1A'
        }}>
          Synnova <span style={{ color: accent }}>Tocloe</span>
        </div>

        {/* Slogan */}
        <p style={{ 
          fontSize: '0.85rem', 
          fontWeight: 700, 
          color: accent, 
          letterSpacing: '0.2em', 
          textTransform: 'uppercase',
          marginBottom: 40
        }}>
          {t('home.footer.slogan')}
        </p>

        {/* Socials */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 40 }}>
          {socials.map((soc, i) => (
            <a 
              key={i}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={soc.name}
              style={{ 
                color: textMuted, 
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = accent}
              onMouseLeave={(e) => e.currentTarget.style.color = textMuted}
            >
              {soc.icon}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div style={{ width: 40, height: 1, background: border, margin: '0 auto 30px' }} />

        {/* Copyright & Links */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: 30, 
          flexWrap: 'wrap',
          fontSize: '0.75rem',
          color: textMuted,
          fontWeight: 500
        }}>
          <span>© Synnova Tocloe • {t('footer.rights')}</span>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>{t('nav.accueil')}</Link>
          <Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>{t('nav.apropos')}</Link>
          <Link to="/univers" style={{ color: 'inherit', textDecoration: 'none' }}>{t('nav.univers')}</Link>
          <Link to="/galerie" style={{ color: 'inherit', textDecoration: 'none' }}>{t('nav.galerie')}</Link>
          <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>{t('nav.contact')}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
