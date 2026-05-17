import React from 'react';

export const DashboardLayout = ({ children, activeMenu, onNavigate, role = 'student' }) => {
  
  const isAdmin = role === 'admin';
  const sidebarBg = isAdmin ? '#0f172a' : 'var(--color-surface)';
  const textColor = isAdmin ? '#94a3b8' : 'var(--color-text-muted)';
  const activeBg = isAdmin ? 'rgba(14, 165, 233, 0.15)' : 'var(--color-primary-light)';
  const activeColor = isAdmin ? '#38bdf8' : 'var(--color-primary)';
  
  let menuItems = [];
  if (role === 'admin') {
    menuItems = [
      { id: 'admin-dashboard', icon: '📊', label: "Vue d'ensemble" },
      { id: 'admin-verifications', icon: '✓', label: "Vérifications" },
      { id: 'admin-users', icon: '👥', label: "Utilisateurs" },
      { id: 'admin-litiges', icon: '⚖️', label: "Litiges" },
      { id: 'admin-revenus', icon: '💰', label: "Revenus" },
    ];
  } else if (role === 'client') {
    menuItems = [
      { section: 'MON ENTREPRISE' },
      { id: 'client-dashboard', icon: '📈', label: 'Dashboard' },
      { id: 'active-projects', icon: '📋', label: 'Projets Actifs' },
      { id: 'chat', icon: '💬', label: 'Messages' },
      { id: 'wallet', icon: '💳', label: 'Mon Wallet' },
      { section: 'COMPTE' },
      { id: 'favorites', icon: '🤍', label: 'Talents Favoris' },
      { id: 'settings', icon: '⚙️', label: 'Paramètres' },
    ];
  } else {
    menuItems = [
      { section: 'PRINCIPAL' },
      { id: 'dashboard', icon: '🏠', label: 'Accueil' },
      { id: 'my-gigs', icon: '📋', label: 'Mes Services' },
      { id: 'chat', icon: '💬', label: 'Messages' },
      { id: 'finance', icon: '💰', label: 'Finance' },
      { section: 'COMPTE' },
      { id: 'verification', icon: '✅', label: 'Vérification' },
      { id: 'settings', icon: '⚙️', label: 'Paramètres' },
      { id: 'admin-dashboard', icon: '🛡️', label: 'Admin Panel' },
    ];
  }

  return (
    <div style={{ display: 'flex', flex: 1, height: 'calc(100vh - 80px)', overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <div style={{ 
        width: '260px', 
        backgroundColor: sidebarBg, 
        borderRight: isAdmin ? 'none' : '1px solid var(--color-border)', 
        display: 'flex', 
        flexDirection: 'column',
        padding: '2rem 1rem',
        overflowY: 'auto'
      }}>
        
        {isAdmin && (
          <div style={{ marginBottom: '2rem', paddingLeft: '1rem' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'white', letterSpacing: '-0.5px' }}>TAYSSIR</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981' }}>Admin</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>Panneau d'administration</div>
          </div>
        )}

        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {menuItems.map((item, idx) => {
            if (item.section) {
              return (
                <li key={`sec-${idx}`} style={{ 
                  fontSize: '0.7rem', 
                  fontWeight: 800, 
                  color: 'var(--color-text-light)', 
                  textTransform: 'uppercase', 
                  letterSpacing: '1px', 
                  marginTop: idx === 0 ? '0' : '1.5rem',
                  marginBottom: '0.5rem', 
                  paddingLeft: '1rem' 
                }}>
                  {item.section}
                </li>
              );
            }

            const isActive = activeMenu === item.id;
            return (
              <li key={item.id}>
                <button 
                  onClick={() => onNavigate(item.id)}
                  style={{ 
                    width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.875rem 1rem', 
                    borderRadius: 'var(--radius-md)', border: 'none', 
                    backgroundColor: isActive ? activeBg : 'transparent',
                    color: isActive ? activeColor : textColor,
                    fontWeight: isActive ? 700 : 600,
                    fontSize: '0.875rem', cursor: 'pointer', transition: 'all var(--transition-fast)'
                  }}>
                  <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, backgroundColor: 'var(--color-bg)', padding: '2rem 3rem', overflowY: 'auto' }}>
        {children}
      </div>

    </div>
  );
};
