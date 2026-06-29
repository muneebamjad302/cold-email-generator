import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2, ChevronDown } from 'lucide-react';

const TONES = ['Professional', 'Friendly', 'Bold', 'Casual', 'Persuasive'];

const INITIAL_FORM = {
  senderName: '',
  service: '',
  targetAudience: '',
  goal: '',
  tone: 'Professional',
};

export default function InputForm({ onGenerate, isLoading }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};
    if (!form.senderName.trim()) newErrors.senderName = 'Sender name is required';
    if (!form.service.trim()) newErrors.service = 'Service or product is required';
    if (!form.targetAudience.trim()) newErrors.targetAudience = 'Target audience is required';
    if (!form.goal.trim()) newErrors.goal = 'Goal is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validate()) {
      onGenerate(form);
    }
  }

  const fields = [
    {
      key: 'senderName',
      label: 'Sender Name',
      placeholder: 'John Doe',
      type: 'text',
    },
    {
      key: 'service',
      label: 'Service or Product',
      placeholder: 'Laravel Development Services',
      type: 'text',
    },
    {
      key: 'targetAudience',
      label: 'Target Audience',
      placeholder: 'SaaS startup founders',
      type: 'text',
    },
    {
      key: 'goal',
      label: 'Goal',
      placeholder: 'Book a 15-minute discovery call',
      type: 'text',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.2 }}
      className="glass-card purple-glow"
      style={{ padding: '32px', marginBottom: '24px' }}
    >
      <h2
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: '20px',
          color: 'var(--text-primary)',
          marginBottom: '6px',
        }}
      >
        Email Details
      </h2>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '28px' }}>
        Fill in the details below to craft a high-converting cold email
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px',
            marginBottom: '20px',
          }}
        >
          {fields.map((field) => (
            <div key={field.key}>
              <label
                htmlFor={`input-${field.key}`}
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  marginBottom: '8px',
                }}
              >
                {field.label}
              </label>
              <input
                id={`input-${field.key}`}
                type={field.type}
                value={form[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className={`custom-input ${errors[field.key] ? 'error' : ''}`}
              />
              {errors[field.key] && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ fontSize: '12px', color: '#ef4444', marginTop: '5px' }}
                >
                  {errors[field.key]}
                </motion.p>
              )}
            </div>
          ))}

          {/* Tone Dropdown */}
          <div>
            <label
              htmlFor="input-tone"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                marginBottom: '8px',
              }}
            >
              Tone
            </label>
            <div style={{ position: 'relative' }}>
              <select
                id="input-tone"
                value={form.tone}
                onChange={(e) => handleChange('tone', e.target.value)}
                className="custom-select"
              >
                {TONES.map((tone) => (
                  <option key={tone} value={tone} style={{ background: '#1a1a2e', color: '#f0f0f5' }}>
                    {tone}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-secondary)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          id="generate-email-btn"
          disabled={isLoading}
          whileHover={!isLoading ? { scale: 1.015 } : {}}
          whileTap={!isLoading ? { scale: 0.985 } : {}}
          style={{
            width: '100%',
            padding: '15px 24px',
            borderRadius: '12px',
            border: 'none',
            background: isLoading
              ? 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(37,99,235,0.5))'
              : 'linear-gradient(135deg, #7c3aed, #2563eb)',
            color: '#fff',
            fontWeight: 700,
            fontSize: '15px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            marginTop: '8px',
            position: 'relative',
            overflow: 'hidden',
            letterSpacing: '0.01em',
          }}
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
              Crafting your perfect email...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate Cold Email
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}
