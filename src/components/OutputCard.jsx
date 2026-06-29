import { motion } from 'framer-motion';
import { Copy, RefreshCw, Mail, Zap, MessageSquare } from 'lucide-react';

function OutputSection({ label, content, onCopy, icon: Icon, borderClass, bgColor, id }) {
  return (
    <div
      style={{
        marginBottom: '20px',
        padding: '20px',
        background: bgColor,
        borderRadius: '12px',
        position: 'relative',
      }}
      className={borderClass}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <Icon size={14} color="var(--text-secondary)" />
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--text-secondary)',
            }}
          >
            {label}
          </span>
        </div>
        <motion.button
          id={id}
          onClick={onCopy}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          style={{
            padding: '5px 12px',
            borderRadius: '7px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-card)',
            color: 'var(--text-secondary)',
            fontSize: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <Copy size={12} />
          Copy
        </motion.button>
      </div>
      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-primary)',
          lineHeight: 1.7,
          whiteSpace: 'pre-wrap',
        }}
      >
        {content}
      </p>
    </div>
  );
}

export default function OutputCard({ emailData, onRegenerate, onCopy, isLoading }) {
  const { subject, body, cta } = emailData;

  const charCount = body ? body.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="glass-card"
      style={{ padding: '32px', marginBottom: '24px' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: 'var(--text-primary)',
              marginBottom: '4px',
            }}
          >
            Your Cold Email
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            AI-crafted and ready to send ✨
          </p>
        </div>
        <motion.button
          id="regenerate-btn"
          onClick={onRegenerate}
          disabled={isLoading}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          style={{
            padding: '9px 16px',
            borderRadius: '10px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <RefreshCw size={14} />
          Regenerate
        </motion.button>
      </div>

      {/* Sections */}
      <OutputSection
        label="Subject Line"
        content={subject}
        icon={Mail}
        onCopy={() => onCopy(subject, 'Subject line')}
        borderClass="border-l-purple"
        bgColor="rgba(124, 58, 237, 0.05)"
        id="copy-subject-btn"
      />

      <div style={{ position: 'relative' }}>
        <OutputSection
          label="Email Body"
          content={body}
          icon={MessageSquare}
          onCopy={() => onCopy(body, 'Email body')}
          borderClass="border-l-blue"
          bgColor="rgba(37, 99, 235, 0.05)"
          id="copy-body-btn"
        />
        <div
          style={{
            position: 'absolute',
            bottom: '28px',
            right: '20px',
            fontSize: '11px',
            color: 'var(--text-secondary)',
          }}
        >
          {charCount} characters
        </div>
      </div>

      <OutputSection
        label="Call To Action"
        content={cta}
        icon={Zap}
        onCopy={() => onCopy(cta, 'Call to action')}
        borderClass="border-l-cyan"
        bgColor="rgba(6, 182, 212, 0.05)"
        id="copy-cta-btn"
      />

      {/* Copy Full Email */}
      <motion.button
        id="copy-full-email-btn"
        onClick={() => onCopy(`Subject: ${subject}\n\n${body}`, 'Full email')}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        style={{
          width: '100%',
          padding: '14px 24px',
          borderRadius: '12px',
          border: 'none',
          background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
          color: '#fff',
          fontWeight: 700,
          fontSize: '14px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        <Copy size={16} />
        Copy Full Email
      </motion.button>
    </motion.div>
  );
}
