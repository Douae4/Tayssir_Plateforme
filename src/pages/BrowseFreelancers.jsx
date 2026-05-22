import React, { useState, useEffect } from 'react';
import { Search, Star, CheckCircle, GraduationCap, MessageSquare, Palette } from 'lucide-react';
import { C } from '../constants/theme';
import { CATEGORIES, FREELANCERS } from '../constants/mockData';
import { Card } from '../components/ui/Card';
import { Btn } from '../components/ui/Btn';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SearchableSingleSelect, SearchableMultiSelect } from '../components/ui/SearchableDropdown';
import { useLanguage } from '../context/LanguageContext';

const MOROCCAN_CITIES = ['Casablanca', 'Rabat', 'Tangier', 'Marrakech', 'Fes', 'Tetouan', 'Agadir', 'Oujda', 'Meknes', 'Kenitra', 'El Jadida', 'Safi', 'Nador', 'Laayoune', 'Mohammedia', 'Ben Guerir'];
const MOROCCAN_UNIVERSITIES = ['ENSA', 'FST', 'EST', 'OFPPT', 'EMI', 'ENSIAS', 'Université Abdelmalek Essaâdi', 'UM6P', 'UIR', 'ENCG', 'EMSI', 'INSEA', 'EHTP'];

export const BrowseFreelancers = ({ onNavigate, user, setActiveConversationId }) => {
  const { locale, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Toutes");

  const getCategoryTranslation = (cName) => {
    if (!cName) return locale === 'ar' ? 'مستقل' : locale === 'en' ? 'Freelancer' : 'Freelance';
    const map = {
      'Toutes': { fr: 'Toutes', en: 'All', ar: 'الكل' },
      'Développement Web & Mobile': { fr: 'Développement Web & Mobile', en: 'Web & Mobile Development', ar: 'تطوير الويب والموبايل' },
      'Design & Graphisme': { fr: 'Design & Graphisme', en: 'Design & Graphics', ar: 'التصميم والجرافيك' },
      'Rédaction & Traduction': { fr: 'Rédaction & Traduction', en: 'Writing & Translation', ar: 'الكتابة والترجمة' },
      'Marketing Digital': { fr: 'Marketing Digital', en: 'Digital Marketing', ar: 'التسويق الرقمي' },
      'Audiovisuel & Animation': { fr: 'Audiovisuel & Animation', en: 'Audiovisual & Animation', ar: 'السمعي البصري والأنيميشن' },
      
      'Développement Web': { fr: 'Développement Web', en: 'Web Development', ar: 'تطوير الويب' },
      'Design Graphique': { fr: 'Design Graphique', en: 'Graphic Design', ar: 'التصميم الجرافيكي' },
      'Rédaction': { fr: 'Rédaction', en: 'Writing', ar: 'الكتابة' },
      'Vidéo & Montage': { fr: 'Vidéo & Montage', en: 'Video & Editing', ar: 'الفيديو والمونتاج' },
      'Traduction': { fr: 'Traduction', en: 'Translation', ar: 'الترجمة' },
      'Data & IA': { fr: 'Data & IA', en: 'Data & AI', ar: 'البيانات والذكاء الاصطناعي' }
    };
    return map[cName]?.[locale] || cName;
  };
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedSchools, setSelectedSchools] = useState([]);
  const [selected, setSelected] = useState(null);
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFreelancers = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Accept': 'application/json' };
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        const response = await fetch('http://localhost:8000/api/freelancers', { headers });
        if (response.ok) {
          const res = await response.json();
          setFreelancers(res.data);
        } else {
          setFreelancers(FREELANCERS);
        }
      } catch (err) {
        setFreelancers(FREELANCERS);
      } finally {
        setLoading(false);
      }
    };
    fetchFreelancers();
  }, []);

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

  const filtered = freelancers.filter(f => {
    const name = `${f.first_name || ''} ${f.last_name || ''}`.toLowerCase();
    const matchesSearch = name.includes(search.toLowerCase()) || 
      (f.skills && f.skills.some(s => s.toLowerCase().includes(search.toLowerCase())));
    const matchesCat = cat === "Toutes" || (f.category || 'Développement Web & Mobile') === cat;
    const matchesCity = selectedCity === "" || (f.city || "").toLowerCase() === selectedCity.toLowerCase();
    const schoolName = f.student_verification?.school_name || f.school || "";
    const matchesSchool = selectedSchools.length === 0 || selectedSchools.some(sch => schoolName.toLowerCase().includes(sch.toLowerCase()));

    return matchesSearch && matchesCat && matchesCity && matchesSchool;
  });

  const getInitials = (f) => {
    return `${f.first_name?.[0] || ''}${f.last_name?.[0] || ''}`.toUpperCase() || 'US';
  };

  if (selected) {
    const schoolName = selected.student_verification?.school_name || selected.school || "Établissement Universitaire";
    const initials = getInitials(selected);
    const startFrom = selected.startFrom || 150;
    const rating = selected.rating ? parseFloat(selected.rating) : 0;
    const reviewsCount = selected.reviews_count || 0;
    const completedCount = selected.completedJobs || '4';

    return (
      <div className="animate-fade-in">
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
          <Btn variant="secondary" small onClick={() => setSelected(null)}>← Retour</Btn>
          <h3 style={{ margin:0, fontSize:16, fontWeight:800, color:C.navy }}>Profil Freelancer</h3>
        </div>
        <div style={{ display:"flex", gap:20, flexWrap: 'wrap' }}>
          <div style={{ flex:1, minWidth: '320px' }}>
            <Card style={{ marginBottom:14 }}>
              <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                <Avatar initials={initials} image={selected.avatar} size={60} bg={C.blueBright} fontSize={20}/>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                    <span style={{ fontSize:17, fontWeight:800, color:C.navy }}>{selected.first_name} {selected.last_name}</span>
                    <Badge color="green">✓ Vérifié</Badge>
                  </div>
                  <div style={{ fontSize:12, color:C.grey300, marginBottom:8 }}>{schoolName} · {selected.city || 'Maroc'} · {getCategoryTranslation(selected.category)}</div>
                  <p style={{ fontSize:13, color:C.grey700, lineHeight:1.6, margin:0 }}>{selected.bio || (locale === 'ar' ? 'لم يتم تقديم وصف للملف الشخصي.' : locale === 'en' ? 'No bio description provided yet.' : "Aucune description fournie pour le moment.")}</p>
                  
                  {selected.cv_url && (
                    <div style={{ marginTop: '1rem' }}>
                      <a href={selected.cv_url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                        <Btn variant="secondary" small>📄 Consulter le CV</Btn>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </Card>
            <Card style={{ marginBottom:14 }}>
              <SectionHeader title="Compétences"/>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {selected.skills && selected.skills.length > 0 ? (
                  selected.skills.map(s => <Badge key={s} color="blue">{s}</Badge>)
                ) : (
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Aucune compétence listée.</span>
                )}
              </div>
            </Card>
            <Card>
              <SectionHeader title="Portfolio"/>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))", gap:10 }}>
                {selected.portfolios && selected.portfolios.length > 0 ? (
                  selected.portfolios.map((p, i) => (
                    <div key={p.id} className="hover-lift" style={{ borderRadius:10, border: '1px solid var(--color-border)', overflow: 'hidden', position: 'relative', height: '140px' }}>
                      {p.image ? (
                        <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ height: '100%', background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-bg))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Palette size={24} style={{ color: 'var(--color-primary)' }} />
                        </div>
                      )}
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                        <div style={{ color: 'white', fontWeight: 700, fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', gridColumn: '1/-1' }}>Aucun projet de portfolio pour le moment.</span>
                )}
              </div>
            </Card>
          </div>
          <div style={{ width:260 }}>
            <Card style={{ marginBottom:14 }}>
              <div style={{ textAlign:"center", marginBottom:16 }}>
                <div style={{ fontSize:28, fontWeight:900, color:C.blueBright }}>À partir de {startFrom} DH</div>
                <div style={{ fontSize:11, color:C.grey300, marginTop:4 }}>par mission</div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:16 }}>
                {[
                  { icon: <Star size={16} style={{ color: '#f59e0b', fill: '#f59e0b' }} />, label: reviewsCount > 0 ? `${rating.toFixed(1)} (${reviewsCount} avis)` : 'Aucun avis' },
                  { icon: <CheckCircle size={16} style={{ color: 'var(--color-success)' }} />, label: `${completedCount} missions complétées` },
                  { icon: <GraduationCap size={16} style={{ color: 'var(--color-primary)' }} />, label: schoolName }
                ].map((item, idx) => (
                  <div key={idx} style={{ display:"flex", alignItems:"center", gap:10, fontSize:13 }}>
                    {item.icon}
                    <span style={{ color:C.grey700 }}>{item.label}</span>
                  </div>
                ))}
              </div>
              <Btn variant="primary" onClick={() => handleMessageUser(selected.id)} style={{ width:"100%", marginBottom:8 }}>Envoyer une offre →</Btn>
              <Btn variant="secondary" onClick={() => handleMessageUser(selected.id)} style={{ width:"100%", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <MessageSquare size={16} />
                Envoyer un message
              </Btn>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '2rem', minHeight: '80vh', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      
      {/* Left Sidebar Filters */}
      <div style={{ width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)', margin: 0 }}>{t('filter_search_title')}</h4>
        
        {/* Search */}
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>{t('filter_search')}</label>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', opacity: 0.7 }} />
            <input 
              type="text"
              value={search} 
              onChange={e => setSearch(e.target.value)} 
              placeholder={locale === 'ar' ? 'الاسم، المهارة...' : locale === 'en' ? 'Name, skill...' : "Nom, compétence..."} 
              style={{ width: '100%', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem 0.75rem 2.5rem', fontSize: '0.875rem', color: 'var(--color-text-main)', backgroundColor: 'var(--color-bg)', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>{t('filter_category')}</label>
          <select 
            value={cat} 
            onChange={e => setCat(e.target.value)}
            style={{ width: '100%', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'var(--color-text-main)', backgroundColor: 'var(--color-bg)', outline: 'none', cursor: 'pointer' }}
          >
            {['Toutes', ...CATEGORIES].map(c => (
              <option key={c} value={c}>{getCategoryTranslation(c)}</option>
            ))}
          </select>
        </div>

        {/* Searchable City dropdown */}
        <SearchableSingleSelect 
          label={t('filter_city')}
          options={MOROCCAN_CITIES}
          placeholder={locale === 'ar' ? 'كل المدن' : locale === 'en' ? 'All cities' : "Toutes les villes"}
          value={selectedCity}
          onChange={setSelectedCity}
        />

        {/* Searchable University multi-select */}
        <SearchableMultiSelect 
          label={t('filter_school')}
          options={MOROCCAN_UNIVERSITIES}
          placeholder={locale === 'ar' ? 'كل المدارس' : locale === 'en' ? 'All schools' : "Toutes les écoles"}
          selectedValues={selectedSchools}
          onChange={setSelectedSchools}
        />

        {(selectedCity || selectedSchools.length > 0 || search || cat !== 'Toutes') && (
          <button 
            onClick={() => {
              setSelectedCity('');
              setSelectedSchools([]);
              setSearch('');
              setCat('Toutes');
            }}
            style={{ backgroundColor: 'var(--color-danger-bg)', color: 'var(--color-danger)', border: 'none', borderRadius: 'var(--radius-md)', padding: '0.75rem', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={(e) => e.target.style.opacity = 0.9}
            onMouseLeave={(e) => e.target.style.opacity = 1}
          >
            {t('reset_filters')}
          </button>
        )}
      </div>

      {/* Right Content Panel */}
      <div style={{ flex: 1, minWidth: '320px' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>
          {filtered.length} {locale === 'ar' ? 'مستقل متاح' : locale === 'en' ? 'freelancer(s) available' : 'freelancer(s) disponible(s)'}
        </div>

        {filtered.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
            {filtered.map(f => {
              const name = f.first_name ? `${f.first_name} ${f.last_name}` : f.name;
              const initials = f.first_name ? `${f.first_name[0] || ''}${f.last_name[0] || ''}`.toUpperCase() : f.avatar;
              const school = f.student_verification?.school_name || f.school || "Établissement";
              const city = f.city || "Maroc";
              const rating = f.rating ? parseFloat(f.rating) : 0;
              const reviewsCount = f.reviews_count || 0;
              const startFrom = f.startFrom || "150";
              const skillNames = f.skills ? (typeof f.skills[0] === 'object' ? f.skills.map(s => s.name) : f.skills) : [];

              return (
                <Card key={f.id} hover style={{ cursor:"pointer" }}>
                  <div style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:12 }}>
                    <Avatar initials={initials} image={f.avatar} size={44} bg={C.blueBright} fontSize={16}/>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                        <span style={{ fontSize:14, fontWeight:800, color:C.navy }}>{name}</span>
                        {f.status === 'active' && <CheckCircle size={14} style={{ color: 'var(--color-success)', display: 'inline-block' }} />}
                      </div>
                      <div style={{ fontSize:11, color:C.grey300 }}>{school} · {city}</div>
                      <div style={{ fontSize:11, color:C.gold, marginTop:2, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={12} style={{ fill: '#f59e0b', stroke: '#f59e0b' }} />
                        <span>{reviewsCount > 0 ? `${rating.toFixed(1)} (${reviewsCount} ${locale === 'ar' ? 'تقييم' : locale === 'en' ? 'reviews' : 'avis'})` : (locale === 'ar' ? 'لا توجد تقييمات' : locale === 'en' ? 'No reviews' : 'Aucun avis')}</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize:12, color:C.grey500, lineHeight:1.5, marginBottom:10 }}>{f.bio || (locale === 'ar' ? 'لم يتم تقديم وصف للملف الشخصي.' : locale === 'en' ? 'No bio description provided.' : "Aucune description fournie.")}</p>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:12 }}>
                    {skillNames.map(s => <Badge key={s} color="grey">{s}</Badge>)}
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontSize:13, fontWeight:800, color:C.blueBright }}>{t('from_price')} {startFrom} DH</span>
                    <Btn variant="primary" small onClick={() => onNavigate('student-profile', f.id)}>{locale === 'ar' ? 'عرض الملف الشخصي ←' : locale === 'en' ? 'View profile →' : 'Voir profil →'}</Btn>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <div style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '4rem 2rem', textAlign: 'center', color: 'var(--color-text-muted)', boxShadow: 'var(--shadow-sm)' }}>
            <Search size={48} style={{ color: 'var(--color-text-muted)', display: 'block', margin: '0 auto 1rem auto' }} />
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{t('no_freelancers')}</div>
            <div>{locale === 'ar' ? 'اضبط معايير البحث أو أعد ضبط الفلاتر.' : locale === 'en' ? 'Adjust your search parameters or reset the filters.' : 'Ajustez vos critères de recherche ou réinitialisez les filtres.'}</div>
          </div>
        )}
      </div>

    </div>
  );
};
