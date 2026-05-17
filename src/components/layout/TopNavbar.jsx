import React from 'react';

export const TopNavbar = ({ onNavigate, theme, toggleTheme }) => {
  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-border)',
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 4rem',
      boxShadow: 'var(--shadow-sm)',
      transition: 'all var(--transition-normal)'
    }}>
      {/* Logo */}
      <div 
        onClick={() => onNavigate('landing')}
        style={{ 
          fontSize: '1.75rem', 
          fontWeight: 900, 
          color: '#0ea5e9', // Base cyan
          letterSpacing: '-1px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        TAYSSIR<span style={{ color: '#10b981' }}>.</span>
      </div>

      {/* Center Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <span className="hover-lift" onClick={() => onNavigate('service')} style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)', cursor: 'pointer' }}>Trouver un service</span>
        <span className="hover-lift" onClick={() => onNavigate('post')} style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)', cursor: 'pointer' }}>Poster un projet</span>
        <span className="hover-lift" onClick={() => onNavigate('dashboard')} style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)', cursor: 'pointer' }}>Dashboard</span>
      </div>

      {/* Right Actions */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        
        {/* Notification Bell */}
        <div style={{ position: 'relative', cursor: 'pointer', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '1.25rem', color: '#f59e0b' }}>🔔</span>
          <div style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%', border: '2px solid var(--color-surface)' }}></div>
        </div>

        {/* Messages */}
        <div onClick={() => onNavigate('chat')} style={{ cursor: 'pointer', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '1.25rem', color: '#8b5cf6' }}>💬</span>
        </div>

        {/* Theme Toggle */}
        <div onClick={toggleTheme} className="hover-lift" style={{ cursor: 'pointer', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bg)', borderRadius: '50%' }}>
          <span style={{ fontSize: '1.25rem' }}>{theme === 'light' ? '🌙' : '☀️'}</span>
        </div>

        {/* Language Switcher */}
        <div className="hover-lift" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--color-bg)', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)', fontSize: '0.75rem', fontWeight: 700 }}>
          FR <span style={{ fontSize: '0.65rem' }}>▼</span>
        </div>

        {/* Connexion Button */}
        <button 
          onClick={() => onNavigate('register')}
          className="hover-lift" 
          style={{ 
            backgroundColor: '#0ea5e9', // Blue button
            color: 'white', 
            border: 'none', 
            padding: '0.75rem 1.5rem', 
            borderRadius: 'var(--radius-md)', 
            fontSize: '0.875rem', 
            fontWeight: 700, 
            cursor: 'pointer',
            marginLeft: '0.5rem'
          }}
        >
          Connexion
        </button>

      </div>
    </div>
  );
};
