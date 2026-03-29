import { useState, useRef, useEffect, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessage, type Message } from '../services/chatService';

// ─── Glassmorphism Design Tokens ────────────────────────────────────────────
const G = {
  green:        '#50C878',
  greenDim:     '#50C87840',
  greenGlow:    'rgba(80,200,120,0.25)',
  purple:       '#ac89ff',
  bg:           'rgba(10, 15, 19, 0.75)',
  glass:        'rgba(255,255,255,0.04)',
  glassBorder:  'rgba(255,255,255,0.08)',
  glassBright:  'rgba(255,255,255,0.07)',
  textPrimary:  '#f1f4fa',
  textSub:      '#a8abb1',
  textMuted:    'rgba(168,171,177,0.4)',
  font:         "'Manrope', 'Space Grotesk', sans-serif",
  fontMono:     "'Inter', monospace",
};

// ─── Styles ─────────────────────────────────────────────────────────────────
const S: Record<string, CSSProperties> = {
  wrap: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '12px',
    fontFamily: G.font,
  },

  panel: {
    width: '380px',
    height: '560px',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '20px',
    overflow: 'hidden',
    background: G.bg,
    backdropFilter: 'blur(32px)',
    WebkitBackdropFilter: 'blur(32px)',
    border: `1px solid ${G.glassBorder}`,
    boxShadow: `0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.06)`,
  },

  header: {
    padding: '16px 20px',
    background: 'rgba(80,200,120,0.05)',
    borderBottom: `1px solid ${G.glassBorder}`,
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },

  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  avatarWrap: {
    position: 'relative',
    width: '40px',
    height: '40px',
    flexShrink: 0,
  },

  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: 'rgba(80,200,120,0.1)',
    border: `1px solid rgba(80,200,120,0.3)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
  },

  statusDot: {
    position: 'absolute',
    bottom: '-2px',
    right: '-2px',
    width: '10px',
    height: '10px',
    background: G.green,
    borderRadius: '50%',
    border: '2px solid #0a0f13',
    boxShadow: `0 0 6px ${G.green}`,
  },

  headerInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },

  headerTitle: {
    fontFamily: G.font,
    fontWeight: 800,
    fontSize: '14px',
    color: G.textPrimary,
    letterSpacing: '0.05em',
    lineHeight: '1.2',
    margin: 0,
    padding: 0,
  },

  headerSub: {
    fontFamily: G.fontMono,
    fontSize: '10px',
    color: G.green,
    opacity: 0.7,
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    margin: 0,
    padding: 0,
  },

  closeBtn: {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: G.glass,
    border: `1px solid ${G.glassBorder}`,
    borderRadius: '8px',
    color: G.textSub,
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 0.2s',
    flexShrink: 0,
  },

  chatArea: {
    flex: 1,
    overflowY: 'auto' as const,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    scrollbarWidth: 'thin' as const,
    scrollbarColor: 'rgba(80,200,120,0.2) transparent',
  },

  msgRowUser: {
    display: 'flex',
    flexDirection: 'row-reverse' as const,
    alignItems: 'flex-end',
    gap: '8px',
  },

  msgRowBot: {
    display: 'flex',
    flexDirection: 'row' as const,
    alignItems: 'flex-end',
    gap: '8px',
  },

  msgAvatarUser: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    background: 'rgba(80,200,120,0.15)',
    border: `1px solid rgba(80,200,120,0.25)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    flexShrink: 0,
  },

  msgAvatarBot: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    background: G.glass,
    border: `1px solid ${G.glassBorder}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    flexShrink: 0,
  },

  bubbleUser: {
    maxWidth: '72%',
    padding: '10px 14px',
    borderRadius: '16px 4px 16px 16px',
    background: 'rgba(80,200,120,0.12)',
    border: `1px solid rgba(80,200,120,0.2)`,
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    boxShadow: `inset 0 1px 0 rgba(80,200,120,0.15)`,
    color: '#e6f9ee',
    fontSize: '13.5px',
    lineHeight: '1.65',
    fontFamily: G.font,
    fontWeight: 400,
    wordBreak: 'break-word' as const,
    whiteSpace: 'pre-wrap' as const,
  },

  bubbleBot: {
    maxWidth: '72%',
    padding: '10px 14px',
    borderRadius: '4px 16px 16px 16px',
    background: G.glassBright,
    border: `1px solid ${G.glassBorder}`,
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.05)`,
    color: G.textPrimary,
    fontSize: '13.5px',
    lineHeight: '1.65',
    fontFamily: G.font,
    fontWeight: 400,
    wordBreak: 'break-word' as const,
    whiteSpace: 'pre-wrap' as const,
  },

  typingDots: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '12px 14px',
    background: G.glassBright,
    border: `1px solid ${G.glassBorder}`,
    borderRadius: '4px 16px 16px 16px',
    backdropFilter: 'blur(8px)',
  },

  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: G.green,
  },

  inputArea: {
    padding: '14px 16px',
    background: 'rgba(0,0,0,0.25)',
    borderTop: `1px solid ${G.glassBorder}`,
    backdropFilter: 'blur(10px)',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },

  inputRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },

  input: {
    flex: 1,
    background: G.glass,
    border: `1px solid ${G.glassBorder}`,
    borderRadius: '12px',
    padding: '10px 14px',
    fontSize: '13px',
    color: G.textPrimary,
    fontFamily: G.font,
    outline: 'none',
    lineHeight: '1.5',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },

  sendBtn: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: `linear-gradient(135deg, ${G.green}, #00A36C)`,
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: `0 4px 16px ${G.greenGlow}`,
    transition: 'all 0.2s',
    flexShrink: 0,
    color: '#00321d',
  },

  sendBtnDisabled: {
    background: G.glass,
    border: `1px solid ${G.glassBorder}`,
    boxShadow: 'none',
    cursor: 'not-allowed',
    color: G.textMuted,
  },

  footerText: {
    fontFamily: G.fontMono,
    fontSize: '10px',
    color: G.textMuted,
    textAlign: 'center' as const,
    letterSpacing: '0.08em',
  },

  fab: {
    width: '52px',
    height: '52px',
    borderRadius: '16px',
    background: `linear-gradient(135deg, ${G.green}, #00A36C)`,
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `0 8px 32px ${G.greenGlow}, 0 0 0 1px rgba(80,200,120,0.2)`,
    color: '#00321d',
    position: 'relative' as const,
    overflow: 'hidden' as const,
  },

  fabClosed: {
    background: 'rgba(14,20,26,0.9)',
    border: `1px solid rgba(80,200,120,0.3)`,
    backdropFilter: 'blur(16px)',
    boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(80,200,120,0.1)`,
    color: G.green,
  },
};

// ─── Typing Indicator ────────────────────────────────────────────────────────
const TypingIndicator = () => (
  <div style={S.typingDots}>
    {[0, 1, 2].map(i => (
      <motion.div
        key={i}
        style={S.dot}
        animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
        transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2, ease: 'easeInOut' }}
      />
    ))}
  </div>
);

// ─── Send Icon ───────────────────────────────────────────────────────────────
const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

// ─── Spinner ─────────────────────────────────────────────────────────────────
const Spinner = () => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
    style={{ width: 16, height: 16 }}
  >
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  </motion.div>
);

// ─── Chat Icon ───────────────────────────────────────────────────────────────
const ChatIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 1.74.45 3.37 1.24 4.79L2 22l5.21-1.24A9.93 9.93 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" opacity=".9"/>
    </svg>
  );

// ─── Main Component ──────────────────────────────────────────────────────────
export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'ARCHITECT AI đã sẵn sàng.\n\nTôi có thể hỗ trợ gì cho chiến lược vận hành AI của bạn?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = { role: 'user', content: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await sendMessage([...messages, userMsg]);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = input.trim().length > 0 && !isLoading;

  return (
    <div style={S.wrap}>
      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            style={S.panel}
          >
            {/* Header */}
            <div style={S.header}>
              <div style={S.headerLeft}>
                <div style={S.avatarWrap}>
                  <div style={S.avatar}>🤖</div>
                  <div style={S.statusDot} />
                </div>
                <div style={S.headerInfo}>
                  <p style={S.headerTitle}>ARCHITECT AI</p>
                  <p style={S.headerSub}>Giao thức trực tuyến ✦</p>
                </div>
              </div>
              <button
                style={S.closeBtn}
                onClick={() => setIsOpen(false)}
                title="Đóng"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div style={S.chatArea}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  style={msg.role === 'user' ? S.msgRowUser : S.msgRowBot}
                >
                  <div style={msg.role === 'user' ? S.msgAvatarUser : S.msgAvatarBot}>
                    {msg.role === 'user' ? '👤' : '🤖'}
                  </div>
                  <div style={msg.role === 'user' ? S.bubbleUser : S.bubbleBot}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={S.msgRowBot}
                >
                  <div style={S.msgAvatarBot}>🤖</div>
                  <TypingIndicator />
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={S.inputArea}>
              <div style={S.inputRow}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                  placeholder={isLoading ? 'Đang phân tích...' : 'Nhập câu hỏi...'}
                  disabled={isLoading}
                  style={{
                    ...S.input,
                    borderColor: inputFocused
                      ? 'rgba(80,200,120,0.45)'
                      : S.input.border as string,
                    boxShadow: inputFocused
                      ? '0 0 0 3px rgba(80,200,120,0.08)'
                      : 'none',
                  }}
                />
                <motion.button
                  whileHover={canSend ? { scale: 1.05 } : {}}
                  whileTap={canSend ? { scale: 0.94 } : {}}
                  onClick={handleSend}
                  disabled={!canSend}
                  style={canSend ? S.sendBtn : { ...S.sendBtn, ...S.sendBtnDisabled }}
                  title="Gửi"
                >
                  {isLoading ? <Spinner /> : <SendIcon />}
                </motion.button>
              </div>
              <p style={S.footerText}>ARCHITECT AI · CHIẾN LƯỢC VẬN HÀNH</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB Button ── */}
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.93 }}
        onClick={() => setIsOpen(o => !o)}
        style={isOpen ? { ...S.fab, ...S.fabClosed } : S.fab}
        title={isOpen ? 'Đóng chat' : 'Mở chat AI'}
      >
        {/* Pulse ring when closed */}
        {!isOpen && (
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '16px',
              border: `2px solid ${G.green}`,
            }}
            animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
          />
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={isOpen ? 'x' : 'chat'}
            initial={{ rotate: -15, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 15, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            <ChatIcon open={isOpen} />
          </motion.div>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
