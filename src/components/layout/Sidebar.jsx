import React from 'react';
import { C } from '../../constants/theme';

const NAV_ITEMS = {
  freelancer: [
    { key:"dashboard", label:"Tableau de Bord", icon:"⊞" },
    { key:"missions", label:"Missions", icon:"📋" },
    { key:"applications", label:"Mes Candidatures", icon:"📨" },
    { key:"messages", label:"Messages", icon:"💬" },
    { key:"profile", label:"Mon Profil", icon:"👤" },
    { key:"notifications", label:"Notifications", icon:"🔔" },
    { key:"settings", label:"Paramètres", icon:"⚙️" },
  ],
  client: [
    { key:"dashboard", label:"Tableau de Bord", icon:"⊞" },
    { key:"my-missions", label:"Mes Missions", icon:"📁" },
    { key:"browse", label:"Trouver un Freelancer", icon:"🔍" },
    { key:"messages", label:"Messages", icon:"💬" },
    { key:"notifications", label:"Notifications", icon:"🔔" },
    { key:"settings", label:"Paramètres", icon:"⚙️" },
  ],
  admin: [
    { key:"dashboard", label:"Dashboard", icon:"⊞" },
    { key:"users", label:"Utilisateurs", icon:"👥" },
    { key:"missions", label:"Missions", icon:"📋" },
    { key:"verifications", label:"Vérifications", icon:"🎓" },
    { key:"reclamations", label:"Réclamations", icon:"⚠️" },
    { key:"settings", label:"Paramètres", icon:"⚙️" },
  ],
};

export const Sidebar = ({ role, active, onNav, onLogout }) => {
  const items = NAV_ITEMS[role] || [];
  const roleLabel = { freelancer: "Freelancer", client: "Client", admin: "Administrateur" }[role];
  const roleColor = { freelancer: C.blueBright, client: C.gold, admin: C.red }[role];
  
  return (
    <div style={{ width: 230, minHeight: "100vh", background: C.navy, display: "flex", flexDirection: "column", padding: "0 0 20px", flexShrink: 0 }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
        <div style={{ fontSize: 20, fontWeight: 900, color: C.white, letterSpacing: -0.5 }}>
          TAYSSIR<span style={{ color: C.gold }}>.</span>
        </div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 2, marginTop: 2, textTransform: "uppercase" }}>Freelance Platform</div>
      </div>

      {/* Role badge */}
      <div style={{ padding: "12px 20px", borderBottom: `1px solid rgba(255,255,255,0.05)` }}>
        <span style={{ fontSize: 10, fontWeight: 800, background: roleColor, color: "#fff", borderRadius: 20, padding: "3px 10px", letterSpacing: 0.5 }}>{roleLabel}</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 12px" }}>
        {items.map(item => {
          const isActive = active === item.key;
          return (
            <div key={item.key} onClick={() => onNav(item.key)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, cursor: "pointer", marginBottom: 2, background: isActive ? "rgba(37,99,235,0.25)" : "transparent", color: isActive ? C.white : "rgba(255,255,255,0.55)", fontWeight: isActive ? 700 : 400, fontSize: 13, transition: "all 0.15s", borderLeft: isActive ? `3px solid ${C.blueBright}` : "3px solid transparent" }}>
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              {item.label}
              {item.key === "notifications" && <span style={{ marginLeft: "auto", background: C.red, color: "#fff", borderRadius: 10, fontSize: 9, padding: "1px 6px", fontWeight: 800 }}>2</span>}
            </div>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: "0 12px" }}>
        <div onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 13, transition: "color 0.15s" }}>
          <span>🚪</span> Déconnexion
        </div>
      </div>
    </div>
  );
};
