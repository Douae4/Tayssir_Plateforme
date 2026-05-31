import React, { useState, useEffect } from 'react';
import { C } from '../constants/theme';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { DashboardLayout } from './dashboard/DashboardLayout';

// --- Icônes SVG Professionnelles ---
const Icons = {
  Users: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  GraduationCap: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M6 18.8v-4L2 13" />
      <path d="M21.42 10.922V18a2 2 0 0 1-2 2h-2.13" />
    </svg>
  ),
  Building: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="18" rx="2" ry="2" />
      <path d="M6 21V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12" />
      <path d="M10 13h4" />
      <path d="M10 17h4" />
    </svg>
  ),
  Clipboard: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
    </svg>
  ),
  Hourglass: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 2h14" />
      <path d="M5 22h14" />
      <path d="M19 2v4c0 1.38-1.13 2.5-2.5 3L12 12l4.5 3c1.37.5 2.5 1.62 2.5 3v4" />
      <path d="M5 2v4c0 1.38 1.13 2.5 2.5 3L12 12 7.5 15C6.13 15.62 5 16.74 5 18v4" />
    </svg>
  ),
  ShieldCheck: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Refresh: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M16 3h5v5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 21H3v-5" />
    </svg>
  ),
  UserCheck: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  ),
  UserPlus: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="16" y1="11" x2="22" y2="11" />
    </svg>
  )
};

export const AdminDashboard = ({ onNavigate }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/admin/dashboard', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
      }
    } catch (err) {
      console.error("Error loading admin stats:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const kpis = [
    { 
      icon: <Icons.Users />, 
      val: stats?.users?.total ?? 0, 
      label: "Utilisateurs totaux", 
      sub: `Étudiants: ${stats?.users?.students ?? 0} | Clients: ${stats?.users?.clients ?? 0}`, 
      color: C.blueBright 
    },
    { 
      icon: <Icons.GraduationCap />, 
      val: stats?.users?.students ?? 0, 
      label: "Freelancers Étudiants", 
      sub: "Inscrits sur Tayssir", 
      color: C.green 
    },
    { 
      icon: <Icons.Building />, 
      val: stats?.users?.clients ?? 0, 
      label: "Clients Entreprises", 
      sub: "Comptes entreprises", 
      color: C.gold 
    },
    { 
      icon: <Icons.Clipboard />, 
      val: (stats?.missions?.active ?? 0) + (stats?.missions?.open ?? 0), 
      label: "Missions", 
      sub: `Actives: ${stats?.missions?.active ?? 0} | Ouvertes: ${stats?.missions?.open ?? 0}`, 
      color: C.navy 
    },
    { 
      icon: <Icons.Hourglass />, 
      val: stats?.pending_verifications ?? 0, 
      label: "Vérifications en attente", 
      sub: "À traiter d'urgence", 
      color: C.red 
    },
    { 
      icon: <Icons.ShieldCheck />, 
      val: `${stats?.escrow?.held ?? 0} MAD`, 
      label: "Fonds en Escrow", 
      sub: "Bloqués en sécurité", 
      color: C.blueBright 
    }
  ];

  return (
    <DashboardLayout activeMenu="admin-dashboard" onNavigate={onNavigate} role="admin">
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        
        {/* Banner */}
        <div style={{ background: `linear-gradient(135deg, #1e293b, #0f172a)`, borderRadius: 16, padding: 24, color: C.white, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900, marginBottom: 4 }}>Panneau de Contrôle Principal</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
              TAYSSIR Moderation Hub · Temps Réel
            </div>
          </div>
          <button 
            onClick={fetchStats}
            style={{ display: 'flex', alignItems: 'center', padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', cursor: 'pointer', fontWeight: 700, fontSize: '0.8rem' }}
          >
            <Icons.Refresh /> Actualiser
          </button>
        </div>

        {/* KPIs Grid */}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {kpis.map((kpi) => (
            <div key={kpi.label} style={{ flex: 1, minWidth: 220, background: C.white, border: `1px solid ${C.grey100}`, borderRadius: 14, padding: 16, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: 'center' }}>
                <span style={{ color: kpi.color, display: 'flex', alignItems: 'center' }}>{kpi.icon}</span>
                <span style={{ fontSize: 10, color: C.grey300, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{kpi.label}</span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: kpi.color }}>{loading ? "..." : kpi.val}</div>
              <div style={{ fontSize: 10, color: C.grey300, marginTop: 3, fontWeight: 600 }}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* Categories and Info Sections */}
        <div style={{ display: "flex", gap: 20, flexWrap: 'wrap' }}>
          
          {/* Recent Moderation Activities */}
          <Card style={{ flex: 2, minWidth: '350px' }}>
            <SectionHeader title="Activités récentes de modération" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: <Icons.UserCheck />, text: "Vérification de Yasmine Bennani soumise", time: "Actif" },
                { icon: <Icons.UserPlus />, text: "Nouveau compte client enregistré : Mehdi El Alami", time: "Actif" },
                { icon: <Icons.ShieldCheck />, text: "Garantie Escrow active sur les missions", time: "En cours" }
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < 2 ? `1px solid ${C.grey50}` : "none", alignItems: 'center' }}>
                  <span style={{ color: C.grey400, display: 'flex', alignItems: 'center' }}>{a.icon}</span>
                  <div style={{ flex: 1, fontSize: 12, color: C.grey700, fontWeight: 600 }}>{a.text}</div>
                  <div style={{ fontSize: 10, color: '#10b981', fontWeight: 700 }}>{a.time}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Talents Breakdown */}
          <Card style={{ flex: 1, minWidth: '250px' }}>
            <SectionHeader title="Répartition des Talents" />
            {[
              ["Développement Web & Mobile", 55],
              ["Design & Graphisme", 25],
              ["Rédaction & Marketing", 15],
              ["Audiovisuel & Montage", 5]
            ].map(([cat, pct]) => (
              <div key={cat} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 }}>
                  <span style={{ color: C.grey700, fontWeight: 600 }}>{cat}</span>
                  <span style={{ fontWeight: 800, color: C.navy }}>{pct}%</span>
                </div>
                <div style={{ height: 6, background: C.grey50, borderRadius: 4 }}>
                  <div style={{ height: 6, background: '#0BA5FF', borderRadius: 4, width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </Card>

        </div>
      </div>
    </DashboardLayout>
  );
};