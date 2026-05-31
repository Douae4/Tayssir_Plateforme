import React, { useState, useEffect } from 'react';
import { Bell, MessageSquare, Sun, Moon, ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { resolveMediaUrl } from '../../utils/media';

export const TopNavbar = ({ onNavigate, theme, toggleTheme, user, onLogout }) => {
  const { locale, changeLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(false);

  const fetchUnread = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const response = await fetch('http://localhost:8000/api/notifications', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        const hasUnread = data.notifications?.some(n => !n.read);
        setUnreadNotifications(hasUnread);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchUnread();
      const interval = setInterval(fetchUnread, 10000);
      return () => clearInterval(interval);
    } else {
      setUnreadNotifications(false);
    }
  }, [user]);

  const handleToggleLang = () => {
    if (locale === 'fr') changeLanguage('en');
    else if (locale === 'en') changeLanguage('ar');
    else changeLanguage('fr');
  };

  const goDashboard = () => {
    if (!user) {
      onNavigate('register');
      setMobileOpen(false);
      return;
    }
    if (user.role === 'admin') onNavigate('settings');
    else if (user.role === 'client') onNavigate('client-dashboard');
    else onNavigate('dashboard');
    setMobileOpen(false);
  };

  const avatarUrl = resolveMediaUrl(user?.avatar);

  const navLinkStyle = {
    fontSize: '0.875rem',
    fontWeight: 600,
    color: 'var(--color-text-main)',
    cursor: 'pointer',
  };

  const centerLinks = (
    <>
      <span className="hover-lift" onClick={() => { onNavigate('marketplace'); setMobileOpen(false); }} style={navLinkStyle}>
        {t('find_service')}
      </span>
      <span
        className="hover-lift"
        onClick={() => { onNavigate(user?.role === 'client' ? 'post' : 'register'); setMobileOpen(false); }}
        style={navLinkStyle}
      >
        {t('post_project')}
      </span>
      <span className="hover-lift" onClick={goDashboard} style={navLinkStyle}>
        {t('dashboard')}
      </span>
      <span className="hover-lift" onClick={() => { onNavigate('freelancers'); setMobileOpen(false); }} style={navLinkStyle}>
        Freelances
      </span>
    </>
  );

  return (
    <div className={`top-navbar-classic${mobileOpen ? ' top-navbar-classic--open' : ''}`}>
      <div className="top-navbar-classic-row">
        <div
          onClick={() => onNavigate('landing')}
          style={{
            fontSize: '1.75rem',
            fontWeight: 900,
            color: '#0ea5e9',
            letterSpacing: '-1px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          TAYSSIR<span style={{ color: '#10b981' }}>.</span>
        </div>

        <div className="top-navbar-classic-links">{centerLinks}</div>

        <div className="top-navbar-classic-actions">
          {user && (
            <>
              <div
                onClick={() => onNavigate('notifications')}
                style={{
                  position: 'relative',
                  cursor: 'pointer',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                className="hover-lift"
                role="button"
                tabIndex={0}
              >
                <Bell size={20} style={{ color: '#f59e0b' }} />
                {unreadNotifications && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      width: '8px',
                      height: '8px',
                      backgroundColor: '#ef4444',
                      borderRadius: '50%',
                      border: '2px solid var(--color-surface)',
                    }}
                  />
                )}
              </div>

              <div
                onClick={() => onNavigate('chat')}
                style={{
                  cursor: 'pointer',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                className="hover-lift"
                role="button"
                tabIndex={0}
              >
                <MessageSquare size={20} style={{ color: '#8b5cf6' }} />
              </div>
            </>
          )}

          <div
            onClick={toggleTheme}
            className="hover-lift"
            style={{
              cursor: 'pointer',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--color-bg)',
              borderRadius: '50%',
            }}
            role="button"
            tabIndex={0}
          >
            {theme === 'light' ? (
              <Moon size={20} style={{ color: 'var(--color-text-main)' }} />
            ) : (
              <Sun size={20} style={{ color: '#fbbf24' }} />
            )}
          </div>

          <div
            onClick={handleToggleLang}
            className="hover-lift top-navbar-lang"
            style={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--color-bg)',
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--color-border)',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--color-text-main)',
            }}
            role="button"
            tabIndex={0}
          >
            <span>{locale.toUpperCase()}</span>
            <ChevronDown size={14} style={{ opacity: 0.8 }} />
          </div>

          {user ? (
            <div className="top-navbar-user-block">
              <div
                onClick={goDashboard}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  transition: 'all 0.2s',
                }}
                className="hover-lift"
                role="button"
                tabIndex={0}
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt=""
                    style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-primary-light)',
                      color: 'var(--color-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                    }}
                  >
                    {user.first_name ? user.first_name.slice(0, 2).toUpperCase() : 'U'}
                  </div>
                )}
                <span className="top-navbar-user-name" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                  {user.first_name || 'Compte'}
                </span>
              </div>

              <button
                type="button"
                onClick={onLogout}
                className="hover-lift top-navbar-logout"
                style={{
                  backgroundColor: 'transparent',
                  color: 'var(--color-text-muted)',
                  border: '1px solid var(--color-border)',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {t('logout')}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="hover-lift"
              style={{
                backgroundColor: '#0ea5e9',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                fontWeight: 700,
                cursor: 'pointer',
                marginLeft: '0.5rem',
                transition: 'all 0.2s',
              }}
            >
              {t('login')}
            </button>
          )}

          <button
            type="button"
            className="top-navbar-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            style={{
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
              borderRadius: '50%',
              width: 40,
              height: 40,
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--color-text-main)',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="top-navbar-classic-mobile-panel">
          {centerLinks}
        </div>
      )}
    </div>
  );
};
