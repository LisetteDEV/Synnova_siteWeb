import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Heart, Film, Leaf, Zap, Shield, Eye, Target } from 'lucide-react';
import { useTheme }    from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

/* â”€â”€ Assets â”€â”€ */
import heroBg from "../assets/about_hero.webp";
import aboutImg1 from "../assets/about_img1.webp";
import aboutImg2 from "../assets/about_img2.webp";
import aboutImg3 from "../assets/about_img3.webp";
import aboutImg4 from "../assets/about_img4.webp";

/* â”€â”€ Hook scroll reveal â”€â”€ */
const useReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
};

const FadeUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

/* â”€â”€ Styles â”€â”€ */
const AboutStyles = ({ darkMode, accent }) => (
  <style>{`
    @keyframes fadeUp   { from { opacity:0; transform:translateY(40px) } to { opacity:1; transform:translateY(0) } }
    @keyframes fadeLeft { from { opacity:0; transform:translateX(-40px) } to { opacity:1; transform:translateX(0) } }
    @keyframes fadeRight{ from { opacity:0; transform:translateX(40px)  } to { opacity:1; transform:translateX(0) } }
    @keyframes scaleIn  { from { opacity:0; transform:scale(0.92) } to { opacity:1; transform:scale(1) } }
    @keyframes lineH    { from { width:0 }   to { width:60px } }
    @keyframes shimmer  { 0%,100%{opacity:1} 50%{opacity:.5} }

    .rev-up    { opacity:0 }
    .rev-left  { opacity:0 }
    .rev-right { opacity:0 }
    .rev-scale { opacity:0 }
    .visible.rev-up    { animation: fadeUp    0.8s ease forwards }
    .visible.rev-left  { animation: fadeLeft  0.8s ease forwards }
    .visible.rev-right { animation: fadeRight 0.8s ease forwards }
    .visible.rev-scale { animation: scaleIn   0.8s ease forwards }
    .d1{animation-delay:.1s} .d2{animation-delay:.2s}
    .d3{animation-delay:.3s} .d4{animation-delay:.4s}

    /* Hero */
    .ap-hero {
      position: relative;
      min-height: 90vh;
      display: flex; align-items: center;
      overflow: hidden;
      padding: 120px 0 80px;
      background: ${darkMode ? '#1A1A1A' : '#ffffff'};
    }
    .ap-hero-bg {
      position: absolute; right: 0; top: 0; bottom: 0; width: 45%;
      background: url("${heroBg}") center/cover no-repeat;
      z-index: 1;
    }
    .ap-hero-bg::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(to right, ${darkMode ? '#1A1A1A' : '#ffffff'} 0%, transparent 100%);
    }
    .ap-hero-content {
      position: relative; z-index: 2;
      max-width: 1200px; margin: 0 auto; width: 100%;
      padding: 0 2rem;
    }
    .ap-hero-eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      background: ${accent}15; border: 1px solid ${accent}33;
      color: ${accent}; font-size: 11px; font-weight: 800;
      padding: 6px 14px; border-radius: 20px;
      letter-spacing: .15em; text-transform: uppercase;
      margin-bottom: 2rem;
    }
    .ap-hero-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(45px, 7vw, 90px);
      font-weight: 900; line-height: 1;
      color: ${darkMode ? '#fff' : '#1A1A1A'}; letter-spacing: -0.03em;
      margin-bottom: 2rem;
    }
    .ap-hero-sub {
      font-size: 1.15rem; color: ${darkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)'};
      line-height: 1.7; margin-bottom: 1.5rem; border-left: 2px solid ${accent}; padding-left: 20px;
      max-width: 700px;
    }

    /* Summary Cards Grid */
    .ap-summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
      max-width: 1200px;
    }
    .ap-summary-card {
      background: ${darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)'};
      border: 1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};
      padding: 24px; border-radius: 16px;
      transition: all 0.3s ease;
    }
    .ap-summary-card:hover {
      background: rgba(255,255,255,0.06);
      border-color: ${accent};
      transform: translateY(-5px);
    }
    .ap-summary-label {
      font-size: 10px; font-weight: 800; color: ${accent};
      letter-spacing: 0.15em; text-transform: uppercase;
      margin-bottom: 12px; display: block;
    }
    .ap-summary-value {
      font-size: 1.1rem; font-weight: 700; color: ${darkMode ? '#fff' : '#1A1A1A'};
      line-height: 1.4;
    }

    /* Timeline */
    .ap-timeline { padding: 120px 20px; position: relative; }
    .ap-spine {
      position: absolute; left: 50%; top: 0; bottom: 0;
      width: 2px; background: linear-gradient(to bottom, ${accent}66, ${accent}22 50%, transparent);
      transform: translateX(-50%);
      z-index: 1;
    }
    .ap-timeline-start {
      position: absolute; top: -10px; left: 50%; transform: translateX(-50%);
      width: 20px; height: 20px; border-radius: 50%; background: ${accent};
      box-shadow: 0 0 20px ${accent}; z-index: 3;
    }
    .ap-zz-item {
      display: grid; grid-template-columns: 1fr 120px 1fr;
      align-items: center; margin-bottom: 120px; position: relative;
    }
    .ap-zz-node {
      display: flex; flex-direction:column; align-items:center; justify-content:center;
      z-index: 2;
    }
    .ap-zz-dot {
      width: 54px; height: 54px; border-radius: 50%;
      background: ${darkMode ? '#111' : '#fff'};
      border: 2px solid ${accent};
      display: flex; align-items:center; justify-content:center;
      color: ${accent}; box-shadow: 0 0 0 6px ${darkMode ? '#1A1A1A' : '#ffffff'}, 0 0 20px ${accent}22;
      transition: all .4s ease;
    }
    .ap-zz-year { margin-top:10px; font-size:11px; font-weight:800; color:${accent}; letter-spacing:.1em; }
    
    .ap-zz-img {
      border-radius: 24px; overflow: hidden;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ap-zz-img:hover { transform: scale(1.02); }
    .ap-zz-img img { width: 100%; height: 100%; object-fit: cover; }

    .ap-zz-text { padding: 0 40px; }
    .ap-zz-text.left { text-align: right; }
    .ap-zz-title { font-family: 'Playfair Display', serif; font-size: 2.4rem; margin-bottom: 15px; color: ${darkMode ? '#fff' : '#1A1A1A'}; }
    .ap-zz-desc { color: ${darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'}; line-height: 1.8; }
    
    .ap-valeurs-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px;
      max-width: 1200px; margin: 0 auto;
    }
    .ap-valeur-card {
      background: ${darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'};
      border: 1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'};
      padding: 50px 30px; border-radius: 24px; text-align: center;
      transition: all 0.4s ease;
      box-shadow: none;
      color: ${darkMode ? '#fff' : '#1A1A1A'};
    }
    .ap-valeur-card:hover { 
      transform: translateY(-10px); 
      border-color: ${accent};
      box-shadow: 0 10px 30px ${accent}11;
    }
    .ap-valeur-number { font-size: 60px; font-weight: 900; color: ${accent}${darkMode ? '15' : '10'}; margin-bottom: -30px; }

    @media(max-width: 900px) {
      .ap-zz-item { grid-template-columns: 1fr; gap: 40px; }
      .ap-spine { display: none; }
      .ap-zz-text.left { text-align: left; }
      .ap-zz-text { padding: 0; }
      .ap-zz-item > *:nth-child(1) { order: 2; }
      .ap-zz-item > *:nth-child(2) { order: 1; }
      .ap-zz-item > *:nth-child(3) { order: 3; }
    }
  `}</style>
);

const HighlightText = ({ text, highlights }) => {
  if (!text) return null;
  let parts = [text];
  highlights.forEach(h => {
    let nextParts = [];
    parts.forEach(p => {
      if (typeof p === 'string') {
        const split = p.split(h);
        split.forEach((s, i) => {
          nextParts.push(s);
          if (i < split.length - 1) nextParts.push(<strong key={h + i}>{h}</strong>);
        });
      } else {
        nextParts.push(p);
      }
    });
    parts = nextParts;
  });
  return <>{parts}</>;
};

const ZZItem = ({ reverse, icon: Icon, title, desc, imgSrc, badgeLabel, badgeValue, darkMode, accent }) => {
  const [ref, visible] = useReveal(0.1);
  const { t } = useLanguage();

  const highlights = [
    t('about.highlight.licence'),
    t('about.highlight.ucae'),
    t('about.highlight.ureport'),
    t('about.highlight.fiab'),
    t('about.highlight.packaging')
  ];

  const ImageBlock = (
    <div className={`ap-zz-img ${visible ? (reverse ? 'visible rev-right' : 'visible rev-left') : ''}`}>
      <img src={imgSrc} alt={title} loading="lazy" decoding="async" />
    </div>
  );

  const TextBlock = (
    <div className={`ap-zz-text ${reverse ? 'left' : 'right'} ${visible ? (reverse ? 'visible rev-left' : 'visible rev-right') : ''}`}>
      <div style={{ 
        display: 'inline-block', 
        padding: '6px 14px', 
        borderRadius: 12, 
        background: `${accent}15`, 
        color: accent, 
        fontSize: '10px', 
        fontWeight: 800, 
        letterSpacing: '0.1em',
        marginBottom: 16
      }}>
        {badgeLabel}
      </div>
      <h3 className="ap-zz-title">{title}</h3>
      <p className="ap-zz-desc" style={{ marginBottom: 20 }}>
        <HighlightText text={desc} highlights={highlights} />
      </p>
      
      <div style={{ 
        padding: '16px 20px', 
        borderRadius: 16, 
        background: 'rgba(255,255,255,0.03)', 
        border: `1px solid rgba(255,255,255,0.1)`,
        fontSize: '0.95rem',
        fontWeight: 700,
        color: darkMode ? '#fff' : '#1A1A1A'
      }}>
        {badgeValue}
      </div>
    </div>
  );

  const NodeBlock = (
    <div className="ap-zz-node">
      <div className="ap-zz-dot"><Icon size={24} /></div>
    </div>
  );

  return (
    <div className="ap-zz-item" ref={ref}>
      {reverse ? TextBlock : ImageBlock}
      {NodeBlock}
      {reverse ? ImageBlock : TextBlock}
    </div>
  );
};

export default function About() {
  const { darkMode } = useTheme();
  const { t } = useLanguage();
  const accent = '#F0A500';
  const [heroRef, heroVisible] = useReveal(0.1);

  const chapters = [
    {
      id: 'formation',
      icon: BookOpen,
      title: t('about.formation.title'),
      desc: t('about.hero.paragraph1'),
      badgeLabel: t('about.summary.formation.label'),
      badgeValue: t('about.summary.formation.val'),
      imgSrc: aboutImg1,
      reverse: false,
    },
    {
      id: 'engagement',
      icon: Heart,
      title: t('about.engagement.title'),
      desc: t('about.hero.paragraph2'),
      badgeLabel: t('about.summary.engagement.label'),
      badgeValue: t('about.summary.engagement.val'),
      imgSrc: aboutImg2,
      reverse: true,
    },
    {
      id: 'cinema',
      icon: Film,
      title: t('about.cinema.title'),
      desc: t('about.cinema.desc'),
      badgeLabel: t('about.summary.cinema.label'),
      badgeValue: t('about.summary.cinema.val'),
      imgSrc: aboutImg3,
      reverse: false,
    },
    {
      id: 'entrepreneuriat',
      icon: Leaf,
      title: t('about.entrepreneuriat.title'),
      desc: t('about.hero.paragraph3'),
      badgeLabel: t('about.summary.entrepreneuriat.label'),
      badgeValue: t('about.summary.entrepreneuriat.val'),
      imgSrc: aboutImg4,
      reverse: true,
    },
  ];

  const valeurs = [
    { n:'01', icon: Zap, key: 'creation' },
    { n:'02', icon: Shield, key: 'engagement' },
    { n:'03', icon: Eye, key: 'authenticite' },
    { n:'04', icon: Target, key: 'impact' },
  ];

  return (
    <div style={{ background: darkMode ? '#1A1A1A' : '#ffffff' }}>
      <AboutStyles darkMode={darkMode} accent={accent} />

      <section className="ap-hero" ref={heroRef} style={{ position: 'relative' }}>
        {/* Animated Background Glow */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: '20%', right: '10%',
            width: '600px', height: '600px',
            background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
            zIndex: 1, pointerEvents: 'none', borderRadius: '50%'
          }}
        />

        <div className="ap-hero-bg" />
        <div className="ap-hero-content">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={heroVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <div className="ap-hero-eyebrow">
              <Zap size={14} style={{ marginRight: 8 }} />
              {t('nav.apropos')}
            </div>
            <h1 className="ap-hero-title">
              {t('about.hero.title')}
            </h1>
            <p className="ap-hero-sub">
              {t('about.hero.subtitle')}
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

      <section className="ap-timeline">
        <div className="ap-spine" />
        <div className="ap-timeline-start" />
        {chapters.map((ch, i) => <ZZItem key={ch.id} {...ch} index={i} darkMode={darkMode} accent={accent} />)}
      </section>

      <section style={{ padding: '120px 20px', background: 'rgba(240,165,0,0.02)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 80 }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: darkMode ? '#fff' : '#1A1A1A', marginBottom: 20 }}>
                {t('about.valeurs.title')}
              </h2>
              <div style={{ width: 60, height: 3, background: accent, margin: '0 auto' }} />
            </div>
          </FadeUp>

          <div className="ap-valeurs-grid">
          {valeurs.map((v, i) => (
            <div key={v.key} className="ap-valeur-card">
              <div className="ap-valeur-number">{v.n}</div>
              <div style={{ color: accent, marginBottom: 25 }}><v.icon size={32} /></div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 15 }}>{t(`about.valeurs.${v.key}`)}</h3>
              <p style={{ fontSize: '0.9rem', color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)', lineHeight: 1.6 }}>
                 {t(`about.valeurs.${v.key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* â”€â”€ CTA â”€â”€ */}
      <section style={{ padding: '120px 20px', textAlign: 'center', background: darkMode ? '#000' : '#f8f9fa', color: darkMode ? '#fff' : '#1A1A1A' }}>
        <FadeUp>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '3rem', marginBottom: 20 }}>{t('about.cta.title').split(' ')[0]} <em>{t('about.cta.title').split(' ').slice(1).join(' ')}</em></h2>
          <p style={{ opacity: 0.6, marginBottom: 40, maxWidth: 600, margin: '0 auto 40px' }}>
            {t('about.cta.subtitle')}
          </p>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contact" style={{ display: 'inline-block', background: accent, color: '#1A1A1A', padding: '16px 36px', borderRadius: 14, textDecoration: 'none', fontWeight: 700, boxShadow: `0 10px 25px ${accent}44` }}>
                {t('nav.cta')}
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/univers" style={{ display: 'inline-block', border: `1px solid ${darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`, color: darkMode ? '#fff' : '#1A1A1A', padding: '16px 36px', borderRadius: 14, textDecoration: 'none', fontWeight: 600, backdropFilter: 'blur(10px)' }}>
                {t('nav.univers')}
              </Link>
            </motion.div>
          </div>
        </FadeUp>
      </section>


    </div>
  );
}
