import React from 'react';
import { motion, useInView, useSpring, useTransform, useMotionValueEvent, animate } from 'framer-motion';
import { ArrowRight, Mail, Mic, MessageSquare, User, Users, Briefcase, Star, MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTiktok, FaLinkedinIn, FaFacebookF } from "react-icons/fa6";
import { useTheme }    from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

import heroBg from '../assets/hero_background.png';
import img1 from '../assets/145.webp';
import img2 from '../assets/Syno.webp';
import img3 from '../assets/fs.webp';
import img4 from '../assets/qq.webp';
import home1 from '../assets/home_img1.webp';
import home2 from '../assets/home_img2.webp';
import home3 from '../assets/home_img3.webp';
import home4 from '../assets/home_img4.webp';

const NAV_H = 80; // must match Navbar height

/* â”€â”€â”€ Staggered fade-up animation helper â”€â”€â”€ */
const FadeUp = ({ children, delay = 0, style = {} }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.45, 0.32, 0.9] }}
    style={style}
  >
    {children}
  </motion.div>
);

/* â”€â”€â”€ Smooth Counting Animation Hook â”€â”€â”€ */
const Counter = ({ value, suffix = "" }) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10px" });

  React.useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => setCount(Math.round(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* â”€â”€â”€ Social proof stats â”€â”€â”€ */
const STATS = [
  { value: 'home.stats.parole.val', label: 'home.stats.parole' },
  { value: 'home.stats.scene.val',  label: 'home.stats.scene'  },
  { value: 'home.stats.impact.val', label: 'home.stats.impact' },
];



const BtnFilled = ({ href, children }) => {
  return (
    <motion.div whileHover={{ scale: 1.03, y: -4 }} whileTap={{ scale: 0.96 }}>
      <Link
        to={href}
        className="btn-shimmer"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          padding: '11px 26px', borderRadius: 999,
          background: 'linear-gradient(135deg, #F0A500 0%, #D48806 100%)',
          color: '#1A1A1A',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.875rem', fontWeight: 800,
          textDecoration: 'none', whiteSpace: 'nowrap',
          boxShadow: '0 8px 24px rgba(240, 165, 0, 0.35)',
          transition: 'box-shadow 0.3s ease',
          cursor: 'pointer',
          position: 'relative', overflow: 'hidden'
        }}
      >
        {children}
      </Link>
    </motion.div>
  );
};

/* â”€â”€â”€ CTA â€” Outline â”€â”€â”€ */
const BtnOutline = ({ href, children, dark }) => {
  return (
    <motion.div whileHover={{ scale: 1.03, y: -4 }} whileTap={{ scale: 0.96 }}>
      <Link
        to={href}
        className="btn-shimmer"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          padding: '11px 26px', borderRadius: 999,
          background: 'transparent',
          color: '#FFFFFF',
          border: '1.5px solid rgba(255, 255, 255, 0.2)',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.875rem', fontWeight: 800,
          textDecoration: 'none', whiteSpace: 'nowrap',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          position: 'relative', overflow: 'hidden'
        }}
      >
        {children}
      </Link>
    </motion.div>
  );
};

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   MAIN COMPONENT
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const Home = () => {
  const { darkMode } = useTheme();
  const { t }        = useLanguage();

  /* â”€â”€ Design tokens â”€â”€ */
  const pageBg    = darkMode ? '#1A1A1A' : '#ffffff';
  const textMain  = darkMode ? '#FFFFFF' : '#1A1A1A';
  const textMuted = darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)';
  const accent    = '#F0A500';
  const gold      = '#F0A500'; 
  const divider   = darkMode ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)';

  /* Hero Background Color - Always dark as per user request */
  const heroSectionBg = '#1A1A1A';

  /* Gradient that fades the right column's bg into the section background */
  const fadeLeft   = `linear-gradient(to right,  ${heroSectionBg} 0%, ${heroSectionBg} 6%, transparent 36%)`;
  const fadeBottom = `linear-gradient(to top,    ${heroSectionBg} 0%, transparent 28%)`;

  const facettes = [
    { title: t('home.facettes.animatrice'), icon: <Mic size={24} />, desc: t('home.facettes.animatrice.desc') },
    { title: t('home.facettes.communicatrice'), icon: <MessageSquare size={24} />, desc: t('home.facettes.communicatrice.desc') },
    { title: t('home.facettes.actrice'), icon: <User size={24} />, desc: t('home.facettes.actrice.desc') },
    { title: t('home.facettes.entrepreneuse'), icon: <Briefcase size={24} />, desc: t('home.facettes.entrepreneuse.desc') },
  ];

  const highlights = [
    { event: 'Festival International des Arts du Bénin', role: t('home.highlights.role1') },
    { event: t('home.highlights.event2'), role: t('home.highlights.role2') },
    { event: t('home.highlights.event3'), role: t('home.highlights.role3') },
  ];

  const gallery = [img1, img2, img3, img4, home1, home2, home3, home4];


  return (
    <>
      <div style={{ background: pageBg }}>
        {/* â”€â”€â”€ Hero Section â”€â”€â”€ */}
        <section id="accueil" style={{ marginTop: NAV_H, background: heroSectionBg, position: 'relative', overflow: 'hidden' }}>
          {/* Centered Background Branding Text with Gold hint */}
          <div 
            aria-hidden="true"
            style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)',
              fontSize: 'clamp(5rem, 22vw, 16rem)', 
              fontWeight: 900, 
              fontFamily: "'Playfair Display', serif",
              // Subtle branding text
              color: 'rgba(240, 165, 0, 0.04)',
              userSelect: 'none', 
              pointerEvents: 'none', 
              zIndex: 1, 
              whiteSpace: 'nowrap',
              letterSpacing: '-0.02em',
              willChange: 'transform'
            }}
          >
            SYNNOVA
          </div>

          <div id="hero-grid" style={{ position: 'relative', zIndex: 2 }}>
            <div id="hero-left" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
              <FadeUp delay={0.05}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 20 }}>
                  {t('hero.eyebrow')}
                </p>
              </FadeUp>

              <FadeUp delay={0.13}>
                <p style={{ 
                  fontFamily: "'Playfair Display', serif", 
                  fontSize: 'clamp(2rem, 8vw, 3.5rem)', 
                  fontWeight: 400, 
                  lineHeight: 1.1, 
                  color: '#FFFFFF', 
                  margin: 0, 
                  letterSpacing: '-0.02em' 
                }}>
                  {t('hero.intro')}
                </p>
              </FadeUp>

              <FadeUp delay={0.21}>
                <p className="shiny-text" style={{ 
                  fontFamily: "'Playfair Display', serif", 
                  fontSize: 'clamp(2rem, 8vw, 3.5rem)', 
                  fontWeight: 800, 
                  lineHeight: 1.1, 
                  marginBottom: 20, 
                  letterSpacing: '-0.02em' 
                }}>
                  {t('hero.name')}
                </p>
              </FadeUp>

              <FadeUp delay={0.28}>
                <p style={{ fontFamily: "'Kaushan Script', cursive", fontSize: 'clamp(1rem, 4vw, 1.2rem)', color: accent, opacity: 0.9, marginBottom: 18, letterSpacing: '0.01em' }}>
                  {t('role.actress')} · {t('role.host')} · {t('role.entrepreneur')} 
                </p>
              </FadeUp>

              <FadeUp delay={0.34}>
                <p className="hero-bio" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', maxWidth: '100%', marginBottom: 32 }}>
                  {t('hero.bio')}
                </p>
              </FadeUp>

              <FadeUp delay={0.42}>
                <div className="hero-btns" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 44 }}>
                  <BtnOutline href="/univers" dark={true}>
                    {t('hero.cta1')} <ArrowRight size={14} />
                  </BtnOutline>
                  <BtnFilled href="/contact">
                    <Mail size={14} /> {t('hero.cta2')}
                  </BtnFilled>
                </div>
              </FadeUp>

              <div className="hero-stats" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.4 + (i * 0.15),
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    style={{ 
                      textAlign: 'center', 
                      flex: '1 1 160px', 
                      padding: '12px 8px',
                      borderRadius: '14px',
                      background: 'rgba(255,255,255,0.02)',
                      border: `1px solid rgba(255,255,255,0.09)`,
                      cursor: 'default'
                    }}
                  >
                    <p style={{ 
                      fontFamily: "'Playfair Display', serif", 
                      fontSize: '1.05rem', 
                      fontWeight: 800, 
                      color: '#FFFFFF', 
                      lineHeight: 1.2, 
                      marginBottom: 6,
                      letterSpacing: '-0.01em'
                    }}>
                      {t(s.value)}
                    </p>
                    <p style={{ 
                      fontFamily: "'DM Sans', sans-serif", 
                      fontSize: '0.58rem', 
                      fontWeight: 700, 
                      color: accent, 
                      letterSpacing: '0.12em', 
                      textTransform: 'uppercase' 
                    }}>
                      {t(s.label)}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div id="hero-right" style={{ position: 'relative' }}>
              {/* Glowing Contour Halo behind the image */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.03, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                style={{ 
                  position: 'absolute', 
                  top: '22%', 
                  left: '20%', 
                  transform: 'translate(-50%, -50%)', 
                  width: '450px', 
                  height: '450px', 
                  background: 'rgba(240, 165, 0, 0.2)', 
                  border: `2px solid rgba(240, 165, 0, 0.4)`, 
                  boxShadow: `
                    0 0 20px rgba(240, 165, 0, 0.6), 
                    0 0 50px rgba(240, 165, 0, 0.3), 
                    0 0 100px rgba(240, 165, 0, 0.1),
                    inset 0 0 20px rgba(255, 255, 255, 0.1)
                  `, // Multi-layered glow (bloom effect)
                  filter: 'blur(4px)', // Reduced blur for sharper shine on contour
                  zIndex: 0, 
                  pointerEvents: 'none',
                  borderRadius: '50%'
                }} 
              />

              {/* Moving Floating Badge (Magazine Style) */}
              <motion.div
                animate={{ 
                  rotate: 360,
                  y: [0, -5, 0]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                style={{
                  position: 'absolute',
                  top: '10%',
                  right: '8%',
                  width: '130px',
                  height: '130px',
                  zIndex: 5,
                  userSelect: 'none',
                  pointerEvents: 'none'
                }}
              >
                <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                  <path id="circlePath" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="none" />
                  <text style={{ fontSize: '7.8px', fontFamily: "'DM Sans', sans-serif", fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase' }}>
                    <textPath href="#circlePath" fill={accent} opacity="0.9">
                      • {t('role.host')} • {t('role.actress')} • {t('role.entrepreneur')} •
                    </textPath>
                  </text>
                </svg>
                {/* Center Icon for badge */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: accent, opacity: 0.6 }}>
                  <Star size={20} fill={accent} />
                </div>
              </motion.div>

              {/* Floating Glassmorphism Quote Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  opacity: { duration: 1 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                className="glass"
                style={{
                  position: 'absolute',
                  bottom: '10%',
                  right: '5%',
                  padding: '18px 24px',
                  borderRadius: '20px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid rgba(255,255,255,0.09)`,
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                  zIndex: 10,
                  maxWidth: '240px',
                  pointerEvents: 'none'
                }}
              >
                <div style={{ color: accent, marginBottom: 8 }}><Star size={14} fill={accent} /></div>
                <p style={{ 
                  fontSize: '0.85rem', 
                  color: '#FFFFFF', 
                  fontFamily: "'Playfair Display', serif", 
                  fontStyle: 'italic',
                  lineHeight: 1.5,
                  margin: 0
                }}>
                  "{t('hero.quote')}"
                </p>
              </motion.div>

              <img 
                src={heroBg} 
                alt="Portrait professionnel de Synnova Tocloe" 
                decoding="async"
                fetchpriority="high"
                loading="eager"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', filter: 'brightness(0.78) saturate(0.9)', zIndex: 1 }} 
              />
              
              {/* Magic Stars */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.2, 0.8, 0.2], 
                    scale: [0.7, 1.1, 0.7],
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    duration: 3 + i, 
                    repeat: Infinity, 
                    delay: i * 0.5,
                    ease: "easeInOut" 
                  }}
                  style={{
                    position: 'absolute',
                    top: `${15 + (i * 10)}%`,
                    left: `${20 + (Math.sin(i) * 30 + 30)}%`,
                    zIndex: 4,
                    color: i % 2 === 0 ? '#fff' : accent
                  }}
                >
                  <Star size={10 + (i * 2)} fill={i % 2 === 0 ? '#fff' : accent} style={{ filter: 'blur(0.5px) drop-shadow(0 0 5px rgba(255,255,255,0.8))' }} />
                </motion.div>
              ))}

              {/* Floating Banner Quote Refal */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                style={{
                  position: 'absolute',
                  top: '25%',
                  right: '10%',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  padding: '12px 20px',
                  borderRadius: '16px 16px 0 16px',
                  border: `1px solid ${accent}33`,
                  zIndex: 5,
                  maxWidth: '200px'
                }}
              >
                <div style={{ color: accent, fontSize: '1.5rem', fontFamily: 'serif', lineHeight: 1, marginBottom: 5 }}>“</div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#FFFFFF', fontStyle: 'italic', margin: 0 }}>
                  {t('hero.quote2')}
                </p>
              </motion.div>

              <div 
                className="hidden-mobile"
                style={{ position: 'absolute', inset: 0, zIndex: 1, background: fadeLeft, pointerEvents: 'none' }} 
              />
              <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: fadeBottom, pointerEvents: 'none' }} />
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', bottom: 36, right: 36, zIndex: 3, opacity: 0.6 }}
              >
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M15 0 L17 11 L30 15 L17 19 L15 30 L13 19 L0 15 L13 11 Z" fill="#F0A500" />
                </svg>
              </motion.div>
            </div>

            {/* Glowing Purple Orb Transition */}
            <div style={{ 
              position: 'absolute', 
              bottom: '-150px', 
              left: '50%', 
              transform: 'translateX(-50%)', 
              width: '600px', 
              height: '300px', 
              background: 'radial-gradient(ellipse at center, rgba(240, 165, 0, 0.2) 0%, rgba(240, 165, 0, 0) 70%)', 
              filter: 'blur(60px)', 
              zIndex: 1, 
              pointerEvents: 'none',
              borderRadius: '50%'
            }} />
          </div>
        </section>

        {/* â”€â”€â”€ Refined Compact Pill Marquee â”€â”€â”€ */}
        <div style={{ 
          width: '100%', 
          padding: '12px 0',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          display: 'block',
          position: 'relative',
          background: darkMode ? 'rgba(240, 165, 0, 0.03)' : 'transparent',
          borderTop: `1px solid ${divider}`,
          borderBottom: `1px solid ${divider}`,
          zIndex: 5
        }}>
          <motion.div 
            animate={{ x: [0, -1400] }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'flex', gap: 20, alignItems: 'center', width: 'max-content' }}
          >
            {Array(5).fill(0).flatMap((_, setIdx) => [
              <div key={`host-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, background: 'rgba(240, 165, 0, 0.15)', border: `1px solid ${accent}22`, fontSize: '0.7rem', fontWeight: 700, color: accent, whiteSpace: 'nowrap' }}>{t('role.host').toUpperCase()}</div>,
              
              <div key={`comm-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, border: `1px solid ${darkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'}`, fontSize: '0.7rem', fontWeight: 600, color: textMuted, whiteSpace: 'nowrap' }}>{t('role.communicator').toUpperCase()}</div>,
              
              <div key={`act-${setIdx}`} className="glass" style={{ padding: '6px 16px', borderRadius: 999, background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', border: `1px solid ${divider}`, fontSize: '0.7rem', fontWeight: 600, color: textMain, whiteSpace: 'nowrap' }}>{t('role.actress').toUpperCase()}</div>,
              
              <div key={`ent-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, background: accent, fontSize: '0.7rem', fontWeight: 700, color: '#1A1A1A', whiteSpace: 'nowrap' }}>{t('role.entrepreneur').toUpperCase()}</div>,
              
              <div key={`pub-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, border: `1px dashed ${accent}66`, fontSize: '0.7rem', fontWeight: 600, color: accent, whiteSpace: 'nowrap' }}>{t('role.publicPersonality')}</div>,
              
              <div key={`inf-${setIdx}`} style={{ padding: '6px 16px', borderRadius: 999, background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', fontSize: '0.7rem', fontWeight: 600, color: textMuted, whiteSpace: 'nowrap' }}>{t('role.influencer').toUpperCase()}</div>
            ])}
          </motion.div>
        </div>

        {/* â”€â”€â”€ Citation Signature â”€â”€â”€ */}
        <section className="signature-section" style={{ padding: '100px 20px', textAlign: 'center', position: 'relative' }}>
          <FadeUp>
            <div style={{ maxWidth: 800, margin: '0 auto' }}>
              <span style={{ fontSize: '4rem', color: '#F0A500', opacity: 0.2, fontFamily: "'Playfair Display', serif", display: 'block', marginBottom: -20 }}>"</span>
              <h2 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: 'clamp(1.4rem, 5vw, 2rem)', 
                fontWeight: 600, 
                lineHeight: 1.4, 
                color: textMain,
                fontStyle: 'italic',
                marginBottom: 20
              }}>
                {t('home.signature').split(' - ')[0]}
              </h2>
              <div style={{ 
                fontFamily: "'DM Sans', sans-serif", 
                fontSize: '0.85rem', 
                fontWeight: 700, 
                color: textMuted, 
                textTransform: 'uppercase', 
                letterSpacing: '0.15em' 
              }}>
                {t('home.signature').split(' - ')[1]}
              </div>
              <div style={{ width: 40, height: 2, background: accent, margin: '20px auto' }} />
            </div>
          </FadeUp>
        </section>

        {/* â”€â”€â”€ Statistiques Clés (Premium Counter) â”€â”€â”€ */}
        <section style={{ padding: '40px 20px 80px', background: pageBg }}>
          <div style={{ 
            maxWidth: 1000, 
            margin: '0 auto', 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: 25 
          }}>
            {[
              { icon: <Mic size={30} />, val: 10, suffix: "+", label: "Événements animés" },
              { icon: <Users size={30} />, val: 5, suffix: "+", label: "Années d'engagement" },
              { icon: <MessageSquare size={30} />, val: "Voix", label: "qui inspirent", noCount: true }
            ].map((stat, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div style={{ 
                  textAlign: 'center', 
                  padding: '30px 20px',
                  borderRadius: '28px',
                  background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  border: `1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{ 
                    color: accent, 
                    marginBottom: 15, 
                    display: 'flex', 
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {stat.icon}
                  </div>

                  <div style={{ 
                    fontSize: '2.5rem', 
                    fontWeight: 800, 
                    color: textMain, 
                    fontFamily: "'Playfair Display', serif",
                    lineHeight: 1,
                    letterSpacing: '-0.01em',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {stat.noCount ? (
                      stat.val
                    ) : (
                      <Counter value={stat.val} suffix={stat.suffix} />
                    )}
                  </div>

                  <div style={{ 
                    fontSize: '0.8rem', 
                    color: textMuted, 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.15em', 
                    marginTop: 10,
                    fontWeight: 700,
                    fontFamily: "'DM Sans', sans-serif",
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {stat.label}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>
        <section style={{ padding: '0 20px 80px' }}>
          <div className="facette-container" style={{
            maxWidth: 1200,
            margin: '0 auto',
            background: darkMode ? 'linear-gradient(135deg, rgba(240, 165, 0, 0.05) 0%, rgba(212, 136, 6, 0.05) 100%)' : 'linear-gradient(135deg, rgba(240, 165, 0, 0.15) 0%, rgba(212, 136, 6, 0.15) 100%)',
            borderRadius: 60,
            padding: '80px 60px',
            border: `1px solid rgba(240, 165, 0, 0.2)`,
            boxShadow: darkMode ? '0 20px 60px rgba(0, 0, 0, 0.3)' : '0 20px 60px rgba(240, 165, 0, 0.1)'
          }}>
            {/* Facettes */}
            <div className="section-spacing" style={{ marginBottom: 100 }}>
              <FadeUp>
                <div style={{ textAlign: 'center', marginBottom: 50 }}>
                  <h3 style={{ 
                    fontFamily: "'Playfair Display', serif", 
                    fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', 
                    color: textMain, 
                    marginBottom: 16 
                  }}>{t('home.facettes.title')}</h3>
                  <div style={{ width: 40, height: 3, background: accent, margin: '0 auto 20px' }} />
                  <p style={{ color: textMuted, fontFamily: "'DM Sans', sans-serif", fontSize: '1rem' }}>{t('home.facettes.subtitle')}</p>
                </div>
              </FadeUp>
              
              <div className="facettes-grid">
                {facettes.map((f, i) => (
                  <FadeUp key={f.title} delay={i * 0.1} style={{ height: '100%', display: 'flex' }}>
                    <div className="facette-card" style={{ 
                      padding: 28, 
                      borderRadius: 24, 
                      textAlign: 'center',
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background: darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${divider}`
                    }}>
                      <div style={{ 
                        width: 52, height: 52, 
                        background: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.05)', 
                        color: accent, 
                        borderRadius: 16, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        margin: '0 auto 20px' 
                      }}>
                        {f.icon}
                      </div>
                      <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: textMain, marginBottom: 10 }}>{f.title}</h4>
                      <p style={{ fontSize: '0.85rem', color: textMuted, lineHeight: 1.5 }}>{f.desc}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            {/* Chiffres & Moments Forts */}
            <div>
              <FadeUp>
                <div style={{ textAlign: 'center', marginBottom: 40 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: textMain, marginBottom: 12 }}>{t('home.highlights.title')}</h3>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
                    <Star size={16} color={accent} fill={accent} />
                    <Star size={16} color={accent} fill={accent} />
                    <Star size={16} color={accent} fill={accent} />
                  </div>
                </div>
              </FadeUp>

              <div className="highlights-grid">
                {highlights.map((h, i) => (
                  <FadeUp key={h.event} delay={i * 0.1} style={{ height: '100%', display: 'flex' }}>
                    <div className="highlight-item" style={{ 
                      padding: 24, 
                      borderRadius: 24, 
                      display: 'flex', 
                      gap: 18,
                      width: '100%',
                      height: '100%',
                      background: darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${divider}`
                    }}>
                      <div style={{ color: accent }}>
                        <Calendar size={18} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: textMain, marginBottom: 8, lineHeight: 1.3 }}>{h.event}</h5>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: textMuted, fontSize: '0.8rem' }}>
                          <MapPin size={12} />
                          <span>{h.role}</span>
                        </div>
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* â”€â”€â”€ Galerie Teaser â”€â”€â”€ */}
        <section style={{ padding: '60px 20px 100px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <FadeUp>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 40 }}>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: textMain, marginBottom: 10 }}>{t('home.gallery.title')}</h3>
                  <p style={{ color: textMuted }}>{t('home.gallery.subtitle')}</p>
                </div>
                <BtnOutline href="/galerie" dark={darkMode}>
                  {t('home.gallery.cta')} <ArrowRight size={16} />
                </BtnOutline>
              </div>
            </FadeUp>

            {/* â”€â”€â”€ Dual Row Circulation Marquee â”€â”€â”€ */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 30, overflow: 'hidden' }}>
              
              {/* Row 1: Leftward Circulation */}
              <div style={{ display: 'flex', width: '200%' }}>
                <motion.div 
                  animate={{ x: [0, '-50%'] }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  style={{ display: 'flex', gap: 15, paddingRight: 15, willChange: 'transform' }}
                >
                  {/* Reduced set for mobile performance, full for desktop */}
                  {(window.innerWidth < 768 ? [...gallery.slice(0, 4)] : [...gallery.slice(0, 4), ...gallery.slice(0, 4)]).map((img, i) => (
                    <div key={`r1-${i}`} className="gallery-item" style={{ width: '300px', flexShrink: 0 }}>
                      <img src={img} alt={`Réalisation Synnova Tocloe ${i + 1}`} loading="lazy" />
                      <div className="gallery-overlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)', opacity: 0, transition: 'opacity 0.3s ease' }} />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Row 2: Rightward Circulation */}
              <div style={{ display: 'flex', width: '200%', justifyContent: 'flex-end' }}>
                <motion.div 
                  animate={{ x: ['-50%', 0] }}
                  transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                  style={{ display: 'flex', gap: 15, paddingLeft: 15, willChange: 'transform' }}
                >
                  {/* Reduced set for mobile performance, full for desktop */}
                  {(window.innerWidth < 768 ? [...gallery.slice(4, 8)] : [...gallery.slice(4, 8), ...gallery.slice(4, 8)]).map((img, i) => (
                    <div key={`r2-${i}`} className="gallery-item" style={{ width: '300px', flexShrink: 0 }}>
                      <img src={img} alt={`Événement Synnova Tocloe ${i + 5}`} loading="lazy" />
                      <div className="gallery-overlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)', opacity: 0, transition: 'opacity 0.3s ease' }} />
                    </div>
                  ))}
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* â”€â”€â”€ Social Orbit Hub â”€â”€â”€ */}
        <section style={{ padding: '120px 20px', background: pageBg, overflow: 'hidden' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
            <FadeUp>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.4rem', color: textMain, marginBottom: 12 }}>{t('home.connect.title')}</h3>
              <p style={{ color: textMuted, marginBottom: 80 }}>{t('home.connect.subtitle')}</p>
            </FadeUp>

            <div style={{ 
              position: 'relative', 
              width: 'min(500px, 90vw)', 
              height: 'min(500px, 90vw)', 
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Central Core */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                style={{ 
                  width: '35%', height: '35%', 
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${accent}, ${darkMode ? '#333' : '#fff'})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 0 50px ${accent}44`,
                  zIndex: 2,
                  position: 'relative'
                }}
              >
                <div style={{ color: '#fff', fontWeight: 900, fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Synnova</div>
                
                {/* Rotating text or ring */}
                <div style={{ 
                  position: 'absolute', inset: -20, 
                  border: `1px dashed ${accent}`, borderRadius: '50%', 
                  opacity: 0.3 
                }} />
              </motion.div>

              {/* Satellites */}
              {[
                { name: 'Instagram', url: 'https://instagram.com/_synnova', icon: <FaInstagram size={24} />, pos: { top: 0, left: '50%', x: '-50%', y: '-50%' } },
                { name: 'TikTok', url: 'https://tiktok.com/@_synnova', icon: <FaTiktok size={24} />, pos: { top: '50%', right: 0, x: '50%', y: '-50%' } },
                { name: 'LinkedIn', url: 'https://bj.linkedin.com/in/synnova-belvine-kybarance-tocloe-3882a9232', icon: <FaLinkedinIn size={24} />, pos: { bottom: 0, left: '50%', x: '-50%', y: '50%' } },
                { name: 'Facebook', url: 'https://facebook.com/synnovalumiere', icon: <FaFacebookF size={24} />, pos: { top: '50%', left: 0, x: '-50%', y: '-50%' } }
              ].map((soc, i) => (
                <motion.a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  whileHover={{ scale: 1.2, y: soc.pos.y === '50%' ? '60%' : (soc.pos.y === '-50%' ? '-60%' : '-50%') }}
                  style={{
                    position: 'absolute',
                    ...soc.pos,
                    width: 70, height: 70,
                    borderRadius: '50%',
                    background: darkMode ? 'rgba(255,255,255,0.05)' : '#fff',
                    border: `1px solid ${divider}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: textMain,
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    zIndex: 3,
                    transition: 'all 0.3s ease'
                  }}
                >
                  {soc.icon}
                  <div style={{ 
                    position: 'absolute', bottom: -25, 
                    fontSize: '0.65rem', fontWeight: 800, 
                    color: accent, textTransform: 'uppercase', 
                    letterSpacing: '0.1em', opacity: 0.7 
                  }}>
                    {soc.name}
                  </div>
                </motion.a>
              ))}

              {/* Orbital Paths (The "Links") */}
              <div style={{ 
                position: 'absolute', 
                width: '100%', height: '100%', 
                border: `2px dashed ${accent}`, 
                borderRadius: '50%', 
                opacity: 0.4,
                pointerEvents: 'none',
                zIndex: 1
              }} />
              
              <div style={{ 
                position: 'absolute', 
                width: '110%', height: '110%', 
                border: `1px solid ${divider}`, 
                borderRadius: '50%', 
                opacity: 0.1,
                pointerEvents: 'none',
                zIndex: 1
              }} />
            </div>


          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
