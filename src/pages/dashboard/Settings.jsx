import React, { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';

export const Settings = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Notifications');

  const ToggleSwitch = ({ active }) => (
    <div style={{ 
      width: '44px', height: '24px', borderRadius: '12px', 
      backgroundColor: active ? '#2563eb' : '#e2e8f0', 
      position: 'relative', cursor: 'pointer', transition: 'background-color 0.2s' 
    }}>
      <div style={{ 
        width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'white', 
        position: 'absolute', top: '2px', left: active ? '22px' : '2px', 
        transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' 
      }}></div>
    </div>
  );

  return (
    <DashboardLayout activeMenu="settings" onNavigate={onNavigate}>
      <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        <h1 style={{ fontSize: '2rem', fontWeight: 900, margin: '0 0 0.5rem 0', color: 'var(--color-text-main)' }}>Paramètres du compte</h1>
        <p style={{ color: 'var(--color-text-muted)', margin: '0 0 2rem 0', fontSize: '0.875rem' }}>Gérez vos préférences et informations personnelles</p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--color-border)', marginBottom: '2rem' }}>
          {['Général', 'Notifications', 'Sécurité', 'Préférences'].map(tab => (
            <div 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              style={{ 
                padding: '1rem 0', 
                fontSize: '1rem', 
                fontWeight: activeTab === tab ? 800 : 600, 
                color: activeTab === tab ? '#2563eb' : 'var(--color-text-muted)', 
                borderBottom: activeTab === tab ? '3px solid #2563eb' : '3px solid transparent', 
                cursor: 'pointer', 
                marginBottom: '-1px',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Settings Content */}
        {activeTab === 'Notifications' && (
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 2rem 0', color: 'var(--color-text-main)' }}>Notifications</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>Nouvelles commandes</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Notification quand un client passe une commande</div>
                </div>
                <ToggleSwitch active={true} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>Messages</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Notification quand vous recevez un message</div>
                </div>
                <ToggleSwitch active={true} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>Paiements</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Notification quand un paiement est reçu</div>
                </div>
                <ToggleSwitch active={true} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>Newsletter</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Emails sur les nouvelles fonctionnalités</div>
                </div>
                <ToggleSwitch active={false} />
              </div>

            </div>
          </div>
        )}

        {/* Placeholders for other tabs */}
        {activeTab !== 'Notifications' && (
          <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            Contenu pour {activeTab} en cours de développement...
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};
