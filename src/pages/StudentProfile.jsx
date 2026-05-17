import React from 'react';

export const StudentProfile = () => {
  return (
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Cover Banner */}
      <div style={{ width: '100%', height: '300px', backgroundColor: 'var(--color-primary-light)', backgroundImage: 'url(https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15, 23, 42, 0.8), transparent)' }}></div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', gap: '3rem', position: 'relative', top: '-80px' }}>
        
        {/* Main Left Content */}
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Header Card */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
            <img src="https://i.pravatar.cc/150?img=11" alt="Amine R." style={{ width: '120px', height: '120px', borderRadius: '50%', border: '4px solid var(--color-surface)', backgroundColor: 'var(--color-bg)', objectFit: 'cover' }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    Amine R. <span style={{ backgroundColor: '#d1fae5', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>✓ Vérifié par TAYSSIR</span>
                  </h1>
                  <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', margin: '0 0 1rem 0', fontWeight: 600 }}>Développeur Full-Stack & Designer UI/UX • Étudiant en 4ème année à l'ENSIAS</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f59e0b' }}>★ 4.9 <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)', fontWeight: 600 }}>(47)</span></div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Membre depuis Sept 2024</div>
                </div>
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-main)', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>
                Passionné par la création d'interfaces modernes et performantes. Je maîtrise React, Node.js et Figma pour vous offrir des solutions clés en main, du design jusqu'au déploiement. Je garantis un code propre et une communication fluide tout au long du projet.
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {['React.js', 'Node.js', 'Figma', 'TailwindCSS', 'UI/UX Design', 'MongoDB'].map(skill => (
                  <span key={skill} style={{ padding: '0.4rem 1rem', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-main)' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Section */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Portfolio Récent</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
              {[
                { title: 'Dashboard SaaS', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { title: 'Application E-commerce', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { title: 'Refonte Site Vitrine', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { title: 'Logo & Identité Visuelle', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
              ].map((item, i) => (
                <div key={i} className="hover-lift" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)', position: 'relative', cursor: 'pointer', height: '200px' }}>
                  <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                    <div style={{ color: 'white', fontWeight: 700, fontSize: '0.875rem' }}>{item.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews Section */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 1.5rem 0', color: 'var(--color-text-main)' }}>Avis Clients (47)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { name: 'Startup FlowTech', date: 'Il y a 1 semaine', review: 'Travail exceptionnel ! Amine a compris exactement ce dont nous avions besoin pour notre MVP. Très réactif et professionnel.' },
                { name: 'Cabinet Alami', date: 'Il y a 3 semaines', review: 'Excellente communication et respect strict des délais. Le design du site web est moderne et très ergonomique. Je recommande vivement.' }
              ].map((rev, i) => (
                <div key={i} style={{ borderBottom: i === 0 ? '1px solid var(--color-border)' : 'none', paddingBottom: i === 0 ? '2rem' : 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{rev.name}</div>
                    <div style={{ color: '#f59e0b', fontSize: '0.875rem', letterSpacing: '1px' }}>★★★★★</div>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-main)', lineHeight: 1.6, margin: '0 0 0.5rem 0' }}>"{rev.review}"</p>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{rev.date}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sticky Panel */}
        <div style={{ width: '380px', flexShrink: 0 }}>
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Hire Card */}
            <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Tarif de base</span>
                <span style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-primary)', letterSpacing: '-1px' }}>250<span style={{ fontSize: '1rem', color: 'var(--color-text-muted)' }}> MAD</span></span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', padding: '1rem', backgroundColor: '#ecfdf5', borderRadius: 'var(--radius-md)', border: '1px solid #a7f3d0' }}>
                <span style={{ fontSize: '1.25rem' }}>🟢</span>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#065f46' }}>Disponible maintenant</div>
                  <div style={{ fontSize: '0.75rem', color: '#047857' }}>Répond généralement en 1h</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button className="hover-lift" style={{ width: '100%', padding: '1rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}>
                  🤝 Recruter Amine
                </button>
                <button className="hover-lift" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', border: '2px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                  💬 Contacter
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>15</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Missions</div>
                </div>
                <div style={{ width: '1px', backgroundColor: 'var(--color-border)' }}></div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)' }}>100%</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Livraison</div>
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(37, 99, 235, 0.2)', display: 'flex', gap: '1rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🛡️</span>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.25rem' }}>Paiement Sécurisé</div>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-main)', margin: 0, lineHeight: 1.5 }}>Les fonds sont conservés par TAYSSIR et versés uniquement après validation de la mission.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
