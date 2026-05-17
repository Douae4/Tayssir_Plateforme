import React from 'react';
import { C } from '../../constants/theme';
import { Avatar } from '../ui/Avatar';

export const TopBar = ({ title, userName, onNotif }) => (
  <div style={{ background: C.white, borderBottom: `1px solid ${C.grey100}`, padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 }}>
    <h2 style={{ fontSize: 17, fontWeight: 800, color: C.navy, margin: 0 }}>{title}</h2>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ position: "relative", cursor: "pointer" }} onClick={onNotif}>
        <span style={{ fontSize: 18 }}>🔔</span>
        <span style={{ position: "absolute", top: -3, right: -3, background: C.red, color: "#fff", borderRadius: "50%", width: 14, height: 14, fontSize: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>2</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Avatar initials={userName?.split(" ").map(w => w[0]).join("").slice(0,2)} size={32} bg={C.blueBright}/>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{userName}</span>
      </div>
    </div>
  </div>
);
