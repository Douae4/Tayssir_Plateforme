import React, { useState } from 'react';
import {
  Bell, Upload, Shield, BadgeCheck, Clock, XCircle, AlertCircle, FileText,
  GraduationCap, MapPin, Phone, Mail, X, CheckCircle2, Info, ArrowRight, ArrowLeft,
} from 'lucide-react';
import { SearchableSingleSelect } from '../../components/ui/SearchableDropdown';
import { Alert } from '../../components/ui/Alert';
import { VerificationStatusBadge } from '../../components/ui/VerifiedBadge';
import { Avatar } from '../../components/ui/Avatar';
import { Btn } from '../../components/ui/Btn';
import { usePlatformConfig } from '../../hooks/usePlatformConfig';
import { resolveMediaUrl } from '../../utils/media';

const MOROCCAN_CITIES = ['Casablanca', 'Rabat', 'Tanger', 'Marrakech', 'Fès', 'Tétouan', 'Agadir', 'Oujda', 'Meknès', 'Kenitra', 'El Jadida', 'Mohammedia', 'Ben Guerir'];
const MOROCCAN_UNIVERSITIES = ['ENSA', 'FST', 'EST', 'OFPPT', 'EMI', 'ENSIAS', 'UM6P', 'UIR', 'ENCG', 'EMSI', 'INSEA', 'EHTP', 'Université Mohammed V - Rabat'];
const YEARS = ['1A', '2A', 'L3', 'M1', 'M2', 'Doc'];

const STEPS = [
  { id: 1, label: 'Documents', Icon: FileText },
  { id: 2, label: 'Scolarité', Icon: GraduationCap },
  { id: 3, label: 'Validation', Icon: Shield },
];

export const Verification = ({ onComplete, onNavigate, user }) => {
  const platform = usePlatformConfig();
  const verification = user?.student_verification;
  const status = verification?.verification_status || (user?.status === 'active' ? 'approved' : 'none');

  const [step, setStep] = useState(1);
  const [schoolName, setSchoolName] = useState(verification?.school_name || '');
  const [city, setCity] = useState(user?.city || '');
  const [studentCard, setStudentCard] = useState(null);
  const [diplomaFile, setDiplomaFile] = useState(null);
  const [fullName, setFullName] = useState(user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() : '');
  const [yearOfStudy, setYearOfStudy] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showSupportModal, setShowSupportModal] = useState(false);

  const docProgress = (studentCard ? 50 : 0) + (diplomaFile ? 50 : 0);
  const formProgress = schoolName && city ? 100 : schoolName || city ? 50 : 0;
  const overallProgress = status === 'approved' ? 100 : status === 'pending' ? 85 : Math.round((docProgress * 0.5 + formProgress * 0.3 + (step === 3 ? 20 : step * 10)) / 1);

  const handleFile = (setter) => (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Le fichier dépasse la limite de 5 Mo.');
      return;
    }
    setError(null);
    setter(file);
  };

  const FileDropZone = ({ label, file, onChange, icon: Icon }) => (
    <div className={`verify-upload${file ? ' is-done' : ''}`}>
      <input type="file" accept="image/jpeg,image/png,application/pdf" className="verify-upload-input" onChange={onChange} />
      <div className="verify-upload-icon">{file ? <CheckCircle2 size={24} /> : <Icon size={24} />}</div>
      <div className="verify-upload-title">{file ? file.name : label}</div>
      <div className="verify-upload-hint">JPG, PNG ou PDF — max 5 Mo</div>
    </div>
  );

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!studentCard || !diplomaFile) {
      setError('Veuillez téléverser la carte étudiant et l\'attestation de scolarité.');
      setStep(1);
      return;
    }
    if (!schoolName || !city) {
      setError('Indiquez votre établissement et votre ville.');
      setStep(2);
      return;
    }

    setError(null);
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
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Échec de la soumission.');
      setSuccess('Documents soumis avec succès. Notre équipe vous répond sous 24h.');
      if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
      setTimeout(() => onComplete(data.user), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const StatusPanel = () => {
    if (status === 'approved' || user?.status === 'active') {
      return (
        <div className="verify-status-card verify-status-approved">
          <BadgeCheck size={32} />
          <div>
            <h3>Compte vérifié</h3>
            <p>Votre statut étudiant est validé. Le badge apparaît sur votre profil public.</p>
          </div>
          <Btn variant="primary" onClick={() => onNavigate('dashboard')}>Accéder au tableau de bord</Btn>
        </div>
      );
    }
    if (status === 'pending') {
      return (
        <div className="verify-status-card verify-status-pending">
          <Clock size={32} />
          <div>
            <h3>Vérification en cours</h3>
            <p>Votre dossier est en cours d&apos;examen par notre équipe (délai moyen : 24h).</p>
          </div>
          <VerificationStatusBadge status="pending" />
        </div>
      );
    }
    if (status === 'rejected') {
      return (
        <div className="verify-status-card verify-status-rejected">
          <XCircle size={32} />
          <div>
            <h3>Dossier refusé</h3>
            <p>Les documents fournis ne permettent pas la validation. Vous pouvez soumettre un nouveau dossier ci-dessous.</p>
          </div>
          <VerificationStatusBadge status="rejected" />
        </div>
      );
    }
    return null;
  };

  return (
    <div className="verification-page page-enter">
      <header className="verification-topbar">
        <div className="verification-logo" onClick={() => onNavigate?.('landing')} role="button" tabIndex={0}>
          <div className="verification-logo-mark" />
          TAYSSIR
        </div>
        <nav className="verification-topnav">
          <button type="button" onClick={() => onNavigate?.('landing')}>Accueil</button>
          <button type="button" onClick={() => onNavigate?.('marketplace')}>Missions</button>
          <button type="button" onClick={() => setShowSupportModal(true)}>Aide</button>
          <button type="button" className="icon-btn-round" aria-label="Notifications">
            <Bell size={18} />
          </button>
          <Avatar src={resolveMediaUrl(user?.avatar)} name={fullName} size={36} />
        </nav>
      </header>

      <div className="verification-container">
        <aside className="verification-aside">
          <div className="card-premium">
            <h3>Pourquoi vérifier votre profil ?</h3>
            <ul className="verify-benefits">
              {[
                { title: 'Accéder aux missions', desc: 'Postulez aux offres rémunérées des entreprises.' },
                { title: 'Badge de confiance', desc: 'Badge « Étudiant vérifié » sur votre profil.' },
                { title: 'Paiements sécurisés', desc: 'Bénéficiez du système Escrow TAYSSIR.' },
              ].map((item, i) => (
                <li key={i}>
                  <CheckCircle2 size={16} className="verify-benefit-icon" />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" className="btn-ghost" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setShowSupportModal(true)}>
              <Phone size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
              Contacter le support
            </button>
          </div>
        </aside>

        <main className="verification-main">
          <StatusPanel />

          {(status !== 'approved' && user?.status !== 'active') && (
            <>
              <div className="card-premium verify-progress-card">
                <div className="verify-progress-header">
                  <span>Progression du dossier</span>
                  <span className="text-primary">{overallProgress}%</span>
                </div>
                <div className="post-project-progress-track">
                  <div className="post-project-progress-fill" style={{ width: `${overallProgress}%` }} />
                </div>
                <div className="post-project-steps">
                  {STEPS.map(({ id, label, Icon }) => (
                    <div key={id} className={`post-project-step${step >= id ? ' is-active' : ''}${step === id ? ' is-current' : ''}`}>
                      <Icon size={14} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <h1 className="verification-title">Vérifiez votre statut étudiant</h1>
              <p className="verification-subtitle">
                Documents confidentiels, examinés par notre équipe sous 24h ouvrées.
              </p>

              {error && <Alert type="error">{error}</Alert>}
              {success && <Alert type="success">{success}</Alert>}

              <form onSubmit={handleFormSubmit} className="card-premium verify-form-card">
                {step === 1 && (
                  <div className="verify-step-content">
                    <h2>Pièces justificatives</h2>
                    <div className="form-field">
                      <label>Carte d&apos;étudiant *</label>
                      <FileDropZone label="Téléverser votre carte d'étudiant" file={studentCard} onChange={handleFile(setStudentCard)} icon={FileText} />
                    </div>
                    <div className="form-field">
                      <label>Attestation de scolarité *</label>
                      <FileDropZone label="Téléverser votre attestation" file={diplomaFile} onChange={handleFile(setDiplomaFile)} icon={Upload} />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="verify-step-content">
                    <h2>Informations académiques</h2>
                    <div className="form-field">
                      <label>Nom complet *</label>
                      <input className="input-premium" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Comme sur vos pièces" />
                    </div>
                    <div className="verify-form-row">
                      <SearchableSingleSelect label="Université / École *" options={MOROCCAN_UNIVERSITIES} value={schoolName} onChange={setSchoolName} placeholder="Rechercher..." />
                      <SearchableSingleSelect label="Ville *" options={MOROCCAN_CITIES} value={city} onChange={setCity} placeholder="Votre ville..." />
                    </div>
                    <div className="form-field">
                      <label>Année d&apos;études</label>
                      <div className="year-pills">
                        {YEARS.map((y) => (
                          <button key={y} type="button" className={`year-pill${yearOfStudy === y ? ' is-selected' : ''}`} onClick={() => setYearOfStudy(y)}>
                            {y}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="verify-step-content">
                    <h2>Confirmation</h2>
                    <div className="verify-policy">
                      <Info size={20} />
                      <p>
                        <strong>Politique anti-fraude :</strong> Vous certifiez l&apos;authenticité des documents. Toute falsification entraîne la suspension définitive du compte.
                      </p>
                    </div>
                    <div className="recap-list">
                      <div><span>Établissement</span><strong>{schoolName || '—'}</strong></div>
                      <div><span>Ville</span><strong>{city || '—'}</strong></div>
                      <div><span>Documents</span><strong>{studentCard && diplomaFile ? 'Complets' : 'Incomplets'}</strong></div>
                    </div>
                  </div>
                )}

                <div className="post-project-actions">
                  <button type="button" className="btn-ghost" onClick={() => (step === 1 ? onNavigate?.('register') : setStep((s) => s - 1))}>
                    <ArrowLeft size={16} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                    {step === 1 ? 'Retour' : 'Précédent'}
                  </button>
                  {step < 3 ? (
                    <Btn variant="primary" type="button" onClick={() => {
                      if (step === 1 && (!studentCard || !diplomaFile)) {
                        setError('Téléversez les deux documents.');
                        return;
                      }
                      setError(null);
                      setStep((s) => s + 1);
                    }}>
                      Continuer <ArrowRight size={16} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
                    </Btn>
                  ) : (
                    <Btn variant="primary" type="submit" disabled={loading}>
                      {loading ? 'Envoi...' : 'Soumettre à la validation'}
                    </Btn>
                  )}
                </div>
              </form>
            </>
          )}
        </main>
      </div>

      {showSupportModal && (
        <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(4px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="modal-panel card-premium" style={{ maxWidth: 440, width: '100%', padding: '2rem', position: 'relative' }}>
            <button type="button" onClick={() => setShowSupportModal(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={20} />
            </button>
            <h3 style={{ fontWeight: 900, marginBottom: '0.75rem' }}>Support TAYSSIR</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
              Lun–Ven, 9h–18h. Notre équipe répond sous 24h.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href={`mailto:${platform.support_email}`} className="verify-contact-row">
                <Mail size={18} />
                <div>
                  <span>Email</span>
                  <strong>{platform.support_email}</strong>
                </div>
              </a>
              <div className="verify-contact-row">
                <MapPin size={18} />
                <div>
                  <span>Plateforme</span>
                  <strong>Maroc — support en ligne</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
