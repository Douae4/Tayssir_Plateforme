import React, { useState, useEffect } from 'react';
import { Star, Shield, Settings, GraduationCap, MessageSquare, Handshake } from 'lucide-react';
import { NotificationsView } from './NotificationsView';
import { ChatInterface } from './ChatInterface';

export const StudentProfile = ({ onNavigate, user, profileId = null, isOwnProfile = false, setActiveConversationId }) => {
  const [activeTab, setActiveTab] = useState('about'); // 'about' | 'notifications' | 'chat'
  const [profileUser, setProfileUser] = useState(user);
  const [loading, setLoading] = useState(true);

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
            {profileUser?.avatar ? (
              <img src={profileUser.avatar} alt="avatar" style={{ width: '110px', height: '110px', borderRadius: '50%', border: '4px solid var(--color-surface)', backgroundColor: 'var(--color-bg)', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '110px', height: '110px', borderRadius: '50%', border: '4px solid var(--color-surface)', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', fontSize: '2.5rem', fontWeight: 900 }}>
                {getInitials()}
              </div>
            )}

            <div style={{ flex: 1, minWidth: '250px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {getFullName()} 
                    <span style={{ 
                      backgroundColor: statusStyle.bg, 
                      color: statusStyle.color, 
                      border: statusStyle.border,
                      padding: '0.25rem 0.75rem', 
                      borderRadius: 'var(--radius-full)', 
                      fontSize: '0.75rem', 
                      fontWeight: 700, 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '4px' 
                    }}>
                      {statusStyle.text}
                    </span>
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
                { id: 'about', label: 'Mon Profil', icon: '👤' },
                { id: 'notifications', label: 'Mes Notifications', icon: '🔔' },
                { id: 'chat', label: 'Messagerie Directe', icon: '💬' }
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
                  <span>{tab.icon}</span> {tab.label}
                </button>
              ))}
            </div>
          )}

          {/* Tab Panel contents */}
          {activeTab === 'about' && (
            <>
              {/* Portfolio section */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Portfolio Récent</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
                  {portfolios.length === 0 ? (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                      Aucun projet ajouté dans le portfolio.
                    </div>
                  ) : (
                    portfolios.map((item) => (
                      <div key={item.id} className="hover-lift" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)', position: 'relative', cursor: 'pointer', height: '180px' }}>
                        {item.image ? (
                          <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', fontWeight: 800 }}>💻 {item.title}</div>
                        )}
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.75rem', background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)' }}>
                          <div style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem' }}>{item.title}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Reviews section */}
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Avis Clients ({profileUser?.reviews_count || 0})</h2>
                {profileUser?.reviews && profileUser.reviews.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {profileUser.reviews.map((rev) => (
                      <div key={rev.id} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem', lastChild: { borderBottom: 'none', paddingBottom: 0 } }}>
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
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-main)', lineHeight: 1.5, margin: '0 0 0.5rem 0' }}>"{rev.comment || 'Pas de commentaire.'}"</p>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{rev.created_at}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                    Aucun avis pour le moment.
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

                {profileUser?.cv_url && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>CV / Résumé :</span>
                    <a href={profileUser.cv_url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'underline' }}>
                      📄 Télécharger CV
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
