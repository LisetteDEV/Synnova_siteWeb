import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle, ChevronDown, Heart, AlertCircle, Loader } from 'lucide-react';
import { FaInstagram, FaTiktok, FaLinkedinIn, FaFacebookF } from "react-icons/fa6";
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import heroBg from "../assets/about_hero.webp";

const EMPTY = { name: '', email: '', type: '', message: '' };

const faqs = [
  { q: "Comment puis-je vous solliciter pour animer un événement ?", a: "Pour réserver une prestation d'animation, veuillez remplir le formulaire de contact ci-dessus avec les détails de votre événement (date, lieu, type). Mon équipe vous répondra sous 48h avec une proposition adaptée." },
  { q: "Quels types d'événements animez-vous ?", a: "J'anime divers événements : galas de prestige, remises de prix, conférences d'entreprise, lancements de produits et festivals (comme le Festival International des Arts du Bénin)." },
  { q: "Acceptez-vous des collaborations pour la promotion de marques ?", a: "Oui, je collabore régulièrement avec des marques qui partagent mes valeurs pour des campagnes de communication, du placement de produit ou en tant qu'égérie." },
  { q: "Travaillez-vous à l'international ?", a: "Absolument. Bien que basée au Bénin, je me déplace régulièrement en Afrique et à l'international pour des projets de cinéma ou des animations d'envergure." },
  { q: "Proposez-vous du conseil ou du coaching en prise de parole ?", a: "Oui, forte de mon expérience sur scène, j'accompagne ponctuellement des professionnels et des personnalités pour améliorer leur aisance orale et leur impact en public." },
  { q: "Quels sont vos critères de sélection pour un rôle au cinéma ?", a: "Je suis très attentive à la profondeur des personnages et aux messages véhiculés par le scénario. Je privilégie les rôles de femmes fortes et les histoires qui font évoluer les mentalités." },
  { q: "Comment suivre vos actualités et prochains événements ?", a: "Le meilleur moyen de suivre mon quotidien, mes backstages et mes actualités est de me rejoindre sur mes réseaux sociaux, en particulier Instagram, TikTok et LinkedIn." },
  { q: "Quels sont vos délais de réponse habituels ?", a: "Mon équipe et moi nous efforçons de répondre à toutes les demandes professionnelles sérieuses dans un délai de 24 à 48 heures ouvrées." },
];

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode } = useTheme();
  const accent = '#F0A500';

  return (
    <motion.div 
      initial={false}
      whileHover={{ scale: 1.015, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        marginBottom: 16,
        border: `1px solid ${isOpen ? accent : (darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)')}`,
        borderRadius: 16,
        background: darkMode ? 'rgba(255,255,255,0.02)' : '#ffffff',
        overflow: 'hidden',
        boxShadow: isOpen ? (darkMode ? `0 10px 30px ${accent}22` : `0 10px 30px ${accent}33`) : 'none'
      }}
    >
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '22px 26px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          fontWeight: 700,
          color: isOpen ? accent : (darkMode ? '#ffffff' : '#1a1a1a'),
          fontSize: '1.05rem',
          fontFamily: "'Playfair Display', serif",
          transition: 'color 0.3s ease'
        }}
      >
        <span style={{ paddingRight: 20 }}>{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown size={20} color={isOpen ? accent : (darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)')} />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div style={{
              padding: '0 26px 26px',
              color: darkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)',
              fontSize: '0.95rem',
              lineHeight: 1.6,
              fontFamily: "'DM Sans', sans-serif"
            }}>
              <div style={{ width: 40, height: 2, background: accent, marginBottom: 14 }} />
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Contact = () => {
  const { darkMode } = useTheme();
  const { t } = useLanguage();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [formData, setFormData] = useState(EMPTY);
  const [errors,   setErrors]   = useState({});
  const [status,   setStatus]   = useState('idle'); // idle | sending | success

  const accent = '#F0A500';

  const socialLinks = [
    { icon: <FaFacebookF />, href: 'https://facebook.com/synnovalumiere', label: 'Facebook'  },
    { icon: <FaTiktok />,    href: 'https://tiktok.com/@_synnova',        label: 'TikTok'    },
    { icon: <FaInstagram />, href: 'https://instagram.com/_synnova',      label: 'Instagram' },
    { icon: <FaLinkedinIn />,href: 'https://bj.linkedin.com/in/synnova-belvine-kybarance-tocloe-3882a9232', label: 'LinkedIn' },
  ];

  const requestTypes = [
    { value: 'animation', label: t('contact.type.1') },
    { value: 'cinema',    label: t('contact.type.2') },
    { value: 'comm',      label: t('contact.type.3') },
    { value: 'packaging', label: t('contact.type.4') },
    { value: 'other',     label: t('contact.type.5') },
  ];

  /* â”€â”€ Validation â”€â”€ */
  const validate = (data) => {
    const e = {};
    if (!data.name.trim())    e.name = 'Ce champ est requis.';
    if (!data.email.trim())   e.email = 'Ce champ est requis.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Adresse email invalide.';
    if (!data.type)           e.type = 'Veuillez choisir un type.';
    if (!data.message.trim()) e.message = 'Ce champ est requis.';
    else if (data.message.trim().length < 20) e.message = 'Minimum 20 caractères.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSelect = (val) => {
    setFormData(prev => ({ ...prev, type: val }));
    if (errors.type) setErrors(prev => ({ ...prev, type: undefined }));
    setIsDropdownOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(formData);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('sending');
    setTimeout(() => setStatus('success'), 2000);
  };

  const handleReset = () => { 
    setFormData(EMPTY); 
    setErrors({}); 
    setStatus('idle'); 
    setIsDropdownOpen(false);
  };

  /* â”€â”€ Shared input styles â”€â”€ */
  const inputBase = {
    width: '100%', padding: '14px 18px', borderRadius: 12,
    background: darkMode ? 'rgba(255,255,255,0.04)' : '#f3f4f6',
    border: '1px solid transparent',
    color: darkMode ? '#fff' : '#1A1A1A',
    fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif",
    transition: 'all 0.25s ease', boxSizing: 'border-box', outline: 'none',
    cursor: 'text'
  };

  const getFieldStyle = (field) => {
    const base = { ...inputBase, cursor: field === 'type' ? 'pointer' : 'text' };
    if (errors[field]) return { ...base, borderColor: '#EF4444', background: darkMode ? 'rgba(239,68,68,0.06)' : '#fef2f2' };
    if (field === 'message' ? formData[field].length >= 20 : formData[field]) return { ...base, borderColor: accent, boxShadow: `0 0 0 3px ${accent}18` };
    return base;
  };

  const FieldError = ({ field }) => errors[field] ? (
    <motion.div
      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6, color: '#EF4444', fontSize: '0.78rem', fontWeight: 600 }}
    >
      <AlertCircle size={13} /> {errors[field]}
    </motion.div>
  ) : null;

  const labelStyle = {
    display: 'block', fontSize: '0.72rem', fontWeight: 800,
    textTransform: 'uppercase', letterSpacing: '0.12em',
    color: accent, marginBottom: 10, paddingLeft: 4
  };

  return (
    <div style={{ background: darkMode ? '#1A1A1A' : '#f8f9fa', color: darkMode ? '#FFFFFF' : '#1A1A1A', minHeight: '100vh' }}>
      <style>{`
        * { box-sizing: border-box; }
        .ct-hero {
          position: relative; min-height: 90vh;
          display: flex; align-items: center;
          overflow: hidden; padding: 120px 0 80px;
          background: ${darkMode ? '#1A1A1A' : '#f8f9fa'};
        }
        .ct-hero-content {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto; width: 100%;
          padding: 0 2rem;
        }
        .ct-card-container {
          width: 100%; max-width: 1100px; margin: 0 auto 100px; position: relative; z-index: 10;
          display: grid; grid-template-columns: 380px 1fr;
          background: ${darkMode ? '#1A1A1A' : '#ffffff'};
          border-radius: 30px; overflow: hidden;
          box-shadow: 0 30px 100px rgba(0,0,0,0.15);
          border: 1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
        }
        .ct-info-side {
          padding: 60px;
          background: ${darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
          border-right: 1px solid ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
        }
        .ct-form-side { padding: 60px; }
        .ct-info-item { display: flex; align-items: center; gap: 18px; margin-bottom: 28px; }
        .ct-info-icon {
          width: 48px; height: 48px; border-radius: 50%; background: ${accent};
          color: #1A1A1A; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; box-shadow: 0 8px 18px ${accent}33;
        }
        .ct-social-grid { display: flex; gap: 10px; margin-top: 28px; }
        .ct-social-btn {
          width: 42px; height: 42px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: ${darkMode ? 'rgba(255,255,255,0.05)' : '#fff'};
          border: 1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
          color: inherit; transition: all 0.3s ease; text-decoration: none;
        }
        .ct-social-btn:hover { background: ${accent}; color: #1A1A1A; transform: translateY(-3px); border-color: ${accent}; }
        .ct-input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        .ct-submit-btn {
          width: 100%; padding: 16px; border-radius: 12px; background: ${accent};
          color: #1A1A1A; font-weight: 800; font-size: 1rem; border: none; cursor: pointer;
          transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 10px;
          font-family: 'DM Sans', sans-serif;
        }
        .ct-submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 28px ${accent}44; }
        .ct-submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .ct-custom-dropdown {
          position: absolute; top: calc(100% + 5px); left: 0; right: 0;
          background: ${darkMode ? '#222222' : '#ffffff'};
          border: 1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
          border-radius: 12px; overflow: hidden; z-index: 100;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .ct-dropdown-item {
          padding: 12px 18px; cursor: pointer; transition: all 0.2s;
          font-size: 0.9rem; color: ${darkMode ? '#fff' : '#1A1A1A'};
        }
        .ct-dropdown-item:hover { background: ${accent}15; color: ${accent}; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .spin-anim { animation: spin 0.8s linear infinite; }
        @media (max-width: 900px) {
          .ct-hero { padding: 100px 0 60px; }
          .ct-card-container { 
            grid-template-columns: 1fr; 
            margin: 0 auto 60px; 
            width: 92%;
            transform: none;
            border-radius: 20px; 
          }
          .ct-info-side, .ct-form-side { padding: 35px 20px; }
          .ct-input-row { grid-template-columns: 1fr; gap: 12px; }
          input, textarea { font-size: 16px !important; }
        }
      `}</style>

      {/* â”€â”€ Hero â”€â”€ */}
      <section className="ct-hero">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '20%', left: '10%', width: 600, height: 600, background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, zIndex: 1, pointerEvents: 'none', borderRadius: '50%' }}
        />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '45%', background: `url("${heroBg}") center/cover no-repeat`, zIndex: 1 }}>
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, ${darkMode ? '#1A1A1A' : '#f8f9fa'} 0%, transparent 100%)` }} />
        </div>
        <div className="ct-hero-content">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${accent}15`, border: `1px solid ${accent}33`, color: accent, fontSize: '11px', fontWeight: 800, padding: '6px 14px', borderRadius: 20, letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: '2rem' }}>
              <Send size={13} /> {t('nav.contact')}
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              {t('contact.hero.title')}
            </h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.7, maxWidth: 500, lineHeight: 1.6 }}>
              {t('contact.hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* â”€â”€ Contact Card â”€â”€ */}
      <div className="ct-hero-content" style={{ marginTop: -80 }}>
        <div className="ct-card-container">
          
          {/* Info Side */}
          <div className="ct-info-side">
            <h2 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 40 }}>{t('contact.info.title')}</h2>
            
            <div className="ct-info-item">
              <div className="ct-info-icon"><Mail size={20} /></div>
              <div>
                <p style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.5, textTransform: 'uppercase', marginBottom: 4 }}>Email</p>
                <p style={{ fontWeight: 700 }}>contact@synnova.com</p>
              </div>
            </div>

            <div className="ct-info-item">
              <div className="ct-info-icon"><Phone size={20} /></div>
              <div>
                <p style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.5, textTransform: 'uppercase', marginBottom: 4 }}>WhatsApp</p>
                <p style={{ fontWeight: 700 }}>+229 00 00 00 00</p>
              </div>
            </div>

            <div className="ct-info-item">
              <div className="ct-info-icon"><MapPin size={20} /></div>
              <div>
                <p style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.5, textTransform: 'uppercase', marginBottom: 4 }}>Localisation</p>
                <p style={{ fontWeight: 700 }}>Cotonou, Bénin</p>
              </div>
            </div>

            <div style={{ marginTop: 60 }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 15 }}>Réseaux Sociaux</p>
              <div className="ct-social-grid">
                {socialLinks.map(link => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-social-btn"
                    title={link.label}
                    whileHover={{ scale: 1.15, rotate: 8, backgroundColor: accent, color: '#1A1A1A' }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="ct-form-side">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                /* â”€â”€ Success Screen â”€â”€ */
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  style={{ textAlign: 'center', padding: '40px 0' }}
                >
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12, delay: 0.2 }}
                    style={{ width: 88, height: 88, borderRadius: '50%', background: `${accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}
                  >
                    <CheckCircle size={46} color={accent} strokeWidth={1.5} />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 900, marginBottom: 10 }}>
                      Message envoyé !
                    </h3>
                    <p style={{ opacity: 0.6, lineHeight: 1.65, maxWidth: 340, margin: '0 auto 28px', fontSize: '0.95rem' }}>
                      Merci pour votre message. Je vous répondrai dans les meilleurs délais.
                    </p>
                    <button
                      onClick={handleReset}
                      style={{ padding: '11px 28px', borderRadius: 999, border: `1.5px solid ${accent}`, background: 'transparent', color: accent, fontWeight: 700, cursor: 'pointer', fontSize: '0.88rem', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = accent; e.currentTarget.style.color = '#1A1A1A'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = accent; }}
                    >
                      Envoyer un autre message
                    </button>
                  </motion.div>
                </motion.div>
              ) : (
                /* â”€â”€ Form â”€â”€ */
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 30 }}>{t('contact.form.title')}</h2>

                  <form onSubmit={handleSubmit} noValidate>

                    {/* Name + Email */}
                    <div className="ct-input-row">
                      <div>
                        <label htmlFor="contact-name" style={labelStyle}>{t('contact.form.name')}</label>
                        <input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Votre nom complet" style={getFieldStyle('name')} />
                        <FieldError field="name" />
                      </div>
                      <div>
                        <label htmlFor="contact-email" style={labelStyle}>{t('contact.form.email')}</label>
                        <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="hello@exemple.com" style={getFieldStyle('email')} />
                        <FieldError field="email" />
                      </div>
                    </div>

                    {/* Type - CUSTOM DROPDOWN */}
                    <div style={{ marginBottom: 16 }}>
                      <label style={labelStyle}>{t('contact.form.type')}</label>
                      <div style={{ position: 'relative' }}>
                        <motion.div 
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          whileTap={{ scale: 0.98 }}
                          style={{ 
                            ...getFieldStyle('type'), 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            cursor: 'pointer'
                          }}
                        >
                          <span style={{ opacity: formData.type ? 1 : 0.4 }}>
                            {formData.type ? requestTypes.find(t => t.value === formData.type)?.label : "Choisissez une option"}
                          </span>
                          <ChevronDown size={16} style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)', opacity: 0.7 }} />
                        </motion.div>

                        <AnimatePresence>
                          {isDropdownOpen && (
                            <motion.div 
                              className="ct-custom-dropdown"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2 }}
                            >
                              {requestTypes.map(rt => (
                                <div 
                                  key={rt.value} 
                                  className="ct-dropdown-item"
                                  onClick={() => handleSelect(rt.value)}
                                >
                                  {rt.label}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <FieldError field="type" />
                    </div>

                    {/* Message */}
                    <div style={{ marginBottom: 24 }}>
                      <label htmlFor="contact-message" style={labelStyle}>{t('contact.form.message')}</label>
                      <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} placeholder="Décrivez votre projet ou votre demandeâ€¦" rows={5} style={{ ...getFieldStyle('message'), resize: 'vertical', minHeight: 120 }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                        <FieldError field="message" />
                        <span style={{ fontSize: '0.72rem', opacity: 0.35, marginLeft: 'auto' }}>{formData.message.length} car.</span>
                      </div>
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      id="contact-submit"
                      className="ct-submit-btn btn-shimmer"
                      disabled={status === 'sending'}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      style={{ position: 'relative', overflow: 'hidden' }}
                    >
                      {status === 'sending'
                        ? <><Loader size={18} className="spin-anim" /> Envoi en coursâ€¦</>
                        : <><Send size={16} /> {t('contact.form.submit')}</>
                      }
                    </motion.button>
                  </form>

                  <div style={{ marginTop: 28, padding: '18px 22px', borderRadius: 14, background: `${accent}08`, border: `1px dashed ${accent}22`, textAlign: 'center' }}>
                    <p style={{ fontWeight: 700, color: accent, marginBottom: 4, fontSize: '0.85rem' }}>
                      <Heart size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                      {t('contact.social.follow')}
                    </p>
                    <p style={{ fontSize: '0.78rem', opacity: 0.5 }}>backstage, inspiration & projets en cours</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── FAQ Section ── */}
        <div style={{ maxWidth: 900, margin: '0 auto 120px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: 50 }}
          >
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 2.8rem)', fontWeight: 900, marginBottom: 16 }}>
              Questions <span style={{ color: '#F0A500' }}>Fréquentes</span>
            </h2>
            <p style={{ opacity: 0.7, fontSize: '1rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
              Trouvez rapidement des réponses aux questions les plus courantes concernant mes prestations, collaborations et disponibilités.
            </p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <FaqItem question={faq.q} answer={faq.a} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
