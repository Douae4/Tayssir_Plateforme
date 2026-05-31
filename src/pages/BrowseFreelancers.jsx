import React, { useState, useEffect } from 'react';
import { Search, Star, MapPin, GraduationCap, Briefcase, MessageSquare, ArrowRight, Shield, Award } from 'lucide-react';
import { Btn } from '../components/ui/Btn';
import { Avatar } from '../components/ui/Avatar';
import { SearchableSingleSelect, SearchableMultiSelect } from '../components/ui/SearchableDropdown';
import { FreelancerCardSkeleton } from '../components/ui/Skeleton';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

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
      <div className="freelancers-page page-enter">
        <button type="button" className="btn-ghost" onClick={() => setSelected(null)} style={{ marginBottom: '1.5rem' }}>
          ← Retour aux freelances
        </button>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 320, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card-premium reveal-on-scroll is-visible">
              <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                <Avatar src={selected.avatar} name={`${selected.first_name} ${selected.last_name}`} size={80} />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, margin: '0 0 0.35rem' }}>
                    {selected.first_name} {selected.last_name}
                  </h2>
                  <p style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    {getProfessionalTitle(selected, skills)}
                  </p>
                  <div className="freelancer-badges">
                    {selected.status === 'active' && (
                      <span className="badge-pro badge-verified"><Shield size={10} /> Vérifié</span>
                    )}
                    {rating >= 4.8 && reviewsCount > 0 && (
                      <span className="badge-pro badge-top"><Award size={10} /> Top noté</span>
                    )}
                    <span className={`badge-pro ${level.className}`}>{level.label}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--color-text-muted)', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><GraduationCap size={14} /> {school}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} /> {selected.city || 'Maroc'}</span>
                  </div>
                </div>
              </div>
              <p style={{ marginTop: '1.25rem', lineHeight: 1.65, color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                {selected.bio || 'Profil freelance étudiant sur TAYSSIR.'}
              </p>
            </div>

            <div className="card-premium reveal-on-scroll">
              <h3 style={{ fontWeight: 800, marginBottom: '1rem' }}>Compétences & Technologies</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {skills.length ? skills.map((s) => (
                  <span key={s} className="skill-chip skill-chip-accent">{s}</span>
                )) : (
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Compétences à venir</span>
                )}
              </div>
            </div>

            {selected.portfolios?.length > 0 && (
              <div className="card-premium reveal-on-scroll">
                <h3 style={{ fontWeight: 800, marginBottom: '1rem' }}>Portfolio</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem' }}>
                  {selected.portfolios.map((p) => (
                    <div key={p.id} className="hover-lift" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)', height: 140 }}>
                      {p.image && <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{ width: 300, flexShrink: 0 }}>
            <div className="card-premium reveal-on-scroll" style={{ position: 'sticky', top: 88 }}>
              <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, color: '#f59e0b', fontWeight: 900, fontSize: '1.75rem' }}>
                  <Star size={22} fill="#f59e0b" /> {reviewsCount > 0 ? rating.toFixed(1) : '—'}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{reviewsCount} avis client(s)</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Missions complétées</span><strong>{completed}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Niveau</span><strong>{level.label}</strong></div>
              </div>
              <Btn variant="primary" onClick={() => handleMessageUser(selected.id)} style={{ width: '100%', marginBottom: '0.5rem' }}>
                Contacter <ArrowRight size={16} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
              </Btn>
              <Btn variant="secondary" onClick={() => onNavigate('student-profile', selected.id)} style={{ width: '100%' }}>
                Voir profil complet
              </Btn>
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
                          {f.status === 'active' && <span className="badge-pro badge-verified"><Shield size={10} /> Vérifié</span>}
                          {rating >= 4.8 && reviewsCount > 0 && <span className="badge-pro badge-top"><Award size={10} /> Top</span>}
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
