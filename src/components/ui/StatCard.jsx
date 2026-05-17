import React from 'react';
import { C } from '../../constants/theme';
import { Card } from './Card';

export const StatCard = ({ label, value, sub, icon, accent=C.blueBright }) => (
  <Card style={{ flex: 1, minWidth: 140 }}>
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
      <span style={{ fontSize: 22 }}>{icon}</span>
      <span style={{ fontSize: 10, color: C.grey300, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{label}</span>
    </div>
    <div style={{ fontSize: 28, fontWeight: 800, color: accent, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: C.grey300, marginTop: 4 }}>{sub}</div>}
  </Card>
);
