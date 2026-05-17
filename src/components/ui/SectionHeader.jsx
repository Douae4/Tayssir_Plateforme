import React from 'react';
import { C } from '../../constants/theme';

export const SectionHeader = ({ title, action }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
    <h3 style={{ fontSize: 15, fontWeight: 800, color: C.navy, margin: 0 }}>{title}</h3>
    {action}
  </div>
);
