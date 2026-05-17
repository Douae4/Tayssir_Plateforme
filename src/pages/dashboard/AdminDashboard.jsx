import React from 'react';
import { DashboardLayout } from './DashboardLayout';

export const AdminDashboard = ({ onNavigate }) => {
  return (
    <DashboardLayout activeMenu="admin-dashboard" onNavigate={onNavigate} isAdmin={true}>
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, color: 'var(--color-text-main)' }}>Vue d'ensemble</h1>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Dernière mise à jour: il y a 2 min</div>
        </div>

        {/* Top Stats */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          
          <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#2563eb', letterSpacing: '-1px' }}>2,547</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', marginBottom: '1rem' }}>Utilisateurs total</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700 }}>↑ +124 ce mois</div>
          </div>

          <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#10b981', letterSpacing: '-1px' }}>1,832</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', marginBottom: '1rem' }}>Étudiants vérifiés</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700 }}>↑ +87 ce mois</div>
          </div>

          <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#f59e0b', letterSpacing: '-1px' }}>48</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', marginBottom: '1rem' }}>En attente de vérif.</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', fontWeight: 700 }}>→ Stable</div>
          </div>

          <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#ef4444', letterSpacing: '-1px' }}>
              142K <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)' }}>MAD</span>
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', marginBottom: '1rem' }}>Revenus plateforme</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700 }}>↑ +23% ce mois</div>
          </div>

        </div>

        {/* Growth Chart */}
        <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 2rem 0', color: 'var(--color-text-main)' }}>Croissance utilisateurs — 6 mois</h3>
          
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '250px', paddingBottom: '2rem', position: 'relative' }}>
            {[
              { label: 'Jan', height: '40%' },
              { label: 'Fév', height: '50%' },
              { label: 'Mar', height: '45%' },
              { label: 'Avr', height: '65%' },
              { label: 'Mai', height: '80%' },
              { label: 'Jun', height: '100%', active: true }
            ].map(bar => (
              <div key={bar.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', zIndex: 1, width: '14%' }}>
                <div style={{ 
                  width: '100%', 
                  height: bar.height, 
                  backgroundColor: bar.active ? '#2563eb' : '#60a5fa', 
                  borderRadius: 'var(--radius-sm)',
                  transition: 'height 1s ease-out'
                }}></div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-muted)', marginTop: '1rem', position: 'absolute', bottom: 0 }}>{bar.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div style={{ display: 'flex', gap: '2rem' }}>
          
          <div style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Missions récentes</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left', fontSize: '0.75rem', color: 'var(--color-text-light)', letterSpacing: '1px' }}>
                  <th style={{ paddingBottom: '1rem' }}>MISSION</th>
                  <th style={{ paddingBottom: '1rem' }}>MONTANT</th>
                  <th style={{ paddingBottom: '1rem' }}>STATUT</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { m: 'Logo Startup FinTech', amt: '800 MAD', status: 'En cours', color: '#f59e0b' },
                  { m: 'Développement API Node.js', amt: '2500 MAD', status: 'Terminé', color: '#10b981' },
                  { m: 'Rédaction d\'articles SEO', amt: '350 MAD', status: 'En attente', color: '#64748b' }
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '1rem 0', fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{row.m}</td>
                    <td style={{ padding: '1rem 0', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>{row.amt}</td>
                    <td style={{ padding: '1rem 0' }}>
                      <span style={{ backgroundColor: `${row.color}20`, color: row.color, padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700 }}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Alertes système</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left', fontSize: '0.75rem', color: 'var(--color-text-light)', letterSpacing: '1px' }}>
                  <th style={{ paddingBottom: '1rem' }}>TYPE</th>
                  <th style={{ paddingBottom: '1rem' }}>DESCRIPTION</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { t: 'Litige', desc: 'Signalement sur la commande #4592', color: '#ef4444' },
                  { t: 'Serveur', desc: 'Charge CPU élevée détectée (85%)', color: '#f59e0b' },
                  { t: 'Info', desc: 'Mise à jour v2.4 déployée avec succès', color: '#10b981' }
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '1rem 0' }}>
                      <span style={{ backgroundColor: `${row.color}20`, color: row.color, padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700 }}>
                        {row.t}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 0', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)' }}>{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
