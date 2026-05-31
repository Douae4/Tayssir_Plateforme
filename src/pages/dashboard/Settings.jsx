import React, { useState, useEffect } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { C } from '../../constants/theme';
import { Btn } from '../../components/ui/Btn';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Globe } from 'lucide-react';
import { Linkedin, Github, Gitlab, Behance, Dribbble } from '../../components/ui/BrandIcons';
import { normalizeUser } from '../../utils/media';

const BACKEND_URL = 'http://localhost:8000';

const normalizeImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  // Relative path like /storage/portfolios/xxx.png
  return `${BACKEND_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};

export const Settings = ({ onNavigate, user, setUser }) => {
  const [activeTab, setActiveTab] = useState('Général');
  
  // Profile Form States
  const [firstName, setFirstName] = useState(user?.first_name || "");
  const [lastName, setLastName] = useState(user?.last_name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [city, setCity] = useState(user?.city || "");
  const [linkedinUrl, setLinkedinUrl] = useState(user?.linkedin_url || "");
  const [githubUrl, setGithubUrl] = useState(user?.github_url || "");
  const [portfolioUrl, setPortfolioUrl] = useState(user?.portfolio_url || "");
  const [gitlabUrl, setGitlabUrl] = useState(user?.gitlab_url || "");
  const [behanceUrl, setBehanceUrl] = useState(user?.behance_url || "");
  const [dribbbleUrl, setDribbbleUrl] = useState(user?.dribbble_url || "");
  const [education, setEducation] = useState(user?.education || []);
  const [experiences, setExperiences] = useState(user?.experiences || []);
  const [languages, setLanguages] = useState(user?.languages || []);
  const [certifications, setCertifications] = useState(user?.certifications || []);
  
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
  const [portfolioProjectUrl, setPortfolioProjectUrl] = useState("");
  const [portfolioImage, setPortfolioImage] = useState(null);

  // Save states
  const [saving, setSaving] = useState(false);
  const [savingPort, setSavingPort] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const isStudent = user?.role === 'student';
  const isApprovedStudent = isStudent && user?.status === 'active';
  const isUnapprovedStudent = false; // Bypassed to allow profile completion while pending approval
  const isPendingStudent = isStudent && user?.status === 'pending';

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
        const freshUser = normalizeUser(res.user || res.data);
        setUser(freshUser);
        localStorage.setItem('user', JSON.stringify(freshUser));
        
        // Sync states
        setFirstName(freshUser.first_name || "");
        setLastName(freshUser.last_name || "");
        setBio(freshUser.bio || "");
        setPhone(freshUser.phone || "");
        setCity(freshUser.city || "");
        setLinkedinUrl(freshUser.linkedin_url || "");
        setGithubUrl(freshUser.github_url || "");
        setPortfolioUrl(freshUser.portfolio_url || "");
        setGitlabUrl(freshUser.gitlab_url || "");
        setBehanceUrl(freshUser.behance_url || "");
        setDribbbleUrl(freshUser.dribbble_url || "");
        setEducation(freshUser.education || []);
        setExperiences(freshUser.experiences || []);
        setLanguages(freshUser.languages || []);
        setCertifications(freshUser.certifications || []);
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
      formData.append('linkedin_url', linkedinUrl);
      formData.append('github_url', githubUrl);
      formData.append('portfolio_url', portfolioUrl);

      if (isStudent) {
        formData.append('gitlab_url', gitlabUrl);
        formData.append('behance_url', behanceUrl);
        formData.append('dribbble_url', dribbbleUrl);
        formData.append('education', JSON.stringify(education));
        formData.append('experiences', JSON.stringify(experiences));
        formData.append('languages', JSON.stringify(languages));
        formData.append('certifications', JSON.stringify(certifications));
      }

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
        const updated = normalizeUser(res.user);
        setUser(updated);
        localStorage.setItem('user', JSON.stringify(updated));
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
      formData.append('project_url', portfolioProjectUrl);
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
        setPortfolioProjectUrl("");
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
            
            {/* Informational Alert for Pending Students */}
            {isPendingStudent && (
              <div style={{ backgroundColor: 'rgba(14, 165, 233, 0.1)', borderLeft: '4px solid #0ea5e9', padding: '1.25rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', color: '#0369a1', fontWeight: 600 }}>
                ℹ️ <strong>Profil en cours de modération :</strong> Complétez vos informations de profil, biographie, photo, compétences et portfolio afin que les administrateurs puissent examiner et valider votre compte rapidement.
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

                {user?.role === 'client' && (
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

                {isStudent && (
                  <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column', padding: '1rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', margin: '0.5rem 0' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>Liens professionnels</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                          <Linkedin size={16} style={{ color: '#0077b5' }} /> LinkedIn URL
                        </label>
                        <input 
                          type="url" 
                          value={linkedinUrl} 
                          onChange={e => setLinkedinUrl(e.target.value)}
                          placeholder="https://linkedin.com/in/nom"
                          style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                          <Github size={16} style={{ color: 'var(--color-text-main)' }} /> GitHub URL
                        </label>
                        <input 
                          type="url" 
                          value={githubUrl} 
                          onChange={e => setGithubUrl(e.target.value)}
                          placeholder="https://github.com/nom"
                          style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                          <Globe size={16} style={{ color: '#10b981' }} /> Portfolio / Site Web
                        </label>
                        <input 
                          type="url" 
                          value={portfolioUrl} 
                          onChange={e => setPortfolioUrl(e.target.value)}
                          placeholder="https://mon-portfolio.com"
                          style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                          <Gitlab size={16} /> GitLab URL
                        </label>
                        <input type="url" value={gitlabUrl} onChange={e => setGitlabUrl(e.target.value)} placeholder="https://gitlab.com/nom" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }} />
                      </div>
                      <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                          <Behance size={16} /> Behance URL
                        </label>
                        <input type="url" value={behanceUrl} onChange={e => setBehanceUrl(e.target.value)} placeholder="https://behance.net/nom" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }} />
                      </div>
                      <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                          <Dribbble size={16} /> Dribbble URL
                        </label>
                        <input type="url" value={dribbbleUrl} onChange={e => setDribbbleUrl(e.target.value)} placeholder="https://dribbble.com/nom" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none' }} />
                      </div>
                    </div>
                  </div>
                )}

                {isStudent && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '1rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                    <div>
                      <div style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Formations</div>
                      {education.map((item, i) => (
                        <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px auto', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <input placeholder="École" value={item.school || ''} onChange={e => { const n = [...education]; n[i] = { ...n[i], school: e.target.value }; setEducation(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                          <input placeholder="Diplôme" value={item.degree || ''} onChange={e => { const n = [...education]; n[i] = { ...n[i], degree: e.target.value }; setEducation(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                          <input placeholder="Années" value={item.years || ''} onChange={e => { const n = [...education]; n[i] = { ...n[i], years: e.target.value }; setEducation(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                          <button type="button" onClick={() => setEducation(education.filter((_, j) => j !== i))} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>×</button>
                        </div>
                      ))}
                      <Btn variant="secondary" type="button" onClick={() => setEducation([...education, { school: '', degree: '', years: '' }])}>+ Ajouter formation</Btn>
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Expériences</div>
                      {experiences.map((item, i) => (
                        <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.75rem', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px auto', gap: '0.5rem' }}>
                            <input placeholder="Poste" value={item.role || ''} onChange={e => { const n = [...experiences]; n[i] = { ...n[i], role: e.target.value }; setExperiences(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                            <input placeholder="Entreprise" value={item.company || ''} onChange={e => { const n = [...experiences]; n[i] = { ...n[i], company: e.target.value }; setExperiences(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                            <input placeholder="Durée" value={item.duration || ''} onChange={e => { const n = [...experiences]; n[i] = { ...n[i], duration: e.target.value }; setExperiences(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                            <button type="button" onClick={() => setExperiences(experiences.filter((_, j) => j !== i))} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>×</button>
                          </div>
                          <textarea placeholder="Description" value={item.description || ''} onChange={e => { const n = [...experiences]; n[i] = { ...n[i], description: e.target.value }; setExperiences(n); }} rows={2} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', resize: 'vertical' }} />
                        </div>
                      ))}
                      <Btn variant="secondary" type="button" onClick={() => setExperiences([...experiences, { role: '', company: '', duration: '', description: '' }])}>+ Ajouter expérience</Btn>
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Langues</div>
                      {languages.map((item, i) => (
                        <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <input placeholder="Langue" value={item.name || ''} onChange={e => { const n = [...languages]; n[i] = { ...n[i], name: e.target.value }; setLanguages(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                          <select value={item.level || 'intermediate'} onChange={e => { const n = [...languages]; n[i] = { ...n[i], level: e.target.value }; setLanguages(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                            <option value="beginner">Débutant</option>
                            <option value="intermediate">Intermédiaire</option>
                            <option value="fluent">Courant</option>
                            <option value="bilingual">Bilingue</option>
                          </select>
                          <button type="button" onClick={() => setLanguages(languages.filter((_, j) => j !== i))} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>×</button>
                        </div>
                      ))}
                      <Btn variant="secondary" type="button" onClick={() => setLanguages([...languages, { name: '', level: 'intermediate' }])}>+ Ajouter langue</Btn>
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Certifications</div>
                      {certifications.map((item, i) => (
                        <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 80px auto', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <input placeholder="Titre" value={item.title || ''} onChange={e => { const n = [...certifications]; n[i] = { ...n[i], title: e.target.value }; setCertifications(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                          <input placeholder="Organisme" value={item.issuer || ''} onChange={e => { const n = [...certifications]; n[i] = { ...n[i], issuer: e.target.value }; setCertifications(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                          <input placeholder="Année" value={item.year || ''} onChange={e => { const n = [...certifications]; n[i] = { ...n[i], year: e.target.value }; setCertifications(n); }} style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }} />
                          <button type="button" onClick={() => setCertifications(certifications.filter((_, j) => j !== i))} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>×</button>
                        </div>
                      ))}
                      <Btn variant="secondary" type="button" onClick={() => setCertifications([...certifications, { title: '', issuer: '', year: '' }])}>+ Ajouter certification</Btn>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', backgroundColor: 'var(--color-surface)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                  <div style={{ position: 'relative', width: '70px', height: '70px', flexShrink: 0 }}>
                    <Avatar 
                      src={avatarFile ? URL.createObjectURL(avatarFile) : user?.avatar} 
                      name={`${firstName || ''} ${lastName || ''}`} 
                      size={70} 
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Photo de profil (Avatar)</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={e => setAvatarFile(e.target.files[0])}
                      disabled={isUnapprovedStudent}
                      style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}
                    />
                    <p style={{ fontSize: '0.7rem', color: 'var(--color-text-light)', marginTop: '0.25rem', margin: 0 }}>Format JPEG, PNG ou JPG. Max 2 Mo.</p>
                  </div>

                  {isStudent && (
                    <div style={{ flex: 1, minWidth: '200px', paddingLeft: '1rem', borderLeft: '1px solid var(--color-border)' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Curriculum Vitae (CV)</label>
                      <input 
                        type="file" 
                        accept=".pdf,.doc,.docx"
                        onChange={e => setCvFile(e.target.files[0])}
                        disabled={isUnapprovedStudent}
                        style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}
                      />
                      {user?.cv_url && (
                        <a href={user.cv_url} target="_blank" rel="noreferrer" style={{ fontSize: '0.7rem', color: 'var(--color-primary)', textDecoration: 'underline', fontWeight: 600 }}>
                          📄 Voir mon CV actuel
                        </a>
                      )}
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
                          value={portfolioProjectUrl} 
                          onChange={e => setPortfolioProjectUrl(e.target.value)}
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
                        <div style={{ height: '140px', backgroundColor: 'var(--color-surface)' }}>
                          <img 
                            src={normalizeImageUrl(p.image) || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=60'} 
                            alt={p.title} 
                            onError={e => {
                              e.target.onerror = null; 
                              e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=60';
                            }} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          />
                        </div>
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
