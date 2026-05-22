import React from 'react';
import { Bell, MessageSquare, Sun, Moon, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const TopNavbar = ({ onNavigate, theme, toggleTheme, user, onLogout }) => {
  const { locale, changeLanguage, t } = useLanguage();
  
  const handleToggleLang = () => {
    if (locale === 'fr') changeLanguage('en');
    else if (locale === 'en') changeLanguage('ar');
    else changeLanguage('fr');
  };
  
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
        <span className="hover-lift" onClick={() => onNavigate('service')} style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)', cursor: 'pointer' }}>{t('find_service')}</span>
        <span className="hover-lift" onClick={() => onNavigate('post')} style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)', cursor: 'pointer' }}>{t('post_project')}</span>
        <span className="hover-lift" onClick={() => {
          if (user) {
            if (user.role === 'admin') onNavigate('admin-dashboard');
            else if (user.role === 'client') onNavigate('client-dashboard');
            else onNavigate('dashboard');
          } else {
            onNavigate('register');
          }
        }} style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)', cursor: 'pointer' }}>{t('dashboard')}</span>
      </div>

      {/* Right Actions */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        
        {/* Notification Bell */}
        <div 
          onClick={() => onNavigate('notifications')}
          style={{ position: 'relative', cursor: 'pointer', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          className="hover-lift"
        >
          <Bell size={20} style={{ color: '#f59e0b' }} />
          <div style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%', border: '2px solid var(--color-surface)' }}></div>
        </div>

        {/* Messages */}
        <div onClick={() => onNavigate('chat')} style={{ cursor: 'pointer', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="hover-lift">
          <MessageSquare size={20} style={{ color: '#8b5cf6' }} />
        </div>

        {/* Theme Toggle */}
        <div onClick={toggleTheme} className="hover-lift" style={{ cursor: 'pointer', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bg)', borderRadius: '50%' }}>
          {theme === 'light' ? <Moon size={20} style={{ color: 'var(--color-text-main)' }} /> : <Sun size={20} style={{ color: '#fbbf24' }} />}
        </div>

        {/* Language Switcher */}
        <div 
          onClick={handleToggleLang}
          className="hover-lift" 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--color-bg)', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-main)' }}
        >
          <span>{locale.toUpperCase()}</span>
          <ChevronDown size={14} style={{ opacity: 0.8 }} />
        </div>

        {/* Connexion / Logged-in profile */}
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '0.5rem' }}>
            <div 
              onClick={() => {
                if (user.role === 'admin') onNavigate('admin-dashboard');
                else if (user.role === 'client') onNavigate('client-dashboard');
                else onNavigate('dashboard');
              }}
              style={{ 
                cursor: 'pointer',
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                padding: '0.5rem 1rem', 
                borderRadius: 'var(--radius-md)', 
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                transition: 'all 0.2s'
              }}
              className="hover-lift"
            >
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt="avatar" 
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }} 
                />
              ) : (
                <div style={{ 
                  width: '28px', 
                  height: '28px', 
                  borderRadius: '50%', 
                  backgroundColor: 'var(--color-primary-light)', 
                  color: 'var(--color-primary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.85rem'
                }}>
                  {user.first_name ? user.first_name.slice(0,2).toUpperCase() : 'U'}
                </div>
              )}
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                {user.first_name || 'Compte'}
              </span>
            </div>
            
            <button 
              onClick={onLogout}
              className="hover-lift" 
              style={{ 
                backgroundColor: 'transparent',
                color: 'var(--color-text-muted)', 
                border: '1px solid var(--color-border)', 
                padding: '0.5rem 1rem', 
                borderRadius: 'var(--radius-md)', 
                fontSize: '0.875rem', 
                fontWeight: 700, 
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {t('logout')}
            </button>
          </div>
        ) : (
          <button 
            onClick={() => onNavigate('login')}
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
              marginLeft: '0.5rem',
              transition: 'all 0.2s'
            }}
          >
            {t('login')}
          </button>
        )}

      </div>
    </div>
  );
};
