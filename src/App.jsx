import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Header from './components/Header';
import ApiKeySection from './components/ApiKeySection';
import InputForm from './components/InputForm';
import OutputCard from './components/OutputCard';
import SkeletonLoader from './components/SkeletonLoader';
import Toast from './components/Toast';
import Footer from './components/Footer';
import { generateColdEmail } from './services/groq';
import { useToast } from './hooks/useToast';

const STORAGE_KEY_API = 'coldcraft_groq_key';
const STORAGE_KEY_THEME = 'coldcraft_theme';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY_THEME);
    return stored !== null ? stored === 'dark' : true;
  });

  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEY_API) || '');
  const [isLoading, setIsLoading] = useState(false);
  const [emailData, setEmailData] = useState(null);
  const [lastFormData, setLastFormData] = useState(null);
  const { toasts, addToast, removeToast } = useToast();

  // Apply dark/light class to <html>
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.remove('light');
    } else {
      html.classList.add('light');
    }
    localStorage.setItem(STORAGE_KEY_THEME, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  function handleSaveApiKey(key) {
    setApiKey(key);
    localStorage.setItem(STORAGE_KEY_API, key);
  }

  const handleGenerate = useCallback(
    async (formData) => {
      if (!apiKey) {
        addToast('Please enter and save your Groq API key first.', 'error');
        return;
      }
      setLastFormData(formData);
      setIsLoading(true);
      setEmailData(null);
      try {
        const result = await generateColdEmail(apiKey, formData);
        setEmailData(result);
        addToast('Email generated successfully!', 'success');
      } catch (err) {
        const msg = err.message || 'Something went wrong. Please try again.';
        if (msg.toLowerCase().includes('api key') || msg.toLowerCase().includes('401') || msg.toLowerCase().includes('403')) {
          addToast('Invalid API key. Please check your Groq API key.', 'error');
        } else if (msg.toLowerCase().includes('parse') || msg.toLowerCase().includes('json')) {
          addToast('Could not parse AI response. Please try regenerating.', 'error');
        } else {
          addToast(`Generation failed: ${msg}`, 'error');
        }
      } finally {
        setIsLoading(false);
      }
    },
    [apiKey, addToast]
  );

  function handleRegenerate() {
    if (lastFormData) {
      handleGenerate(lastFormData);
    }
  }

  async function handleCopy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      addToast(`${label} copied to clipboard!`, 'success');
    } catch {
      addToast('Failed to copy. Please copy manually.', 'error');
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
      className={`bg-mesh ${darkMode ? '' : 'light'}`}
    >
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '40px 24px',
        }}
      >
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '100px',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              background: 'rgba(124, 58, 237, 0.08)',
              fontSize: '12px',
              fontWeight: 600,
              color: '#a78bfa',
              marginBottom: '20px',
              letterSpacing: '0.04em',
            }}
          >
            ⚡ Powered by Groq · LLaMA 3.1
          </motion.div>

          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(32px, 5vw, 52px)',
              lineHeight: 1.15,
              marginBottom: '16px',
            }}
          >
            Cold Emails That{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Actually Get Replies
            </span>
          </h1>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--text-secondary)',
              maxWidth: '520px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            AI-crafted cold emails tailored to your business, audience, and goals.
            Stop writing emails that get ignored.
          </p>
        </motion.div>

        {/* API Key Section */}
        <ApiKeySection apiKey={apiKey} onSave={handleSaveApiKey} />

        {/* Input Form */}
        <InputForm onGenerate={handleGenerate} isLoading={isLoading} />

        {/* Output: Skeleton or Result */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <SkeletonLoader key="skeleton" />
          ) : emailData ? (
            <OutputCard
              key="output"
              emailData={emailData}
              onRegenerate={handleRegenerate}
              onCopy={handleCopy}
              isLoading={isLoading}
            />
          ) : null}
        </AnimatePresence>
      </motion.main>

      <Footer />

      {/* Toasts */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
