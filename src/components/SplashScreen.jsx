import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ACCENT = '#F0A500';
const TOTAL = 3; // seconds of countdown

const SplashScreen = ({ onDone }) => {
  const [count, setCount] = useState(TOTAL);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Tick every second
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          // Start exit after last tick
          setTimeout(() => {
            setExiting(true);
            setTimeout(onDone, 900);
          }, 600);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 99999,
            background: '#1A1A1A',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Ambient glow */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: 700, height: 700,
              background: `radial-gradient(circle, ${ACCENT}2a 0%, transparent 70%)`,
              borderRadius: '50%', pointerEvents: 'none',
            }}
          />

          {/* Decorative lines */}
          <motion.div
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', top: '28%', left: '5%', width: '90%', height: 1, background: `linear-gradient(to right, transparent, ${ACCENT}33, transparent)`, transformOrigin: 'left' }}
          />
          <motion.div
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', bottom: '28%', left: '5%', width: '90%', height: 1, background: `linear-gradient(to right, transparent, ${ACCENT}33, transparent)`, transformOrigin: 'right' }}
          />

          {/* Main content */}
          <div style={{ position: 'relative', textAlign: 'center', padding: '0 24px' }}>

            {/* Script name */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p style={{
                fontFamily: "'Kaushan Script', cursive",
                fontSize: 'clamp(2.5rem, 10vw, 5rem)',
                color: ACCENT, margin: 0, lineHeight: 1,
              }}>
                Synnova
              </p>
            </motion.div>

            {/* Bold name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <p style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 8vw, 4rem)',
                fontWeight: 900, color: '#FFFFFF',
                margin: 0, letterSpacing: '-0.03em', lineHeight: 1,
              }}>
                TOCLOE
              </p>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 1.1 }}
              style={{ width: 60, height: 3, background: ACCENT, margin: '22px auto', transformOrigin: 'center' }}
            />

            {/* Welcome phrase */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3 }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1rem, 3vw, 1.3rem)',
                fontStyle: 'italic', color: '#FFFFFF',
                lineHeight: 1.55, maxWidth: 460, margin: '0 auto',
              }}
            >
              "Bienvenue dans mon univers créatif, humain et inspirant."
            </motion.p>

            {/* Role pills */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.9 }}
              style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 24, flexWrap: 'wrap' }}
            >
              {['Animatrice', 'Actrice', 'Entrepreneuse'].map((role, i) => (
                <motion.span
                  key={role}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2 + i * 0.15 }}
                  style={{
                    padding: '5px 14px', borderRadius: 999,
                    border: `1px solid ${ACCENT}44`,
                    color: ACCENT, fontSize: '0.68rem', fontWeight: 700,
                    fontFamily: "'DM Sans', sans-serif",
                    textTransform: 'uppercase', letterSpacing: '0.1em',
                  }}
                >
                  {role}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* ── Countdown ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            style={{
              position: 'absolute',
              bottom: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            {/* Circular progress ring + number */}
            <div style={{ position: 'relative', width: 72, height: 72 }}>
              {/* SVG ring */}
              <svg width="72" height="72" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
                {/* Background track */}
                <circle cx="36" cy="36" r="30" fill="none" stroke={`${ACCENT}18`} strokeWidth="3" />
                {/* Animated fill */}
                <motion.circle
                  cx="36" cy="36" r="30"
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  animate={{
                    strokeDashoffset: [0, 2 * Math.PI * 30],
                  }}
                  transition={{
                    duration: TOTAL,
                    ease: 'linear',
                    delay: 0,
                  }}
                />
              </svg>

              {/* Countdown number */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={count}
                    initial={{ opacity: 0, scale: 0.5, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.4, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '1.6rem', fontWeight: 900,
                      color: count === 0 ? ACCENT : '#FFFFFF',
                    }}
                  >
                    {count}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
              transition={{ delay: 2.8 }}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.65rem', fontWeight: 600,
                textTransform: 'uppercase', letterSpacing: '0.15em',
                color: '#FFFFFF',
              }}
            >
              Chargement…
            </motion.p>
          </motion.div>

          {/* Bottom progress bar */}
          <motion.div
            style={{
              position: 'absolute', bottom: 0, left: 0,
              height: 2,
              background: `linear-gradient(to right, ${ACCENT}, #FFD700)`,
              transformOrigin: 'left',
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: TOTAL, ease: 'linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
