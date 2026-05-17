import React from 'react';
import { DashboardLayout } from './DashboardLayout';

export const PostProject = ({ onNavigate }) => {
  return (
    <DashboardLayout activeMenu="my-gigs" onNavigate={onNavigate}>
      <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Main Form Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0 0 0.5rem 0', color: 'var(--color-text-main)' }}>Publier un projet</h1>
          <p style={{ color: 'var(--color-text-muted)', margin: '0 0 2rem 0', fontSize: '0.875rem' }}>Trouvez les meilleurs talents étudiants au Maroc pour votre projet.</p>

          {/* Progress Bar */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              <span>Étape 1 sur 3</span>
              <span style={{ color: 'var(--color-primary)' }}>33% Complété</span>
            </div>
            <div style={{ height: '4px', backgroundColor: 'var(--color-border)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '33%', backgroundColor: 'var(--color-primary)', transition: 'width 0.5s ease-out' }}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', fontWeight: 600 }}>
              <span style={{ color: 'var(--color-primary)' }}>Détails</span>
              <span>Portée</span>
              <span>Révision</span>
            </div>
          </div>

          {/* Form Card */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>Détails de la mission</h2>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Titre de votre projet</label>
              <input type="text" placeholder="e.g. Création de logo pour mon café" style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.875rem', backgroundColor: 'var(--color-bg)' }} />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Description détaillée</label>
              <textarea placeholder="Décrivez votre projet, les livrables attendus et le contexte..." rows="5" style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.875rem', backgroundColor: 'var(--color-bg)', resize: 'vertical' }}></textarea>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Compétences requises</label>
              <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Illustrator <button style={{ border: 'none', background: 'transparent', color: 'inherit', cursor: 'pointer', fontSize: '1rem', lineHeight: 1 }}>×</button></span>
                <span style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Design <button style={{ border: 'none', background: 'transparent', color: 'inherit', cursor: 'pointer', fontSize: '1rem', lineHeight: 1 }}>×</button></span>
                <span style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Logo Design <button style={{ border: 'none', background: 'transparent', color: 'inherit', cursor: 'pointer', fontSize: '1rem', lineHeight: 1 }}>×</button></span>
                <input type="text" placeholder="Ajouter une compétence..." style={{ border: 'none', background: 'transparent', padding: '0.25rem', fontSize: '0.875rem', outline: 'none', flex: 1, minWidth: '150px' }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Budget estimé (MAD)</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>DH</span>
                  <input type="number" placeholder="500" style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.875rem', backgroundColor: 'var(--color-bg)' }} />
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Délai souhaité</label>
                <select style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.875rem', backgroundColor: 'var(--color-bg)', appearance: 'none' }}>
                  <option>1 à 3 jours</option>
                  <option>1 semaine</option>
                  <option>Moins d'un mois</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
              <button style={{ backgroundColor: 'transparent', color: 'var(--color-text-main)', border: 'none', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer' }}>
                Annuler
              </button>
              <button className="hover-lift" onClick={() => onNavigate('dashboard')} style={{ backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Continuer →
              </button>
            </div>

          </div>
        </div>

        {/* Right Sidebar Info */}
        <div style={{ width: '280px', flexShrink: 0, marginTop: '5rem' }}>
          
          <div style={{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', color: 'white', marginBottom: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.25rem' }}>💡</span>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>Conseils TAYSSIR</h3>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', opacity: 0.9 }}>
                <span style={{ flexShrink: 0 }}>✓</span> Soyez précis dans votre description pour attirer les bons profils.
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', opacity: 0.9 }}>
                <span style={{ flexShrink: 0 }}>✓</span> Définissez un budget réaliste selon la complexité de la tâche.
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', opacity: 0.9 }}>
                <span style={{ flexShrink: 0 }}>✓</span> Mentionnez les livrables finaux attendus.
              </li>
            </ul>
          </div>

          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>🔒</div>
              <h3 style={{ fontSize: '0.875rem', fontWeight: 700, margin: 0 }}>Sécurité & Paiement</h3>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0 0 1rem 0', lineHeight: 1.5 }}>
              Vos fonds sont conservés en toute sécurité jusqu'à ce que vous validiez la mission.
            </p>
            <a href="#" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary)' }}>En savoir plus sur la sécurité →</a>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
