import React from 'react';
import { 
  Settings, 
  CheckSquare, 
  Users, 
  Scale, 
  DollarSign, 
  BarChart3, 
  Briefcase, 
  MessageSquare, 
  Wallet, 
  User, 
  Heart, 
  Home, 
  LogOut 
} from 'lucide-react';

export const DashboardLayout = ({ children, activeMenu, onNavigate, role = 'student' }) => {
  
  const isAdmin = role === 'admin';
  const sidebarBg = isAdmin ? '#0f172a' : 'var(--color-surface)';
  const textColor = isAdmin ? '#94a3b8' : 'var(--color-text-muted)';
  const activeBg = isAdmin ? 'rgba(14, 165, 233, 0.15)' : 'var(--color-primary-light)';
  const activeColor = isAdmin ? '#38bdf8' : 'var(--color-primary)';
  
  let menuItems = [];
  if (role === 'admin') {
    menuItems = [
      { id: 'admin-dashboard', icon: BarChart3, label: "Dashboard" },
      { id: 'admin-verifications', icon: CheckSquare, label: "Vérifications" },
      { id: 'admin-users', icon: Users, label: "Utilisateurs" },
      { id: 'admin-litiges', icon: Scale, label: "Litiges" },
      { id: 'admin-revenus', icon: DollarSign, label: "Revenus" },
      { id: 'settings', icon: Settings, label: "Paramètres" },
    ];
  } else if (role === 'client') {
    menuItems = [
      { section: 'MON ENTREPRISE' },
      { id: 'client-dashboard', icon: BarChart3, label: 'Dashboard' },
      { id: 'active-projects', icon: Briefcase, label: 'Projets Actifs' },
      { id: 'chat', icon: MessageSquare, label: 'Messages' },
      { id: 'wallet', icon: Wallet, label: 'Mon Wallet' },
      { section: 'COMPTE' },
      { id: 'profile', icon: User, label: 'Mon Profil' },
      { id: 'favorites', icon: Heart, label: 'Talents Favoris' },
      { id: 'settings', icon: Settings, label: 'Paramètres' },
    ];
  } else {
    menuItems = [
      { section: 'PRINCIPAL' },
      { id: 'dashboard', icon: Home, label: 'Accueil' },
      { id: 'my-gigs', icon: Briefcase, label: 'Mes Services' },
      { id: 'chat', icon: MessageSquare, label: 'Messages' },
      { id: 'finance', icon: DollarSign, label: 'Finance' },
      { section: 'COMPTE' },
      { id: 'profile', icon: User, label: 'Mon Profil' },
      { id: 'verification', icon: CheckSquare, label: 'Vérification' },
      { id: 'settings', icon: Settings, label: 'Paramètres' },
    ];
  }

  return (
    <div style={{ display: 'flex', flex: 1, height: isAdmin ? '100vh' : 'calc(100vh - 80px)', overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <div style={{ 
        width: '260px', 
        backgroundColor: sidebarBg, 
        borderRight: '1px solid var(--color-border)', 
        display: 'flex', 
        flexDirection: 'column', 
        padding: '1.5rem 1rem',
        boxSizing: 'border-box'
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
            const IconComponent = item.icon;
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
                  {IconComponent && <IconComponent size={18} style={{ opacity: isActive ? 1 : 0.8 }} />}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {isAdmin && (
          <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid #1e293b' }}>
            <button 
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.reload();
              }}
              style={{ 
                width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.875rem 1rem', 
                borderRadius: 'var(--radius-md)', border: 'none', 
                backgroundColor: 'transparent',
                color: '#ef4444',
                fontWeight: 700,
                fontSize: '0.875rem', cursor: 'pointer', transition: 'all var(--transition-fast)'
              }}>
              <LogOut size={18} />
              Déconnexion
            </button>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, backgroundColor: 'var(--color-bg)', padding: '2rem 3rem', overflowY: 'auto' }}>
        {children}
      </div>

    </div>
  );
};
