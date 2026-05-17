import React from 'react';
import { DashboardLayout } from './DashboardLayout';

export const StudentDashboard = ({ onNavigate }) => {
  return (
    <DashboardLayout activeMenu="dashboard" onNavigate={onNavigate}>
      <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Main Column */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Top Stats */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Commandes<br/>actives</span>
                <span style={{ color: 'var(--color-primary)', fontSize: '1.25rem' }}>🛒</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)' }}>12</div>
              <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '0.5rem', fontWeight: 600 }}>↑ +3 cette semaine</div>
            </div>
            
            <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>MAD<br/>Total gains</span>
                <span style={{ color: '#10b981', fontSize: '1.25rem' }}>💸</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
                4,500
              </div>
              <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '0.5rem', fontWeight: 600 }}>↑ +12% ce mois</div>
            </div>

            <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Note<br/>moyenne</span>
                <span style={{ color: '#f59e0b', fontSize: '1.25rem' }}>⭐</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
                4.9
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Basé sur 47 avis</div>
            </div>
          </div>

          {/* Earnings Chart (Mock) */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--color-text-main)' }}>Aperçu des gains</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', margin: 0 }}>Vos revenus en MAD</p>
              </div>
              <button style={{ backgroundColor: 'transparent', border: '1px solid var(--color-border)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-main)', cursor: 'pointer' }}>
                4 derniers mois
              </button>
            </div>
            
            {/* Bars */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '220px', paddingBottom: '2rem', position: 'relative' }}>
              {[
                { label: 'Jan', height: '30%' },
                { label: 'Fév', height: '45%' },
                { label: 'Mar', height: '40%' },
                { label: 'Avr', height: '55%' },
                { label: 'Mai', height: '45%' },
                { label: 'Jun', height: '90%', active: true }
              ].map(bar => (
                <div key={bar.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', zIndex: 1, width: '12%' }}>
                  <div style={{ 
                    width: '100%', 
                    height: bar.height, 
                    backgroundColor: bar.active ? '#2563eb' : '#e2e8f0', 
                    borderRadius: 'var(--radius-md)',
                    transition: 'height 1s ease-out'
                  }}></div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', marginTop: '1rem', position: 'absolute', bottom: 0 }}>{bar.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* My Services */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--color-text-main)' }}>Mes Services</h3>
              <button style={{ backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer' }}>
                + Nouveau service
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[
                { title: 'Python Tutoring for Beginners', sessions: '8 sessions actives', price: '150 MAD', bg: '#e0f2fe', icon: '🐍' },
                { title: 'Modern Logo Design for Startups', sessions: '2 commandes en cours', price: '400 MAD', bg: '#fef3c7', icon: '🎨' }
              ].map((service, i) => (
                <div key={i} className="hover-lift" style={{ flex: 1, display: 'flex', gap: '1rem', backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', backgroundColor: service.bg, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                    {service.icon}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)', lineHeight: 1.3, marginBottom: '0.25rem' }}>{service.title}</div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>{service.sessions}</div>
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#2563eb', marginTop: '0.5rem' }}>{service.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sidebar */}
        <div style={{ width: '320px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Status Card */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--color-primary)', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 800 }}>A</div>
              <div style={{ backgroundColor: '#d1fae5', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                ✓ Student Verified
              </div>
            </div>
            
            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              🔗 <span style={{ color: '#2563eb' }}>tayssir.ma/amine-r</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>47</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Avis</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>96%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Taux</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>0</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Conflits</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', flex: 1, boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Activité récente</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { title: 'Nouvelle commande — Logo Design Salim', time: 'Il y a 2h', dotColor: '#10b981' },
                { title: 'Paiement reçu — 350 MAD', time: 'Il y a 5h', dotColor: '#2563eb' },
                { title: 'Nouvel avis — ★★★★★ par Hamza', time: 'Hier', dotColor: '#f59e0b' }
              ].map((act, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
                  {i !== 2 && <div style={{ position: 'absolute', top: '24px', bottom: '-1.5rem', left: '7px', width: '2px', backgroundColor: 'var(--color-border)' }}></div>}
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, border: '2px solid var(--color-surface)', marginTop: '2px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: act.dotColor }}></div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', lineHeight: 1.4 }}>{act.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>{act.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tip Card */}
          <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(14, 165, 233, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '1.25rem' }}>💡</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--color-primary)' }}>Pro Seller Tip</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-main)', margin: 0, lineHeight: 1.5 }}>
              Ajoutez des photos de portfolio pour augmenter votre taux de conversion de 40%.
            </p>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
