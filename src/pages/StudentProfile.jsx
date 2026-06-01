import React, { useState, useEffect } from 'react';
import { Star, Shield, Settings, GraduationCap, MessageSquare, Handshake, User, Bell, Code, FileText, Globe } from 'lucide-react';
import { Linkedin, Github, Gitlab, Behance, Dribbble } from '../components/ui/BrandIcons';
import { NotificationsView } from './NotificationsView';
import { ChatInterface } from './ChatInterface';
import { useLanguage } from '../context/LanguageContext';
import { Avatar } from '../components/ui/Avatar';
import { VerifiedBadge, VerificationStatusBadge } from '../components/ui/VerifiedBadge';
import { viewSecureFile } from '../utils/fileViewer';
import { resolveMediaUrl } from '../utils/media';



export const StudentProfile = ({ onNavigate, user, profileId = null, isOwnProfile = false, setActiveConversationId }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('about'); // 'about' | 'notifications' | 'chat'
  const [profileUser, setProfileUser] = useState(user);
  const [loading, setLoading] = useState(true);
  const [hoveredPort, setHoveredPort] = useState(null);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }
      const response = await fetch('http://localhost:8000/api/me', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const res = await response.json();
        setProfileUser(res.user || res.data);
      }
    } catch (err) {
      console.error("Failed to load profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchExternalProfile = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Accept': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const response = await fetch(`http://localhost:8000/api/freelancers/${id}`, {
        headers
      });
      if (response.ok) {
        const res = await response.json();
        setProfileUser(res.user || res.data);
      } else {
        console.error("Failed to load external freelancer profile");
      }
    } catch (err) {
      console.error("Failed to load external freelancer profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMessageUser = async (recipientId) => {
    if (!user) {
      alert("Veuillez vous connecter pour envoyer un message.");
      onNavigate('register');
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/conversations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ recipient_id: recipientId })
      });
      if (response.ok) {
        const res = await response.json();
        setActiveConversationId(res.conversation.id);
        onNavigate('chat');
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Impossible de démarrer la conversation.");
      }
    } catch (err) {
      alert("Erreur de connexion avec le serveur de messagerie.");
    }
  };

  const handleVerifyFromProfile = async (status) => {
    const verificationId = profileUser?.student_verification?.id;
    if (!verificationId) {
      alert("ID de vérification introuvable.");
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/admin/verifications/${verificationId}/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      
      if (response.ok) {
        alert(status === 'approved' ? "Étudiant approuvé avec succès." : "Demande rejetée.");
        if (profileId) {
          fetchExternalProfile(profileId);
        } else {
          fetchProfile();
        }
      } else {
        const errData = await response.json();
        alert(errData.message || "Échec de la mise à jour du statut.");
      }
    } catch (err) {
      alert("Erreur de connexion.");
    }
  };

  useEffect(() => {
    if (isOwnProfile) {
      fetchProfile();
    } else if (profileId) {
      fetchExternalProfile(profileId);
    } else {
      setProfileUser(user);
      setLoading(false);
    }
  }, [user, isOwnProfile, profileId]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', color: 'var(--color-text-muted)' }}>
        Chargement du profil...
      </div>
    );
  }

  const getFullName = () => {
    if (!profileUser) return 'Chargement...';
    return profileUser.first_name ? `${profileUser.first_name} ${profileUser.last_name}` : 'Utilisateur TAYSSIR';
  };

  const getInitials = () => {
    if (!profileUser) return 'US';
    return `${profileUser.first_name?.[0] || ''}${profileUser.last_name?.[0] || ''}`.toUpperCase();
  };

  // Verification status details
  const getVerificationStatusLabel = () => {
    const status = profileUser?.student_verification?.verification_status || profileUser?.status;
    if (status === 'approved' || status === 'active') {
      return { text: '✓ Étudiant Vérifié', bg: '#ecfdf5', color: '#10b981', border: '1px solid #a7f3d0' };
    }
    if (status === 'pending') {
      return { text: '⏳ Vérification en cours', bg: '#fffbeb', color: '#f59e0b', border: '1px solid #fde68a' };
    }
    return { text: '✗ Non vérifié', bg: '#f1f5f9', color: '#64748b', border: '1px solid #cbd5e1' };
  };

  const statusStyle = getVerificationStatusLabel();
  const skillNames = profileUser?.skills 
    ? (typeof profileUser.skills[0] === 'object' ? profileUser.skills.map(s => s.name) : profileUser.skills) 
    : [];

  const bioText = profileUser?.bio || "Aucune description fournie pour le moment.";
  const portfolios = profileUser?.portfolios || [];

  return (
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Cover Banner */}
      <div style={{ width: '100%', height: '260px', backgroundColor: 'var(--color-primary-light)', backgroundImage: 'url(https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15, 23, 42, 0.75), transparent)' }}></div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', gap: '2rem', position: 'relative', top: '-60px' }}>
        
        {/* Main Left Content Column */}
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Header Card */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)', display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <Avatar 
              src={profileUser?.avatar} 
              name={getFullName()} 
              size={110} 
              fontSize={32}
            />

            <div style={{ flex: 1, minWidth: '250px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {getFullName()} 
                    {profileUser?.role === 'student' && (
                      <>
                        {(profileUser?.student_verification?.verification_status === 'approved' || profileUser?.status === 'active')
                          ? <VerifiedBadge size="md" />
                          : <VerificationStatusBadge status={profileUser?.student_verification?.verification_status || 'pending'} />
                        }
                        {(() => {
                          const level = profileUser?.experience_level || 'beginner';
                          const map = {
                            beginner: { label: 'Junior', bg: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe' },
                            intermediate: { label: 'Confirmé', bg: '#f5f3ff', color: '#7c3aed', border: '1px solid #ddd6fe' },
                            expert: { label: 'Expert', bg: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0' },
                          };
                          const cfg = map[level] || map.beginner;
                          return (
                            <span style={{ display: 'inline-flex', alignItems: 'center', padding: '0.2rem 0.55rem', borderRadius: 'var(--radius-full)', backgroundColor: cfg.bg, color: cfg.color, border: cfg.border, fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                              {cfg.label}
                            </span>
                          );
                        })()}
                      </>
                    )}
                  </h1>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', margin: '0 0 1rem 0', fontWeight: 600 }}>
                    {profileUser?.role === 'student' 
                      ? `Développeur Étudiant • ${profileUser?.student_verification?.school_name || 'Établissement Universitaire'}`
                      : `Client Partenaire TAYSSIR ${profileUser?.company_name ? `• ${profileUser.company_name}` : ''}`
                    }
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px', fontSize: '1.15rem', fontWeight: 800, color: '#f59e0b' }}>
                    <Star size={16} style={{ fill: '#f59e0b', stroke: '#f59e0b' }} />
                    <span>{profileUser?.reviews_count > 0 ? (profileUser.rating ? parseFloat(profileUser.rating).toFixed(1) : '0.0') : 'Nouveau'}</span>
                    {profileUser?.reviews_count > 0 && (
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', fontWeight: 600 }}>({profileUser.reviews_count})</span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Membre depuis 2026</div>
                </div>
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-main)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                {bioText}
              </p>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {skillNames.length === 0 ? (
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>Aucune compétence listée.</span>
                ) : (
                  skillNames.map(skill => (
                    <span key={skill} style={{ padding: '0.35rem 0.85rem', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-main)' }}>
                      {skill}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Interactive Navigation Tabs for Own Profile */}
          {isOwnProfile && (
            <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0', border: '1px solid var(--color-border)', padding: '0 1.5rem', marginBottom: '-0.5rem' }}>
              {[
                { id: 'about', label: 'Mon Profil', icon: <User size={16} /> },
                { id: 'notifications', label: 'Mes Notifications', icon: <Bell size={16} /> },
                { id: 'chat', label: 'Messagerie Directe', icon: <MessageSquare size={16} /> }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '1rem 1.5rem',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: activeTab === tab.id ? '3px solid var(--color-primary)' : '3px solid transparent',
                    color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.15s'
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>
          )}

          {/* Tab Panel contents */}
          {activeTab === 'about' && (
            <>
              {(profileUser?.education?.length > 0) && (
                <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Formation & Éducation</h2>
                  {profileUser.education.map((e, i) => (
                    <div key={i} style={{ marginBottom: '0.75rem', paddingBottom: '0.75rem', borderBottom: i < profileUser.education.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                      <div style={{ fontWeight: 800 }}>{e.degree || 'Diplôme'}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{e.school}{e.years ? ` • ${e.years}` : ''}</div>
                    </div>
                  ))}
                </div>
              )}

              {(profileUser?.experiences?.length > 0) && (
                <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Expériences Professionnelles</h2>
                  {profileUser.experiences.map((e, i) => (
                    <div key={i} style={{ marginBottom: '1rem' }}>
                      <div style={{ fontWeight: 800 }}>{e.role} — {e.company}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>{e.duration}</div>
                      {e.description && <p style={{ fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>{e.description}</p>}
                    </div>
                  ))}
                </div>
              )}

              {(profileUser?.languages?.length > 0) && (
                <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Langues</h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {profileUser.languages.map((l, i) => (
                      <span key={i} style={{ padding: '0.35rem 0.85rem', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 600 }}>
                        {l.name} ({l.level === 'bilingual' ? 'Bilingue' : l.level === 'fluent' ? 'Courant' : l.level === 'intermediate' ? 'Intermédiaire' : 'Débutant'})
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(profileUser?.certifications?.length > 0) && (
                <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Certifications</h2>
                  {profileUser.certifications.map((c, i) => (
                    <div key={i} style={{ marginBottom: '0.5rem' }}>
                      <strong>{c.title}</strong> — {c.issuer}{c.year ? ` (${c.year})` : ''}
                    </div>
                  ))}
                </div>
              )}

              {(profileUser?.gitlab_url || profileUser?.behance_url || profileUser?.dribbble_url) && (
                <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Réseaux Professionnels</h2>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {profileUser.gitlab_url && <a href={profileUser.gitlab_url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none' }}><Gitlab size={16} /> GitLab</a>}
                    {profileUser.behance_url && <a href={profileUser.behance_url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none' }}><Behance size={16} /> Behance</a>}
                    {profileUser.dribbble_url && <a href={profileUser.dribbble_url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none' }}><Dribbble size={16} /> Dribbble</a>}
                  </div>
                </div>
              )}

              {/* Portfolio section */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Portfolio Récent</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
                  {portfolios.length === 0 ? (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                      Aucun projet ajouté dans le portfolio.
                    </div>
                  ) : (
                    portfolios.map((item) => {
                      const isHovered = hoveredPort === item.id;
                      return (
                        <div 
                          key={item.id} 
                          style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)', position: 'relative', cursor: 'pointer', height: '180px', transition: 'box-shadow 0.3s ease' }}
                          onMouseEnter={() => setHoveredPort(item.id)}
                          onMouseLeave={() => setHoveredPort(null)}
                        >
                          <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                            <img 
                              src={resolveMediaUrl(item.image) || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=60'} 
                              alt={item.title} 
                              onError={e => {
                                e.target.onerror = null;
                                e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=60';
                              }}
                              style={{ 
                                width: '100%', 
                                height: '100%', 
                                objectFit: 'cover', 
                                transform: isHovered ? 'scale(1.08)' : 'scale(1)', 
                                transition: 'transform 0.4s ease' 
                              }} 
                            />
                          </div>
                          <div style={{ 
                            position: 'absolute', 
                            bottom: 0, 
                            left: 0, 
                            right: 0, 
                            padding: '1rem', 
                            background: isHovered ? 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.1) 100%)' : 'linear-gradient(to top, rgba(15, 23, 42, 0.8) 0%, transparent 100%)', 
                            zIndex: 5,
                            transition: 'background 0.3s ease'
                          }}>
                            <div style={{ color: 'white', fontWeight: 800, fontSize: '0.85rem' }}>{item.title}</div>
                            {item.description && isHovered && (
                              <div style={{ color: '#cbd5e1', fontSize: '0.75rem', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.3 }}>
                                {item.description}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Reviews section */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Avis Clients ({profileUser?.reviews_count || 0})</h2>
                {profileUser?.rating_breakdown && (
                  <div style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                    {[
                      { key: 'quality', label: 'Qualité' },
                      { key: 'deadline', label: 'Délais' },
                      { key: 'communication', label: 'Communication' },
                      { key: 'professionalism', label: 'Professionnalisme' },
                    ].map(({ key, label }) => (
                      <div key={key}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>{label}</div>
                        <div style={{ height: '6px', backgroundColor: 'var(--color-bg)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${(profileUser.rating_breakdown[key] / 5) * 100}%`, backgroundColor: '#f59e0b' }} />
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 800, marginTop: '0.25rem' }}>{profileUser.rating_breakdown[key]}/5</div>
                      </div>
                    ))}
                  </div>
                )}
                {profileUser?.reviews && profileUser.reviews.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {profileUser.reviews.map((rev) => (
                      <div key={rev.id} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                            {rev.reviewer_name} {rev.reviewer_company ? `(${rev.reviewer_company})` : ''}
                          </div>
                          <div style={{ display: 'flex', gap: '2px' }}>
                            {[...Array(5)].map((_, idx) => (
                              <Star key={idx} size={12} style={{ fill: idx < rev.rating ? '#f59e0b' : 'var(--color-border)', stroke: idx < rev.rating ? '#f59e0b' : 'var(--color-border)' }} />
                            ))}
                          </div>
                        </div>
                        {(rev.quality_rating || rev.deadline_rating) && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                            {rev.quality_rating && <span>Qualité: {rev.quality_rating}/5</span>}
                            {rev.deadline_rating && <span>Délais: {rev.deadline_rating}/5</span>}
                            {rev.communication_rating && <span>Communication: {rev.communication_rating}/5</span>}
                            {rev.professionalism_rating && <span>Pro: {rev.professionalism_rating}/5</span>}
                          </div>
                        )}
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-main)', lineHeight: 1.5, margin: '0 0 0.5rem 0' }}>"{rev.comment || 'Pas de commentaire.'}"</p>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{rev.created_at}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                    {t('no_reviews_yet')}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'notifications' && (
            <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: '0 0 var(--radius-xl) var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Notifications Récentes</h3>
              <NotificationsView />
            </div>
          )}

          {activeTab === 'chat' && (
            <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: '0 0 var(--radius-xl) var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '600px' }}>
              <ChatInterface onNavigate={onNavigate} user={profileUser} activeConversationId={null} setActiveConversationId={null} />
            </div>
          )}

        </div>

        {/* Right Sticky Sidebar Column */}
        <div style={{ width: '360px', flexShrink: 0 }}>
          <div style={{ position: 'sticky', top: '20px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Admin Verification Card */}
            {user?.role === 'admin' && profileUser?.role === 'student' && (
              <div style={{ backgroundColor: '#1e293b', color: 'white', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid #334155', boxShadow: 'var(--shadow-lg)' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#38bdf8', borderBottom: '1px solid #334155', paddingBottom: '0.75rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield size={18} />
                  <span>Vérification Admin</span>
                </h3>
                
                {profileUser.student_verification ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '0.5rem' }}>
                      <span style={{ color: '#94a3b8', fontWeight: 600 }}>Statut :</span>
                      <span style={{ 
                        fontWeight: 800, 
                        color: profileUser.student_verification.verification_status === 'approved' ? '#34d399' : profileUser.student_verification.verification_status === 'pending' ? '#fbbf24' : '#f87171' 
                      }}>
                        {profileUser.student_verification.verification_status === 'approved' ? 'Approuvé' : profileUser.student_verification.verification_status === 'pending' ? 'En attente' : 'Rejeté'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '0.5rem' }}>
                      <span style={{ color: '#94a3b8', fontWeight: 600 }}>Établissement :</span>
                      <span style={{ fontWeight: 700, color: 'white', textAlign: 'right' }}>{profileUser.student_verification.school_name}</span>
                    </div>

                    <div>
                      <span style={{ color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Documents fournis :</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {profileUser.student_verification.student_card ? (
                          <button 
                            onClick={() => viewSecureFile(profileUser.student_verification.student_card)}
                            style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100%', padding: '0.6rem 0.75rem', backgroundColor: '#334155', border: '1px solid #475569', borderRadius: 'var(--radius-md)', color: '#38bdf8', fontWeight: 700, cursor: 'pointer', textAlign: 'left', fontSize: '0.8rem' }}
                          >
                            📎 Carte d'Étudiant
                          </button>
                        ) : (
                          <span style={{ color: '#64748b', fontSize: '0.8rem' }}>✗ Aucune carte d'étudiant</span>
                        )}

                        {profileUser.student_verification.diploma_file ? (
                          <button 
                            onClick={() => viewSecureFile(profileUser.student_verification.diploma_file)}
                            style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100%', padding: '0.6rem 0.75rem', backgroundColor: '#334155', border: '1px solid #475569', borderRadius: 'var(--radius-md)', color: '#38bdf8', fontWeight: 700, cursor: 'pointer', textAlign: 'left', fontSize: '0.8rem' }}
                          >
                            📎 Justificatif / Diplôme
                          </button>
                        ) : (
                          <span style={{ color: '#64748b', fontSize: '0.8rem' }}>✗ Aucun diplôme fourni</span>
                        )}
                      </div>
                    </div>

                    {profileUser.student_verification.verification_status === 'pending' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <button 
                          onClick={() => handleVerifyFromProfile('approved')}
                          style={{ width: '100%', padding: '0.75rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}
                        >
                          Approuver l'étudiant
                        </button>
                        <button 
                          onClick={() => handleVerifyFromProfile('rejected')}
                          style={{ width: '100%', padding: '0.75rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}
                        >
                          Rejeter la demande
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                    Aucune information de vérification soumise par cet étudiant.
                  </div>
                )}
              </div>
            )}

            {/* Account Details / Actions card */}
            <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-lg)' }}>
              
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text-main)', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
                {isOwnProfile ? 'Mes Informations' : 'Informations Freelance'}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
                
                {profileUser?.email && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>E-mail :</span>
                    <span style={{ color: 'var(--color-text-main)', fontWeight: 700 }}>{profileUser.email}</span>
                  </div>
                )}

                {profileUser?.date_of_birth && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Date de naissance :</span>
                    <span style={{ color: 'var(--color-text-main)', fontWeight: 700 }}>{profileUser.date_of_birth}</span>
                  </div>
                )}

                {profileUser?.city && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Ville :</span>
                    <span style={{ color: 'var(--color-text-main)', fontWeight: 700 }}>{profileUser.city}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Rôle TAYSSIR :</span>
                  <span style={{ color: 'var(--color-text-main)', fontWeight: 700, textTransform: 'capitalize' }}>
                    {profileUser?.role === 'student' ? 'Freelance Étudiant' : 'Client Entreprise'}
                  </span>
                </div>

                {profileUser?.linkedin_url && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Linkedin size={14} style={{ color: '#0077b5' }} /> LinkedIn :
                    </span>
                    <a href={profileUser.linkedin_url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>
                      Voir le profil
                    </a>
                  </div>
                )}

                {profileUser?.github_url && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Github size={14} style={{ color: 'var(--color-text-main)' }} /> GitHub :
                    </span>
                    <a href={profileUser.github_url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>
                      Voir GitHub
                    </a>
                  </div>
                )}

                {profileUser?.portfolio_url && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Globe size={14} style={{ color: '#10b981' }} /> Site Web :
                    </span>
                    <a href={profileUser.portfolio_url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>
                      Visiter
                    </a>
                  </div>
                )}

                {profileUser?.cv_url && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>CV / Résumé :</span>
                    <a href={profileUser.cv_url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <FileText size={14} />
                      Télécharger CV
                    </a>
                  </div>
                )}

                {isOwnProfile && profileUser?.wallet && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--color-primary-light)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(11, 165, 255, 0.15)', marginTop: '0.5rem' }}>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Solde Wallet :</span>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 900 }}>{profileUser.wallet.balance || '0.00'} MAD</span>
                  </div>
                )}

              </div>

              {!isOwnProfile && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
                  <button 
                    onClick={() => {
                      alert("Demande de recrutement envoyée. Vous allez être redirigé vers la messagerie.");
                      handleMessageUser(profileUser?.id);
                    }}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '0.85rem', backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 700, cursor: 'pointer' }}
                  >
                    <Handshake size={18} />
                    <span>Recruter ce Talent</span>
                  </button>
                  <button 
                    onClick={() => handleMessageUser(profileUser?.id)}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '0.85rem', backgroundColor: 'transparent', color: 'var(--color-text-main)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontWeight: 700, cursor: 'pointer' }}
                  >
                    <MessageSquare size={18} />
                    <span>Démarrer la Discussion</span>
                  </button>
                </div>
              )}

              {isOwnProfile && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
                  <button 
                    onClick={() => onNavigate('settings')}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '0.85rem', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontWeight: 700, cursor: 'pointer' }}
                  >
                    <Settings size={18} />
                    <span>Modifier mes paramètres</span>
                  </button>
                  {profileUser?.role === 'student' && profileUser?.status !== 'active' && (
                    <button 
                      onClick={() => onNavigate('verification')}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '0.85rem', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', border: '1px solid rgba(11, 165, 255, 0.2)', borderRadius: 'var(--radius-md)', fontWeight: 700, cursor: 'pointer' }}
                    >
                      <GraduationCap size={18} />
                      <span>Relancer la vérification</span>
                    </button>
                  )}
                </div>
              )}

            </div>

            {/* Escrow safety badge */}
            <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(11, 165, 255, 0.2)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <Shield size={24} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.25rem' }}>Paiement TAYSSIR Garanti</div>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-main)', margin: 0, lineHeight: 1.4 }}>
                  Les fonds du projet sont bloqués temporairement par TAYSSIR et ne sont libérés qu\'après livraison et validation du livrable par le client.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
