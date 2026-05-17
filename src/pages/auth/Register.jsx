import React, { useState } from 'react';
import { AuthLayout } from './AuthLayout';

export const Register = ({ onNext }) => {
  const [role, setRole] = useState('student');

  const imageContent = (
    <>
      <h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
        Rejoignez la plus grande communauté de freelancers étudiants au Maroc
      </h1>
      <p style={{ fontSize: '1.125rem', lineHeight: 1.6, opacity: 0.9, marginBottom: '2rem' }}>
        Développez votre potentiel, gagnez de l'expérience et financez vos études en proposant vos services aux entreprises locales.
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', marginLeft: '10px' }}>
          {[1,2,3].map(i => (
            <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid white', marginLeft: '-10px' }} />
          ))}
        </div>
        <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>
          Rejoignez plus de <span style={{ color: 'var(--color-primary)' }}>1,000+</span> étudiants
        </div>
      </div>
    </>
  );

  const inputStyle = {
    width: '100%',
    padding: '0.875rem 1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color var(--transition-fast)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text-main)'
  };

  return (
    <AuthLayout imageContent={imageContent}>
      <div className="animate-fade-in">
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Créer un compte</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2.5rem', fontSize: '0.875rem' }}>
          Découvrez les opportunités sur TAYSSIR dès aujourd'hui.
        </p>

        {/* Role Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid var(--color-border)', marginBottom: '2rem' }}>
          <button 
            onClick={() => setRole('student')}
            style={{ flex: 1, padding: '1rem 0', background: 'transparent', border: 'none', borderBottom: role === 'student' ? '2px solid var(--color-primary)' : '2px solid transparent', marginBottom: '-2px', fontWeight: 600, color: role === 'student' ? 'var(--color-primary)' : 'var(--color-text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            Étudiant (Freelance)
          </button>
          <button 
            onClick={() => setRole('client')}
            style={{ flex: 1, padding: '1rem 0', background: 'transparent', border: 'none', borderBottom: role === 'client' ? '2px solid var(--color-primary)' : '2px solid transparent', marginBottom: '-2px', fontWeight: 600, color: role === 'client' ? 'var(--color-primary)' : 'var(--color-text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            Client (Entreprise)
          </button>
        </div>

        {/* Form */}
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={e => { e.preventDefault(); onNext(); }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Email universitaire / pro *</label>
            <div style={{ position: 'relative' }}>
              <input type="email" placeholder="prenom.nom@ecole.ma" style={inputStyle} required />
              <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }}>✉️</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.375rem' }}>
              Utilisez votre email institutionnel pour une validation immédiate.
            </p>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Mot de passe *</label>
            <div style={{ position: 'relative' }}>
              <input type="password" placeholder="••••••••" style={inputStyle} required />
              <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }}>👁️</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.375rem' }}>
              8 caractères minimum requis.
            </p>
          </div>

          <button type="submit" className="hover-lift" style={{ 
            width: '100%', padding: '1rem', backgroundColor: 'var(--color-primary)', color: 'white', 
            border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '1rem', 
            cursor: 'pointer', marginTop: '0.5rem' 
          }}>
            S'inscrire
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '2rem 0' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }}></div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Ou s'inscrire avec</div>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }}></div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="hover-lift" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontWeight: 600, cursor: 'pointer', color: 'var(--color-text-main)' }}>
            <span style={{ fontSize: '1.25rem' }}>G</span> Google
          </button>
          <button className="hover-lift" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontWeight: 600, cursor: 'pointer', color: 'var(--color-text-main)' }}>
            <span style={{ fontSize: '1.25rem', color: '#0077b5' }}>in</span> LinkedIn
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '2.5rem' }}>
          Vous avez déjà un compte ? <a href="#" style={{ fontWeight: 600 }}>Connectez-vous</a>
        </p>
      </div>
    </AuthLayout>
  );
};
