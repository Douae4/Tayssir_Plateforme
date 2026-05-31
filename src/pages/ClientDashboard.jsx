import React, { useState, useEffect } from 'react';
import { C } from '../constants/theme';
import { Card } from '../components/ui/Card';
import { Btn } from '../components/ui/Btn';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { DashboardLayout } from './dashboard/DashboardLayout';

// --- Icônes SVG Professionnelles ---
const Icons = {
  Plus: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  Folder: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
    </svg>
  ),
  Users: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M9 21v-2a4 4 0 0 0-4-4H3a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  ),
  CheckCircle: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  ),
  Wallet: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
      <line x1="1" y1="10" x2="23" y2="10"></line>
    </svg>
  ),
  Briefcase: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>
  ),
  Settings: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  ),
  Rocket: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
      <path d="M4.5 16.5c-1.5 1.26-2.5 4.19-2.5 4.19s2.93-1 4.19-2.5M15 9l-6 6M9 9l6 6M12 3c0 0 4.5 4.5 3 10.5l-8.5 4L3 14.5l4-8.5C13 4.5 12 3 12 3z"></path>
    </svg>
  ),
  Info: () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: C.grey300 }}>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>
  )
};

export const ClientDashboard = ({ onNavigate, user, setUser }) => {
  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchClientMissions = async () => {
    if (!user) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/missions?client_id=${user.id}`, {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const res = await response.json();
        setMissions(res.data || res || []);
      }
    } catch (err) {
      console.error("Error fetching client missions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientMissions();
  }, [user]);

  const clientName = user?.first_name ? `${user.first_name} ${user.last_name}` : "Client TAYSSIR";
  const clientCity = user?.city || "Casablanca";

  const activeMissionsCount = missions.filter(m => m.status === 'in_progress').length;
  const openMissionsCount = missions.filter(m => m.status === 'open').length;
  const completedMissionsCount = missions.filter(m => m.status === 'completed').length;
  
  const totalApplications = missions.reduce((sum, m) => sum + (m.applications_count || 0), 0);

  const handlePostMissionDummy = () => {
    alert("Fonctionnalité de création de mission: Veuillez utiliser le formulaire de création de projet (En cours de déploiement).");
  };

  return (
    <DashboardLayout activeMenu="client-dashboard" onNavigate={onNavigate} role="client">
      <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Welcome Banner */}
        <div style={{ background: `linear-gradient(135deg, ${C.navyMid}, #1E3A8A)`, borderRadius: 16, padding: 24, color: C.white }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900 }}>Bonjour, {clientName} 👋</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>Compte Client • {clientCity}</div>
            </div>
            <Btn variant="gold" style={{ display: 'flex', alignItems: 'center' }} onClick={handlePostMissionDummy}>
              <Icons.Plus /> Publier une mission
            </Btn>
          </div>
        </div>

        {/* Dynamic Stats Cards */}
        <div style={{ display: "flex", gap: 14, flexWrap: 'wrap' }}>
          {[
            { icon: <Icons.Folder />, count: openMissionsCount + activeMissionsCount, label: "Missions publiées", color: C.navy },
            { icon: <Icons.Users />, count: totalApplications, label: "Candidatures reçues", color: C.navy },
            { icon: <Icons.CheckCircle />, count: completedMissionsCount, label: "Missions terminées", color: C.navy },
            { icon: <Icons.Wallet />, count: `${user?.wallet?.balance || '0.00'} MAD`, label: "Solde Wallet", color: C.navy }
          ].map((item, idx) => (
            <Card key={idx} style={{ flex: 1, minWidth: '180px', textAlign: "center", padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ color: C.grey400, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: item.color }}>{loading ? "..." : item.count}</div>
              <div style={{ fontSize: 11, color: C.grey500, fontWeight: 600, marginTop: 4 }}>{item.label}</div>
            </Card>
          ))}
        </div>

        {/* Dashboard Content */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
            Chargement de vos activités client...
          </div>
        ) : missions.length === 0 ? (
          
          /* Empty State UI */
          <Card style={{ padding: '3.5rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', border: '1px dashed var(--color-border)' }}>
            <Icons.Info />
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text-main)', margin: 0 }}>
              Bienvenue sur votre espace Client TAYSSIR !
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', maxWidth: '550px', margin: 0, lineHeight: 1.6 }}>
              Vous n'avez pas encore publié de mission. Trouvez les meilleurs talents étudiants de grandes universités marocaines pour réaliser vos projets web, mobile, graphisme, ou rédactionnels.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Btn variant="primary" style={{ display: 'flex', alignItems: 'center' }} onClick={handlePostMissionDummy}>
                <Icons.Rocket /> Publier votre première offre
              </Btn>
              <Btn variant="secondary" style={{ display: 'flex', alignItems: 'center' }} onClick={() => onNavigate('settings')}>
                <Icons.Settings /> Configurer votre profil d'entreprise
              </Btn>
            </div>
          </Card>

        ) : (
          
          /* Client Missions List */
          <div style={{ display: "flex", gap: 20, flexWrap: 'wrap' }}>
            <Card style={{ flex: 2, minWidth: '350px' }}>
              <SectionHeader title="Mes missions récentes" action={<Btn variant="ghost" small onClick={() => alert("Affichage de toutes les missions.")}>Voir tout</Btn>}/>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {missions.slice(0, 5).map((m, i) => (
                  <div key={m.id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < missions.length - 1 ? `1px solid var(--color-border)` : "none", alignItems: 'center' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: C.navyMid }}>
                      <Icons.Briefcase />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{m.title}</div>
                      <div style={{ fontSize: 11, color: C.grey300, marginTop: 2 }}>
                        {m.category?.name || "Catégorie"} • Budget: {m.budget} MAD • {m.applications_count || 0} candidatures
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <Badge color={m.status === "open" ? "blue" : m.status === "in_progress" ? "amber" : "green"}>
                        {m.status === 'open' ? 'Ouvert' : m.status === 'in_progress' ? 'En cours' : 'Complété'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card style={{ flex: 1, minWidth: '250px' }}>
              <SectionHeader title="Candidatures récentes"/>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textAlign: 'center', padding: '2rem' }}>
                Aucune candidature en attente de traitement.
              </div>
            </Card>
          </div>

        )}

      </div>
    </DashboardLayout>
  );
};