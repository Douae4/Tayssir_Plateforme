import React, { useState, useEffect } from 'react';
import { Search, Star, MapPin, GraduationCap, Briefcase, MessageSquare, ArrowRight, Shield, Award } from 'lucide-react';
import { Btn } from '../components/ui/Btn';
import { Avatar } from '../components/ui/Avatar';
import { SearchableSingleSelect, SearchableMultiSelect } from '../components/ui/SearchableDropdown';
import { FreelancerCardSkeleton } from '../components/ui/Skeleton';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { resolveMediaUrl } from '../utils/media';

const API = 'http://localhost:8000/api';
const MOROCCAN_CITIES = ['Casablanca', 'Rabat', 'Tanger', 'Marrakech', 'Fès', 'Tétouan', 'Agadir', 'Oujda', 'Meknès', 'Kenitra', 'El Jadida', 'Mohammedia', 'Ben Guerir'];
const MOROCCAN_UNIVERSITIES = ['ENSA', 'FST', 'EST', 'OFPPT', 'EMI', 'ENSIAS', 'UM6P', 'UIR', 'ENCG', 'EMSI', 'INSEA', 'EHTP'];
const CATEGORIES = ['Développement Web & Mobile', 'Design & Graphisme', 'Rédaction & Traduction', 'Marketing Digital', 'Audiovisuel & Animation'];

const CATEGORY_SKILLS = {
  'Développement Web & Mobile': ['Laravel', 'React.js', 'Vue.js', 'Node.js', 'TypeScript', 'PHP', 'WordPress'],
  'Design & Graphisme': ['UI/UX Design', 'Photoshop', 'Illustrator', 'Figma', 'Branding'],
  'Rédaction & Traduction': ['Copywriting', 'SEO', 'Traduction'],
  'Marketing Digital': ['SEO', 'Social Media', 'Google Ads', 'Analytics'],
  'Audiovisuel & Animation': ['Motion Design', 'Montage Vidéo'],
};

const getSkillNames = (f) => {
  if (!f.skills?.length) return [];
  return typeof f.skills[0] === 'object' ? f.skills.map((s) => s.name) : f.skills;
};

const getLevelLabel = (completed = 0) => {
  if (completed >= 15) return { label: 'Expert', className: 'badge-level' };
  if (completed >= 5) return { label: 'Confirmé', className: 'badge-level' };
  return { label: 'Junior', className: 'badge-level' };
};

const getProfessionalTitle = (f, skills) => {
  if (skills[0]) return skills[0];
  if (f.bio) return f.bio.split('.')[0].slice(0, 48);
  return 'Freelance Étudiant';
};

export const BrowseFreelancers = ({ onNavigate, user, setActiveConversationId }) => {
  const { locale, t } = useLanguage();
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('Toutes');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSchools, setSelectedSchools] = useState([]);
  const [selected, setSelected] = useState(null);
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredPort, setHoveredPort] = useState(null);

  useEffect(() => {
    const fetchFreelancers = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { Accept: 'application/json' };
        if (token) headers.Authorization = `Bearer ${token}`;
        const response = await fetch(`${API}/freelancers`, { headers });
        if (response.ok) {
          const res = await response.json();
          setFreelancers(res.data || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFreelancers();
  }, []);

  const filtered = freelancers.filter((f) => {
    const name = `${f.first_name || ''} ${f.last_name || ''}`.toLowerCase();
    const skills = getSkillNames(f);
    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      (f.bio && f.bio.toLowerCase().includes(search.toLowerCase())) ||
      skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesCat =
      cat === 'Toutes' ||
      skills.some((s) => CATEGORY_SKILLS[cat]?.some((k) => k.toLowerCase() === s.toLowerCase()));
    const matchesCity = !selectedCity || (f.city || '').toLowerCase() === selectedCity.toLowerCase();
    const schoolName = f.student_verification?.school_name || '';
    const matchesSchool =
      selectedSchools.length === 0 ||
      selectedSchools.some((sch) => schoolName.toLowerCase().includes(sch.toLowerCase()));
    return matchesSearch && matchesCat && matchesCity && matchesSchool;
  });

  useScrollReveal([loading, filtered.length, selected]);

  const handleMessageUser = async (recipientId) => {
    if (!user) {
      onNavigate('login');
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API}/conversations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ recipient_id: recipientId }),
      });
      if (response.ok) {
        const res = await response.json();
        setActiveConversationId?.(res.conversation.id);
        onNavigate('chat');
      }
    } catch {
      alert('Erreur de connexion.');
    }
  };

  if (selected) {
    const skills = getSkillNames(selected);
    const rating = parseFloat(selected.rating) || 0;
    const reviewsCount = selected.reviews_count || 0;
    const completed = selected.completed_projects_count || 0;
    const level = getLevelLabel(completed);
    const school = selected.student_verification?.school_name || 'Université partenaire';

    return (
      <div className="freelancers-page page-enter" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '4rem' }}>
        <button 
          type="button" 
          className="btn-ghost" 
          onClick={() => setSelected(null)} 
          style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-full)', fontWeight: 700 }}
        >
          ← Retour à la liste
        </button>

        {/* Profile Card Header with Cover Banner */}
        <div style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', marginBottom: '2rem' }}>
          {/* Cover Banner */}
          <div style={{ height: '200px', background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.25, backgroundImage: 'url(https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&auto=format&fit=crop&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div style={{ position: 'absolute', bottom: '15px', right: '20px', backgroundColor: 'rgba(15, 23, 42, 0.45)', color: 'white', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, backdropFilter: 'blur(4px)' }}>
              {selected.city || 'Maroc'}
            </div>
          </div>

          {/* Profile details block */}
          <div style={{ padding: '2rem', paddingTop: '0', position: 'relative' }}>
            {/* Avatar overlap */}
            <div style={{ display: 'flex', alignItems: 'flex-end', marginTop: '-50px', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div style={{ border: '4px solid var(--color-surface)', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden', backgroundColor: 'var(--color-surface)', width: '100px', height: '100px', flexShrink: 0 }}>
                <Avatar src={resolveMediaUrl(selected.avatar)} name={`${selected.first_name} ${selected.last_name}`} size={92} />
              </div>
              <div style={{ flex: 1, minWidth: '260px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-text-main)', margin: 0 }}>
                    {selected.first_name} {selected.last_name}
                  </h2>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {selected.status === 'active' && (
                      <span className="badge-pro badge-verified" style={{ background: '#ecfdf5', color: '#10b981', padding: '0.25rem 0.65rem', fontSize: '0.65rem' }}>
                        <Shield size={10} style={{ fill: '#10b981', color: 'white' }} /> Vérifié
                      </span>
                    )}
                    {selected.status === 'pending' && (
                      <span className="badge-pro badge-level" style={{ background: '#fffbeb', color: '#d97706', padding: '0.25rem 0.65rem', fontSize: '0.65rem' }}>
                        ⏳ En cours
                      </span>
                    )}
                    {rating >= 4.8 && reviewsCount > 0 && (
                      <span className="badge-pro badge-top" style={{ background: '#fffbeb', color: '#d97706', padding: '0.25rem 0.65rem', fontSize: '0.65rem' }}>
                        <Award size={10} /> Top Talent
                      </span>
                    )}
                    <span className={`badge-pro ${level.className}`} style={{ padding: '0.25rem 0.65rem', fontSize: '0.65rem' }}>{level.label}</span>
                  </div>
                </div>

                <p style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '1rem', marginTop: '0.35rem', marginBottom: '0.5rem' }}>
                  {getProfessionalTitle(selected, skills)}
                </p>

                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--color-text-muted)', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><GraduationCap size={16} style={{ color: 'var(--color-primary)' }} /> {school}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={16} style={{ color: 'var(--color-text-light)' }} /> {selected.city || 'Maroc'}</span>
                </div>
              </div>
            </div>

            {/* Profile Bio */}
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--color-text-main)' }}>À propos de moi</h3>
              <p style={{ lineHeight: 1.7, color: 'var(--color-text-muted)', fontSize: '0.95rem', margin: 0 }}>
                {selected.bio || 'Profil freelance étudiant sur TAYSSIR. Disponible pour divers projets.'}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Info Layout */}
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          
          {/* Main Info Column */}
          <div style={{ flex: 1, minWidth: 320, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Skills Card */}
            <div className="card-premium">
              <h3 style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: '1.25rem', color: 'var(--color-text-main)', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>Compétences & Outils</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {skills.length ? skills.map((s) => (
                  <span 
                    key={s} 
                    className="skill-chip skill-chip-accent" 
                    style={{ padding: '0.45rem 1rem', fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.2s' }}
                  >
                    {s}
                  </span>
                )) : (
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Aucune compétence listée</span>
                )}
              </div>
            </div>

            {/* Portfolio Card */}
            <div className="card-premium">
              <h3 style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: '1.25rem', color: 'var(--color-text-main)', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>Portfolio Récents</h3>
              
              {selected.portfolios?.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
                  {selected.portfolios.map((p) => {
                    const isHovered = hoveredPort === p.id;
                    return (
                      <div 
                        key={p.id} 
                        style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)', height: 160, position: 'relative', cursor: 'pointer', transition: 'box-shadow 0.3s ease' }}
                        onMouseEnter={() => setHoveredPort(p.id)}
                        onMouseLeave={() => setHoveredPort(null)}
                      >
                        {p.image ? (
                          <img 
                            src={resolveMediaUrl(p.image)} 
                            alt={p.title} 
                            style={{ 
                              width: '100%', 
                              height: '100%', 
                              objectFit: 'cover', 
                              transform: isHovered ? 'scale(1.08)' : 'scale(1)', 
                              transition: 'transform 0.4s ease' 
                            }} 
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=60';
                            }}
                          />
                        ) : (
                          <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-light)', fontSize: '0.8rem' }}>
                            Pas d'image
                          </div>
                        )}
                        <div style={{ 
                          position: 'absolute', 
                          inset: 0, 
                          background: isHovered ? 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.2) 100%)' : 'linear-gradient(to top, rgba(15, 23, 42, 0.75) 0%, transparent 100%)', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          justifyContent: 'flex-end', 
                          padding: '1rem', 
                          zIndex: 10,
                          transition: 'background 0.3s ease'
                        }}>
                          <div style={{ color: 'white', fontWeight: 800, fontSize: '0.875rem', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>{p.title}</div>
                          {p.description && isHovered && (
                            <div style={{ color: '#cbd5e1', fontSize: '0.75rem', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.3 }}>
                              {p.description}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  Aucun élément dans le portfolio pour le moment.
                </div>
              )}
            </div>

          </div>

          {/* Sidebar Sticky Panel */}
          <div style={{ width: 320, flexShrink: 0 }}>
            <div className="card-premium" style={{ position: 'sticky', top: 100, display: 'flex', flexDirection: 'column', gap: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
              
              {/* Ratings and Stats */}
              <div style={{ textAlign: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#f59e0b', fontWeight: 900, fontSize: '2rem' }}>
                  <Star size={26} fill="#f59e0b" style={{ stroke: '#f59e0b' }} /> 
                  <span>{reviewsCount > 0 ? rating.toFixed(1) : '—'}</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600, marginTop: 4 }}>
                  {reviewsCount > 0 ? `${reviewsCount} avis client(s)` : 'Aucune évaluation'}
                </div>
              </div>

              {/* Freelancer metrics */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Projets terminés</span>
                  <strong style={{ color: 'var(--color-text-main)' }}>{completed}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-bg)', paddingBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Niveau platforme</span>
                  <strong style={{ color: 'var(--color-primary)' }}>{level.label}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.25rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Localisation</span>
                  <strong style={{ color: 'var(--color-text-main)' }}>{selected.city || 'Maroc'}</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button 
                  type="button" 
                  className="btn-primary" 
                  onClick={() => handleMessageUser(selected.id)} 
                  style={{ width: '100%', padding: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.9rem' }}
                >
                  <MessageSquare size={16} /> Contacter ce freelance
                </button>
                
                <button 
                  type="button" 
                  className="btn-ghost" 
                  onClick={() => onNavigate('student-profile', selected.id)} 
                  style={{ width: '100%', padding: '0.8rem', fontSize: '0.85rem', fontWeight: 700 }}
                >
                  Voir le profil complet
                </button>
              </div>

              {/* Safety banner */}
              <div style={{ display: 'flex', gap: '8px', padding: '1rem', backgroundColor: 'var(--color-primary-light)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(11, 165, 255, 0.15)', marginTop: '0.25rem' }}>
                <Shield size={20} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.75rem', lineHeight: '1.4', color: 'var(--color-text-main)' }}>
                  <span style={{ fontWeight: 800, color: 'var(--color-primary)', display: 'block', marginBottom: '2px' }}>Paiement Sécurisé Escrow</span>
                  Les fonds restent bloqués jusqu'à la validation du projet final.
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="freelancers-page page-enter">
      <div className="freelancers-hero reveal-on-scroll is-visible">
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>
          {t('title_freelancers')}
        </h1>
        <p style={{ color: 'var(--color-text-muted)', maxWidth: 560, margin: '0 auto', lineHeight: 1.6 }}>
          Découvrez des talents étudiants vérifiés, évalués et prêts à réaliser vos projets professionnels.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <aside className="filters-panel" style={{ width: 280, flexShrink: 0 }}>
          <div className="card-premium reveal-on-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontWeight: 800, margin: 0 }}>{t('filter_search_title')}</h4>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', marginBottom: 6 }}>{t('filter_search')}</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
                <input className="input-premium" style={{ paddingLeft: '2.5rem' }} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nom, compétence..." />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', marginBottom: 6 }}>{t('filter_category')}</label>
              <select className="input-premium" value={cat} onChange={(e) => setCat(e.target.value)}>
                <option value="Toutes">Toutes</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <SearchableSingleSelect label={t('filter_city')} options={MOROCCAN_CITIES} placeholder="Toutes les villes" value={selectedCity} onChange={setSelectedCity} />
            <SearchableMultiSelect label={t('filter_school')} options={MOROCCAN_UNIVERSITIES} placeholder="Toutes les écoles" selectedValues={selectedSchools} onChange={setSelectedSchools} />
            {(selectedCity || selectedSchools.length || search || cat !== 'Toutes') && (
              <button type="button" className="btn-ghost" onClick={() => { setSelectedCity(''); setSelectedSchools([]); setSearch(''); setCat('Toutes'); }}>
                {t('reset_filters')}
              </button>
            )}
          </div>
        </aside>

        <section style={{ flex: 1, minWidth: 300 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, margin: 0 }}>
              {loading ? 'Chargement...' : `${filtered.length} talent(s) disponible(s)`}
            </h2>
          </div>

          {loading ? (
            <div className="freelancers-grid">
              {[1, 2, 3, 4, 5, 6].map((i) => <FreelancerCardSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="card-premium reveal-on-scroll is-visible" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <Search size={40} style={{ color: 'var(--color-text-light)', marginBottom: '1rem' }} />
              <div style={{ fontWeight: 800, fontSize: '1.15rem' }}>{t('no_freelancers')}</div>
            </div>
          ) : (
            <div className="freelancers-grid">
              {filtered.map((f, index) => {
                const skills = getSkillNames(f);
                const rating = parseFloat(f.rating) || 0;
                const reviewsCount = f.reviews_count || 0;
                const completed = f.completed_projects_count || 0;
                const level = getLevelLabel(completed);
                const stagger = `reveal-stagger-${(index % 4) + 1}`;

                return (
                  <article
                    key={f.id}
                    className={`card-premium freelancer-card reveal-on-scroll ${stagger}`}
                    onClick={() => setSelected(f)}
                  >
                    <div className="freelancer-card-header">
                      <Avatar src={f.avatar} name={`${f.first_name} ${f.last_name}`} size={56} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 900, fontSize: '1rem', color: 'var(--color-text-main)' }}>
                          {f.first_name} {f.last_name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 700, marginTop: 2 }}>
                          {getProfessionalTitle(f, skills)}
                        </div>
                        <div className="freelancer-badges">
                          {f.status === 'active' && (
                            <span className="badge-pro badge-verified" style={{ background: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <Shield size={10} style={{ fill: '#10b981', color: 'white' }} /> Vérifié
                            </span>
                          )}
                          {f.status === 'pending' && (
                            <span className="badge-pro badge-level" style={{ background: '#fffbeb', color: '#d97706', display: 'flex', alignItems: 'center', gap: '3px' }}>
                              ⏳ En cours
                            </span>
                          )}
                          {rating >= 4.8 && reviewsCount > 0 && (
                            <span className="badge-pro badge-top" style={{ background: '#fffbeb', color: '#d97706' }}>
                              <Award size={10} /> Top
                            </span>
                          )}
                          <span className={`badge-pro ${level.className}`}>{level.label}</span>
                        </div>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {f.bio || 'Talent étudiant disponible sur TAYSSIR.'}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {skills.slice(0, 4).map((s) => <span key={s} className="skill-chip skill-chip-accent">{s}</span>)}
                      {skills.length > 4 && <span className="skill-chip">+{skills.length - 4}</span>}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '0.85rem', marginTop: 'auto' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#f59e0b', fontWeight: 800, fontSize: '0.9rem' }}>
                          <Star size={14} fill="#f59e0b" />
                          {reviewsCount > 0 ? `${rating.toFixed(1)} (${reviewsCount})` : 'Nouveau'}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                          <Briefcase size={12} /> {completed} projet(s)
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ padding: '0.45rem 1rem', fontSize: '0.75rem' }}
                        onClick={(e) => { e.stopPropagation(); onNavigate('student-profile', f.id); }}
                      >
                        Profil
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
