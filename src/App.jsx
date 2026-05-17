import React, { useState, useEffect } from 'react';
import './index.css';

// Layout & Global Components
import { TopNavbar } from './components/layout/TopNavbar';

// Auth
import { Register } from './pages/auth/Register';
import { Verification } from './pages/auth/Verification';

// Landing & Discover
import { LandingPage } from './pages/LandingPage';
import { Marketplace } from './pages/Marketplace';
import { StudentProfile } from './pages/StudentProfile';
import { ChatInterface } from './pages/ChatInterface';

// Dashboard & Services
import { StudentDashboard } from './pages/dashboard/StudentDashboard';
import { ClientDashboard } from './pages/dashboard/ClientDashboard';
import { Settings } from './pages/dashboard/Settings';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { PostProject } from './pages/dashboard/PostProject';
import { ServiceDetails } from './pages/dashboard/ServiceDetails';

function App() {
  const [view, setView] = useState('landing');
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  const renderView = () => {
    switch (view) {
      // Public Views
      case 'landing': return <LandingPage onNavigate={setView} />;
      case 'marketplace': return <Marketplace onNavigate={setView} />;
      case 'service': return <Marketplace onNavigate={setView} />; // Reusing Marketplace for "trouver un service"
      case 'service-detail': return <ServiceDetails onNavigate={setView} />;
      case 'student-profile': return <StudentProfile onNavigate={setView} />;
      
      // Auth Views
      case 'register': return <Register onNext={() => setView('verification')} />;
      case 'verification': return <Verification onComplete={() => setView('dashboard')} />;
      
      // App Views
      case 'chat': return <ChatInterface onNavigate={setView} />;
      case 'post': return <PostProject onNavigate={setView} />;
      
      // Dashboards
      case 'dashboard': return <StudentDashboard onNavigate={setView} />;
      case 'client-dashboard': return <ClientDashboard onNavigate={setView} />;
      case 'admin-dashboard': return <AdminDashboard onNavigate={setView} />;
      
      case 'settings': return <Settings onNavigate={setView} />;
      
      default: return <LandingPage onNavigate={setView} />;
    }
  };

  // Auth/Verification pages have their own layout (split screen without top navbar)
  const hideNavbar = ['register', 'verification'].includes(view);


  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      {!hideNavbar && (
        <TopNavbar onNavigate={setView} theme={theme} toggleTheme={toggleTheme} />
      )}
      
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {renderView()}
      </main>
    </div>
  );
}

export default App;
