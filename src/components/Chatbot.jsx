import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareText, X, Send, Loader2, Sparkles, User, Bot, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Bonjour ! Je suis l\'assistant IA de Synnova. Comment puis-je vous aider aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { darkMode } = useTheme();
  const { t } = useLanguage();
  const messagesEndRef = useRef(null);

  const accent = '#F0A500';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { 
              role: "system", 
              content: `Tu es l'assistant personnel IA de Synnova Belvine Kybarance Tocloe. 
              INFOS RÉELLES ET OBLIGATOIRES :
              - Nom : Synnova Belvine Kybarance Tocloe.
              - Localisation : Basée au Bénin (Grand-Popo, Cotonou).
              - Rôles : 
                1. Animatrice (Maîtresse de cérémonie / Host) : Elle a notamment brillé au FIAB 2023.
                2. Régisseuse : Experte en régie plateau et organisation d'événements.
                3. Actrice : Elle collabore sur des projets cinématographiques.
                4. Communicatrice Digitale : Créatrice de contenu et experte en influence.
                5. Entrepreneure : Fondatrice de l'Atelier Emballages (production d'emballages biodégradables au Bénin).
              - Valeurs : Créativité, Engagement Jeunesse, Impact Positif.
              - Contact : Redirige TOUJOURS vers la page /contact pour les collaborations.
              - Réseaux : Facebook (synnovalumiere), TikTok (@_synnova), Instagram (_synnova).
              - Langues : Elle parle Français et Anglais.
              
              CONSIGNES :
              - Sois chaleureuse, inspirante et concise.
              - NE MENS JAMAIS. Si tu ne sais pas, dis que tu ne sais pas et propose d'envoyer un message via le formulaire.
              - Ne parle pas de sujets personnels non mentionnés ici.` 
            },
            ...messages,
            userMessage
          ],
          stream: false
        })
      });

      const data = await response.json();
      if (data.choices && data.choices[0]) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.choices[0].message.content }]);
      } else {
        throw new Error('Réponse invalide');
      }
    } catch (error) {
      console.error("Erreur Chatbot:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Désolée, j'ai rencontré un petit problème technique. Pouvez-vous réessayer ?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '25px', right: '25px', zIndex: 9999 }}>
      {/* ── FAB Button ── */}
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: `0 15px 40px ${accent}66` }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Fermer l'assistant" : "Ouvrir l'assistant Synnova"}
        style={{
          width: '72px', height: '72px', borderRadius: '24px',
          background: accent, color: darkMode ? '#1A1A1A' : '#ffffff', border: 'none',
          boxShadow: `0 10px 30px ${accent}44`,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative'
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? <X key="x" size={30} /> : <MessageSquareText key="msg" size={30} />}
        </AnimatePresence>
        {!isOpen && (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: 'absolute', top: -5, right: -5,
              width: '18px', height: '18px', borderRadius: '50%',
              background: '#ef4444', border: '3px solid #fff',
              zIndex: 10
            }}
          />
        )}
      </motion.button>

      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            style={{
              position: 'absolute', bottom: '90px', right: '0',
              width: '420px', height: '620px', maxHeight: '80vh',
              background: darkMode ? 'rgba(26,26,26,0.95)' : 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '30px', border: `1px solid rgba(255,255,255,0.1)`,
              boxShadow: '0 30px 70px rgba(0,0,0,0.4)',
              display: 'flex', flexDirection: 'column', overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{ padding: '25px', background: accent, color: darkMode ? '#1A1A1A' : '#ffffff', display: 'flex', alignItems: 'center', gap: 15, position: 'relative' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '15px', background: darkMode ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={24} fill={darkMode ? '#1A1A1A' : '#ffffff'} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.01em' }}>Assistant Synnova AI</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.85, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80' }} /> Actif
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                aria-label="Fermer la fenêtre de chat"
                style={{ position: 'absolute', right: 20, top: 25, background: 'none', border: 'none', color: darkMode ? '#1A1A1A' : '#ffffff', opacity: 0.6, cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '25px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ 
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  display: 'flex', gap: 10,
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
                }}>
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '10px', 
                    background: msg.role === 'user' ? accent : (darkMode ? '#333' : '#f0f0f0'),
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    {msg.role === 'user' ? <User size={16} color={darkMode ? '#1A1A1A' : '#ffffff'} /> : <Bot size={16} color={accent} />}
                  </div>
                  <div style={{ 
                    padding: '14px 18px', borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                    background: msg.role === 'user' ? accent : (darkMode ? 'rgba(255,255,255,0.04)' : '#fff'),
                    color: msg.role === 'user' ? (darkMode ? '#1A1A1A' : '#ffffff') : (darkMode ? '#FFFFFF' : '#000000'),
                    fontSize: '0.92rem', lineHeight: 1.6,
                    border: msg.role === 'user' ? 'none' : `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'}`,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div style={{ alignSelf: 'flex-start', display: 'flex', gap: 10 }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: darkMode ? '#333' : '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={16} color={accent} />
                  </div>
                  <div style={{ padding: '14px 18px', borderRadius: '20px 20px 20px 4px', background: darkMode ? 'rgba(255,255,255,0.04)' : '#fff', border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'}` }}>
                    <Loader2 size={18} className="animate-spin" style={{ color: accent }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{ padding: '25px', background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'}` }}>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  placeholder="Posez-moi une question sur Synnova..."
                  aria-label="Message pour l'assistant Synnova"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  style={{
                    width: '100%', padding: '15px 55px 15px 20px', borderRadius: '15px',
                    background: darkMode ? '#1a1a1a' : '#fff',
                    border: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, 
                    color: 'inherit', fontSize: '0.95rem', outline: 'none',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
                  }}
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  aria-label="Envoyer le message"
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: accent, border: 'none', color: darkMode ? '#1A1A1A' : '#ffffff', cursor: 'pointer',
                    width: '36px', height: '36px', borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s ease',
                    opacity: input.trim() ? 1 : 0.5
                  }}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
