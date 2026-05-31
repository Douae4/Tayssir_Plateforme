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
  AlertCircle,
  Package,
  CheckCircle2,
  Zap,
  X,
  Globe,
  SlidersHorizontal,
  ChevronRight,
  BarChart2,
  Users,
  Handshake,
  Info,
  UserCheck,
  Star,
  FileText,
  Bell
} from 'lucide-react';
import { Linkedin, Github } from '../../components/ui/BrandIcons';
import { useLanguage } from '../../context/LanguageContext';
import { DashboardLayout } from './DashboardLayout';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Btn } from '../../components/ui/Btn';
import { Avatar } from '../../components/ui/Avatar';
import { ReviewModal } from '../../components/ui/ReviewModal';
import { normalizeUser } from '../../utils/media';
import { DisputeModal } from '../../components/ui/DisputeModal';

export const ClientDashboard = ({ onNavigate, user, setUser }) => {
  const { t } = useLanguage();
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [activeTab, setActiveTab] = useState('missions');
  const [postedMissions, setPostedMissions] = useState([]);
  const [loadingMissions, setLoadingMissions] = useState(false);
  const [selectedMission, setSelectedMission] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [actioningApplicantId, setActioningApplicantId] = useState(null);
  const [reviewContract, setReviewContract] = useState(null);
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
        const fresh = normalizeUser(res.user || res.data);
        setUser(fresh);
        localStorage.setItem('user', JSON.stringify(fresh));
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

  const fetchPostedMissions = async () => {
    if (!user) return;
    setLoadingMissions(true);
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
        setPostedMissions(res.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch posted missions:", err);
    } finally {
      setLoadingMissions(false);
    }
  };

  const fetchApplicants = async (missionId) => {
    setLoadingApplicants(true);
    setCompareList([]);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/missions/${missionId}/applications`, {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const res = await response.json();
        const apps = res.applications?.data ?? res.applications ?? [];
        setApplicants(Array.isArray(apps) ? apps : []);
      }
    } catch (err) {
      console.error("Failed to fetch applicants:", err);
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleProcessApplication = async (applicationId, action) => {
    if (action === 'accept') {
      const confirmHire = window.confirm("En recrutant cet étudiant, le montant proposé sera automatiquement bloqué de votre solde wallet et réservé en séquestre sécurisé. Confirmer le recrutement ?");
      if (!confirmHire) return;
    }
    setActioningApplicantId(applicationId);
    try {
      const token = localStorage.getItem('token');
      const endpoint = `http://localhost:8000/api/applications/${applicationId}/${action}`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        alert(action === 'accept' ? "Félicitations ! Recrutement réussi. Les fonds sont bloqués en séquestre et le contrat est activé." : "Candidature rejetée avec succès.");
        fetchContracts();
        fetchPostedMissions();
        syncProfile();
        if (selectedMission) {
          fetchApplicants(selectedMission.id);
        }
      } else {
        alert(data.message || "Une erreur est survenue.");
      }
    } catch (err) {
      alert("Erreur de connexion.");
    } finally {
      setActioningApplicantId(null);
    }
  };

  const handleToggleCompare = (applicant) => {
    if (compareList.some(item => item.id === applicant.id)) {
      setCompareList(compareList.filter(item => item.id !== applicant.id));
    } else {
      if (compareList.length >= 2) {
        alert("Vous ne pouvez comparer que 2 candidats à la fois.");
        return;
      }
      setCompareList([...compareList, applicant]);
    }
  };

  useEffect(() => {
    syncProfile();
    fetchContracts();
    fetchPostedMissions();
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

  const activeProjectsCount = contracts.filter(c => ['active', 'delivered', 'disputed'].includes(c.status)).length;
  const pendingValidationCount = contracts.filter(c => c.status === 'delivered').length;
  const walletBalance = user?.wallet?.balance || 0;
  const monthlyExpenditures = contracts.filter(c => c.status === 'completed').reduce((sum, c) => sum + parseFloat(c.amount || 0), 0);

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
      <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', maxWidth: '1400px', margin: '0 auto', flexWrap: 'wrap', width: '100%', paddingBottom: '4rem' }}>
        
        {/* Main Column */}
        <div style={{ flex: 1, minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>
              Bonjour, {user?.first_name || 'Partenaire'} !
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', margin: 0 }}>
              Gérez vos missions publiées, examinez vos candidats, comparez les profils et suivez vos contrats en cours.
            </p>
          </div>

          {/* Tab Switcher */}
          <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--color-border)', marginBottom: '0.5rem' }}>
            <div 
              onClick={() => setActiveTab('missions')}
              style={{ 
                padding: '1rem 0', 
                fontSize: '1rem', 
                fontWeight: activeTab === 'missions' ? 800 : 600, 
                color: activeTab === 'missions' ? '#2563eb' : 'var(--color-text-muted)', 
                borderBottom: activeTab === 'missions' ? '3px solid #2563eb' : '3px solid transparent', 
                cursor: 'pointer', 
                marginBottom: '-1px',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Briefcase size={16} />
              Mes Missions ({postedMissions.length})
            </div>
            <div 
              onClick={() => setActiveTab('contracts')}
              style={{ 
                padding: '1rem 0', 
                fontSize: '1rem', 
                fontWeight: activeTab === 'contracts' ? 800 : 600, 
                color: activeTab === 'contracts' ? '#2563eb' : 'var(--color-text-muted)', 
                borderBottom: activeTab === 'contracts' ? '3px solid #2563eb' : '3px solid transparent', 
                cursor: 'pointer', 
                marginBottom: '-1px',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Handshake size={16} />
              Contrats & Projets ({contracts.length})
            </div>
          </div>

          {/* TAB 1: Mes Missions */}
          {activeTab === 'missions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {postedMissions.length === 0 ? (
                <div style={{ 
                  backgroundColor: 'var(--color-surface)', 
                  borderRadius: 'var(--radius-lg)', 
                  border: '1px solid var(--color-border)', 
                  padding: '5rem 2rem', 
                  textAlign: 'center', 
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1.5rem'
                }}>
                  <Search size={48} style={{ color: 'var(--color-primary)' }} />
                  <div>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>Aucune mission publiée</h2>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', maxWidth: '450px', margin: '0 auto', lineHeight: 1.5 }}>
                      Vous n'avez pas encore publié d'offres de mission. Publiez un projet pour recevoir les candidatures de nos freelances étudiants.
                    </p>
                  </div>
                  <Btn variant="primary" onClick={() => onNavigate('post')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={16} />
                    <span>Poster une mission</span>
                  </Btn>
                </div>
              ) : (
                postedMissions.map((m) => (
                  <div key={m.id} style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>{m.title}</h3>
                        <p style={{ fontSize: '0.825rem', color: 'var(--color-text-muted)', margin: '0 0 0.75rem 0', lineHeight: 1.5 }}>{m.description}</p>
                        
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <Badge color="blue">{m.category?.name_fr || m.category?.name}</Badge>
                          <Badge color={m.status === 'open' ? 'green' : 'amber'}>
                            {m.status === 'open' ? 'Ouvert aux candidatures' : m.status === 'in_progress' ? 'Attribué (En cours)' : m.status}
                          </Badge>
                          <Badge color="grey">Limite: {m.deadline}</Badge>
                        </div>
                      </div>
                      
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#10b981' }}>{parseFloat(m.budget).toFixed(0)} DH</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>Budget initial</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Users size={14} />
                        {m.applications_count || 0} candidat(s) ont postulé
                      </div>
                      
                      {m.status === 'open' ? (
                        <Btn 
                          variant="primary" 
                          small
                          onClick={() => {
                            setSelectedMission(m);
                            fetchApplicants(m.id);
                          }}
                        >
                          Examiner les candidats
                        </Btn>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <CheckCircle size={14} style={{ color: '#10b981' }} />
                          Mission déjà attribuée
                        </span>
                      )}
                    </div>

                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 2: Mes Contrats */}
          {activeTab === 'contracts' && (
            <>
              {contracts.length === 0 ? (
                <div style={{ 
                  backgroundColor: 'var(--color-surface)', 
                  borderRadius: 'var(--radius-lg)', 
                  border: '1px solid var(--color-border)', 
                  padding: '5rem 2rem', 
                  textAlign: 'center', 
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1.5rem'
                }}>
                  <Briefcase size={48} style={{ color: 'var(--color-primary)' }} />
                  <div>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>Aucun contrat actif</h2>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', maxWidth: '450px', margin: '0 auto', lineHeight: 1.5 }}>
                      Vous n'avez pas de projets en cours d'exécution. Dès que vous validerez une candidature de freelance étudiant, le contrat apparaîtra ici.
                    </p>
                  </div>
                </div>
              ) : (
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
                        {pendingValidationCount} en validation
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
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Dépenses<br/>Total</span>
                        <DollarSign size={22} style={{ color: '#ef4444' }} />
                      </div>
                      <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)' }}>
                        {monthlyExpenditures.toLocaleString('fr-FR')} <span style={{ fontSize: '1.1rem' }}>MAD</span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Fonds libérés aux freelances</div>
                    </div>
                  </div>

                  {/* Spending Chart */}
                  <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--color-text-main)' }}>Aperçu des Dépenses</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', margin: 0 }}>Répartition budgétaire de vos contrats</p>
                      </div>
                      <BarChart2 size={20} style={{ color: 'var(--color-text-light)' }} />
                    </div>
                    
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
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                              {c.can_review && (
                                <button
                                  onClick={() => setReviewContract(c)}
                                  style={{ padding: '0.4rem 0.85rem', backgroundColor: '#f59e0b', color: 'white', border: 'none', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                                >
                                  <Star size={12} />
                                  Laisser un avis
                                </button>
                              )}
                              {['active', 'delivered'].includes(c.status) && (
                                <button
                                  onClick={() => setDisputeContract(c)}
                                  style={{ padding: '0.4rem 0.85rem', backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                                >
                                  <AlertCircle size={12} />
                                  Ouvrir une réclamation
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </>
          )}

        </div>

        {/* Right Sidebar */}
        <div style={{ width: '340px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: '280px' }}>
          
          <button className="hover-lift" onClick={() => onNavigate('post')} style={{ width: '100%', padding: '1.25rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: '1.125rem', fontWeight: 800, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}>
            <Plus size={18} />
            Poster un nouveau projet
          </button>

          {/* Recent Talents recruited */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <UserCheck size={16} style={{ color: 'var(--color-primary)' }} />
              Talents Récents
            </h3>
            {uniqueTalents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {uniqueTalents.map((t) => (
                  <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Avatar 
                        src={t.avatar} 
                        name={`${t.first_name} ${t.last_name}`} 
                        size={40} 
                      />
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                          {t.first_name} {t.last_name}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                          {t.city || 'Freelance'}
                        </div>
                      </div>
                    </div>
                    <button onClick={() => onNavigate('chat')} style={{ backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--color-text-main)' }}>
                      <MessageSquare size={16} />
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

          {/* Notifications */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bell size={16} style={{ color: 'var(--color-primary)' }} />
              Notifications
            </h3>
            
            {contracts.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {contracts.slice(0, 3).map((c, i) => {
                  const title = c.status === 'delivered' ? 'Livrable reçu' : c.status === 'completed' ? 'Projet terminé' : 'Contrat activé';
                  const details = `Projet: ${c.mission?.title || 'Mission'}`;
                  const icon = c.status === 'delivered' ? <Package size={16} /> : c.status === 'completed' ? <CheckCircle2 size={16} /> : <Zap size={16} />;
                  
                  return (
                    <div key={c.id} style={{ display: 'flex', gap: '1rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', flexShrink: 0 }}>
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

      {/* Candidates Drawer Panel */}
      {selectedMission && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end', animation: 'fade-in 0.2s' }}>
          <div style={{ width: '100%', maxWidth: '720px', backgroundColor: 'var(--color-surface)', height: '100%', padding: '2.5rem', boxSizing: 'border-box', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem', boxShadow: 'var(--shadow-xl)', borderLeft: '1px solid var(--color-border)', position: 'relative' }}>
            
            <button 
              onClick={() => { setSelectedMission(null); setApplicants([]); setCompareList([]); }}
              style={{ position: 'absolute', top: '20px', right: '20px', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)' }}
            >
              <X size={24} />
            </button>

            {/* Header */}
            <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.25rem', marginTop: '1rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <FileText size={12} />
                Candidatures reçues
              </div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>{selectedMission.title}</h2>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                Examinez, comparez les propositions et sélectionnez le meilleur profil étudiant.
              </div>
            </div>

            {/* Candidate Comparison Panel (Floating) */}
            {compareList.length > 0 && (
              <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1.5px dashed #2563eb', animation: 'slide-down 0.2s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 800, color: '#2563eb', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <BarChart2 size={15} />
                    Comparaison de Profils ({compareList.length}/2)
                  </span>
                  <button 
                    onClick={() => setCompareList([])}
                    style={{ background: 'none', border: 'none', color: '#2563eb', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Vider la liste
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {compareList.map(app => (
                    <div key={app.id} style={{ flex: 1, backgroundColor: 'var(--color-surface)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <Avatar src={app.student?.avatar} name={`${app.student?.first_name} ${app.student?.last_name}`} size={28} />
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {app.student?.first_name} {app.student?.last_name}
                        </div>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 900, marginBottom: '0.5rem' }}>
                        Tarif proposé: {parseFloat(app.proposed_price).toFixed(0)} DH
                        {app.estimated_days ? ` • Délai: ${app.estimated_days} j` : ''}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', height: '80px', overflowY: 'auto', borderTop: '1px solid var(--color-border)', paddingTop: '0.5rem', lineHeight: 1.3 }}>
                        <strong>Lettre:</strong> "{app.proposal}"
                      </div>
                    </div>
                  ))}
                  {compareList.length === 1 && (
                    <div style={{ flex: 1, border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: 'var(--color-text-light)', minHeight: '130px' }}>
                      Sélectionnez un 2ème candidat pour comparer
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Candidates Feed */}
            {loadingApplicants ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-light)' }}>Chargement des candidats...</div>
            ) : applicants.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-muted)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <Info size={24} style={{ color: 'var(--color-text-light)' }} />
                Aucune candidature reçue pour le moment sur cette offre de mission.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {applicants.map((app) => {
                  const s = app.student || {};
                  const isCompared = compareList.some(item => item.id === app.id);
                  const isActioning = actioningApplicantId === app.id;

                  return (
                    <div key={app.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
                      
                      {/* Top candidate header */}
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                        <Avatar 
                          src={s.avatar} 
                          name={`${s.first_name} ${s.last_name}`} 
                          size={52} 
                        />
                        <div style={{ flex: 1, minWidth: '180px' }}>
                          <h4 
                            onClick={() => {
                              setSelectedMission(null);
                              onNavigate('student-profile', s.id);
                            }}
                            style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.25rem 0', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                            className="hover-lift"
                          >
                            <span>{s.first_name} {s.last_name}</span>
                            <ChevronRight size={14} style={{ color: 'var(--color-primary)' }} />
                          </h4>
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                            {s.school_name || 'Établissement académique'} • {s.city || 'Maroc'}
                          </div>
                          
                          <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                            {s.linkedin_url && (
                              <a href={s.linkedin_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: '#0077b5', textDecoration: 'none', fontWeight: 700 }}>
                                <Linkedin size={12} /> LinkedIn
                              </a>
                            )}
                            {s.github_url && (
                              <a href={s.github_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--color-text-main)', textDecoration: 'none', fontWeight: 700 }}>
                                <Github size={12} /> GitHub
                              </a>
                            )}
                            {s.portfolio_url && (
                              <a href={s.portfolio_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: '#10b981', textDecoration: 'none', fontWeight: 700 }}>
                                <Globe size={12} /> Portfolio
                              </a>
                            )}
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#10b981' }}>
                            {parseFloat(app.proposed_price).toFixed(0)} DH
                          </div>
                          <div style={{ fontSize: '0.65rem', color: 'var(--color-text-light)' }}>Proposition tarifaire</div>
                        </div>
                      </div>

                      {/* Proposal cover letter */}
                      <div style={{ backgroundColor: 'var(--color-surface)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                        <strong>Message d'accompagnement :</strong><br/>
                        "{app.proposal}"
                      </div>

                      {/* Skills listed */}
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {s.skills && s.skills.slice(0, 4).map(skill => (
                          <span key={skill} style={{ fontSize: '0.68rem', padding: '0.2rem 0.5rem', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', color: 'var(--color-text-muted)' }}>
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                        
                        <button 
                          onClick={() => handleToggleCompare(app)}
                          style={{
                            backgroundColor: isCompared ? '#2563eb' : 'transparent',
                            color: isCompared ? 'white' : 'var(--color-text-muted)',
                            border: '1px solid var(--color-border)',
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-md)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <SlidersHorizontal size={12} />
                          <span>{isCompared ? 'Comparé' : 'Comparer'}</span>
                          {isCompared && <CheckCircle size={12} />}
                        </button>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            disabled={isActioning}
                            onClick={() => handleProcessApplication(app.id, 'reject')}
                            style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                          >
                            Rejeter
                          </button>
                          <button 
                            disabled={isActioning}
                            onClick={() => handleProcessApplication(app.id, 'accept')}
                            style={{ backgroundColor: '#10b981', color: 'white', border: 'none', padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 4px rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                          >
                            <UserCheck size={13} />
                            Recruter & Escrow
                          </button>
                        </div>

                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </div>
        </div>
      )}

      {reviewContract && (
        <ReviewModal
          contract={reviewContract}
          onClose={() => setReviewContract(null)}
          onSuccess={() => fetchContracts()}
        />
      )}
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