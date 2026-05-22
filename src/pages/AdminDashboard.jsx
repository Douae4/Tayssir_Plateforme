import React, { useState, useEffect } from 'react';
import { C } from '../constants/theme';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { DashboardLayout } from './dashboard/DashboardLayout';

export const AdminDashboard = ({ onNavigate }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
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
      icon: "👥", 
      val: stats?.users?.total ?? 0, 
      label: "Utilisateurs totaux", 
      sub: `Étudiants: ${stats?.users?.students ?? 0} | Clients: ${stats?.users?.clients ?? 0}`, 
      color: C.blueBright 
    },
    { 
      icon: "🎓", 
      val: stats?.users?.students ?? 0, 
      label: "Freelancers Étudiants", 
      sub: "Inscrits sur Tayssir", 
      color: C.green 
    },
    { 
      icon: "🏢", 
      val: stats?.users?.clients ?? 0, 
      label: "Clients Entreprises", 
      sub: "Comptes entreprises", 
      color: C.gold 
    },
    { 
      icon: "📋", 
      val: (stats?.missions?.active ?? 0) + (stats?.missions?.open ?? 0), 
      label: "Missions", 
      sub: `Actives: ${stats?.missions?.active ?? 0} | Ouvertes: ${stats?.missions?.open ?? 0}`, 
      color: C.navy 
    },
    { 
      icon: "⏳", 
      val: stats?.pending_verifications ?? 0, 
      label: "Vérifications en attente", 
      sub: "À traiter d'urgence", 
      color: C.red 
    },
    { 
      icon: "💰", 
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
            style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', cursor: 'pointer', fontWeight: 700, fontSize: '0.8rem' }}
          >
            🔄 Actualiser
          </button>
        </div>

        {/* KPIs Grid */}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {kpis.map((kpi) => (
            <div key={kpi.label} style={{ flex: 1, minWidth: 220, background: C.white, border: `1px solid ${C.grey100}`, borderRadius: 14, padding: 16, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 22 }}>{kpi.icon}</span>
                <span style={{ fontSize: 10, color: C.grey300, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{kpi.label}</span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: kpi.color }}>{loading ? "..." : kpi.val}</div>
              <div style={{ fontSize: 10, color: C.grey300, marginTop: 3, fontWeight: 600 }}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* Categories and Info Sections */}
        <div style={{ display: "flex", gap: 20, flexWrap: 'wrap' }}>
          <Card style={{ flex: 2, minWidth: '350px' }}>
            <SectionHeader title="Activités récentes de modération" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: "🎓", text: "Vérification de Yasmine Bennani soumise", time: "Actif" },
                { icon: "💼", text: "Nouveau compte client enregistré : Mehdi El Alami", time: "Actif" },
                { icon: "🛡️", text: "Garantie Escrow active sur les missions", time: "En cours" }
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: i < 2 ? `1px solid ${C.grey50}` : "none", alignItems: 'center' }}>
                  <span style={{ fontSize: 18 }}>{a.icon}</span>
                  <div style={{ flex: 1, fontSize: 12, color: C.grey700, fontWeight: 600 }}>{a.text}</div>
                  <div style={{ fontSize: 10, color: '#10b981', fontWeight: 700 }}>{a.time}</div>
                </div>
              ))}
            </div>
          </Card>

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
