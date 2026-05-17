import React from 'react';

export const Avatar = ({ initials, size=36, bg="#2563EB", color="#fff", fontSize=13 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: bg, color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize, flexShrink: 0, fontFamily: "inherit" }}>
    {initials}
  </div>
);
