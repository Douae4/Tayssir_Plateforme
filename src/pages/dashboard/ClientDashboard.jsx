import React from 'react';
import { DashboardLayout } from './DashboardLayout';

export const ClientDashboard = ({ onNavigate }) => {
  return (
    <DashboardLayout activeMenu="client-dashboard" onNavigate={onNavigate} role="client">
      <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Main Column */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>Bonjour, Yassir !</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', margin: 0 }}>Voici un résumé de vos projets et dépenses.</p>
          </div>

          {/* Top Stats */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Projets<br/>Actifs</span>
                <span style={{ color: '#2563eb', fontSize: '1.25rem' }}>📋</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)' }}>3</div>
              <div style={{ fontSize: '0.75rem', color: '#f59e0b', marginTop: '0.5rem', fontWeight: 600 }}>1 en attente de validation</div>
            </div>
            
            <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Solde<br/>Wallet</span>
                <span style={{ color: '#10b981', fontSize: '1.25rem' }}>💳</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)' }}>
                1,200
              </div>
              <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '0.5rem', fontWeight: 600 }}>Sécurisé par TAYSSIR Escrow</div>
            </div>

            <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Dépenses<br/>Mois</span>
                <span style={{ color: '#ef4444', fontSize: '1.25rem' }}>📉</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)' }}>
                850
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Budget restant: 2,150 MAD</div>
            </div>
          </div>

          {/* Spending Chart (Mock) */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--color-text-main)' }}>Aperçu des Dépenses</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', margin: 0 }}>Répartition par catégorie ce trimestre</p>
              </div>
            </div>
            
            {/* Horizontal Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '1rem' }}>
              {[
                { label: 'Développement Web', percent: '65%', color: '#2563eb', amt: '3,200 MAD' },
                { label: 'Design Graphique', percent: '25%', color: '#f59e0b', amt: '1,200 MAD' },
                { label: 'Traduction', percent: '10%', color: '#10b981', amt: '400 MAD' }
              ].map(bar => (
                <div key={bar.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
                    <span>{bar.label}</span>
                    <span>{bar.amt}</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: 'var(--color-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: bar.percent, backgroundColor: bar.color, borderRadius: '4px', transition: 'width 1s ease' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Projects List */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--color-text-main)' }}>Projets Actifs</h3>
              <button style={{ backgroundColor: 'transparent', color: '#2563eb', border: 'none', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer' }}>
                Voir tout →
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { title: 'Refonte UI Dashboard', freelancer: 'Amine R.', status: 'En développement', progress: 60, due: 'Dans 3 jours' },
                { title: 'Rédaction d\'articles Blog', freelancer: 'Kawtar B.', status: 'En attente de validation', progress: 100, due: 'Livrable reçu' }
              ].map((proj, i) => (
                <div key={i} className="hover-lift" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--color-bg)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>{proj.title}</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Talent: <span style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>{proj.freelancer}</span></div>
                    </div>
                    <div style={{ backgroundColor: proj.progress === 100 ? '#fef3c7' : '#eff6ff', color: proj.progress === 100 ? '#d97706' : '#2563eb', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700 }}>
                      {proj.status}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--color-surface)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${proj.progress}%`, backgroundColor: proj.progress === 100 ? '#f59e0b' : '#2563eb' }}></div>
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', minWidth: '100px', textAlign: 'right' }}>{proj.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sidebar */}
        <div style={{ width: '340px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <button className="hover-lift" onClick={() => onNavigate('post')} style={{ width: '100%', padding: '1.25rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: '1.125rem', fontWeight: 800, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}>
            + Poster un nouveau projet
          </button>

          {/* Recent Freelancers */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Talents Récents</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { name: 'Amine R.', role: 'Dév. Full-Stack', img: 'https://i.pravatar.cc/100?img=11' },
                { name: 'Salma E.', role: 'Designer UI/UX', img: 'https://i.pravatar.cc/100?img=5' },
                { name: 'Yassine K.', role: 'Traducteur EN-FR', img: 'https://i.pravatar.cc/100?img=12' }
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img src={f.img} alt={f.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{f.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{f.role}</div>
                    </div>
                  </div>
                  <button style={{ backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    💬
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', flex: 1, boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Notifications</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { icon: '📦', title: 'Livrable reçu', time: 'Il y a 1h', bg: '#ecfdf5' },
                { icon: '💬', title: 'Nouveau message de Amine', time: 'Il y a 3h', bg: '#eff6ff' },
                { icon: '💳', title: 'Reçu généré pour Facture #124', time: 'Hier', bg: '#fef3c7' }
              ].map((n, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: n.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>
                    {n.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', lineHeight: 1.3 }}>{n.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
