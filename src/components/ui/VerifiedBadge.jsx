import React from 'react';
import { BadgeCheck, Shield } from 'lucide-react';

export const VerifiedBadge = ({ size = 'md', showLabel = true, className = '' }) => {
  const sizes = {
    sm: { padding: '0.15rem 0.45rem', fontSize: '0.6rem', icon: 10 },
    md: { padding: '0.2rem 0.55rem', fontSize: '0.65rem', icon: 12 },
    lg: { padding: '0.35rem 0.75rem', fontSize: '0.75rem', icon: 14 },
  };
  const s = sizes[size] || sizes.md;

  return (
    <span
      className={`verified-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: s.padding,
        borderRadius: 'var(--radius-full)',
        background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
        border: '1px solid #6ee7b7',
        color: '#047857',
        fontSize: s.fontSize,
        fontWeight: 800,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
      }}
    >
      <BadgeCheck size={s.icon} strokeWidth={2.5} />
      {showLabel && 'Vérifié'}
    </span>
  );
};

export const VerificationStatusBadge = ({ status }) => {
  const map = {
    pending: { label: 'En attente', Icon: Shield, bg: '#fef3c7', color: '#b45309', border: '#fcd34d' },
    approved: { label: 'Vérifié', Icon: BadgeCheck, bg: '#ecfdf5', color: '#047857', border: '#6ee7b7' },
    rejected: { label: 'Refusé', Icon: Shield, bg: '#fef2f2', color: '#b91c1c', border: '#fecaca' },
    needs_info: { label: 'Infos requises', Icon: Shield, bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  };
  const cfg = map[status] || map.pending;
  const Icon = cfg.Icon;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '0.35rem 0.75rem',
        borderRadius: 'var(--radius-full)',
        backgroundColor: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.border}`,
        fontSize: '0.75rem',
        fontWeight: 800,
      }}
    >
      <Icon size={14} />
      {cfg.label}
    </span>
  );
};
