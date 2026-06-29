import { motion } from 'framer-motion';

export default function SkeletonLoader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="glass-card"
      style={{ padding: '32px', marginBottom: '24px' }}
    >
      {/* Header skeleton */}
      <div style={{ marginBottom: '28px' }}>
        <div className="skeleton" style={{ width: '40%', height: '20px', marginBottom: '10px' }} />
        <div className="skeleton" style={{ width: '60%', height: '14px' }} />
      </div>

      {/* Section 1 - Subject */}
      <div
        style={{
          marginBottom: '24px',
          padding: '20px',
          background: 'rgba(124, 58, 237, 0.05)',
          borderRadius: '12px',
          borderLeft: '3px solid rgba(124, 58, 237, 0.3)',
        }}
      >
        <div className="skeleton" style={{ width: '25%', height: '12px', marginBottom: '14px' }} />
        <div className="skeleton" style={{ width: '85%', height: '16px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ width: '50%', height: '16px' }} />
      </div>

      {/* Section 2 - Body */}
      <div
        style={{
          marginBottom: '24px',
          padding: '20px',
          background: 'rgba(37, 99, 235, 0.05)',
          borderRadius: '12px',
          borderLeft: '3px solid rgba(37, 99, 235, 0.3)',
        }}
      >
        <div className="skeleton" style={{ width: '20%', height: '12px', marginBottom: '14px' }} />
        <div className="skeleton" style={{ width: '100%', height: '14px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ width: '95%', height: '14px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ width: '88%', height: '14px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ width: '70%', height: '14px' }} />
      </div>

      {/* Section 3 - CTA */}
      <div
        style={{
          marginBottom: '24px',
          padding: '20px',
          background: 'rgba(6, 182, 212, 0.05)',
          borderRadius: '12px',
          borderLeft: '3px solid rgba(6, 182, 212, 0.3)',
        }}
      >
        <div className="skeleton" style={{ width: '30%', height: '12px', marginBottom: '14px' }} />
        <div className="skeleton" style={{ width: '75%', height: '14px' }} />
      </div>

      {/* Loading text */}
      <div style={{ textAlign: 'center', marginTop: '16px' }}>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ fontSize: '13px', color: 'var(--text-secondary)' }}
        >
          ✨ Crafting your perfect email...
        </motion.p>
      </div>
    </motion.div>
  );
}
