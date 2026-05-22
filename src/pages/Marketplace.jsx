import React, { useState } from 'react';
import { Search, Star, Heart, CheckCircle } from 'lucide-react';

export const Marketplace = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Tous');

  const services = [
    { id: 1, title: 'Création de Logo Minimaliste & Moderne', category: 'Design', author: 'Amine R.', verified: true, price: 150, rating: 4.9, reviews: 42, img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Développement Site Vitrine React/NodeJS', category: 'Développement', author: 'Salma E.', verified: true, price: 800, rating: 5.0, reviews: 15, img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Traduction Français-Anglais pour vos articles', category: 'Traduction', author: 'Yassine K.', verified: false, price: 100, rating: 4.7, reviews: 8, img: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 4, title: 'Tutorat en Mathématiques Financières', category: 'Tutorat', author: 'Karim B.', verified: true, price: 200, rating: 4.8, reviews: 24, img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 5, title: 'Montage Vidéo TikTok / Reels Instagram', category: 'Vidéo', author: 'Nadia M.', verified: true, price: 250, rating: 4.9, reviews: 56, img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 6, title: 'Gestion Campagne Facebook Ads Complète', category: 'Marketing', author: 'Hamza T.', verified: false, price: 600, rating: 4.5, reviews: 12, img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Search Banner */}
      <div style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)', padding: '3rem 4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-text-main)', margin: 0, letterSpacing: '-1px' }}>Trouvez le talent idéal.</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.125rem', margin: '-1rem 0 0 0' }}>Des milliers d'étudiants vérifiés prêts à réaliser vos projets.</p>
        
        <div style={{ display: 'flex', width: '100%', maxWidth: '800px', boxShadow: 'var(--shadow-md)', borderRadius: 'var(--radius-full)' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input type="text" placeholder="Quel service recherchez-vous ? (ex: logo, site web...)" style={{ width: '100%', padding: '1.25rem 2rem 1.25rem 3.5rem', border: '1px solid var(--color-border)', borderRight: 'none', borderRadius: 'var(--radius-full) 0 0 var(--radius-full)', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <button className="hover-lift" style={{ backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '0 3rem', borderRadius: '0 var(--radius-full) var(--radius-full) 0', fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}>
            Rechercher
          </button>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1rem' }}>
          {['Tous', 'Design', 'Développement', 'Traduction', 'Tutorat', 'Vidéo', 'Marketing'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveTab(cat)}
              style={{ 
                padding: '0.6rem 1.25rem', 
                borderRadius: 'var(--radius-full)', 
                border: activeTab === cat ? '1px solid #2563eb' : '1px solid var(--color-border)', 
                backgroundColor: activeTab === cat ? '#eff6ff' : 'var(--color-bg)', 
                color: activeTab === cat ? '#2563eb' : 'var(--color-text-main)', 
                fontSize: '0.875rem', 
                fontWeight: activeTab === cat ? 700 : 600, 
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ display: 'flex', flex: 1, maxWidth: '1600px', margin: '0 auto', width: '100%', padding: '3rem 4rem', gap: '3rem' }}>
        
        {/* Left Sidebar Filters */}
        <div style={{ width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1rem' }}>Filtres de recherche</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', backgroundColor: '#eff6ff', borderRadius: 'var(--radius-md)', border: '1px solid #bfdbfe', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e40af' }}>Étudiants vérifiés uniquement</div>
                <div style={{ fontSize: '0.75rem', color: '#3b82f6' }}>Qualité et identité garanties</div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '1rem' }}>Budget (MAD)</div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <input type="number" placeholder="Min" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', outline: 'none' }} />
              <span style={{ color: 'var(--color-text-muted)' }}>-</span>
              <input type="number" placeholder="Max" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', outline: 'none' }} />
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '1rem' }}>Délai de livraison</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Express (24h)', 'Jusqu\'à 3 jours', 'Jusqu\'à 7 jours', 'Peu importe'].map((opt, i) => (
                <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
                  <input type="radio" name="delivery" defaultChecked={i === 3} /> {opt}
                </label>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '1rem' }}>Note minimale</div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[4.5, 4.0, 3.0].map(rating => (
                <button key={rating} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', flex: 1 }}>
                  <span>{rating}</span>
                  <Star size={12} style={{ fill: '#f59e0b', stroke: '#f59e0b' }} />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Services Grid */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
              {activeTab === 'Tous' ? 'Plus de 1,200 services disponibles' : `Résultats pour "${activeTab}"`}
            </div>
            <select style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', fontSize: '0.875rem', outline: 'none', cursor: 'pointer' }}>
              <option>Pertinence</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Meilleures notes</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {services.filter(s => activeTab === 'Tous' || s.category === activeTab).map(service => (
              <div onClick={() => onNavigate('service-detail')} key={service.id} className="hover-lift" style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)', cursor: 'pointer', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-sm)' }}>
                
                {/* Thumbnail */}
                <div style={{ width: '100%', height: '180px', position: 'relative' }}>
                  <img src={service.img} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button style={{ position: 'absolute', top: '10px', right: '10px', width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.9)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <Heart size={16} style={{ color: 'var(--color-text-muted)' }} />
                  </button>
                </div>

                {/* Content */}
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  
                  {/* Author Row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 800 }}>
                      {service.author[0]}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{service.author}</span>
                        {service.verified && <CheckCircle size={14} style={{ color: '#10b981' }} />}
                      </div>
                    </div>
                  </div>

                  {/* Title & Category */}
                  <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>{service.category}</div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)', margin: '0 0 1rem 0', lineHeight: 1.4, flex: 1 }}>{service.title}</h3>

                  {/* Footer Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', fontWeight: 600 }}>
                      <Star size={14} style={{ color: '#f59e0b', fill: '#f59e0b' }} />
                      <span style={{ color: 'var(--color-text-main)' }}>{service.rating}</span>
                      <span style={{ color: 'var(--color-text-light)', fontWeight: 400 }}>({service.reviews})</span>
                    </div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 900, color: 'var(--color-text-main)' }}>
                      À partir de {service.price} <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>MAD</span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
