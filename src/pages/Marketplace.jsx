import React, { useState, useEffect } from 'react';
import { Search, Star, Heart, Clock, Tag, User, Briefcase, ChevronRight, X, CheckCircle2 } from 'lucide-react';
import { Alert } from '../components/ui/Alert';
import { Avatar } from '../components/ui/Avatar';
import { Btn } from '../components/ui/Btn';
import { MissionCardSkeleton } from '../components/ui/Skeleton';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CATEGORY_IMAGE_FALLBACKS = {
  1: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60', // Web
  2: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop&q=60', // Design
  3: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&auto=format&fit=crop&q=60', // Writing
  4: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60', // Marketing
  5: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format&fit=crop&q=60', // Audio
};

export const Marketplace = ({ onNavigate }) => {
  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [sortBy, setSortBy] = useState("newest"); // "newest" | "oldest" | "budget_desc"

  // Details drawer / application modal
  const [selectedMission, setSelectedMission] = useState(null);
  const [proposal, setProposal] = useState("");
  const [proposedPrice, setProposedPrice] = useState("");
  const [estimatedDays, setEstimatedDays] = useState("");
  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState("");
  const [applySuccess, setApplySuccess] = useState("");

  const user = (() => {
    const saved = localStorage.getItem('user');
    return (saved && saved !== 'undefined') ? JSON.parse(saved) : null;
  })();

  const fetchMissions = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      // Build query string based on active filters
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (budgetMin) params.append('budget_min', budgetMin);
      if (budgetMax) params.append('budget_max', budgetMax);
      
      if (selectedCategory !== "Tous") {
        const catMap = {
          "Développement": 1,
          "Design": 2,
          "Rédaction": 3,
          "Marketing": 4,
          "Audiovisuel": 5
        };
        params.append('category_id', catMap[selectedCategory]);
      }

      const headers = { 'Accept': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`http://localhost:8000/api/missions?${params.toString()}`, {
        headers
      });

      if (response.ok) {
        const res = await response.json();
        let list = res.data || [];

        // Local sorting since we want flexible options
        if (sortBy === 'newest') {
          list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        } else if (sortBy === 'oldest') {
          list.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
        } else if (sortBy === 'budget_desc') {
          list.sort((a, b) => parseFloat(b.budget) - parseFloat(a.budget));
        }

        setMissions(list);
      }
    } catch (err) {
      console.error("Failed to load missions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMissions();
  }, [selectedCategory, sortBy, searchQuery]);

  useScrollReveal([loading, missions.length]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplyError("");
    setApplySuccess("");

    if (!user) {
      alert("Veuillez vous connecter pour postuler à cette mission.");
      onNavigate('login');
      return;
    }

    if (user.role !== 'student') {
      setApplyError("Seuls les étudiants freelances peuvent postuler à des missions.");
      return;
    }

    if (user.status === 'suspended') {
      setApplyError("Votre profil étudiant est suspendu et ne peut pas postuler.");
      return;
    }

    if (!proposal.trim() || !proposedPrice) {
      setApplyError("Veuillez saisir votre lettre de motivation et votre proposition tarifaire.");
      return;
    }

    setApplying(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/missions/${selectedMission.id}/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          proposal: proposal,
          proposed_price: proposedPrice,
          estimated_days: estimatedDays ? parseInt(estimatedDays, 10) : null,
        })
      });

      const res = await response.json();

      if (response.ok) {
        setApplySuccess("Votre candidature a été soumise avec succès au client !");
        setProposal("");
        setProposedPrice("");
        setEstimatedDays("");
        fetchMissions();
        setTimeout(() => {
          setSelectedMission(null);
          setApplySuccess("");
        }, 2000);
      } else {
        setApplyError(res.message || "Impossible de soumettre votre candidature.");
      }
    } catch (err) {
      setApplyError("Erreur de connexion.");
    } finally {
      setApplying(false);
    }
  };

  const getMissionImage = (m) => {
    if (m.image) return m.image;
    const catId = m.category?.id || 1;
    return CATEGORY_IMAGE_FALLBACKS[catId] || CATEGORY_IMAGE_FALLBACKS[1];
  };

  return (
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Search Header */}
      <div style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)', padding: '2.5rem 4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--color-text-main)', margin: 0, letterSpacing: '-1px' }}>Tableau des Missions</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', margin: '-0.75rem 0 0 0' }}>Parcourez les offres de projets publiées par les clients et proposez vos compétences.</p>
        
        <div style={{ display: 'flex', width: '100%', maxWidth: '800px', boxShadow: 'var(--shadow-sm)', borderRadius: 'var(--radius-full)' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Rechercher des missions par titre, compétences, mots clés..." 
              style={{ width: '100%', padding: '1.15rem 2rem 1.15rem 3.5rem', border: '1px solid var(--color-border)', borderRight: 'none', borderRadius: 'var(--radius-full) 0 0 var(--radius-full)', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)' }} 
            />
          </div>
          <button 
            onClick={fetchMissions}
            className="hover-lift" 
            style={{ backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '0 2.5rem', borderRadius: '0 var(--radius-full) var(--radius-full) 0', fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer' }}
          >
            Rechercher
          </button>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.5rem' }}>
          {['Tous', 'Développement', 'Design', 'Rédaction', 'Marketing', 'Audiovisuel'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              style={{ 
                padding: '0.5rem 1.25rem', 
                borderRadius: 'var(--radius-full)', 
                border: selectedCategory === cat ? '1.5px solid #2563eb' : '1.5px solid var(--color-border)', 
                backgroundColor: selectedCategory === cat ? 'var(--color-primary-light)' : 'var(--color-surface)', 
                color: selectedCategory === cat ? '#2563eb' : 'var(--color-text-muted)', 
                fontSize: '0.85rem', 
                fontWeight: selectedCategory === cat ? 700 : 600, 
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Opportunities Feed Layout */}
      <div style={{ display: 'flex', flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '2.5rem 2rem', gap: '2.5rem' }}>
        
        {/* Left Filters Sidebar */}
        <div style={{ width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.75rem' }}>Tranche de budget (MAD)</div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <input 
                type="number" 
                placeholder="Min" 
                value={budgetMin}
                onChange={e => setBudgetMin(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none', fontSize: '0.85rem' }} 
              />
              <span style={{ color: 'var(--color-text-light)' }}>-</span>
              <input 
                type="number" 
                placeholder="Max" 
                value={budgetMax}
                onChange={e => setBudgetMax(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none', fontSize: '0.85rem' }} 
              />
            </div>
            <button 
              onClick={fetchMissions}
              style={{ width: '100%', marginTop: '0.75rem', padding: '0.5rem', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'var(--color-text-main)', fontSize: '0.75rem', fontWeight: 700, borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
            >
              Appliquer le budget
            </button>
          </div>

          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.75rem' }}>Trier les offres</div>
            <select 
              value={sortBy} 
              onChange={e => setSortBy(e.target.value)} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', outline: 'none', fontSize: '0.85rem', cursor: 'pointer' }}
            >
              <option value="newest">Plus récentes d'abord</option>
              <option value="oldest">Plus anciennes d'abord</option>
              <option value="budget_desc">Plus gros budgets</option>
            </select>
          </div>

        </div>

        {/* Opportunities Listing Board */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
              {loading ? 'Chargement...' : `${missions.length} mission(s) disponible(s)`}
            </div>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '1.5rem' }}>
              {[1, 2, 3, 4, 5, 6].map((i) => <MissionCardSkeleton key={i} />)}
            </div>
          ) : missions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
              <Search size={48} style={{ color: 'var(--color-text-light)', marginBottom: '1rem' }} />
              <div style={{ fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Aucune mission trouvée</div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: 0 }}>Modifiez vos critères de recherche ou vos filtres de budget.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '1.5rem' }}>
              {missions.map((m, index) => (
                <div 
                  key={m.id} 
                  onClick={() => { setSelectedMission(m); setApplyError(""); setApplySuccess(""); }}
                  className={`card-premium hover-lift reveal-on-scroll reveal-stagger-${(index % 4) + 1}`}
                  style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                >
                  {/* Banner Image */}
                  <div style={{ width: '100%', height: '140px', position: 'relative', backgroundColor: '#e2e8f0' }}>
                    <img 
                      src={getMissionImage(m)} 
                      alt={m.title} 
                      onError={e => {
                        e.target.onerror = null;
                        const catId = m.category?.id || 1;
                        e.target.src = CATEGORY_IMAGE_FALLBACKS[catId] || CATEGORY_IMAGE_FALLBACKS[1];
                      }}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <div style={{ position: 'absolute', top: '10px', left: '10px', padding: '0.25rem 0.65rem', backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)', color: 'white', borderRadius: 'var(--radius-full)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
                      {m.category?.name_fr || m.category?.name || 'Mission'}
                    </div>
                    {(m.applications_count > 0) && (
                      <div style={{ position: 'absolute', top: '10px', right: '10px', padding: '0.25rem 0.65rem', backgroundColor: 'rgba(16, 185, 129, 0.9)', color: 'white', borderRadius: 'var(--radius-full)', fontSize: '0.65rem', fontWeight: 800 }}>
                        {m.applications_count} candidat(s)
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0', lineHeight: 1.4, height: '40px', overflow: 'hidden' }}>{m.title}</h3>
                    <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', margin: '0 0 1rem 0', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{m.description}</p>
                    
                    {/* Mission Details badging */}
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#3b82f6', backgroundColor: '#eff6ff', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                        Exp : {m.experience_level === 'beginner' ? 'Débutant' : m.experience_level === 'intermediate' ? 'Intermédiaire' : 'Avancé'}
                      </span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', backgroundColor: 'var(--color-bg)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} /> Limite : {m.deadline}
                      </span>
                      {(m.required_skills?.length > 0) && m.required_skills.slice(0, 2).map((sk) => (
                        <span key={sk} style={{ fontSize: '0.7rem', fontWeight: 700, color: '#10b981', backgroundColor: '#ecfdf5', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>{sk}</span>
                      ))}
                    </div>

                    {/* Footer section (Client info & Budget) */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Avatar 
                          src={m.client?.avatar} 
                          name={m.client?.name} 
                          size={24} 
                        />
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>{m.client?.name || 'Client'}</span>
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 900, color: '#10b981' }}>
                        {parseFloat(m.budget).toFixed(0)} <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>DH</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Slide-out details drawer / application modal */}
      {selectedMission && (
        <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
          <div className="drawer-panel" style={{ width: '100%', maxWidth: '600px', backgroundColor: 'var(--color-surface)', height: '100%', padding: '2.5rem', boxSizing: 'border-box', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem', boxShadow: 'var(--shadow-xl)', borderLeft: '1px solid var(--color-border)', position: 'relative' }}>
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedMission(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)' }}
            >
              <X size={24} />
            </button>

            {/* Header Banner */}
            <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem', marginTop: '1rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                {selectedMission.category?.name_fr || selectedMission.category?.name}
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--color-text-main)', margin: '0 0 1rem 0', lineHeight: 1.3 }}>{selectedMission.title}</h2>
              
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Avatar 
                    src={selectedMission.client?.avatar} 
                    name={selectedMission.client?.name} 
                    size={36} 
                  />
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{selectedMission.client?.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Client TAYSSIR</div>
                  </div>
                </div>

                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-light)', textTransform: 'uppercase' }}>Budget initial</div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#10b981' }}>{parseFloat(selectedMission.budget).toFixed(0)} DH</div>
                </div>
              </div>
            </div>

            {/* Details panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>Description du projet</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6, margin: 0, whiteSpace: 'pre-wrap' }}>{selectedMission.description}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-light)', textTransform: 'uppercase', marginBottom: '2px' }}>Délai de livraison</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={14} /> {selectedMission.deadline}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-light)', textTransform: 'uppercase', marginBottom: '2px' }}>Niveau requis</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Briefcase size={14} /> {selectedMission.experience_level === 'beginner' ? 'Junior' : selectedMission.experience_level === 'intermediate' ? 'Standard' : 'Avancé'}
                  </div>
                </div>
              </div>
            </div>

            {/* Application section */}
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem', marginTop: 'auto' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1rem' }}>Postuler à cette offre</h3>

              {applyError && <Alert type="error" style={{ marginBottom: '1rem', fontSize: '0.8rem' }}>{applyError}</Alert>}
              {applySuccess && <Alert type="success" style={{ marginBottom: '1rem', fontSize: '0.8rem' }}>{applySuccess}</Alert>}

              {user?.role === 'client' ? (
                <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.8rem', color: 'var(--color-text-muted)', textAlign: 'center', fontWeight: 600 }}>
                  🔒 Compte Client : Vous ne pouvez pas postuler à des missions. Connectez-vous avec un compte Étudiant.
                </div>
              ) : (
                <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.375rem' }}>Votre lettre de motivation / Proposition *</label>
                    <textarea 
                      rows={3} 
                      value={proposal}
                      onChange={e => setProposal(e.target.value)}
                      placeholder="Expliquez en quoi vous êtes qualifié pour ce projet, votre démarche technique et vos références..." 
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', fontSize: '0.85rem', outline: 'none', resize: 'vertical' }}
                      required
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.375rem' }}>Votre prix proposé (MAD) *</label>
                      <div style={{ position: 'relative', width: '200px' }}>
                        <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)', fontWeight: 700, fontSize: '0.8rem' }}>DH</span>
                        <input 
                          type="number" 
                          value={proposedPrice}
                          onChange={e => setProposedPrice(e.target.value)}
                          placeholder="e.g. 800" 
                          style={{ width: '100%', padding: '0.65rem 1rem 0.65rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', fontSize: '0.85rem', outline: 'none' }}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.375rem' }}>Délai estimé (jours)</label>
                      <input
                        type="number"
                        min="1"
                        value={estimatedDays}
                        onChange={e => setEstimatedDays(e.target.value)}
                        placeholder="ex. 14"
                        style={{ width: '140px', padding: '0.65rem 1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', fontSize: '0.85rem', outline: 'none' }}
                      />
                    </div>
                  </div>

                  <Btn 
                    variant="primary" 
                    type="submit" 
                    disabled={applying}
                    style={{ width: '100%', padding: '0.8rem', marginTop: '0.5rem' }}
                  >
                    {applying ? 'Envoi...' : 'Soumettre ma proposition'}
                  </Btn>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
