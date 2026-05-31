import React, { useState } from 'react';
import { C } from '../../constants/theme';

export const Btn = ({ children, variant="primary", onClick, style={}, small=false }) => {
  const [hov, setHov] = useState(false);
  const base = { borderRadius: 8, fontWeight: 700, cursor: "pointer", border: "none", transition: "all 0.15s", fontSize: small ? 12 : 13, padding: small ? "6px 14px" : "10px 20px", fontFamily: "inherit" };
  const variants = {
    primary: { background: hov ? 'linear-gradient(135deg, #008be5, #1d4ed8)' : 'linear-gradient(135deg, #0ea5e9, #2563eb)', color: '#fff', boxShadow: hov ? '0 8px 20px rgba(37,99,235,0.35)' : '0 4px 12px rgba(37,99,235,0.2)' },
    secondary: { background: hov ? 'var(--color-bg)' : 'var(--color-surface)', color: 'var(--color-text-main)', border: '1.5px solid var(--color-border)' },
    gold: { background: hov ? "#B8892E" : C.gold, color: C.white, boxShadow: hov ? "0 4px 14px rgba(212,168,67,0.4)" : "none" },
    danger: { background: hov ? "#B91C1C" : C.red, color: C.white },
    ghost: { background: "transparent", color: C.blueBright, padding: small ? "4px 8px" : "8px 14px" },
  };
  return (
    <button
      className="btn-interactive"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{ ...base, ...variants[variant], transform: hov ? 'translateY(-1px)' : undefined, ...style }}
    >
      {children}
    </button>
  );
};
