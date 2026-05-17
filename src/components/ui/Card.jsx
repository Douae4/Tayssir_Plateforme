import React, { useState } from 'react';
import { C } from '../../constants/theme';

export const Card = ({ children, style={}, hover=false }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{ background: C.white, border: `1px solid ${C.grey100}`, borderRadius: 14, padding: 20, transition: "box-shadow 0.2s, transform 0.2s", boxShadow: hovered ? "0 8px 32px rgba(15,31,61,0.10)" : "0 1px 4px rgba(15,31,61,0.06)", transform: hovered ? "translateY(-2px)" : "none", ...style }}
    >
      {children}
    </div>
  );
};
