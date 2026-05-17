import React from 'react';
import { C } from '../../constants/theme';

export const Select = ({ label, options, value, onChange, style={} }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 5, ...style }}>
    {label && <label style={{ fontSize: 12, fontWeight: 700, color: C.grey700, letterSpacing: 0.3 }}>{label}</label>}
    <select value={value} onChange={onChange}
      style={{ border: `1.5px solid ${C.grey100}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, color: C.navy, background: C.offwhite, outline: "none", fontFamily: "inherit" }}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);
