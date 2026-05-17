import React from 'react';

export const AuthLayout = ({ children, imageContent }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      {/* Left side: Image / Branding */}
      <div style={{ 
        flex: 1, 
        position: 'relative', 
        backgroundColor: '#1a1a1a', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '4rem',
        overflow: 'hidden'
      }}>
        {/* Placeholder image background */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6,
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%)',
          zIndex: 1
        }} />
        
        <div style={{ position: 'relative', zIndex: 2, color: 'white', maxWidth: '500px' }}>
          {imageContent}
        </div>
      </div>

      {/* Right side: Form */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        padding: '2rem 4rem',
        backgroundColor: 'var(--color-surface)',
        overflowY: 'auto'
      }}>
        {/* Header / Nav */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--color-primary)', borderRadius: '4px' }}></div>
            TAYSSIR
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.875rem', fontWeight: 600 }}>
            <a href="#" style={{ color: 'var(--color-text-muted)' }}>S'inscrire</a>
            <a href="#" style={{ color: 'var(--color-text-muted)' }}>Comment ça marche</a>
            <button style={{ backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontWeight: 600, cursor: 'pointer' }}>S'inscrire</button>
            <button style={{ backgroundColor: 'transparent', color: 'var(--color-text-main)', border: '1px solid var(--color-border)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontWeight: 600, cursor: 'pointer' }}>Connexion</button>
          </div>
        </div>

        {/* Content area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: '440px', margin: '0 auto', width: '100%' }}>
          {children}
        </div>
      </div>
    </div>
  );
};
