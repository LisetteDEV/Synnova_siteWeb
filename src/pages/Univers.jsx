import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic2, Share2, Film, Leaf, ArrowRight, CheckCircle2, ChevronDown, Star, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

/* â”€â”€ Assets â”€â”€ */
import heroBg from "../assets/about_hero.webp";
import img1 from "../assets/about_img1.webp";
import img2 from "../assets/about_img2.webp";
import img3 from "../assets/about_img3.webp";
import img4 from "../assets/about_img4.webp";


const Univers = () => {
  const { darkMode } = useTheme();
  const { t } = useLanguage();
  const accent = '#F0A500';

  const universes = [
    {
      id: 1,
      icon: <Mic2 size={32} />,
      title: t('univers.1.title'),
      desc: t('univers.1.desc'),
      list: t('univers.1.list').split(' · '),
      cta: t('univers.1.cta'),
      img: img1,
      color: '#F0A500',
      gradient: 'linear-gradient(135deg, #F0A500 0%, #D48806 100%)'
    },
    {
      id: 2,
      icon: <Share2 size={32} />,
      title: t('univers.2.title'),
      desc: t('univers.2.desc'),
      list: t('univers.2.list').split(' · '),
      cta: t('univers.2.cta'),
      img: img2,
      color: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981 0%, #064E3B 100%)'
    },
    {
      id: 3,
      icon: <Film size={32} />,
      title: t('univers.3.title'),
      desc: t('univers.3.desc'),
      list: t('univers.3.list').split(' · '),
      cta: t('univers.3.cta'),
      img: img3,
      color: '#F59E0B',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #78350F 100%)'
    },
    {
      id: 4,
      icon: <Leaf size={32} />,
      title: t('univers.4.title'),
      desc: t('univers.4.desc'),
      list: t('univers.4.list').split(' · '),
      cta: t('univers.4.cta'),
      img: img4,
      color: '#3B82F6',
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #1E3A8A 100%)'
    }
  ];

  return (
    <div style={{ background: darkMode ? '#1A1A1A' : '#ffffff', color: darkMode ? '#FFFFFF' : '#1A1A1A' }}>
      <style>{`
        @keyframes floatOrb {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, 30px) scale(1.1); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes bgShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .univ-hero {
          position: relative;
          min-height: 90vh;
          display: flex; align-items: center;
          overflow: hidden;
          padding: 120px 0 80px;
          background: ${darkMode ? '#1A1A1A' : '#ffffff'};
        }
        .univ-hero-bg {
          position: absolute; right: 0; top: 0; bottom: 0; width: 45%;
          background: url("${heroBg}") center/cover no-repeat;
          z-index: 1;
        }
        .univ-hero-bg::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(to right, ${darkMode ? '#1A1A1A' : '#ffffff'} 0%, transparent 100%);
        }
        .univ-hero-content { 
          position: relative; z-index: 2; 
          max-width: 1200px; margin: 0 auto; width: 100%;
          padding: 0 2rem;
          text-align: left;
        }
        .univ-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: ${accent}15; border: 1px solid ${accent}33;
          color: ${accent}; font-size: 11px; font-weight: 800;
          padding: 6px 14px; border-radius: 20px;
          letter-spacing: .15em; text-transform: uppercase;
          margin-bottom: 2rem;
        }
        .univ-hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(45px, 7vw, 90px);
          font-weight: 900; line-height: 1;
          color: ${darkMode ? '#fff' : '#1A1A1A'}; letter-spacing: -0.03em;
          margin-bottom: 2rem;
        }
        .univ-hero-sub {
          font-size: 1.15rem; color: ${darkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)'};
          line-height: 1.7; margin-bottom: 1.5rem; border-left: 2px solid ${accent}; padding-left: 20px;
          max-width: 700px;
        }
      `}</style>

      {/* â”€â”€ Hero â”€â”€ */}
      <section className="univ-hero">
        {/* Cinematic Halo */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: '20%', left: '10%',
            width: '600px', height: '600px',
            background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
            zIndex: 1, pointerEvents: 'none', borderRadius: '50%'
          }}
        />

        <div className="univ-hero-bg" />
        
        {/* Rotating Badge */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute', top: '15%', right: '5%',
            width: '140px', height: '140px',
            zIndex: 5, opacity: 0.8
          }}
        >
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <path id="univCirclePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
            <text style={{ fontSize: '7px', fontFamily: "'DM Sans', sans-serif", fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
              <textPath href="#univCirclePath" fill={accent}>
                • EXPLORE • CREATE • IMPACT • INSPIRE • EXPERIENCE •
              </textPath>
            </text>
          </svg>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: accent }}>
            <Star size={20} fill={accent} />
          </div>
        </motion.div>

        <div className="univ-hero-content">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="univ-hero-eyebrow">
              <Zap size={14} style={{ marginRight: 8 }} />
              {t('nav.univers')}
            </div>
            <h1 className="univ-hero-title">
              {t('univers.hero.title')}
            </h1>
            <p className="univ-hero-sub">
              {t('univers.hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* â”€â”€ Marquee â”€â”€ */}
      <div style={{ 
        width: '100%', 
        padding: '12px 0',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        display: 'block',
        position: 'relative',
        background: 'rgba(240, 165, 0, 0.03)',
        borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
        borderBottom: `1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
        zIndex: 5
      }}>
        <motion.div 
          animate={{ x: [0, -1400] }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: 20, alignItems: 'center', width: 'max-content' }}
        >
          {Array(5).fill(0).flatMap((_, setIdx) => [
            <div key={`host-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, background: 'rgba(240, 165, 0, 0.15)', border: `1px solid ${accent}22`, fontSize: '0.7rem', fontWeight: 700, color: accent, whiteSpace: 'nowrap' }}>{t('role.host').toUpperCase()}</div>,
            <div key={`comm-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, border: `1px solid ${darkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'}`, fontSize: '0.7rem', fontWeight: 600, color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)', whiteSpace: 'nowrap' }}>{t('role.communicator').toUpperCase()}</div>,
            <div key={`act-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', border: `1px solid ${darkMode ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)'}`, fontSize: '0.7rem', fontWeight: 600, color: darkMode ? '#fff' : '#1A1A1A', whiteSpace: 'nowrap' }}>{t('role.actress').toUpperCase()}</div>,
            <div key={`ent-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, background: accent, fontSize: '0.7rem', fontWeight: 700, color: '#1A1A1A', whiteSpace: 'nowrap' }}>{t('role.entrepreneur').toUpperCase()}</div>,
            <div key={`pub-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, border: `1px dashed ${accent}66`, fontSize: '0.7rem', fontWeight: 600, color: accent, whiteSpace: 'nowrap' }}>{t('role.publicPersonality')}</div>,
            <div key={`inf-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', fontSize: '0.7rem', fontWeight: 600, color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)', whiteSpace: 'nowrap' }}>{t('role.influencer').toUpperCase()}</div>
          ])}
        </motion.div>
      </div>

      {/* â”€â”€ Immersive Universe Sections â”€â”€ */}
      {universes.map((univ, i) => (
        <section 
          key={univ.id} 
          style={{ 
            position: 'relative',
            minHeight: '80vh', 
            display: 'flex', 
            alignItems: 'center',
            padding: '80px 0',
            overflow: 'hidden'
          }}
        >
          {/* Background Image / Texture for each universe */}
          <div style={{ 
            position: 'absolute', 
            inset: 0, 
            background: i % 2 === 0 ? (darkMode ? '#121212' : '#f9f9f9') : (darkMode ? '#1A1A1A' : '#ffffff'),
            zIndex: 0
          }} />

          <div style={{ 
            maxWidth: 1200, 
            margin: '0 auto', 
            width: '100%',
            padding: '0 40px',
            display: 'flex',
            flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
            gap: 60,
            alignItems: 'center',
            flexWrap: 'wrap',
            position: 'relative',
            zIndex: 1
          }}>
            {/* Visual Part */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              style={{ flex: '1 1 450px', position: 'relative' }}
            >
              <div style={{ 
                position: 'relative', 
                borderRadius: 30, 
                overflow: 'hidden',
                aspectRatio: '1/1',
                boxShadow: '0 30px 60px rgba(0,0,0,0.2)'
              }}>
                <img 
                  src={univ.img} 
                  alt={univ.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
                <div style={{ 
                  position: 'absolute', 
                  inset: 0, 
                  background: `linear-gradient(to top, ${univ.color}66, transparent 60%)` 
                }} />
              </div>
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ 
                  position: 'absolute', 
                  top: -20, 
                  [i % 2 === 0 ? 'right' : 'left']: -20,
                  width: 100, 
                  height: 100, 
                  borderRadius: '50%', 
                  background: univ.gradient,
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#fff',
                  boxShadow: '0 15px 30px rgba(0,0,0,0.2)',
                  zIndex: 2
                }}
              >
                <div style={{ transform: 'scale(0.8)' }}>{univ.icon}</div>
              </motion.div>
            </motion.div>

            {/* Content Part (Cardified) */}
            <motion.div 
              initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              style={{ 
                flex: '1 1 400px',
                background: darkMode ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: `1px solid ${darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'}`,
                padding: '45px',
                borderRadius: '40px',
                boxShadow: darkMode ? '0 20px 50px rgba(0,0,0,0.3)' : '0 20px 50px rgba(0,0,0,0.05)',
                position: 'relative',
                zIndex: 2,
              }}
              whileHover={{ y: -10, boxShadow: darkMode ? '0 30px 60px rgba(0,0,0,0.4)' : '0 30px 60px rgba(0,0,0,0.1)' }}
            >
              <div style={{ 
                fontSize: '0.7rem', 
                fontWeight: 900, 
                color: univ.color, 
                letterSpacing: '0.3em', 
                textTransform: 'uppercase',
                marginBottom: 15
              }}>
                Univers 0{univ.id}
              </div>
              <h2 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', 
                fontWeight: 900, 
                marginBottom: 20,
                lineHeight: 1.2
              }}>
                {univ.title}
              </h2>
              <p style={{ 
                fontSize: '1rem', 
                opacity: 0.8, 
                lineHeight: 1.7, 
                marginBottom: 30,
                borderLeft: `3px solid ${univ.color}`,
                paddingLeft: 20
              }}>
                {univ.desc}
              </p>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: 15, 
                marginBottom: 40 
              }}>
                {univ.list.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.85rem', fontWeight: 700 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: univ.color }} />
                    {item}
                  </div>
                ))}
              </div>
 
              <motion.div 
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.05 }}
                className="btn-shimmer"
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: 12, 
                  background: univ.gradient, 
                  color: '#1A1A1A', 
                  padding: '16px 32px', 
                  borderRadius: 100, 
                  fontWeight: 800, 
                  fontSize: '0.9rem',
                  boxShadow: `0 15px 30px ${univ.color}22`,
                  cursor: 'default',
                  position: 'relative', overflow: 'hidden'
                }}
              >
                {univ.cta}
                <ArrowRight size={18} />
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}



      {/* â”€â”€ Conclusion Section â”€â”€ */}
      <section style={{ 
        padding: '100px 20px', 
        textAlign: 'center', 
        background: darkMode ? '#000' : '#f8f9fa',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: 20 }}>
            {t('about.cta.title')}
          </h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.6, marginBottom: 40 }}>{t('about.cta.subtitle')}</p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/contact" 
              className="btn-shimmer"
              style={{ 
                display: 'inline-block',
                background: accent, 
                color: '#1A1A1A', 
                padding: '18px 45px', 
                borderRadius: 100, 
                textDecoration: 'none', 
                fontWeight: 800, 
                fontSize: '1.1rem',
                boxShadow: `0 15px 30px ${accent}33`,
                position: 'relative', overflow: 'hidden'
              }}
            >
              {t('nav.cta')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Univers;
