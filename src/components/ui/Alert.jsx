import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const STYLES = {
  error: { bg: 'rgba(239, 68, 68, 0.08)', border: 'rgba(239, 68, 68, 0.25)', color: '#dc2626', Icon: AlertCircle },
  success: { bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.25)', color: '#059669', Icon: CheckCircle2 },
  info: { bg: 'rgba(14, 165, 233, 0.08)', border: 'rgba(14, 165, 233, 0.25)', color: '#0284c7', Icon: Info },
  warning: { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)', color: '#d97706', Icon: AlertCircle },
};

export const Alert = ({ type = 'info', children, onClose, style = {} }) => {
  const s = STYLES[type] || STYLES.info;
  const Icon = s.Icon;
  return (
    <div
      className="ui-alert"
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem',
        padding: '1rem 1.15rem',
        borderRadius: 'var(--radius-md)',
        backgroundColor: s.bg,
        border: `1px solid ${s.border}`,
        color: s.color,
        fontSize: '0.875rem',
        fontWeight: 600,
        marginBottom: '1.25rem',
        ...style,
      }}
    >
      <Icon size={18} style={{ flexShrink: 0, marginTop: 1 }} />
      <div style={{ flex: 1, lineHeight: 1.5 }}>{children}</div>
      {onClose && (
        <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', padding: 0 }}>
          <X size={16} />
        </button>
      )}
    </div>
  );
};
