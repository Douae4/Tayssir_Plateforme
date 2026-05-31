import React, { useState, useEffect } from 'react';
import { resolveMediaUrl } from '../../utils/media';

const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0] ? parts[0][0].toUpperCase() : '?';
};

const getPremiumColor = (name) => {
  if (!name) return '#2563EB';
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  // Curated premium HSL colors for dynamic but consistent initials backgrounds
  const hue = Math.abs(hash % 360);
  return `hsl(${hue}, 60%, 45%)`;
};

export const Avatar = ({ 
  src, 
  image,
  name, 
  initials, 
  size = 36, 
  bg, 
  color = '#ffffff', 
  fontSize,
  className = ''
}) => {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveMediaUrl(src || image);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  const displayInitials = initials || getInitials(name);
  const backgroundColor = bg || getPremiumColor(name || displayInitials);
  const computedFontSize = fontSize || Math.max(10, Math.floor(size * 0.38));

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: computedFontSize,
    flexShrink: 0,
    fontFamily: 'inherit',
    overflow: 'hidden',
    userSelect: 'none',
    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.08)',
    border: '2px solid var(--color-surface, #fff)',
    background: 'linear-gradient(135deg, var(--color-primary-light, #e6f6ff), var(--color-bg, #f8fafc))'
  };

  if (resolvedSrc && !hasError) {
    return (
      <div 
        style={{ ...containerStyle, background: '#f3f4f6' }}
        className={className}
      >
        <img 
          src={resolvedSrc} 
          alt={name || 'Avatar'} 
          onError={() => setHasError(true)}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            display: 'block'
          }} 
        />
      </div>
    );
  }

  return (
    <div 
      style={{ ...containerStyle, background: backgroundColor, color }}
      className={className}
    >
      {displayInitials}
    </div>
  );
};
