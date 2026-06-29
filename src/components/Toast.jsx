import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, X } from 'lucide-react';

export default function Toast({ toasts, removeToast }) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        pointerEvents: 'none',
      }}
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            id={`toast-${toast.id}`}
            initial={{ opacity: 0, x: 80, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.88 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              padding: '12px 16px',
              borderRadius: '12px',
              border: '1px solid',
              borderColor: toast.type === 'error' ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)',
              background:
                toast.type === 'error'
                  ? 'rgba(239,68,68,0.12)'
                  : 'rgba(16,185,129,0.12)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              minWidth: '260px',
              maxWidth: '360px',
              pointerEvents: 'all',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
          >
            {toast.type === 'error' ? (
              <XCircle size={17} color="#ef4444" style={{ flexShrink: 0 }} />
            ) : (
              <CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0 }} />
            )}
            <p
              style={{
                fontSize: '13px',
                fontWeight: 500,
                color: '#f0f0f5',
                flex: 1,
                lineHeight: 1.4,
              }}
            >
              {toast.message}
            </p>
            <button
              onClick={() => removeToast(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'rgba(240,240,245,0.5)',
                display: 'flex',
                alignItems: 'center',
                padding: '2px',
                flexShrink: 0,
              }}
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
