import { motion } from 'framer-motion';
import { ExternalLink, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      style={{
        borderTop: '1px solid var(--border-color)',
        padding: '28px 24px',
        marginTop: '40px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Built with
          </span>
          <Heart size={13} fill="#7c3aed" color="#7c3aed" />
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            ColdCraft AI
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <a
            href="https://console.groq.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '12px',
              color: '#a78bfa',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            Get Groq API Key <ExternalLink size={11} />
          </a>
        </div>
        <p style={{ fontSize: '11px', color: 'rgba(155, 155, 180, 0.5)' }}>
          Powered by Groq · LLaMA 3.1 8B Instant
        </p>
      </div>
    </motion.footer>
  );
}
