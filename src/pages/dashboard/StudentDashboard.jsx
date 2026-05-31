import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, User, Search, Briefcase, DollarSign, Star, Link, Lightbulb, AlertCircle, Hourglass, XCircle, Rocket, GraduationCap } from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { C } from '../../constants/theme';
import { Btn } from '../../components/ui/Btn';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { useLanguage } from '../../context/LanguageContext';
import { DisputeModal } from '../../components/ui/DisputeModal';

export const StudentDashboard = ({ onNavigate, user, setUser }) => {
  const { t } = useLanguage();
  const [contracts, setContracts] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [disputeContract, setDisputeContract] = useState(null);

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
        const freshUser = res.user || res.data;
        setUser(freshUser);
        localStorage.setItem('user', JSON.stringify(freshUser));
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

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const response = await fetch('http://localhost:8000/api/my-applications', {
        headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const res = await response.json();
        setApplications(res.applications || []);
      }
    } catch (err) {
      console.error('Failed to fetch applications:', err);
    }
  };

  useEffect(() => {
    syncProfile();
    fetchContracts();
    fetchApplications();
  }, []);

  if (loading) {
    return (
      <DashboardLayout activeMenu="dashboard" onNavigate={onNavigate} role="student">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', color: 'var(--color-text-muted)' }}>
          Chargement du tableau de bord...
        </div>
      </DashboardLayout>
    );
  }

  const isApproved = user?.status === 'active';
  const isPending = user?.status === 'pending';
  const isRejected = user?.status === 'rejected';

  // Stats computation
  const activeOrders = contracts.filter(c => ['active', 'delivered', 'disputed'].includes(c.status)).length;
  const totalGains = contracts.filter(c => c.status === 'completed').reduce((sum, c) => sum + parseFloat(c.amount || 0), 0);
  const ratingStr = user?.rating ? String(user.rating) : '—';
  const newApplicationUpdates = applications.filter((a) => ['accepted', 'rejected'].includes(a.status)).length;

  const isNewStudent = contracts.length === 0;

  const statusBadge = (status) => {
    if (status === 'accepted') return { label: 'Acceptée', color: '#10b981', bg: '#d1fae5' };
    if (status === 'rejected') return { label: 'Rejetée', color: '#ef4444', bg: '#fee2e2' };
    return { label: 'En attente', color: '#d97706', bg: '#fef3c7' };
  };

  return (
    <DashboardLayout activeMenu="dashboard" onNavigate={onNavigate} role="student">
      <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', maxWidth: '1400px', margin: '0 auto', flexWrap: 'wrap' }}>
        
        {/* Main Column */}
        <div style={{ flex: 1, minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Verification Status Alert */}
          {isPending && (
            <div style={{ 
              backgroundColor: 'rgba(245, 158, 11, 0.1)', 
              borderLeft: '4px solid #f59e0b', 
              color: '#d97706', 
              padding: '1.25rem 1.5rem', 
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div>
                <Hourglass size={16} style={{ color: '#d97706', verticalAlign: 'middle', marginRight: '6px' }} />
                <strong>Vérification en cours :</strong> Vos justificatifs sont en cours d'examen par notre équipe de modération.
              </div>
              <button 
                onClick={() => onNavigate('verification')} 
                style={{ backgroundColor: '#f59e0b', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Détails
              </button>
            </div>
          )}

          {isRejected && (
            <div style={{ 
              backgroundColor: 'rgba(239, 68, 68, 0.1)', 
              borderLeft: '4px solid #ef4444', 
              color: '#dc2626', 
              padding: '1.25rem 1.5rem', 
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div>
                <XCircle size={16} style={{ color: '#dc2626', verticalAlign: 'middle', marginRight: '6px' }} />
                <strong>Vérification refusée :</strong> Vos justificatifs ont été rejetés. Veuillez soumettre à nouveau des documents valides.
              </div>
              <button 
                onClick={() => onNavigate('verification')} 
                style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Soumettre à nouveau
              </button>
            </div>
          )}

          {applications.length > 0 && (
            <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-text-main)', margin: 0 }}>Mes Candidatures</h3>
                {newApplicationUpdates > 0 && (
                  <span style={{ backgroundColor: '#2563eb', color: 'white', fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)' }}>
                    {applications.filter((a) => a.status !== 'pending').length} mise(s) à jour
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {applications.slice(0, 5).map((app) => {
                  const st = statusBadge(app.status);
                  return (
                    <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--color-text-main)' }}>{app.mission?.title || 'Mission'}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                          {app.proposed_price} MAD{app.estimated_days ? ` • ${app.estimated_days} jours` : ''} • {app.created_at}
                        </div>
                      </div>
                      <span style={{ backgroundColor: st.bg, color: st.color, padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 800 }}>
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <button onClick={() => onNavigate('marketplace')} style={{ marginTop: '1rem', background: 'none', border: 'none', color: '#2563eb', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}>
                Voir toutes les missions →
              </button>
            </div>
          )}

          {isApproved && (
            <div style={{ 
              backgroundColor: 'rgba(16, 185, 129, 0.1)', 
              borderLeft: '4px solid #10b981', 
              color: '#047857', 
              padding: '1.25rem 1.5rem', 
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              fontWeight: 600,
              boxShadow: 'var(--shadow-sm)'
            }}>
              <Rocket size={16} style={{ color: '#047857', verticalAlign: 'middle', marginRight: '6px' }} />
              <strong>Compte activé !</strong> Votre statut étudiant a été vérifié. Vous disposez de l'accès complet pour postuler et échanger.
            </div>
          )}

          {isNewStudent ? (
            /* Premium Empty State UI */
            <div style={{ 
              backgroundColor: 'var(--color-surface)', 
              borderRadius: 'var(--radius-lg)', 
              border: '1px solid var(--color-border)', 
              padding: '4rem 2rem', 
              textAlign: 'center', 
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem'
            }}>
              <GraduationCap size={64} style={{ color: 'var(--color-primary)', display: 'block', animation: 'float 3s ease-in-out infinite' }} />
              <div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>
                  {t('no_projects_student')}
                </h2>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
                  Bienvenue sur votre espace étudiant. Votre profil est prêt, mais vous n'avez pas encore postulé à des offres ou débuté de mission contractuelle.
                </p>
              </div>

              {/* Progress steps */}
              <div style={{ 
                display: 'flex', 
                gap: '1.5rem', 
                maxWidth: '600px', 
                width: '100%', 
                margin: '1.5rem 0', 
                textAlign: 'left', 
                flexDirection: 'column',
                backgroundColor: 'var(--color-bg)',
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)'
              }}>
                <div style={{ fontWeight: 800, fontSize: '0.875rem', color: 'var(--color-text-main)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Étapes de démarrage :</div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <CheckCircle size={16} style={{ color: '#10b981' }} />
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-text-main)' }}>Création du compte et validation email</span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  {isApproved ? <CheckCircle size={16} style={{ color: '#10b981' }} /> : <Clock size={16} style={{ color: '#f59e0b' }} />}
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-text-main)' }}>
                    Approbation du profil étudiant ({isApproved ? 'Validé' : 'Vérification en cours'})
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid var(--color-text-light)', boxSizing: 'border-box', flexShrink: 0 }}></div>
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Ajouter des compétences et un CV sur votre profil</span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid var(--color-text-light)', boxSizing: 'border-box', flexShrink: 0 }}></div>
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Décrocher votre première mission rémunérée</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Btn variant="primary" onClick={() => onNavigate('profile')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={16} />
                  <span>Compléter mon Profil</span>
                </Btn>
                <Btn variant="secondary" onClick={() => onNavigate('marketplace')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Search size={16} />
                  <span>Parcourir les Missions</span>
                </Btn>
              </div>
            </div>
          ) : (
            /* Active Stats & Content */
            <>
              {/* Top Stats */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Commandes<br/>actives</span>
                    <Briefcase size={22} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)' }}>{activeOrders}</div>
                </div>
                
                <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>MAD<br/>Total gains</span>
                    <DollarSign size={22} style={{ color: '#10b981' }} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
                    {totalGains.toLocaleString('fr-FR')}
                  </div>
                </div>

                <div className="hover-lift" style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Note<br/>moyenne</span>
                    <Star size={22} style={{ color: '#f59e0b', fill: '#f59e0b' }} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
                    {ratingStr}
                  </div>
                </div>
              </div>

              {/* Earnings Chart (Mock/Interactive) */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--color-text-main)' }}>Aperçu des gains</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', margin: 0 }}>Vos revenus cumulés en MAD</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '220px', paddingBottom: '2rem', position: 'relative' }}>
                  {[
                    { label: 'Jan', height: '30%' },
                    { label: 'Fév', height: '45%' },
                    { label: 'Mar', height: '40%' },
                    { label: 'Avr', height: '55%' },
                    { label: 'Mai', height: '45%' },
                    { label: 'Jun', height: '90%', active: true }
                  ].map(bar => (
                    <div key={bar.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', zIndex: 1, width: '12%' }}>
                      <div style={{ 
                        width: '100%', 
                        height: bar.height, 
                        backgroundColor: bar.active ? '#2563eb' : '#e2e8f0', 
                        borderRadius: 'var(--radius-md)',
                        transition: 'height 1s ease-out'
                      }}></div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', marginTop: '1rem', position: 'absolute', bottom: 0 }}>{bar.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Contracts Table */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Missions & Contrats</h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--color-border)', textAlign: 'left' }}>
                        <th style={{ padding: '10px', color: 'var(--color-text-muted)' }}>Projet</th>
                        <th style={{ padding: '10px', color: 'var(--color-text-muted)' }}>Client</th>
                        <th style={{ padding: '10px', color: 'var(--color-text-muted)' }}>Montant</th>
                        <th style={{ padding: '10px', color: 'var(--color-text-muted)' }}>Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contracts.map(c => (
                        <tr key={c.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                          <td style={{ padding: '12px 10px', fontWeight: 700, color: 'var(--color-text-main)' }}>{c.mission?.title || "Mission"}</td>
                          <td style={{ padding: '12px 10px', color: 'var(--color-text-muted)' }}>{c.client?.first_name} {c.client?.last_name}</td>
                          <td style={{ padding: '12px 10px', fontWeight: 800, color: 'var(--color-primary)' }}>{c.amount} DH</td>
                          <td style={{ padding: '12px 10px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'flex-start' }}>
                              <Badge color={c.status === 'completed' ? 'green' : c.status === 'active' ? 'blue' : 'amber'}>
                                {c.status === 'completed' ? 'Complété' : c.status === 'active' ? 'En cours' : c.status}
                              </Badge>
                              {['active', 'delivered'].includes(c.status) && (
                                <button
                                  onClick={() => setDisputeContract(c)}
                                  style={{ padding: '0.2rem 0.5rem', backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', borderRadius: 'var(--radius-sm)', fontSize: '0.65rem', fontWeight: 700, cursor: 'pointer' }}
                                >
                                  Réclamation
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Right Sidebar */}
        <div style={{ width: '320px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Status Card */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--color-primary)', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 800 }}>
                {user?.first_name?.[0] || 'U'}
              </div>
              <div style={{ 
                backgroundColor: isApproved ? '#d1fae5' : isPending ? '#fef3c7' : '#fee2e2', 
                color: isApproved ? '#10b981' : isPending ? '#d97706' : '#ef4444', 
                padding: '0.25rem 0.75rem', 
                borderRadius: 'var(--radius-full)', 
                fontSize: '0.75rem', 
                fontWeight: 700, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.25rem' 
              }}>
                {isApproved ? (
                  <>
                    <CheckCircle size={12} />
                    <span>Étudiant Vérifié</span>
                  </>
                ) : isPending ? (
                  <>
                    <Clock size={12} />
                    <span>En attente</span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={12} />
                    <span>Non vérifié</span>
                  </>
                )}
              </div>
            </div>
            
            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Link size={14} style={{ color: 'var(--color-text-muted)' }} />
              <span style={{ color: '#2563eb' }}>tayssir.ma/{user?.first_name?.toLowerCase()}-{user?.last_name?.[0]?.toLowerCase() || 'u'}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>{contracts.length}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Missions</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>100%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Taux</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>0</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Litiges</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', flex: 1, boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Activité récente</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {isNewStudent ? (
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textAlign: 'center', padding: '1rem 0' }}>
                  Aucune activité récente.
                </div>
              ) : (
                contracts.slice(0, 3).map((c, i) => (
                  <div key={c.id} style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
                    {i !== 2 && <div style={{ position: 'absolute', top: '24px', bottom: '-1.5rem', left: '7px', width: '2px', backgroundColor: 'var(--color-border)' }}></div>}
                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, border: '2px solid var(--color-surface)', marginTop: '2px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: c.status === 'completed' ? '#10b981' : '#2563eb' }}></div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', lineHeight: 1.4 }}>
                        {c.status === 'completed' ? `Mission complétée — ${c.mission?.title}` : `Contrat actif — ${c.mission?.title}`}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>{c.amount} MAD</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Tip Card */}
          <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(14, 165, 233, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Lightbulb size={18} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--color-primary)' }}>Conseil Pro</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-main)', margin: 0, lineHeight: 1.5 }}>
              Ajoutez des photos de portfolio pour augmenter votre taux de conversion de 40%.
            </p>
          </div>

        </div>

      </div>
      {disputeContract && (
        <DisputeModal
          contract={disputeContract}
          onClose={() => setDisputeContract(null)}
          onSuccess={() => fetchContracts()}
        />
      )}
    </DashboardLayout>
  );
};
