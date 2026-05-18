import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Zap, X, Maximize2, MapPin, ArrowDown, Newspaper, Mic, MessageSquare, Quote, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

/* â”€â”€ Assets â”€â”€ */
import heroBg from "../assets/about_hero.webp";
import img1 from "../assets/about_img1.webp";
import img2 from "../assets/about_img2.webp";
import img3 from "../assets/about_img3.webp";
import img4 from "../assets/about_img4.webp";

/* -- New Home and Gallery Images -- */
import home1 from "../assets/home_img1.webp";
import home2 from "../assets/home_img2.webp";
import home3 from "../assets/home_img3.webp";
import home4 from "../assets/home_img4.webp";
import gal1 from "../assets/gal1.webp";
import gal2 from "../assets/gal2.webp";
import gal3 from "../assets/gal3.webp";
import gal4 from "../assets/gal4.webp";
import gal5 from "../assets/gal5.webp";

const Gallery = () => {
  const { darkMode } = useTheme();
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImg, setSelectedImg] = useState(null);

  const accent = '#F0A500';
  const textMain = darkMode ? '#FFFFFF' : '#1A1A1A';
  const textMuted = darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)';
  const divider = darkMode ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)';

  const filters = [
    { id: 'all', label: t('galerie.filters.all') },
    { id: 'events', label: t('galerie.filters.events') },
    { id: 'cinema', label: t('galerie.filters.cinema') },
    { id: 'comm', label: t('galerie.filters.comm') },
    { id: 'entrepreneur', label: t('galerie.filters.entrepreneur') },
  ];

  const galleryItems = [
    { id: 1, category: 'events', img: img1, title: 'FIAB', location: 'Cotonou, Bénin' },
    { id: 2, category: 'cinema', img: img2, title: 'Plateau Tournage', location: 'Ouidah' },
    { id: 3, category: 'communication', img: img3, title: 'Campagne Digitale', location: 'Grand-popo' },
    { id: 4, category: 'entrepreneur', img: img4, title: 'Atelier Emballages', location: 'Grand-Popo' },
    { id: 5, category: 'events', img: heroBg, title: 'Gala de Charité', location: 'Cotonou' },
    { id: 9, category: 'events', img: home1, title: 'Conférence Média', location: 'Cotonou' },
    { id: 10, category: 'cinema', img: home2, title: 'Shooting Mode', location: 'Ouidah' },
    { id: 11, category: 'communication', img: home3, title: 'Influence Sociale', location: 'Digitale' },
    { id: 12, category: 'entrepreneur', img: home4, title: 'Business Talk', location: 'Cotonou' },
    { id: 13, category: 'events', img: gal1, title: 'Animation Live', location: 'Abomey-Calavi' },
    { id: 14, category: 'cinema', img: gal2, title: 'Coulisses Cinéma', location: 'Ouidah' },
    { id: 15, category: 'communication', img: gal3, title: 'Branding Project', location: 'Cotonou' },
    { id: 16, category: 'events', img: gal4, title: 'gala awards', location: 'Cotonou' },
    { id: 17, category: 'cinema', img: gal5, title: 'Production Film', location: 'Benin' },
  ];

  const filteredItems = useMemo(() => {
    return activeFilter === 'all'
      ? galleryItems
      : galleryItems.filter(item => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div style={{ background: darkMode ? '#1A1A1A' : '#f8f9fa', color: darkMode ? '#FFFFFF' : '#1A1A1A', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        .gal-hero { position: relative; min-height: 90vh; display: flex; align-items: center; overflow: hidden; padding: 120px 0 80px; }
        .gal-hero-bg { position: absolute; right: 0; top: 0; bottom: 0; width: 45%; background: url("${heroBg}") center/cover no-repeat; z-index: 1; }
        .gal-hero-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to right, ${darkMode ? '#1A1A1A' : '#f8f9fa'} 0%, transparent 100%); }
        .gal-hero-content { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; width: 100%; padding: 0 2rem; }
        .gal-hero-title { font-family: 'Playfair Display', serif; font-size: clamp(45px, 7vw, 90px); font-weight: 900; line-height: 1; letter-spacing: -0.03em; margin-bottom: 2rem; }
        
        .gal-filters { display: flex; justify-content: center; gap: 10px; padding: 30px; position: sticky; top: 70px; background: ${darkMode ? 'rgba(26, 26, 26, 0.9)' : 'rgba(255, 255, 255, 0.9)'}; backdrop-filter: blur(20px); z-index: 100; flex-wrap: wrap; border-bottom: 1px solid ${darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0,0,0,0.05)'}; }
        .filter-btn { padding: 10px 24px; border-radius: 50px; font-weight: 700; font-size: 0.85rem; cursor: pointer; transition: all 0.3s ease; border: 1px solid ${darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}; background: transparent; color: inherit; text-transform: uppercase; letter-spacing: 0.05em; }
        .filter-btn.active { background: ${accent}; color: ${darkMode ? '#1A1A1A' : '#ffffff'}; border-color: ${accent}; }

        .gal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 30px; padding: 40px; max-width: 1400px; margin: 0 auto; }
        .gal-card { position: relative; border-radius: 15px; overflow: hidden; aspect-ratio: 1; cursor: pointer; background: #000; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .gal-card img { width: 100%; height: 100%; object-fit: cover; transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1); opacity: 0.9; }
        .gal-card:hover img { transform: scale(1.08); opacity: 1; }
        
        .gal-card-info { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 30px; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%); opacity: 0; transition: all 0.4s ease; transform: translateY(10px); }
        .gal-card:hover .gal-card-info { opacity: 1; transform: translateY(0); }

        .lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.98); z-index: 10000; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px); }
      `}</style>

      {/* â”€â”€ Hero â”€â”€ */}
      <section className="gal-hero">
        <div className="gal-hero-bg" />
        <div className="gal-hero-content">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div style={{ color: accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 20, fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Zap size={16} fill={accent} /> {t('nav.galerie')}
            </div>
            <h1 className="gal-hero-title">{t('galerie.hero.title')}</h1>
            <p style={{ maxWidth: 550, opacity: 0.7, fontSize: '1.15rem', lineHeight: 1.7, borderLeft: `3px solid ${accent}`, paddingLeft: 20, marginBottom: 30 }}>
              {t('galerie.hero.subtitle')}
            </p>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} style={{ opacity: 0.4 }}>
              <ArrowDown size={30} />
            </motion.div>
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

      {/* â”€â”€ Filters â”€â”€ */}
      <div className="gal-filters">
        {filters.map(f => (
          <motion.button
            key={f.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`filter-btn ${activeFilter === f.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(f.id)}
          >
            {f.label}
          </motion.button>
        ))}
      </div>

      {/* â”€â”€ Grid â”€â”€ */}
      <div className="gal-grid">
        <AnimatePresence mode='popLayout'>
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="gal-card"
              onClick={() => setSelectedImg(item)}
            >
              <img src={item.img} alt={item.title} />
              <div className="gal-card-info">
                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: accent, fontWeight: 900, letterSpacing: '0.15em' }}>{item.category}</span>
                <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, margin: '5px 0' }}>{item.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                  <MapPin size={14} /> {item.location}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* â”€â”€ Lightbox â”€â”€ */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lightbox" onClick={() => setSelectedImg(null)}>
            <button style={{ position: 'absolute', top: 30, right: 30, background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={32} /></button>
            <motion.img initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} src={selectedImg.img} style={{ maxWidth: '90%', maxHeight: '85vh', borderRadius: '12px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }} />
            <div style={{ position: 'absolute', bottom: 40, textAlign: 'center', color: '#fff' }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', fontWeight: 900 }}>{selectedImg.title}</h2>
              <p style={{ opacity: 0.7, fontSize: '1.1rem' }}>{selectedImg.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* â”€â”€ Presse & Mentions â”€â”€ */}
      <section style={{
        padding: '120px 20px',
        background: darkMode ? '#1A1A1A' : '#f8f9fa',
        position: 'relative',
        borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <div style={{ color: accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 15, fontSize: '0.75rem' }}>
              {t('galerie.press.title')}
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 900, marginBottom: 20 }}>
              {t('galerie.press.subtitle')}
            </h2>
            <div style={{ width: 60, height: 4, background: accent, margin: '0 auto' }} />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 30
          }}>
            {[
              { type: 'Article', icon: <Newspaper size={16} />, title: "« Synnova Tocloé incarne la nouvelle génération de femmes béninoises, charismatiques et déterminées à inspirer leurs pairs. »", source: "Kpakpato Médias" },
              { type: 'Article', icon: <Newspaper size={16} />, title: "« Son sacre à Miss Photogénique 2022 est une victoire éclatante qui met en lumière son talent et son engagement. »", source: "Triomphe Mag" },
              { type: 'Citation', icon: <Quote size={16} />, title: "« Une femme d’entreprise inspirante qui rappelle aux jeunes filles qu’elles ont plusieurs potentialités à révéler. »", source: "VAL Beauté Bénin" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                style={{
                  padding: '40px',
                  borderRadius: '24px',
                  background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,1)',
                  border: `1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                  boxShadow: darkMode ? 'none' : '0 10px 30px rgba(0,0,0,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    color: accent,
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase'
                  }}>
                    {item.icon} {item.type}
                  </div>
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.4, fontFamily: "'DM Sans', sans-serif" }}>
                  {item.title}
                </h3>
                <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, opacity: 0.7 }}>{item.source}</span>
                  <motion.div whileHover={{ x: 5 }} style={{ color: accent, cursor: 'pointer' }}>
                    <Zap size={18} fill={accent} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Témoignages â”€â”€ */}
      <section style={{
        padding: '120px 20px',
        background: darkMode ? '#141414' : '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decor background elements */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '40%', height: '40%', background: `${accent}05`, borderRadius: '50%', filter: 'blur(100px)', zIndex: 0 }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '40%', height: '40%', background: `${accent}05`, borderRadius: '50%', filter: 'blur(100px)', zIndex: 0 }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <div style={{ color: accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 15, fontSize: '0.75rem' }}>
              {t('galerie.testimonials.title')}
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 900, marginBottom: 20 }}>
              {t('galerie.testimonials.subtitle')}
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: 40
          }}>
            {[
              {
                quote: "Tu es une vraie source de motivation, merci de montrer qu’on peut être belle et engagée à la fois.",
                author: "Aïssatou K.",
                role: "Abonnée",
                rating: 5
              },
              {
                quote: "Fier de toi Synnova, tu représentes Grand-Popo avec dignité et énergie.",
                author: "Jean-Marc D.",
                role: "Partenaire",
                rating: 5
              },
              {
                quote: "Continue à briller, tu nous inspires à croire en nos rêves.",
                author: "Prisca L.",
                role: "Soutien",
                rating: 5
              }
            ].map((tm, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                style={{
                  background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                  padding: '50px 40px',
                  borderRadius: '30px',
                  position: 'relative',
                  border: `1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`
                }}
              >
                <div style={{ position: 'absolute', top: -20, left: 40, width: 60, height: 60, background: accent, borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 10px 20px ${accent}44` }}>
                  <Quote size={28} color="#fff" />
                </div>

                <div style={{ display: 'flex', gap: 5, marginBottom: 25, marginTop: 10 }}>
                  {[...Array(tm.rating)].map((_, i) => <Star key={i} size={14} fill={accent} color={accent} />)}
                </div>

                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  fontStyle: 'italic',
                  marginBottom: 30,
                  opacity: 0.75,
                  fontWeight: 400
                }}>
                  "{tm.quote}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                  <div style={{ width: 45, height: 45, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, #FFD700)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: '1rem' }}>
                    {tm.author[0]}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700 }}>{tm.author}</h4>
                    <span style={{ fontSize: '0.8rem', color: accent, fontWeight: 500 }}>{tm.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* â”€â”€ CTA â”€â”€ */}
      <section style={{ padding: '120px 20px', textAlign: 'center', borderTop: `1px solid ${darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}` }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.8rem', fontWeight: 900, marginBottom: 40 }}>{t('about.cta.title')}</h2>
        <motion.div whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/contact"
            className="btn-shimmer"
            style={{
              display: 'inline-block',
              background: accent,
              color: darkMode ? '#1A1A1A' : '#ffffff',
              padding: '20px 50px',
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
      </section>
    </div>
  );
};

export default Gallery;
