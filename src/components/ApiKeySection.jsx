import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Key, CheckCircle2, ExternalLink } from 'lucide-react';

export default function ApiKeySection({ apiKey, onSave }) {
  const [inputValue, setInputValue] = useState(apiKey || '');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(!!apiKey);

  function handleSave() {
    if (!inputValue.trim()) return;
    onSave(inputValue.trim());
    setSaved(true);
  }

  function handleChange(e) {
    setInputValue(e.target.value);
    setSaved(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card"
      style={{ padding: '24px', marginBottom: '24px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <Key size={16} color="#7c3aed" />
        <h2
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600,
            fontSize: '15px',
            color: 'var(--text-primary)',
          }}
        >
          Groq API Key
        </h2>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <input
            id="api-key-input"
            type={showKey ? 'text' : 'password'}
            value={inputValue}
            onChange={handleChange}
            placeholder="Enter your Groq API Key..."
            className="custom-input"
            style={{ paddingRight: '48px' }}
          />
          <button
            onClick={() => setShowKey(!showKey)}
            id="toggle-api-key-visibility"
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        <motion.button
          onClick={handleSave}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          id="save-api-key-btn"
          style={{
            padding: '12px 20px',
            borderRadius: '10px',
            border: 'none',
            background: saved
              ? 'linear-gradient(135deg, #059669, #10b981)'
              : 'linear-gradient(135deg, #7c3aed, #2563eb)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {saved ? (
            <>
              <CheckCircle2 size={15} />
              Saved
            </>
          ) : (
            'Save Key'
          )}
        </motion.button>
      </div>

      <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          Get a free key at{' '}
          <a
            href="https://console.groq.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#a78bfa',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
            }}
          >
            console.groq.com <ExternalLink size={11} />
          </a>
        </p>
        {saved && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ color: '#10b981', display: 'flex', alignItems: 'center', marginLeft: '4px' }}
          >
            <CheckCircle2 size={13} />
          </motion.span>
        )}
      </div>
    </motion.div>
  );
}
