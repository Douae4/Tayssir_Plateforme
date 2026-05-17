import React from 'react';

export const Verification = ({ onComplete }) => {
  
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)', padding: '2rem' }}>
      
      {/* Top Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--color-primary)', borderRadius: '4px' }}></div>
          TAYSSIR
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
          <span>Explore</span>
          <span>Missions</span>
          <span>Aide</span>
          <span style={{ fontSize: '1.25rem' }}>🔔</span>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
            AT
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', gap: '2rem' }}>
        
        {/* Left Sidebar Info */}
        <div style={{ width: '280px', flexShrink: 0 }}>
          <div className="glass-panel hover-lift" style={{ borderRadius: 'var(--radius-lg)', padding: '1.5rem', backgroundColor: 'var(--color-surface)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-text-main)' }}>Pour quoi vérifier ?</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                "Accès aux missions",
                "Badge sur le profil",
                "Garantie de paiement sécurisé",
                "Statut 'Étudiant vérifié'"
              ].map((item, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', alignItems: 'center' }}>
                  <span style={{ color: 'var(--color-primary)' }}>✓</span> {item}
                </li>
              ))}
            </ul>
            
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-border)', overflow: 'hidden' }}>
                <img src="https://i.pravatar.cc/100?img=11" alt="agent" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700 }}>Amine Benchekri</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-success)', display: 'inline-block' }}></span> En ligne
                </div>
              </div>
            </div>
            <button style={{ width: '100%', padding: '0.75rem', backgroundColor: 'transparent', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-main)', marginTop: '1rem', cursor: 'pointer' }}>
              Besoin d'aide ? Contacter le support
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div style={{ flex: 1 }} className="animate-fade-in">
          
          {/* Progress Bar */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              <span>Étape 2 sur 3</span>
              <span style={{ color: 'var(--color-primary)' }}>30% Complété</span>
            </div>
            <div style={{ height: '4px', backgroundColor: 'var(--color-border)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '33%', backgroundColor: 'var(--color-primary)', transition: 'width 0.5s ease-out' }}></div>
            </div>
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Vérifiez votre statut étudiant</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.875rem', lineHeight: 1.6 }}>
            Ces informations resteront confidentielles et seront utilisées uniquement pour confirmer votre compte.
          </p>

          <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
            
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem' }}>Justificatif de scolarité</label>
              
              <div style={{ 
                border: '2px dashed var(--color-primary-light)', 
                backgroundColor: 'rgba(14, 165, 233, 0.02)', 
                borderRadius: 'var(--radius-md)', 
                padding: '3rem 2rem', 
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'var(--color-primary)', fontSize: '1.5rem' }}>
                  ☁️
                </div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>Glissez-déposez votre document</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginBottom: '1rem' }}>Carte d'étudiant, certificat de scolarité. Max. 5MB, PDF ou JPG.</div>
                <button style={{ backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer' }}>
                  PARCOURIR LES FICHIERS
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Nom complet (Selon la carte)</label>
                <input type="text" placeholder="ex: Amine Tazi" style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.875rem', backgroundColor: 'var(--color-bg)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Université / École</label>
                <select style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.875rem', backgroundColor: 'var(--color-bg)', appearance: 'none' }}>
                  <option>Université Mohammed V - Rabat</option>
                  <option>UM6P</option>
                  <option>UIR</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Année d'étude</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['1A', '2A', 'L3', 'M1', 'M2', 'Doc'].map((year, idx) => (
                  <button key={year} style={{ 
                    flex: 1, 
                    padding: '0.75rem 0', 
                    backgroundColor: idx === 0 ? 'var(--color-primary-light)' : 'var(--color-bg)', 
                    color: idx === 0 ? 'var(--color-primary)' : 'var(--color-text-main)', 
                    border: `1px solid ${idx === 0 ? 'var(--color-primary)' : 'var(--color-border)'}`, 
                    borderRadius: 'var(--radius-md)', 
                    fontSize: '0.875rem', 
                    fontWeight: 600,
                    cursor: 'pointer' 
                  }}>
                    {year}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--color-primary-light)', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <span style={{ color: 'var(--color-primary)' }}>ℹ️</span>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-primary)', lineHeight: 1.5 }}>
                En soumettant ces informations, vous vous engagez sur l'exactitude des données. Toute falsification entraînera le bannissement du compte.
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
              <button style={{ backgroundColor: 'transparent', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer' }}>
                Précédent
              </button>
              <button onClick={onComplete} className="hover-lift" style={{ backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer' }}>
                SOUMETTRE À LA VALIDATION
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
