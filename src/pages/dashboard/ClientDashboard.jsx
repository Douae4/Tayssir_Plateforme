import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Clock, 
  Search, 
  Briefcase, 
  DollarSign, 
  Wallet, 
  Plus, 
  MessageSquare, 
  Bell, 
  AlertCircle 
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Btn } from '../../components/ui/Btn';

export const ClientDashboard = ({ onNavigate, user, setUser }) => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);

  const syncProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:8000/api/me', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const res = await response.json();
        setUser(res.user || res.data);
        localStorage.setItem('user', JSON.stringify(res.user || res.data));
      }
    } catch (err) {
      console.error("Failed to sync profile data:", err);
    }
  };

  const fetchContracts = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:8000/api/contracts', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const res = await response.json();
        setContracts(res.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch contracts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncProfile();
    fetchContracts();
  }, []);

  if (loading) {
    return (
      <DashboardLayout activeMenu="client-dashboard" onNavigate={onNavigate} role="client">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', color: 'var(--color-text-muted)' }}>
          Chargement du tableau de bord...
        </div>
      </DashboardLayout>
    );
  }

  // Dynamic calculations
  const activeProjectsCount = contracts.filter(c => ['active', 'delivered', 'disputed'].includes(c.status)).length;
  const pendingValidationCount = contracts.filter(c => c.status === 'delivered').length;
  const walletBalance = user?.wallet?.balance || 0;
  const monthlyExpenditures = contracts.filter(c => c.status === 'completed').reduce((sum, c) => sum + parseFloat(c.amount || 0), 0);

  const isNewClient = contracts.length === 0;

  // Extract unique talents recruited from contracts
  const uniqueTalents = [];
  const seenTalentIds = new Set();
  contracts.forEach(c => {
    if (c.student && !seenTalentIds.has(c.student.id)) {
      seenTalentIds.add(c.student.id);
      uniqueTalents.push(c.student);
    }
  });

  return (
    <DashboardLayout activeMenu="client-dashboard" onNavigate={onNavigate} role="client">
      <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', maxWidth: '1400px', margin: '0 auto', flexWrap: 'wrap', width: '100%' }}>
        
        {/* Main Column */}
        <div style={{ flex: 1, minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>
              Bonjour, {user?.first_name || 'Partenaire'} !
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', margin: 0 }}>
              Voici un résumé de vos projets et dépenses sur TAYSSIR.
            </p>
          </div>

          {isNewClient ? (
            /* Premium Empty State UI */
            <div style={{ 
              backgroundColor: 'var(--color-surface)', 
              borderRadius: 'var(--radius-lg)', 
              border: '1px solid var(--color-border)', 
              padding: '5rem 2rem', 
              textAlign: 'center', 
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
              width: '100%',
              boxSizing: 'border-box'
            }}>
              <span style={{ fontSize: '5rem', display: 'block', animation: 'float 3s ease-in-out infinite', marginBottom: '1rem' }}>🎓</span>
              <div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>
                  Welcome! You haven't started any projects yet.
                </h2>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
                  Bienvenue sur votre espace client. Trouvez des talents étudiants compétents et qualifiés pour vos missions de développement, design, rédaction, et plus encore.
                </p>
              </div>

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1.5rem' }}>
                <Btn variant="primary" onClick={() => onNavigate('post')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}>
                  <Plus size={16} />
                  <span>Poster un projet</span>
                </Btn>
                <Btn variant="secondary" onClick={() => onNavigate('freelancers')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}>
                  <Search size={16} />
                  <span>Rechercher des Talents</span>
                </Btn>
              </div>
            </div>
          ) : (
            /* Active Stats & Content */
            <>
              {/* Top Stats */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="hover-lift" style={{ flex: 1, minWidth: '180px', backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Projets<br/>Actifs</span>
                    <Briefcase size={22} style={{ color: '#2563eb' }} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)' }}>{activeProjectsCount}</div>
                  <div style={{ fontSize: '0.75rem', color: '#f59e0b', marginTop: '0.5rem', fontWeight: 600 }}>
                    {pendingValidationCount} en attente de validation
                  </div>
                </div>
                
                <div className="hover-lift" style={{ flex: 1, minWidth: '180px', backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Solde<br/>Wallet</span>
                    <Wallet size={22} style={{ color: '#10b981' }} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)' }}>
                    {walletBalance.toLocaleString('fr-FR')} <span style={{ fontSize: '1.1rem' }}>MAD</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '0.5rem', fontWeight: 600 }}>Sécurisé par TAYSSIR Escrow</div>
                </div>

                <div className="hover-lift" style={{ flex: 1, minWidth: '180px', backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Dépenses<br/>Mois</span>
                    <DollarSign size={22} style={{ color: '#ef4444' }} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)' }}>
                    {monthlyExpenditures.toLocaleString('fr-FR')} <span style={{ fontSize: '1.1rem' }}>MAD</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Fonds libérés aux freelances</div>
                </div>
              </div>

              {/* Spending Chart (Mock but formatted clean) */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--color-text-main)' }}>Aperçu des Dépenses</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', margin: 0 }}>Répartition budgétaire de vos contrats</p>
                  </div>
                </div>
                
                {/* Dynamic/Mock categories based on contracts */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '1rem' }}>
                  {[
                    { label: 'Développement Web & Mobile', percent: '65%', color: '#2563eb', amt: `${(monthlyExpenditures * 0.65).toFixed(0)} MAD` },
                    { label: 'Design Graphique & UI/UX', percent: '25%', color: '#f59e0b', amt: `${(monthlyExpenditures * 0.25).toFixed(0)} MAD` },
                    { label: 'Traduction & Rédaction', percent: '10%', color: '#10b981', amt: `${(monthlyExpenditures * 0.10).toFixed(0)} MAD` }
                  ].map(bar => (
                    <div key={bar.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
                        <span>{bar.label}</span>
                        <span>{bar.amt}</span>
                      </div>
                      <div style={{ height: '8px', backgroundColor: 'var(--color-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: bar.percent, backgroundColor: bar.color, borderRadius: '4px', transition: 'width 1s ease' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Projects List */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--color-text-main)' }}>Projets Actifs</h3>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {contracts.map((c) => {
                    const freelancerName = c.student ? `${c.student.first_name} ${c.student.last_name}` : "Non assigné";
                    const progress = c.status === 'completed' ? 100 : c.status === 'delivered' ? 100 : 50;
                    const statusLabel = 
                      c.status === 'completed' ? 'Complété' : 
                      c.status === 'delivered' ? 'Livrable reçu' : 
                      c.status === 'disputed' ? 'En litige' : 'En cours';

                    return (
                      <div key={c.id} className="hover-lift" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--color-bg)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div>
                            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>
                              {c.mission?.title || "Mission TAYSSIR"}
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                              Talent: <span style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>{freelancerName}</span>
                            </div>
                          </div>
                          <Badge color={c.status === 'completed' ? 'green' : c.status === 'delivered' ? 'amber' : c.status === 'disputed' ? 'red' : 'blue'}>
                            {statusLabel}
                          </Badge>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--color-surface)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${progress}%`, backgroundColor: c.status === 'completed' ? '#10b981' : '#2563eb' }}></div>
                          </div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', minWidth: '100px', textAlign: 'right' }}>
                            {parseFloat(c.amount).toFixed(2)} MAD
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

        </div>

        {/* Right Sidebar */}
        <div style={{ width: '340px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: '280px' }}>
          
          <button className="hover-lift" onClick={() => onNavigate('post')} style={{ width: '100%', padding: '1.25rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: '1.125rem', fontWeight: 800, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}>
            + Poster un nouveau projet
          </button>

          {/* Recent Talents recruited (only real recruited talents) */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Talents Récents</h3>
            {uniqueTalents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {uniqueTalents.map((t) => (
                  <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {t.avatar ? (
                        <img src={t.avatar} alt={t.first_name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                          {t.first_name ? t.first_name.slice(0, 2).toUpperCase() : 'US'}
                        </div>
                      )}
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                          {t.first_name} {t.last_name}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                          {t.city || 'Freelance'}
                        </div>
                      </div>
                    </div>
                    <button onClick={() => onNavigate('chat')} style={{ backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      💬
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', textAlign: 'center', padding: '1rem 0' }}>
                Aucun talent recruté pour le moment.
              </div>
            )}
          </div>

          {/* Notifications (No dummy ones) */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Notifications</h3>
            
            {contracts.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {contracts.slice(0, 3).map((c, i) => {
                  const title = c.status === 'delivered' ? 'Livrable reçu' : c.status === 'completed' ? 'Projet terminé' : 'Contrat activé';
                  const details = `Projet: ${c.mission?.title || 'Mission'}`;
                  const icon = c.status === 'delivered' ? '📦' : c.status === 'completed' ? '✅' : '⚡';
                  
                  return (
                    <div key={c.id} style={{ display: 'flex', gap: '1rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>
                        {icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', lineHeight: 1.3 }}>{title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>{details}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', textAlign: 'center', padding: '1rem 0' }}>
                Aucune notification pour le moment.
              </div>
            )}
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
