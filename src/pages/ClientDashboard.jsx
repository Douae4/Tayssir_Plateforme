import React, { useState, useEffect } from 'react';
import { C } from '../constants/theme';
import { Card } from '../components/ui/Card';
import { Btn } from '../components/ui/Btn';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { DashboardLayout } from './dashboard/DashboardLayout';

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
        // Since resource returns collection wrapped in data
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

  // Calculate dynamic stats
  const activeMissionsCount = missions.filter(m => m.status === 'in_progress').length;
  const openMissionsCount = missions.filter(m => m.status === 'open').length;
  const completedMissionsCount = missions.filter(m => m.status === 'completed').length;
  
  // Total applications received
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
            <Btn variant="gold" onClick={handlePostMissionDummy}>+ Publier une mission</Btn>
          </div>
        </div>

        {/* Dynamic Stats Cards */}
        <div style={{ display: "flex", gap: 14, flexWrap: 'wrap' }}>
          {[
            { icon: "📁", count: openMissionsCount + activeMissionsCount, label: "Missions publiées", color: C.navy },
            { icon: "👥", count: totalApplications, label: "Candidatures reçues", color: C.navy },
            { icon: "✅", count: completedMissionsCount, label: "Missions terminées", color: C.navy },
            { icon: "💳", count: `${user?.wallet?.balance || '0.00'} MAD`, label: "Solde Wallet", color: C.navy }
          ].map((item, idx) => (
            <Card key={idx} style={{ flex: 1, minWidth: '180px', textAlign: "center", padding: '1.25rem' }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{item.icon}</div>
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
          
          /* Empty State UI for Clients with no active missions */
          <Card style={{ padding: '3.5rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', border: '1px dashed var(--color-border)' }}>
            <div style={{ fontSize: '3.5rem' }}>💼</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text-main)', margin: 0 }}>
              Bienvenue sur votre espace Client TAYSSIR !
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', maxWidth: '550px', margin: 0, lineHeight: 1.6 }}>
              Vous n'avez pas encore publié de mission. Trouvez les meilleurs talents étudiants de grandes universités marocaines pour réaliser vos projets web, mobile, graphisme, ou rédactionnels.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Btn variant="primary" onClick={handlePostMissionDummy}>
                🚀 Publier votre première offre
              </Btn>
              <Btn variant="secondary" onClick={() => onNavigate('settings')}>
                ⚙️ Configurer votre profil d'entreprise
              </Btn>
            </div>
          </Card>

        ) : (
          
          /* Client Missions List when data is present */
          <div style={{ display: "flex", gap: 14, flexWrap: 'wrap' }}>
            <Card style={{ flex: 2, minWidth: '350px' }}>
              <SectionHeader title="Mes missions récentes" action={<Btn variant="ghost" small onClick={() => alert("Affichage de toutes les missions.")}>Voir tout</Btn>}/>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {missions.slice(0, 5).map((m, i) => (
                  <div key={m.id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < missions.length - 1 ? `1px solid var(--color-border)` : "none" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, color: 'var(--color-primary)', fontWeight: 'bold' }}>
                      💼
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
