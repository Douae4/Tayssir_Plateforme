import React, { useState } from 'react';
import { SearchableSingleSelect } from '../../components/ui/SearchableDropdown';

const MOROCCAN_CITIES = ['Casablanca', 'Rabat', 'Tangier', 'Marrakech', 'Fes', 'Tetouan', 'Agadir', 'Oujda', 'Meknes', 'Kenitra', 'El Jadida', 'Safi', 'Nador', 'Laayoune', 'Mohammedia', 'Ben Guerir'];
const MOROCCAN_UNIVERSITIES = ['ENSA', 'FST', 'EST', 'OFPPT', 'EMI', 'ENSIAS', 'Université Abdelmalek Essaâdi', 'UM6P', 'UIR', 'ENCG', 'EMSI', 'INSEA', 'EHTP', 'Université Mohammed V - Rabat'];

export const Verification = ({ onComplete, onNavigate, user }) => {
  const [schoolName, setSchoolName] = useState(user?.student_verification?.school_name || 'Université Mohammed V - Rabat');
  const [city, setCity] = useState(user?.city || 'Casablanca');
  const [studentCard, setStudentCard] = useState(null);
  const [diplomaFile, setDiplomaFile] = useState(null);
  const [fullName, setFullName] = useState(user ? `${user.first_name} ${user.last_name}` : '');
  const [yearOfStudy, setYearOfStudy] = useState('L3');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // Interactive Support Modal
  const [showSupportModal, setShowSupportModal] = useState(false);

  const initials = user ? `${user.first_name?.[0] || ''}${user.last_name?.[0] || ''}`.toUpperCase() : 'ST';

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!studentCard || !diplomaFile) {
      setError('Veuillez uploader à la fois votre carte d\'étudiant et votre justificatif de scolarité.');
      return;
    }

    setError(null);
    setSuccess(null);
    setLoading(true);

    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('school_name', schoolName);
    formData.append('city', city);
    formData.append('student_card', studentCard);
    formData.append('diploma_file', diplomaFile);

    try {
      const response = await fetch('http://localhost:8000/api/verification/submit', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'La soumission des documents a échoué.');
      }

      setSuccess('Vos documents ont été soumis avec succès pour vérification !');
      
      // Update saved user info in localStorage
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      setTimeout(() => {
        setLoading(false);
        onComplete(data.user);
      }, 1500);

    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)', padding: '2rem' }}>
      
      {/* Top Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div 
          onClick={() => onNavigate && onNavigate('landing')}
          style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        >
          <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--color-primary)', borderRadius: '4px' }}></div>
          TAYSSIR
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('landing')}>Accueil</span>
          <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('marketplace')}>Missions</span>
          <span style={{ cursor: 'pointer' }} onClick={() => setShowSupportModal(true)}>Aide</span>
          <span style={{ fontSize: '1.25rem', cursor: 'pointer' }}>🔔</span>
          {user?.avatar ? (
            <img src={user.avatar} alt="avatar" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.8rem' }}>
              {initials}
            </div>
          )}
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', gap: '2rem' }}>
        
        {/* Left Sidebar Info */}
        <div style={{ width: '280px', flexShrink: 0 }}>
          <div className="glass-panel" style={{ borderRadius: 'var(--radius-lg)', padding: '1.5rem', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--color-text-main)' }}>Pourquoi vérifier votre profil ?</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              TAYSSIR est réservé exclusivement aux étudiants des universités et écoles marocaines. La vérification est obligatoire pour :
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { title: "Accéder aux missions rémunérées", desc: "Postulez aux offres de projets postées par des entreprises." },
                { title: "Obtenir le badge de confiance", desc: "Le badge 'Étudiant Vérifié' s'affiche sur votre profil." },
                { title: "Garantir vos paiements", desc: "Bénéficiez du système d'Escrow sécurisé de TAYSSIR." }
              ].map((item, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'bold', fontSize: '1rem' }}>✓</span> 
                  <div>
                    <strong style={{ color: 'var(--color-text-main)', display: 'block' }}>{item.title}</strong>
                    {item.desc}
                  </div>
                </li>
              ))}
            </ul>
            
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-border)', overflow: 'hidden' }}>
                <img src="https://i.pravatar.cc/100?img=11" alt="agent" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>Amine Benchekri</div>
                <div style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span> Support Client
                </div>
              </div>
            </div>
            <button 
              type="button"
              onClick={() => setShowSupportModal(true)}
              style={{ width: '100%', padding: '0.75rem', backgroundColor: 'transparent', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)', marginTop: '1rem', cursor: 'pointer', transition: 'all 0.15s' }}
            >
              📞 Contacter le support
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div style={{ flex: 1 }} className="animate-fade-in">
          
          {/* Progress Bar */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
              <span>Étape de vérification</span>
              <span style={{ color: 'var(--color-primary)' }}>{studentCard && diplomaFile ? '85%' : studentCard || diplomaFile ? '55%' : '25%'} Complété</span>
            </div>
            <div style={{ height: '6px', backgroundColor: 'var(--color-border)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ 
                height: '100%', 
                width: studentCard && diplomaFile ? '85%' : studentCard || diplomaFile ? '55%' : '25%', 
                backgroundColor: 'var(--color-primary)', 
                transition: 'width 0.4s ease-out' 
              }}></div>
            </div>
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>Vérifiez votre statut étudiant</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.875rem', lineHeight: 1.6 }}>
            Veuillez uploader vos justificatifs académiques. Ces informations restent confidentielles et seront validées par notre équipe sous 24h.
          </p>

          {/* Success & Error alerts */}
          {error && (
            <div style={{ 
              backgroundColor: '#fff5f5', 
              color: '#e53e3e', 
              padding: '1rem', 
              borderRadius: 'var(--radius-md)', 
              marginBottom: '1.5rem',
              fontSize: '0.85rem',
              border: '1px solid #fed7d7',
              fontWeight: 600
            }}>
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div style={{ 
              backgroundColor: '#f0fdf4', 
              color: '#166534', 
              padding: '1rem', 
              borderRadius: 'var(--radius-md)', 
              marginBottom: '1.5rem',
              fontSize: '0.85rem',
              border: '1px solid #dcfce7',
              fontWeight: 600
            }}>
              ✓ {success}
            </div>
          )}

          <form onSubmit={handleFormSubmit} style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
            
            {/* Uploads Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
              
              {/* Student Card upload */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
                  Carte d'étudiant * (Recto/Verso ou photo lisible)
                </label>
                <div style={{ 
                  border: studentCard ? '2px solid #10b981' : '2px dashed var(--color-primary-light)', 
                  backgroundColor: studentCard ? 'rgba(16, 185, 129, 0.02)' : 'var(--color-bg)', 
                  borderRadius: 'var(--radius-md)', 
                  padding: '2rem', 
                  textAlign: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.2s'
                }}>
                  <input 
                    type="file" 
                    accept="image/jpeg,image/png,application/pdf"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                    onChange={e => {
                      const file = e.target.files[0];
                      if (file) {
                        if (file.size > 5 * 1024 * 1024) {
                          setError("Le fichier dépasse la limite de 5 Mo.");
                          setStudentCard(null);
                        } else {
                          setError(null);
                          setStudentCard(file);
                        }
                      }
                    }}
                  />
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: studentCard ? '#d1fae5' : 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem', color: studentCard ? '#10b981' : 'var(--color-primary)', fontSize: '1.25rem' }}>
                    {studentCard ? '✓' : '🪪'}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>
                    {studentCard ? `Carte d'étudiant : ${studentCard.name}` : 'Télécharger votre carte d\'étudiant'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Format image (JPG, PNG) ou PDF. Taille max 5 Mo.</div>
                </div>
              </div>

              {/* School Certificate/Diploma upload */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
                  Attestation d'inscription scolaire ou relevé de notes *
                </label>
                <div style={{ 
                  border: diplomaFile ? '2px solid #10b981' : '2px dashed var(--color-primary-light)', 
                  backgroundColor: diplomaFile ? 'rgba(16, 185, 129, 0.02)' : 'var(--color-bg)', 
                  borderRadius: 'var(--radius-md)', 
                  padding: '2rem', 
                  textAlign: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.2s'
                }}>
                  <input 
                    type="file" 
                    accept="image/jpeg,image/png,application/pdf"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                    onChange={e => {
                      const file = e.target.files[0];
                      if (file) {
                        if (file.size > 5 * 1024 * 1024) {
                          setError("Le fichier dépasse la limite de 5 Mo.");
                          setDiplomaFile(null);
                        } else {
                          setError(null);
                          setDiplomaFile(file);
                        }
                      }
                    }}
                  />
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: diplomaFile ? '#d1fae5' : 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem', color: diplomaFile ? '#10b981' : 'var(--color-primary)', fontSize: '1.25rem' }}>
                    {diplomaFile ? '✓' : '📜'}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>
                    {diplomaFile ? `Attestation : ${diplomaFile.name}` : 'Télécharger votre attestation scolaire'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Format image (JPG, PNG) ou PDF. Taille max 5 Mo.</div>
                </div>
              </div>

            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>Nom complet (tel qu'il apparaît sur vos pièces)</label>
                <input 
                  type="text" 
                  placeholder="ex: Amine Rachidi" 
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '0.875rem', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', outline: 'none' }} 
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <SearchableSingleSelect 
                  label="Université / École *" 
                  options={MOROCCAN_UNIVERSITIES} 
                  placeholder="Rechercher votre établissement..." 
                  value={schoolName} 
                  onChange={setSchoolName} 
                />
                
                <SearchableSingleSelect 
                  label="Ville de résidence *" 
                  options={MOROCCAN_CITIES} 
                  placeholder="Rechercher votre ville..." 
                  value={city} 
                  onChange={setCity} 
                />
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>Année d'études actuelle</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['1A', '2A', 'L3', 'M1', 'M2', 'Doc'].map((year) => (
                  <button 
                    key={year} 
                    type="button"
                    onClick={() => setYearOfStudy(year)}
                    style={{ 
                      flex: 1, 
                      padding: '0.6rem 0', 
                      backgroundColor: yearOfStudy === year ? 'var(--color-primary-light)' : 'var(--color-bg)', 
                      color: yearOfStudy === year ? 'var(--color-primary)' : 'var(--color-text-main)', 
                      border: `1px solid ${yearOfStudy === year ? 'var(--color-primary)' : 'var(--color-border)'}`, 
                      borderRadius: 'var(--radius-md)', 
                      fontSize: '0.85rem', 
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--color-primary-light)', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '2rem', border: '1px solid rgba(11, 165, 255, 0.2)' }}>
              <span style={{ fontSize: '1.25rem' }}>🛡️</span>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-main)', lineHeight: 1.5 }}>
                <strong>Politique anti-fraude TAYSSIR :</strong> En soumettant vos documents, vous certifiez leur authenticité. La falsification de pièces justificatives entraînera le blocage permanent de votre compte et la retenue de vos gains.
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
              <button 
                type="button"
                onClick={() => onNavigate && onNavigate('register')}
                style={{ backgroundColor: 'transparent', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Précédent
              </button>
              <button 
                type="submit" 
                className="hover-lift" 
                disabled={loading}
                style={{ 
                  backgroundColor: loading ? 'var(--color-text-light)' : 'var(--color-primary)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.75rem 2rem', 
                  borderRadius: 'var(--radius-md)', 
                  fontSize: '0.875rem', 
                  fontWeight: 800, 
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 14px rgba(11, 165, 255, 0.2)'
                }}
              >
                {loading ? 'Soumission...' : 'SOUMETTRE À LA VALIDATION ✓'}
              </button>
            </div>

          </form>
        </div>

      </div>

      {/* Support Contact Popup Modal */}
      {showSupportModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.5)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999
        }}>
          <div className="animate-scale-up" style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            width: '100%',
            maxWidth: '460px',
            boxShadow: 'var(--shadow-lg)',
            position: 'relative'
          }}>
            <button 
              onClick={() => setShowSupportModal(false)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                border: 'none',
                background: 'transparent',
                fontSize: '1.25rem',
                cursor: 'pointer',
                color: 'var(--color-text-light)'
              }}
            >
              ✕
            </button>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>📞</span> Support TAYSSIR
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Une question concernant votre validation ? Notre équipe support est disponible pour vous accompagner du lundi au vendredi de 9h à 18h.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '1.25rem' }}>✉️</span>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', fontWeight: 600 }}>Par Email</div>
                  <a href="mailto:support@tayssir.ma" style={{ fontSize: '0.875rem', color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>support@tayssir.ma</a>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '1.25rem' }}>💬</span>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', fontWeight: 600 }}>Par Téléphone / WhatsApp</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-main)', fontWeight: 700 }}>+212 5 22 45 67 89</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                alert("Ouverture d'un ticket de support. Un conseiller va vous répondre.");
                setShowSupportModal(false);
              }}
              style={{
                width: '100%',
                padding: '0.875rem',
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Lancer le Live Chat ⚡
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
