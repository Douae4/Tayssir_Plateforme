import React, { useState, useEffect } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { C } from '../../constants/theme';
import { Btn } from '../../components/ui/Btn';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

export const Settings = ({ onNavigate, user, setUser }) => {
  const [activeTab, setActiveTab] = useState('Général');
  
  // Profile Form States
  const [firstName, setFirstName] = useState(user?.first_name || "");
  const [lastName, setLastName] = useState(user?.last_name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [city, setCity] = useState(user?.city || "");
  
  // Client Specific Form States
  const [companyName, setCompanyName] = useState(user?.company_name || "");
  const [companyWebsite, setCompanyWebsite] = useState(user?.company_website || "");

  // Student Profile builder states
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [cvFile, setCvFile] = useState(null);

  // Portfolios
  const [portfolios, setPortfolios] = useState([]);
  const [portfolioTitle, setPortfolioTitle] = useState("");
  const [portfolioDesc, setPortfolioDesc] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [portfolioImage, setPortfolioImage] = useState(null);

  // Save states
  const [saving, setSaving] = useState(false);
  const [savingPort, setSavingPort] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const isStudent = user?.role === 'student';
  const isApprovedStudent = isStudent && user?.status === 'active';
  const isUnapprovedStudent = isStudent && user?.status !== 'active';

  // Sync user details on load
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
        
        // Sync states
        setFirstName(freshUser.first_name || "");
        setLastName(freshUser.last_name || "");
        setBio(freshUser.bio || "");
        setPhone(freshUser.phone || "");
        setCity(freshUser.city || "");
        setCompanyName(freshUser.company_name || "");
        setCompanyWebsite(freshUser.company_website || "");
        setSkills(freshUser.skills || []);
        setPortfolios(freshUser.portfolios || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    syncProfile();
  }, []);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  // General Settings save
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    
    if (isUnapprovedStudent) {
      setErrorMsg("Votre profil étudiant doit d'abord être validé par un administrateur.");
      return;
    }

    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('first_name', firstName);
      formData.append('last_name', lastName);
      formData.append('bio', bio);
      formData.append('phone', phone);
      formData.append('city', city);

      if (!isStudent) {
        formData.append('company_name', companyName);
        formData.append('company_website', companyWebsite);
      }

      if (avatarFile) {
        formData.append('avatar', avatarFile);
      }

      if (cvFile && isStudent) {
        formData.append('cv', cvFile);
      }

      if (isStudent && skills.length > 0) {
        skills.forEach((s, index) => {
          formData.append(`skills[${index}]`, s);
        });
      }

      const response = await fetch('http://localhost:8000/api/profile', {
        method: 'POST', // Laravel POST with file upload support
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        const res = await response.json();
        setUser(res.user);
        localStorage.setItem('user', JSON.stringify(res.user));
        setSuccessMsg("Profil enregistré avec succès !");
        setAvatarFile(null);
        setCvFile(null);
        syncProfile();
      } else {
        const data = await response.json();
        setErrorMsg(data.message || "Erreur de validation des champs.");
      }
    } catch (err) {
      setErrorMsg("Une erreur réseau est survenue lors de l'enregistrement.");
    } finally {
      setSaving(false);
    }
  };

  // Portfolio add
  const handleAddPortfolio = async (e) => {
    e.preventDefault();
    if (!portfolioTitle.trim()) return;
    setErrorMsg("");
    setSuccessMsg("");

    setSavingPort(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('title', portfolioTitle);
      formData.append('description', portfolioDesc);
      formData.append('project_url', portfolioUrl);
      if (portfolioImage) {
        formData.append('image', portfolioImage);
      }

      const response = await fetch('http://localhost:8000/api/portfolios', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        setPortfolioTitle("");
        setPortfolioDesc("");
        setPortfolioUrl("");
        setPortfolioImage(null);
        setSuccessMsg("Projet de portfolio ajouté avec succès !");
        syncProfile();
      } else {
        const data = await response.json();
        setErrorMsg(data.message || "Impossible d'ajouter le projet.");
      }
    } catch (err) {
      setErrorMsg("Erreur de connexion.");
    } finally {
      setSavingPort(false);
    }
  };

  // Portfolio delete
  const handleDeletePortfolio = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce projet ?")) return;
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/portfolios/${id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        setSuccessMsg("Projet supprimé.");
        syncProfile();
      } else {
        setErrorMsg("Échec de la suppression.");
      }
    } catch (err) {
      setErrorMsg("Erreur réseau.");
    }
  };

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
    <DashboardLayout activeMenu="settings" onNavigate={onNavigate} role={user?.role}>
      <div className="animate-fade-in" style={{ maxWidth: '950px', margin: '0 auto', paddingBottom: '4rem' }}>
        
        <h1 style={{ fontSize: '2rem', fontWeight: 900, margin: '0 0 0.5rem 0', color: 'var(--color-text-main)' }}>Paramètres du compte</h1>
        <p style={{ color: 'var(--color-text-muted)', margin: '0 0 2rem 0', fontSize: '0.875rem' }}>Gérez vos informations de profil, CV et portfolio.</p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--color-border)', marginBottom: '2rem' }}>
          {['Général', 'Notifications', 'Sécurité'].map(tab => (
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

        {/* Alerts */}
        {errorMsg && (
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
            ⚠️ {errorMsg}
          </div>
        )}
        {successMsg && (
          <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
            ✓ {successMsg}
          </div>
        )}

        {/* Tab content: General */}
        {activeTab === 'Général' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Blocker Alert for Unapproved Students */}
            {isUnapprovedStudent && (
              <div style={{ backgroundColor: 'var(--color-danger-bg)', borderLeft: '4px solid var(--color-danger)', padding: '1.25rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', color: 'var(--color-danger)', fontWeight: 600 }}>
                ⚠️ Votre compte étudiant doit être vérifié et validé par un administrateur pour configurer votre profil professionnel, vos compétences et votre portfolio.
              </div>
            )}

            {/* Profile Information Card */}
            <Card>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Informations personnelles</h2>
              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Prénom</label>
                    <input 
                      type="text" 
                      value={firstName} 
                      onChange={e => setFirstName(e.target.value)}
                      disabled={isUnapprovedStudent}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Nom de famille</label>
                    <input 
                      type="text" 
                      value={lastName} 
                      onChange={e => setLastName(e.target.value)}
                      disabled={isUnapprovedStudent}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Téléphone</label>
                    <input 
                      type="text" 
                      value={phone} 
                      onChange={e => setPhone(e.target.value)}
                      disabled={isUnapprovedStudent}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Ville / Localisation</label>
                    <input 
                      type="text" 
                      value={city} 
                      onChange={e => setCity(e.target.value)}
                      disabled={isUnapprovedStudent}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }}
                    />
                  </div>
                </div>

                {!isStudent && (
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Nom de l'entreprise</label>
                      <input 
                        type="text" 
                        value={companyName} 
                        onChange={e => setCompanyName(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Site internet de l'entreprise (Optionnel)</label>
                      <input 
                        type="text" 
                        value={companyWebsite} 
                        onChange={e => setCompanyWebsite(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Biographie / Présentation</label>
                  <textarea 
                    rows={4} 
                    value={bio} 
                    onChange={e => setBio(e.target.value)}
                    disabled={isUnapprovedStudent}
                    style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none', resize: 'vertical' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Photo de profil (Avatar)</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={e => setAvatarFile(e.target.files[0])}
                      disabled={isUnapprovedStudent}
                      style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}
                    />
                  </div>

                  {isStudent && (
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Curriculum Vitae (CV)</label>
                      <input 
                        type="file" 
                        accept=".pdf,.doc,.docx"
                        onChange={e => setCvFile(e.target.files[0])}
                        disabled={isUnapprovedStudent}
                        style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}
                      />
                    </div>
                  )}
                </div>

                {isStudent && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Compétences (Ajouter des tags)</label>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <input 
                        type="text" 
                        value={newSkill} 
                        onChange={e => setNewSkill(e.target.value)}
                        disabled={isUnapprovedStudent}
                        placeholder="Ex: React, Figma, Python..."
                        style={{ flex: 1, padding: '0.6rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }}
                      />
                      <button 
                        type="button" 
                        onClick={handleAddSkill} 
                        disabled={isUnapprovedStudent}
                        style={{ padding: '0.6rem 1.25rem', backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontWeight: 700 }}
                      >
                        Ajouter
                      </button>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {skills.map(s => (
                        <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.35rem 0.75rem', backgroundColor: 'var(--color-primary-light)', border: '1px solid rgba(14, 165, 233, 0.2)', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                          {s}
                          <button type="button" onClick={() => handleRemoveSkill(s)} disabled={isUnapprovedStudent} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 900 }}>×</button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <Btn 
                  variant="primary" 
                  type="submit" 
                  disabled={saving || isUnapprovedStudent}
                  style={{ alignSelf: 'flex-start', padding: '0.75rem 2rem' }}
                >
                  {saving ? "Enregistrement..." : "Enregistrer les modifications"}
                </Btn>
              </form>
            </Card>

            {/* Portfolio Section */}
            {isStudent && (
              <Card>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Portfolio & Réalisations</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Montrez vos projets et applications aux recruteurs.</p>

                {isUnapprovedStudent ? (
                  <div style={{ backgroundColor: 'var(--color-bg)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontWeight: 600 }}>
                    🔒 L'ajout et la modification de projets de portfolio sont désactivés jusqu'à ce que votre compte soit validé par l'administrateur.
                  </div>
                ) : (
                  /* Add Portfolio Form */
                  <form onSubmit={handleAddPortfolio} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--color-bg)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', marginBottom: '2rem' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--color-text-main)' }}>Ajouter un nouveau projet</div>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ flex: 1, minWidth: '200px' }}>
                        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Titre du projet</label>
                        <input 
                          type="text" 
                          value={portfolioTitle} 
                          onChange={e => setPortfolioTitle(e.target.value)}
                          placeholder="Ex: Refonte Site E-commerce"
                          style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }}
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: '200px' }}>
                        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>URL du projet (Optionnel)</label>
                        <input 
                          type="text" 
                          value={portfolioUrl} 
                          onChange={e => setPortfolioUrl(e.target.value)}
                          placeholder="Ex: https://monprojet.com"
                          style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Description du projet</label>
                      <textarea 
                        rows={2} 
                        value={portfolioDesc} 
                        onChange={e => setPortfolioDesc(e.target.value)}
                        placeholder="Décrivez brièvement la technologie utilisée et votre rôle dans le projet."
                        style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Image de couverture du projet</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => setPortfolioImage(e.target.files[0])}
                        style={{ fontSize: '0.8rem' }}
                      />
                    </div>

                    <Btn variant="primary" type="submit" disabled={savingPort} style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
                      {savingPort ? "Ajout en cours..." : "✓ Ajouter le projet"}
                    </Btn>
                  </form>
                )}

                {/* Display Current Portfolios */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
                  {portfolios.length === 0 ? (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                      Aucun projet ajouté pour le moment.
                    </div>
                  ) : (
                    portfolios.map(p => (
                      <div key={p.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', backgroundColor: 'var(--color-bg)' }}>
                        {p.image && (
                          <div style={{ height: '140px' }}>
                            <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                        )}
                        <div style={{ padding: '1rem' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>{p.title}</div>
                          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0 0 0.5rem 0', lineHeight: 1.4 }}>{p.description}</p>
                          {p.project_url && (
                            <a href={p.project_url} target="_blank" rel="noreferrer" style={{ fontSize: '0.75rem', color: 'var(--color-primary)', textDecoration: 'none', display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>🔗 Voir le projet</a>
                          )}
                          <Btn variant="danger" small onClick={() => handleDeletePortfolio(p.id)} style={{ width: '100%' }}>Supprimer</Btn>
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </Card>
            )}

          </div>
        )}

        {/* Tab content: Notifications */}
        {activeTab === 'Notifications' && (
          <Card>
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

            </div>
          </Card>
        )}

        {/* Tab content: Security */}
        {activeTab === 'Sécurité' && (
          <Card>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Sécurité & Mot de passe</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '400px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Mot de passe actuel</label>
                <input type="password" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Nouveau mot de passe</label>
                <input type="password" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Confirmer le nouveau mot de passe</label>
                <input type="password" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', outline: 'none' }} />
              </div>
              <Btn variant="primary" type="button" onClick={() => alert("Fonctionnalité en cours de déploiement.")} style={{ alignSelf: 'flex-start' }}>Mettre à jour le mot de passe</Btn>
            </form>
          </Card>
        )}

      </div>
    </DashboardLayout>
  );
};
