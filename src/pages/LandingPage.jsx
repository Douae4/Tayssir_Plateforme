import React, { useState, useEffect } from 'react';
import { Star, Sparkles, Wallet, Target, GraduationCap, Building2, Check, Code, Palette, PenLine, BookOpen, Smartphone, Video, Search } from 'lucide-react';
import { VerifiedBadge } from '../components/ui/VerifiedBadge';
import { useLanguage } from '../context/LanguageContext';
import { Avatar } from '../components/ui/Avatar';
import { useScrollReveal } from '../hooks/useScrollReveal';

const API = 'http://localhost:8000/api';

const formatStat = (n) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace('.0', '')}k+`;
  return `${n}+`;
};

export const LandingPage = ({ onNavigate }) => {
  const { t, locale } = useLanguage();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`${API}/stats`, { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setStats(data))
      .catch(() => {});
  }, []);

  const topFreelancers = stats?.top_freelancers?.data || stats?.top_freelancers || [];
  const topRated = stats?.top_rated?.data || stats?.top_rated || [];
  const recentProjects = stats?.recent_projects || [];

  useScrollReveal([stats, topFreelancers.length, topRated.length, recentProjects.length]);

  return(
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
     
      {/* 1. HERO SECTION */}
<div
  style={{
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '4rem 6rem',
    gap: '4rem',
    width: '100%',
    minHeight: '100vh'
  }}
    >
        {/* Hero Left Content */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'inline-block', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '2rem', border: '1px solid rgba(37, 99, 235, 0.2)' }}>
            <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            {locale === 'ar' ? 'المنصة رقم 1 للمستقلين الطلاب' : locale === 'en' ? '#1 Student Freelancing Platform' : 'La plateforme #1 pour le freelancing étudiant'}
          </div>
          
          <h1 style={{ fontSize: '4.5rem', fontWeight: 900, lineHeight: 1.1, color: 'var(--color-text-main)', marginBottom: '1.5rem', letterSpacing: '-2px' }}>
            {locale === 'ar' ? (
              <>
                العمل الحر <br/>
                بواسطة <span style={{ position: 'relative', display: 'inline-block' }}>
                  الطلاب.
                  <svg style={{ position: 'absolute', bottom: '-10px', left: 0, width: '100%', height: '15px' }} viewBox="0 0 200 20" preserveAspectRatio="none">
                    <path d="M0,15 Q100,0 200,15" fill="none" stroke="var(--color-primary)" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </>
            ) : locale === 'en' ? (
              <>
                Freelancing <br/>
                by <span style={{ position: 'relative', display: 'inline-block' }}>
                  students.
                  <svg style={{ position: 'absolute', bottom: '-10px', left: 0, width: '100%', height: '15px' }} viewBox="0 0 200 20" preserveAspectRatio="none">
                    <path d="M0,15 Q100,0 200,15" fill="none" stroke="var(--color-primary)" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </>
            ) : (
              <>
                Freelancing <br/>
                par les <span style={{ position: 'relative', display: 'inline-block' }}>
                  étudiants.
                  <svg style={{ position: 'absolute', bottom: '-10px', left: 0, width: '100%', height: '15px' }} viewBox="0 0 200 20" preserveAspectRatio="none">
                    <path d="M0,15 Q100,0 200,15" fill="none" stroke="var(--color-primary)" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </>
            )}
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '500px', lineHeight: 1.6 }}>
            {t('hero_subtitle')}
          </p>

<div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
  <button
    className="hover-lift"
    onClick={() => onNavigate('register')}
    style={{
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
      padding: '0.9rem 1.8rem',
      borderRadius: 'var(--radius-full)',
      fontSize: '1rem',
      fontWeight: 700,
      cursor: 'pointer',
      boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)'
    }}
  >
    {t('cta_start')} {locale === 'ar' ? '←' : '→'}
  </button>

  <button
    className="hover-lift"
    onClick={() => onNavigate('marketplace')}
    style={{
      backgroundColor: 'var(--color-surface)',
      color: 'var(--color-text-main)',
      border: '2px solid var(--color-border)',
      padding: '0.9rem 1.8rem',
      borderRadius: 'var(--radius-full)',
      fontSize: '1rem',
      fontWeight: 700,
      cursor: 'pointer'
    }}
  >
    {t('cta_browse')}
  </button>
</div>
<div
  style={{
    display: 'flex',
    gap: '3rem',
    marginTop: '2rem'
  }}
>

  <div>
    <div
      style={{
        fontSize: '2.5rem',
        fontWeight: 900,
        color: 'var(--color-text-main)',
        letterSpacing: '-1px'
      }}
    >
      {stats ? formatStat(stats.total_students) : '2.5k+'}
    </div>

    <div
      style={{
        fontSize: '0.875rem',
        color: 'var(--color-text-muted)',
        fontWeight: 600
      }}
    >
      {t('stats_students')}
    </div>
  </div>

  <div
    style={{
      width: '1px',
      backgroundColor: 'var(--color-border)'
    }}
  />

  <div>
    <div
      style={{
        fontSize: '2.5rem',
        fontWeight: 900,
        color: 'var(--color-text-main)'
      }}
    >
      {stats ? formatStat(stats.total_projects) : '850+'}
    </div>

    <div
      style={{
        fontSize: '0.875rem',
        color: 'var(--color-text-muted)'
      }}
    >
      {t('stats_projects')}
    </div>
  </div>

  <div
    style={{
      width: '1px',
      backgroundColor: 'var(--color-border)'
    }}
  />

  <div>
    <div
      style={{
        fontSize: '2.5rem',
        fontWeight: 900,
        color: 'var(--color-text-main)'
      }}
    >
      {stats ? `${stats.satisfaction_rate}/5` : '4.9/5'}
    </div>

    <div
      style={{
        fontSize: '0.875rem',
        color: 'var(--color-text-muted)'
      }}
    >
      {t('stats_rating')}
    </div>

  </div>

</div>
        </div>

        {/* Hero Right Visuals */}
        <div style={{ flex: 1, position: 'relative', height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          
          <div className="animate-pulse-glow" style={{ position: 'absolute', width: '500px', height: '500px', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5, zIndex: 0 }}></div>

          <div className="hover-lift" style={{ position: 'relative', zIndex: 2, backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--color-border)', width: '380px', transform: 'rotate(-2deg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <img src="https://i.pravatar.cc/100?img=11" alt="Amine" style={{ width: '60px', height: '60px', borderRadius: '50%', border: '2px solid var(--color-primary)' }} />
              <div>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-text-main)' }}>Amine R.</div>
                <VerifiedBadge size="sm" />
              </div>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>Développement React & Node</h3>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600 }}>Web</span>
              <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600 }}>Frontend</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
              <span style={{ color: '#f59e0b', fontWeight: 700 }}>★ 4.9 <span style={{ color: 'var(--color-text-light)' }}>(42)</span></span>
              <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-primary)' }}>150 MAD<span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>/h</span></span>
            </div>
          </div>

          {/* Floating Elements */}
        
          <div className="hover-lift animate-float" style={{ position: 'absolute', top: '10%', right: '5%', backgroundColor: 'var(--color-surface)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 3 }}>
            <Wallet size={24} style={{ color: '#10b981' }} />
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Paiement sécurisé</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#10b981' }}>+2,500 MAD</div>
            </div>
          </div>

          <div className="hover-lift animate-float-delayed" style={{ position: 'absolute', bottom: '15%', left: '-5%', backgroundColor: 'var(--color-surface)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 3 }}>
            <Target size={24} style={{ color: 'var(--color-primary)' }} />
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--color-text-main)' }}>Mission accomplie !</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Client satisfait</div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. HOW IT WORKS */}
      <div className="reveal-on-scroll" style={{ backgroundColor: 'var(--color-surface)', padding: '6rem 4rem', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '1rem', letterSpacing: '-1px' }}>{t('how_it_works')}</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--color-text-muted)', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>{t('how_it_works_sub')}</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 900, marginBottom: '1.5rem' }}>1</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{t('step1_title')}</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{t('step1_desc')}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: '#eff6ff', color: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 900, marginBottom: '1.5rem' }}>2</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{t('step2_title')}</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{t('step2_desc')}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 900, marginBottom: '1.5rem' }}>3</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{t('step3_title')}</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{t('step3_desc')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2b. TOP FREELANCERS & STATS */}
      {(topFreelancers.length > 0 || topRated.length > 0) && (
        <div className="reveal-on-scroll" style={{ padding: '6rem 4rem', backgroundColor: 'var(--color-bg)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '0.5rem', letterSpacing: '-1px' }}>Top Freelancers</h2>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', marginBottom: '2.5rem' }}>Les talents les plus performants de la plateforme.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {topFreelancers.map((f) => (
                <div key={f.id} className="hover-lift" onClick={() => onNavigate('register')} style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                    <Avatar src={f.avatar} name={f.full_name} size={52} />
                    <div>
                      <div style={{ fontWeight: 800, color: 'var(--color-text-main)' }}>{f.full_name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{f.skills?.[0] || 'Freelance étudiant'}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#f59e0b', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={14} fill="#f59e0b" /> {f.rating || '—'} ({f.reviews_count || 0})
                    </span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {f.completed_projects_count || 0} projets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {topRated.length > 0 && (
        <div style={{ padding: '4rem 4rem 6rem', backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '2rem' }}>Étudiants les Mieux Notés</h2>
            <div style={{ display: 'flex', gap: '1.25rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {topRated.map((f) => (
                <div key={f.id} style={{ minWidth: '220px', backgroundColor: 'var(--color-bg)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
                    <Avatar src={f.avatar} name={f.full_name} size={64} />
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{f.full_name}</div>
                  <div style={{ color: '#f59e0b', fontWeight: 800, marginTop: '0.5rem' }}>★ {f.rating}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {recentProjects.length > 0 && (
        <div style={{ padding: '6rem 4rem', backgroundColor: 'var(--color-bg)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '2rem' }}>Derniers Projets Réalisés</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
              {recentProjects.map((p) => (
                <div key={p.id} style={{ backgroundColor: 'var(--color-surface)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 700, marginBottom: '0.5rem' }}>{p.category || 'Projet'}</div>
                  <div style={{ fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{p.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    Par {p.student_name} • {p.amount} MAD • {p.completed_at}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. VALUE PROPOSITION */}
      <div style={{ padding: '6rem 4rem', backgroundColor: 'var(--color-bg)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '4rem', alignItems: 'center' }}>
          
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '1.5rem', lineHeight: 1.2 }}>Des avantages pour tout le monde.</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '3rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><GraduationCap size={24} /></div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>Pour les Étudiants</h4>
                  <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>Construisez votre portfolio, acquérez de l'expérience professionnelle réelle et financez vos études en utilisant vos compétences actuelles.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-lg)', backgroundColor: '#10b981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Building2 size={24} /></div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>Pour les Clients</h4>
                  <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>Accédez à une main-d'œuvre motivée et abordable. Soutenez la jeunesse tout en bénéficiant de talents formés aux dernières technologies.</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-xl)', padding: '3rem', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-xl)', position: 'relative', overflow: 'hidden' }}>
             <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%', filter: 'blur(50px)', opacity: 0.5 }}></div>
             <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>Sécurité & Confiance Absolues</h3>
             
             <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
               <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.125rem', color: 'var(--color-text-main)', fontWeight: 600 }}>
                 <Check size={20} style={{ color: '#10b981', flexShrink: 0 }} /> Vérification stricte des cartes d'étudiants
               </li>
               <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.125rem', color: 'var(--color-text-main)', fontWeight: 600 }}>
                 <Check size={20} style={{ color: '#10b981', flexShrink: 0 }} /> Système de paiement TAYSSIR Escrow
               </li>
               <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.125rem', color: 'var(--color-text-main)', fontWeight: 600 }}>
                 <Check size={20} style={{ color: '#10b981', flexShrink: 0 }} /> Résolution rapide des litiges par l'admin
               </li>
               <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.125rem', color: 'var(--color-text-main)', fontWeight: 600 }}>
                 <Check size={20} style={{ color: '#10b981', flexShrink: 0 }} /> Système d'avis et notations transparent
               </li>
             </ul>
          </div>
          
        </div>
      </div>

      {/* 4. EXPLORE CATEGORIES */}
      <div className="reveal-on-scroll" style={{ backgroundColor: 'var(--color-surface)', padding: '6rem 4rem', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '0.5rem', letterSpacing: '-1px' }}>Explorez nos catégories</h2>
              <p style={{ fontSize: '1.125rem', color: 'var(--color-text-muted)' }}>Des compétences variées pour tous vos besoins.</p>
            </div>
            <button className="hover-lift" onClick={() => onNavigate('marketplace')} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', fontWeight: 700, cursor: 'pointer' }}>
              Voir tout →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { Icon: Code, title: 'Développement Web', count: '120+ étudiants' },
              { Icon: Palette, title: 'Design & Graphisme', count: '85+ étudiants' },
              { Icon: PenLine, title: 'Rédaction & Traduction', count: '200+ étudiants' },
              { Icon: BookOpen, title: 'Tutorat', count: '300+ étudiants' },
              { Icon: Smartphone, title: 'Marketing Digital', count: '90+ étudiants' },
              { Icon: Video, title: 'Montage Vidéo', count: '60+ étudiants' }
            ].map((cat, i) => (
              <div key={i} className="hover-lift" style={{ backgroundColor: 'var(--color-bg)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}><cat.Icon size={36} strokeWidth={1.5} /></div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{cat.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>{cat.count}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* 5. CTA SECTION */}
      <div className="reveal-on-scroll" style={{ padding: '8rem 4rem', backgroundColor: 'var(--color-bg)', display: 'flex', justifyContent: 'center' }}>
        <div style={{ maxWidth: '900px', width: '100%', backgroundColor: 'var(--color-primary)', borderRadius: 'var(--radius-xl)', padding: '5rem', textAlign: 'center', boxShadow: '0 20px 40px -10px rgba(37, 99, 235, 0.4)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(45deg, rgba(255,255,255,0.1), transparent)', zIndex: 0 }}></div>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, color: 'white', marginBottom: '1.5rem', position: 'relative', zIndex: 1, lineHeight: 1.2, letterSpacing: '-1px' }}>Prêt à transformer votre façon de travailler ?</h2>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '3rem', position: 'relative', zIndex: 1 }}>Rejoignez des milliers de clients et d'étudiants sur TAYSSIR dès aujourd'hui.</p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
            <button className="hover-lift" onClick={() => onNavigate('register')} style={{ backgroundColor: 'white', color: 'var(--color-primary)', border: 'none', padding: '1.25rem 3rem', borderRadius: 'var(--radius-full)', fontSize: '1.125rem', fontWeight: 800, cursor: 'pointer' }}>
              Créer un compte gratuit
            </button>
          </div>
        </div>
      </div>

      {/* 6. PREMIUM FOOTER */}
      <footer style={{ backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', padding: '6rem 4rem 2rem 4rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '4rem', marginBottom: '4rem' }}>
            
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0ea5e9', letterSpacing: '-1px', marginBottom: '1rem' }}>TAYSSIR.</div>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6, fontSize: '0.875rem', maxWidth: '300px', marginBottom: '2rem' }}>
                La première plateforme de freelancing dédiée exclusivement aux étudiants universitaires. Monétisez vos talents, sécurisez vos projets.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map(social => (
                  <div key={social} className="hover-lift" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                    {social[0]}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Plateforme</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Parcourir les services', 'Comment ça marche', 'Tarification', 'Vérification étudiant'].map(link => (
                  <li key={link}><a href="#" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Catégories</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Développement', 'Design UI/UX', 'Traduction', 'Tutorat', 'Marketing'].map(link => (
                  <li key={link}><a href="#" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Support</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Centre d\'aide', 'Contactez-nous', 'Conditions d\'utilisation', 'Politique de confidentialité'].map(link => (
                  <li key={link}><a href="#" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>{link}</a></li>
                ))}
              </ul>
            </div>

          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
              © {new Date().getFullYear()} TAYSSIR. Projet de Fin d'Études. Tous droits réservés.
            </div>
            <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
              <span>Conçu avec ❤️ au Maroc</span>
            </div>
          </div>

        </div>
      </footer>
 </div>
    );   
};
