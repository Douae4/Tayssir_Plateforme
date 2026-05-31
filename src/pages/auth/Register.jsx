import React, { useState, useEffect } from 'react';
import { AuthLayout } from './AuthLayout';
import { useLanguage } from '../../context/LanguageContext';
import { Mail, Lock, Globe, Briefcase } from 'lucide-react';
import { normalizeUser } from '../../utils/media';

export const Register = ({ onNext, onNavigate, initialMode }) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState(initialMode || 'register'); // 'register' | 'login'
  const [role, setRole] = useState('student'); // 'student' | 'client'
  
  useEffect(() => {
    if (initialMode) {
      setMode(initialMode);
    }
  }, [initialMode]);
  
  // Form fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  
  // Forgot password flow states
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Email validation helper
  const isStudentEmail = (emailStr) => {
    const studentDomains = ['.edu', '.ma', 'student', 'univ', 'ecole', 'class'];
    return studentDomains.some(domain => emailStr.toLowerCase().includes(domain));
  };

  const imageContent = (
    <>
      <h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>
        {mode === 'register' 
          ? "Rejoignez la plus grande communauté de freelancers étudiants au Maroc" 
          : "Propulsez vos projets avec des talents académiques de premier plan"}
      </h1>
      <p style={{ fontSize: '1.125rem', lineHeight: 1.6, opacity: 0.9, marginBottom: '2.5rem' }}>
        {mode === 'register'
          ? "Développez votre potentiel, gagnez de l'expérience et financez vos études en proposant vos services aux entreprises locales."
          : "Connectez-vous à une réserve d'étudiants qualifiés des meilleures universités et écoles marocaines pour vos services digitaux."}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255, 255, 255, 0.1)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)', backdropFilter: 'blur(10px)' }}>
        <div style={{ display: 'flex' }}>
          {[1,2,3].map(i => (
            <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid white', marginLeft: i > 1 ? '-12px' : '0' }} />
          ))}
        </div>
        <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>
          Rejoignez plus de <span style={{ color: '#0BA5FF' }}>1,000+</span> étudiants actifs au Maroc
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
    transition: 'all 0.2s ease',
    backgroundColor: 'var(--color-bg)',
    color: 'var(--color-text-main)'
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Front-end validations
    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }

    if (mode === 'register') {
      if (!firstName.trim() || !lastName.trim()) {
        setError('Le prénom et le nom sont requis.');
        return;
      }
      if (role === 'student' && !dateOfBirth) {
        setError('La date de naissance est requise pour les étudiants.');
        return;
      }
      if (role === 'student' && !isStudentEmail(email)) {
        // Display warning but don't hard block, or display recommendation
        console.log('Non-standard student email');
      }
    }

    setLoading(true);

    const endpoint = mode === 'register' 
      ? 'http://localhost:8000/api/auth/register' 
      : 'http://localhost:8000/api/auth/login';

    const payload = mode === 'register' 
      ? { 
          first_name: firstName,
          last_name: lastName,
          email, 
          password, 
          role,
          date_of_birth: role === 'student' ? dateOfBirth : null,
          company_name: role === 'client' ? companyName : null,
          company_website: role === 'client' ? companyWebsite : null
        } 
      : { email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Une erreur est survenue.');
      }

      // Success
      const userData = normalizeUser(data.user);
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setSuccess(mode === 'register' ? 'Compte créé avec succès !' : 'Connexion réussie !');
      
      setTimeout(() => {
        setLoading(false);
        onNext(userData);
      }, 1000);

    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Simulated Third-party OAuth
  const handleThirdPartySignIn = (provider) => {
    setError(null);
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const mockUser = {
        id: Math.floor(Math.random() * 1000) + 10,
        first_name: provider === 'Google' ? 'Hamza' : 'Douae',
        last_name: provider === 'Google' ? 'Alami' : 'Sbai',
        email: `${provider.toLowerCase()}user@tayssir.ma`,
        role: role,
        status: role === 'student' ? 'pending' : 'active',
        created_at: new Date().toISOString(),
        student_verification: null,
        wallet: { balance: 0 }
      };

      localStorage.setItem('token', 'mock-oauth-token-xyz');
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      setSuccess(`Connexion avec ${provider} réussie !`);
      
      setTimeout(() => {
        setLoading(false);
        onNext(mockUser);
      }, 800);
    }, 1000);
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!forgotEmail.trim()) {
      setError("Veuillez saisir votre adresse e-mail.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email: forgotEmail })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Une erreur est survenue.');
      }
      setSuccess("Un e-mail de réinitialisation contenant un code sécurisé à 6 chiffres a été simulé et enregistré dans les journaux système.");
      setMode('verify_code');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCodeSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!resetToken.trim()) {
      setError("Veuillez saisir le code de vérification.");
      return;
    }
    if (resetToken.length !== 6) {
      setError("Le code doit contenir exactement 6 chiffres.");
      return;
    }
    // Proceed to set the new password
    setMode('reset');
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (newPassword.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: forgotEmail,
          token: resetToken,
          password: newPassword,
          password_confirmation: confirmPassword
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Une erreur est survenue.');
      }
      setSuccess("Votre mot de passe a été réinitialisé avec succès ! Vous pouvez maintenant vous connecter.");
      setMode('login');
      // Clear wizard states
      setForgotEmail('');
      setResetToken('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (mode === 'forgot' || mode === 'verify_code' || mode === 'reset') {
    return (
      <AuthLayout imageContent={imageContent} onNavigate={onNavigate}>
        <div className="animate-fade-in">
          
          {/* Error and Success banners */}
          {error && (
            <div style={{ backgroundColor: '#fff5f5', color: '#e53e3e', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.85rem', border: '1px solid #fed7d7', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>⚠️</span> {error}
            </div>
          )}

          {success && (
            <div style={{ backgroundColor: '#f0fdf4', color: '#166534', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.85rem', border: '1px solid #dcfce7', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>✓</span> {success}
            </div>
          )}

          {/* Mode: Forgot Password */}
          {mode === 'forgot' && (
            <>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
                Mot de passe oublié
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.875rem' }}>
                Saisissez votre adresse e-mail et nous vous enverrons un code de réinitialisation sécurisé.
              </p>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleForgotSubmit}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                    Adresse e-mail *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="email" 
                      placeholder="contact@tayssir.ma" 
                      style={{...inputStyle, paddingRight: '2.5rem'}} 
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      required 
                    />
                    <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)', display: 'flex' }}><Mail size={18} /></span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="hover-lift" 
                  disabled={loading}
                  style={{ 
                    width: '100%', 
                    padding: '0.875rem', 
                    backgroundColor: loading ? 'var(--color-text-light)' : 'var(--color-primary)', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: 'var(--radius-md)', 
                    fontWeight: 700, 
                    fontSize: '0.95rem', 
                    cursor: loading ? 'not-allowed' : 'pointer', 
                    marginTop: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s',
                    boxShadow: loading ? 'none' : '0 4px 14px rgba(11, 165, 255, 0.2)'
                  }}
                >
                  {loading ? 'Envoi en cours...' : 'Envoyer le code de vérification'}
                </button>
              </form>

              <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '2rem' }}>
                <span 
                  onClick={() => { setMode('login'); setError(null); setSuccess(null); }} 
                  style={{ fontWeight: 700, color: 'var(--color-primary)', cursor: 'pointer' }}
                >
                  Retour à la connexion
                </span>
              </p>
            </>
          )}

          {/* Mode: Verify Code */}
          {mode === 'verify_code' && (
            <>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
                Vérification du code
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.875rem' }}>
                Un code de validation sécurisé a été généré et enregistré dans les journaux système de TAYSSIR. Saisissez ce code pour continuer.
              </p>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleVerifyCodeSubmit}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                    Code sécurisé à 6 chiffres *
                  </label>
                  <input 
                    type="text" 
                    placeholder="123456" 
                    maxLength={6}
                    style={{ ...inputStyle, letterSpacing: '8px', textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }} 
                    value={resetToken}
                    onChange={e => setResetToken(e.target.value.replace(/\D/g, ''))}
                    required 
                  />
                </div>

                <button 
                  type="submit" 
                  className="hover-lift" 
                  style={{ 
                    width: '100%', 
                    padding: '0.875rem', 
                    backgroundColor: 'var(--color-primary)', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: 'var(--radius-md)', 
                    fontWeight: 700, 
                    fontSize: '0.95rem', 
                    cursor: 'pointer', 
                    marginTop: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s',
                    boxShadow: '0 4px 14px rgba(11, 165, 255, 0.2)'
                  }}
                >
                  Valider le code
                </button>
              </form>

              <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '2rem' }}>
                <span 
                  onClick={() => { setMode('forgot'); setError(null); setSuccess(null); }} 
                  style={{ fontWeight: 700, color: 'var(--color-primary)', cursor: 'pointer' }}
                >
                  Renvoyer le code
                </span>
              </p>
            </>
          )}

          {/* Mode: Reset Password */}
          {mode === 'reset' && (
            <>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
                Définir le nouveau mot de passe
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.875rem' }}>
                Veuillez saisir votre nouveau mot de passe.
              </p>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleResetSubmit}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                    Nouveau mot de passe *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      style={{...inputStyle, paddingRight: '2.5rem'}} 
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      required 
                    />
                    <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)', display: 'flex' }}><Lock size={18} /></span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
                    8 caractères minimum requis.
                  </p>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                    Confirmer le nouveau mot de passe *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      style={{...inputStyle, paddingRight: '2.5rem'}} 
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      required 
                    />
                    <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)', display: 'flex' }}><Lock size={18} /></span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="hover-lift" 
                  disabled={loading}
                  style={{ 
                    width: '100%', 
                    padding: '0.875rem', 
                    backgroundColor: loading ? 'var(--color-text-light)' : 'var(--color-primary)', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: 'var(--radius-md)', 
                    fontWeight: 700, 
                    fontSize: '0.95rem', 
                    cursor: loading ? 'not-allowed' : 'pointer', 
                    marginTop: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s',
                    boxShadow: loading ? 'none' : '0 4px 14px rgba(11, 165, 255, 0.2)'
                  }}
                >
                  {loading ? 'Réinitialisation...' : 'Valider le nouveau mot de passe'}
                </button>
              </form>
            </>
          )}

        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout imageContent={imageContent} onNavigate={onNavigate}>
      <div className="animate-fade-in">
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
          {mode === 'register' ? 'Créer un compte' : 'Se connecter'}
        </h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.875rem' }}>
          {mode === 'register' 
            ? "Découvrez les opportunités sur TAYSSIR dès aujourd'hui." 
            : "Bon retour ! Connectez-vous à votre espace TAYSSIR."}
        </p>

        {/* Error and Success banners */}
        {error && (
          <div style={{ 
            backgroundColor: '#fff5f5', 
            color: '#e53e3e', 
            padding: '0.875rem 1rem', 
            borderRadius: 'var(--radius-md)', 
            marginBottom: '1.5rem',
            fontSize: '0.85rem',
            border: '1px solid #fed7d7',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>⚠️</span> {error}
          </div>
        )}

        {success && (
          <div style={{ 
            backgroundColor: '#f0fdf4', 
            color: '#166534', 
            padding: '0.875rem 1rem', 
            borderRadius: 'var(--radius-md)', 
            marginBottom: '1.5rem',
            fontSize: '0.85rem',
            border: '1px solid #dcfce7',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>✓</span> {success}
          </div>
        )}

        {/* Role Tabs for Register Mode */}
        {mode === 'register' && (
          <div style={{ display: 'flex', borderBottom: '2px solid var(--color-border)', marginBottom: '1.5rem' }}>
            <button 
              type="button"
              onClick={() => { setRole('student'); setError(null); }}
              style={{ 
                flex: 1, 
                padding: '0.75rem 0', 
                background: 'transparent', 
                border: 'none', 
                borderBottom: role === 'student' ? '2px solid var(--color-primary)' : '2px solid transparent', 
                marginBottom: '-2px', 
                fontWeight: 700, 
                fontSize: '0.875rem',
                color: role === 'student' ? 'var(--color-primary)' : 'var(--color-text-muted)', 
                cursor: 'pointer', 
                transition: 'all 0.2s' 
              }}
            >
              🎓 Étudiant (Freelance)
            </button>
            <button 
              type="button"
              onClick={() => { setRole('client'); setError(null); }}
              style={{ 
                flex: 1, 
                padding: '0.75rem 0', 
                background: 'transparent', 
                border: 'none', 
                borderBottom: role === 'client' ? '2px solid var(--color-primary)' : '2px solid transparent', 
                marginBottom: '-2px', 
                fontWeight: 700, 
                fontSize: '0.875rem',
                color: role === 'client' ? 'var(--color-primary)' : 'var(--color-text-muted)', 
                cursor: 'pointer', 
                transition: 'all 0.2s' 
              }}
            >
              💼 Client (Entreprise)
            </button>
          </div>
        )}

        {/* Form */}
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleFormSubmit}>
          {mode === 'register' && (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                  Prénom *
                </label>
                <input 
                  type="text" 
                  placeholder="Amine" 
                  style={inputStyle} 
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  required 
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                  Nom *
                </label>
                <input 
                  type="text" 
                  placeholder="Rachidi" 
                  style={inputStyle} 
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  required 
                />
              </div>
            </div>
          )}

          {mode === 'register' && role === 'student' && (
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                Date de naissance *
              </label>
              <input 
                type="date" 
                style={inputStyle} 
                value={dateOfBirth}
                onChange={e => setDateOfBirth(e.target.value)}
                required 
              />
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
              {mode === 'register' && role === 'student' ? 'Email universitaire / pro *' : 'Adresse e-mail *'}
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="email" 
                placeholder={role === 'student' && mode === 'register' ? "prenom.nom@ecole.ma" : "contact@entreprise.com"} 
                style={{...inputStyle, paddingRight: '2.5rem'}} 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required 
              />
              <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)', display: 'flex' }}><Mail size={18} /></span>
            </div>
            {mode === 'register' && role === 'student' && (
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
                Utilisez l'e-mail de votre établissement (.ma, .edu, etc.)
              </p>
            )}
          </div>

          {mode === 'register' && role === 'client' && (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                  Nom d'entreprise (Optionnel)
                </label>
                <input 
                  type="text" 
                  placeholder="Tayssir Corp" 
                  style={inputStyle} 
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.375rem', color: 'var(--color-text-main)' }}>
                  Site web (Optionnel)
                </label>
                <input 
                  type="url" 
                  placeholder="https://tayssir.ma" 
                  style={inputStyle} 
                  value={companyWebsite}
                  onChange={e => setCompanyWebsite(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.375rem' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-main)' }}>Mot de passe *</label>
              {mode === 'login' && (
                <a href="#" onClick={(e) => { e.preventDefault(); setMode('forgot'); setError(null); setSuccess(null); }} style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600 }}>Oublié ?</a>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              <input 
                type="password" 
                placeholder="••••••••" 
                style={{...inputStyle, paddingRight: '2.5rem'}} 
                value={password}
                onChange={e => setPassword(e.target.value)}
                required 
              />
              <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)', display: 'flex' }}><Lock size={18} /></span>
            </div>
            {mode === 'register' && (
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
                8 caractères minimum requis.
              </p>
            )}
          </div>

          <button 
            type="submit" 
            className="hover-lift" 
            disabled={loading}
            style={{ 
              width: '100%', 
              padding: '0.875rem', 
              backgroundColor: loading ? 'var(--color-text-light)' : 'var(--color-primary)', 
              color: 'white', 
              border: 'none', 
              borderRadius: 'var(--radius-md)', 
              fontWeight: 700, 
              fontSize: '0.95rem', 
              cursor: loading ? 'not-allowed' : 'pointer', 
              marginTop: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s',
              boxShadow: loading ? 'none' : '0 4px 14px rgba(11, 165, 255, 0.2)'
            }}
          >
            {loading ? 'Chargement en cours...' : (mode === 'register' ? "S'inscrire" : 'Se connecter')}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }}></div>
          <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Ou continuer avec</div>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }}></div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            type="button" 
            onClick={() => handleThirdPartySignIn('Google')} 
            disabled={loading}
            className="hover-lift" 
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', color: 'var(--color-text-main)', transition: 'all 0.15s' }}
          >
            <span style={{ display: 'flex', alignItems: 'center', marginRight: '4px' }}><Globe size={18} /></span> Google
          </button>
          <button 
            type="button" 
            onClick={() => handleThirdPartySignIn('LinkedIn')} 
            disabled={loading}
            className="hover-lift" 
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', color: 'var(--color-text-main)', transition: 'all 0.15s' }}
          >
            <span style={{ color: '#0077b5', display: 'flex', alignItems: 'center', marginRight: '4px' }}><Briefcase size={18} /></span> LinkedIn
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '2rem' }}>
          {mode === 'register' ? (
            <>
              {t('already_have_account')}{' '}
              <span 
                onClick={() => { onNavigate('login'); setError(null); }} 
                style={{ fontWeight: 700, color: 'var(--color-primary)', cursor: 'pointer' }}
              >
                {t('sign_in')}
              </span>
            </>
          ) : (
            <>
              {t('dont_have_account')}{' '}
              <span 
                onClick={() => { onNavigate('register'); setError(null); }} 
                style={{ fontWeight: 700, color: 'var(--color-primary)', cursor: 'pointer' }}
              >
                {t('sign_up')}
              </span>
            </>
          )}
        </p>
      </div>
    </AuthLayout>
  );
};
