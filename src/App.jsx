import React, { useState, useEffect } from 'react';
import { normalizeUser } from './utils/media';
import './index.css';

// Layout & Global Components
import { TopNavbar } from './components/layout/TopNavbar';
import { DashboardLayout } from './pages/dashboard/DashboardLayout';
import { useLanguage } from './context/LanguageContext';

// Auth
import { Register } from './pages/auth/Register';
import { Verification } from './pages/auth/Verification';

// Landing & Discover
import { LandingPage } from './pages/LandingPage';
import { Marketplace } from './pages/Marketplace';
import { BrowseFreelancers } from './pages/BrowseFreelancers';
import { StudentProfile } from './pages/StudentProfile';
import { ChatInterface } from './pages/ChatInterface';

// Dashboard & Services
import { StudentDashboard } from './pages/dashboard/StudentDashboard';
import { ClientDashboard } from './pages/dashboard/ClientDashboard';
import { Settings } from './pages/dashboard/Settings';
import { PostProject } from './pages/dashboard/PostProject';
import { ServiceDetails } from './pages/dashboard/ServiceDetails';

// Subpages
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminVerifications } from './pages/admin/AdminVerifications';
import { AdminLitiges } from './pages/admin/AdminLitiges';
import { AdminRevenus } from './pages/admin/AdminRevenus';
import { NotificationsView } from './pages/NotificationsView';
import { WalletView } from './pages/dashboard/WalletView';

function App() {
  const { locale, changeLanguage } = useLanguage();
  // Authenticated User State
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser || savedUser === 'undefined') return null;
    try {
      return normalizeUser(JSON.parse(savedUser));
    } catch {
      return null;
    }
  });

  const [view, setView] = useState(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser && savedUser !== 'undefined') {
      const parsed = JSON.parse(savedUser);
      if (parsed.role === 'admin') return 'admin-dashboard';
      if (parsed.role === 'client') return 'client-dashboard';
      if (parsed.role === 'student') {
        const isApproved = parsed.status === 'active' || 
          (parsed.student_verification && parsed.student_verification.verification_status === 'approved');
        return isApproved ? 'dashboard' : 'verification';
      }
    }
    return 'landing';
  });

  const [theme, setTheme] = useState('light');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [activeConversationId, setActiveConversationId] = useState(null);

  const handleNavigate = (targetView, payload = null) => {
    if (targetView === 'student-profile' && payload) {
      setSelectedStudentId(payload);
    }
    setView(targetView);
    localStorage.setItem('currentView', targetView);

    // Sync URL routing prefix (/locale/view)
    const currentLocale = localStorage.getItem('locale') || 'fr';
    window.history.pushState(null, '', `/${currentLocale}/${targetView}`);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  // Synchronize locale on mount
  useEffect(() => {
    const currentLocale = localStorage.getItem('locale');
    if (currentLocale && currentLocale !== locale) {
      changeLanguage(currentLocale);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/(en|fr|ar)\/([a-zA-Z0-9_-]+)/);
      if (match) {
        const urlLocale = match[1];
        const urlView = match[2];
        if (urlLocale !== locale) {
          changeLanguage(urlLocale);
        }
        setView(urlView);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [locale]);

  const handleAuthSuccess = (authenticatedUser) => {
    const normalized = normalizeUser(authenticatedUser);
    setUser(normalized);
    localStorage.setItem('user', JSON.stringify(normalized));
    
    // Dynamic routing depending on role
    if (authenticatedUser.role === 'admin') {
      setView('admin-dashboard');
      return;
    }
    
    if (authenticatedUser.role === 'client') {
      setView('client-dashboard');
      return;
    }
    
    if (authenticatedUser.role === 'student') {
      // If student is approved/active, go to dashboard. Otherwise, go to verification
      const isApproved = authenticatedUser.status === 'active' || 
        (authenticatedUser.student_verification && authenticatedUser.student_verification.verification_status === 'approved');
      
      if (isApproved) {
        setView('dashboard');
      } else {
        setView('verification');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('currentView');
    setUser(null);
    setView('landing');
    window.history.pushState(null, '', '/');
  };

  const renderView = () => {
    switch (view) {
      // Public Views
      case 'landing': return <LandingPage onNavigate={handleNavigate} />;
      case 'marketplace': return <Marketplace onNavigate={handleNavigate} />;
      case 'service': return <Marketplace onNavigate={handleNavigate} />; // Reusing Marketplace for "trouver un service"
      case 'freelancers': return <BrowseFreelancers onNavigate={handleNavigate} user={user} setActiveConversationId={setActiveConversationId} />;
      case 'service-detail': return <ServiceDetails onNavigate={handleNavigate} />;
      case 'student-profile':
        if (user?.role === 'admin') {
          return (
            <DashboardLayout activeMenu="admin-verifications" onNavigate={handleNavigate} role="admin">
              <StudentProfile onNavigate={handleNavigate} user={user} profileId={selectedStudentId} setActiveConversationId={setActiveConversationId} isOwnProfile={false} />
            </DashboardLayout>
          );
        }
        return <StudentProfile onNavigate={handleNavigate} user={user} profileId={selectedStudentId} setActiveConversationId={setActiveConversationId} isOwnProfile={false} />;
      case 'profile': return <StudentProfile onNavigate={handleNavigate} user={user} setActiveConversationId={setActiveConversationId} isOwnProfile={true} />;
      
      // Auth Views
      case 'register': return <Register onNext={handleAuthSuccess} onNavigate={handleNavigate} initialMode="register" />;
      case 'login': return <Register onNext={handleAuthSuccess} onNavigate={handleNavigate} initialMode="login" />;
      case 'verification': return <Verification onComplete={(updatedUser) => {
        setUser(updatedUser);
        setView('dashboard');
      }} onNavigate={handleNavigate} user={user} />;
      
      // App Views
      case 'chat': return <ChatInterface onNavigate={handleNavigate} activeConversationId={activeConversationId} setActiveConversationId={setActiveConversationId} user={user} />;
      case 'post': return <PostProject onNavigate={handleNavigate} />;
      
      // Dashboards
      case 'dashboard': return <StudentDashboard onNavigate={handleNavigate} user={user} setUser={setUser} />;
      case 'client-dashboard': return <ClientDashboard onNavigate={handleNavigate} user={user} setUser={setUser} />;
      
      // Admin Panel Subpages
      case 'admin-dashboard':
        if (user?.role !== 'admin') return <LandingPage onNavigate={handleNavigate} />;
        return <AdminDashboard onNavigate={handleNavigate} />;
      case 'admin-verifications': 
        if (user?.role !== 'admin') return <LandingPage onNavigate={handleNavigate} />;
        return <DashboardLayout activeMenu="admin-verifications" onNavigate={handleNavigate} role="admin"><AdminVerifications onNavigate={handleNavigate} /></DashboardLayout>;
      case 'admin-users': 
        if (user?.role !== 'admin') return <LandingPage onNavigate={handleNavigate} />;
        return <DashboardLayout activeMenu="admin-users" onNavigate={handleNavigate} role="admin"><AdminUsers onNavigate={handleNavigate} /></DashboardLayout>;
      case 'admin-litiges': 
        if (user?.role !== 'admin') return <LandingPage onNavigate={handleNavigate} />;
        return <DashboardLayout activeMenu="admin-litiges" onNavigate={handleNavigate} role="admin"><AdminLitiges /></DashboardLayout>;
      case 'admin-revenus': 
        if (user?.role !== 'admin') return <LandingPage onNavigate={handleNavigate} />;
        return <DashboardLayout activeMenu="admin-revenus" onNavigate={handleNavigate} role="admin"><AdminRevenus /></DashboardLayout>;
      
      // Shared Subpages
      case 'wallet':
      case 'finance':
        return <DashboardLayout activeMenu={user?.role === 'client' ? 'wallet' : 'finance'} onNavigate={handleNavigate} role={user?.role}><WalletView /></DashboardLayout>;
      
      case 'notifications':
        return user ? (
          <DashboardLayout activeMenu="" onNavigate={handleNavigate} role={user.role}>
            <NotificationsView />
          </DashboardLayout>
        ) : (
          <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
            <NotificationsView />
          </div>
        );
      
      case 'settings': return <Settings onNavigate={handleNavigate} user={user} setUser={setUser} />;
      
      default: return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  // Auth/Verification pages have their own layout (split screen without top navbar), and hide globally for all admin layouts
  const hideNavbar = ['register', 'verification', 'login'].includes(view) || user?.role === 'admin';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      {!hideNavbar && (
        <TopNavbar 
          onNavigate={handleNavigate} 
          theme={theme} 
          toggleTheme={toggleTheme} 
          user={user}
          onLogout={handleLogout}
        />
      )}
      
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }} key={view} className="page-enter">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
