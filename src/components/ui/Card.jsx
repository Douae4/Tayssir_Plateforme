import React, { useState } from 'react';
import { C } from '../../constants/theme';

export const Card = ({ children, style={}, hover=false }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 20, transition: 'box-shadow 0.2s, transform 0.2s', boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)', transform: hovered ? 'translateY(-2px)' : 'none', ...style }}
    >
      {children}
    </div>
  );
};
