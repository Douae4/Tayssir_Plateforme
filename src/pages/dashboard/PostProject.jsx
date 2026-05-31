import React, { useState } from 'react';
import {
  ArrowRight, Lightbulb, Shield, HelpCircle, Upload, X, Check,
  FileText, Wallet, Send,
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Btn } from '../../components/ui/Btn';
import { Alert } from '../../components/ui/Alert';
import { SkillTagInput } from '../../components/ui/SkillTagInput';
import { usePlatformConfig } from '../../hooks/usePlatformConfig';

const STEPS = [
  { id: 1, label: 'Détails', Icon: FileText },
  { id: 2, label: 'Budget', Icon: Wallet },
  { id: 3, label: 'Publication', Icon: Send },
];

const BUDGET_PRESETS = [1500, 3000, 5000, 8000, 12000, 20000];

export const PostProject = ({ onNavigate }) => {
  const platform = usePlatformConfig();
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skillTags, setSkillTags] = useState([]);
  const [categoryId, setCategoryId] = useState('1');
  const [experienceLevel, setExperienceLevel] = useState('intermediate');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const progress = Math.round((step / STEPS.length) * 100);

  const handleImageChange = (e) => {
    setErrorMsg('');
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Veuillez sélectionner une image (PNG, JPEG, GIF).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("L'image ne doit pas dépasser 5 Mo.");
      return;
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const validateStep = (s) => {
    if (s === 1) {
      if (!title.trim() || !description.trim()) {
        setErrorMsg('Renseignez le titre et la description du projet.');
        return false;
      }
    }
    if (s === 2) {
      if (!budget || !deadline) {
        setErrorMsg('Indiquez le budget et le délai souhaité.');
        return false;
      }
      if (parseFloat(budget) < 10) {
        setErrorMsg('Le budget minimum est de 10 DH.');
        return false;
      }
    }
    setErrorMsg('');
    return true;
  };

  const nextStep = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(3, s + 1));
  };

  const prevStep = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(1) || !validateStep(2)) {
      setStep(1);
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category_id', categoryId);
      formData.append('experience_level', experienceLevel);
      formData.append('budget', budget);
      formData.append('deadline', deadline);
      if (imageFile) formData.append('image', imageFile);
      if (skillTags.length) formData.append('required_skills', JSON.stringify(skillTags));

      const response = await fetch('http://localhost:8000/api/missions', {
        method: 'POST',
        headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
        body: formData,
      });
      const res = await response.json();
      if (response.ok) {
        setSuccessMsg('Votre mission a été publiée avec succès !');
        setTimeout(() => onNavigate('client-dashboard'), 1500);
      } else {
        const errs = res.errors ? Object.values(res.errors).flat().join(' ') : '';
        setErrorMsg(res.message || errs || 'Impossible de publier la mission.');
        setStep(2);
      }
    } catch {
      setErrorMsg('Une erreur réseau est survenue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout activeMenu="post" onNavigate={onNavigate} role="client">
      <div className="post-project-page page-enter">
        <header className="post-project-header">
          <div>
            <h1>Publier un projet</h1>
            <p>Trouvez les meilleurs talents étudiants au Maroc pour votre projet.</p>
          </div>
        </header>

        <div className="post-project-layout">
          <div className="post-project-main">
            <div className="card-premium post-project-progress-card">
              <div className="post-project-progress-meta">
                <span>Étape {step} sur {STEPS.length}</span>
                <span className="post-project-progress-pct">{progress}% terminé</span>
              </div>
              <div className="post-project-progress-track">
                <div className="post-project-progress-fill" style={{ width: `${progress}%` }} />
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

            {errorMsg && <Alert type="error">{errorMsg}</Alert>}
            {successMsg && <Alert type="success">{successMsg}</Alert>}

            <div className="card-premium post-project-form-card">
              {step === 1 && (
                <>
                  <h2>Détails de la mission</h2>
                  <div className="form-field">
                    <label>Titre du projet *</label>
                    <input className="input-premium" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Création de logo pour mon café" />
                  </div>
                  <div className="form-field">
                    <label>Description *</label>
                    <textarea className="input-premium" rows={6} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Décrivez votre besoin, les livrables attendus et le contexte..." />
                  </div>
                  <div className="form-field">
                    <label>Compétences recherchées</label>
                    <SkillTagInput value={skillTags} onChange={setSkillTags} />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2>Budget & délais</h2>
                  <div className="form-field">
                    <label>Catégorie *</label>
                    <select className="input-premium" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                      <option value="1">Développement Web & Mobile</option>
                      <option value="2">Design & Graphisme</option>
                      <option value="3">Rédaction & Traduction</option>
                      <option value="4">Marketing Digital</option>
                      <option value="5">Audiovisuel & Animation</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Niveau d&apos;expérience *</label>
                    <select className="input-premium" value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)}>
                      <option value="beginner">Débutant</option>
                      <option value="intermediate">Intermédiaire</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Budget estimé (DH) *</label>
                    <div className="input-with-suffix">
                      <input type="number" className="input-premium" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="5000" min={10} />
                      <span className="input-suffix">DH</span>
                    </div>
                    <div className="budget-presets">
                      {BUDGET_PRESETS.map((b) => (
                        <button key={b} type="button" className={`budget-preset${budget === String(b) ? ' is-selected' : ''}`} onClick={() => setBudget(String(b))}>
                          {b.toLocaleString('fr-FR')} DH
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-field">
                    <label>Délai souhaité *</label>
                    <input type="date" className="input-premium" value={deadline} onChange={(e) => setDeadline(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="form-field">
                    <label>Image d&apos;illustration (optionnel)</label>
                    <div className="upload-zone">
                      <input type="file" accept="image/*" onChange={handleImageChange} className="upload-zone-input" />
                      {imagePreview ? (
                        <div className="upload-zone-preview">
                          <img src={imagePreview} alt="Aperçu" />
                          <button type="button" className="upload-zone-remove" onClick={() => { setImageFile(null); setImagePreview(null); }}>
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <>
                          <Upload size={28} style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
                          <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>Glissez une image ou cliquez pour parcourir</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>PNG, JPG — max 5 Mo</div>
                        </>
                      )}
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2>Récapitulatif</h2>
                  <div className="recap-list">
                    <div><span>Titre</span><strong>{title}</strong></div>
                    <div><span>Budget</span><strong>{parseFloat(budget || 0).toLocaleString('fr-FR')} DH</strong></div>
                    <div><span>Échéance</span><strong>{deadline}</strong></div>
                    <div><span>Compétences</span><strong>{skillTags.length ? skillTags.join(', ') : '—'}</strong></div>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                    En publiant, votre mission sera visible par les freelances étudiants vérifiés. Vous recevrez des propositions par messagerie.
                  </p>
                </>
              )}

              <div className="post-project-actions">
                <button type="button" className="btn-ghost" onClick={() => (step === 1 ? onNavigate('client-dashboard') : prevStep())}>
                  {step === 1 ? 'Annuler' : 'Retour'}
                </button>
                {step < 3 ? (
                  <Btn variant="primary" onClick={nextStep}>
                    Continuer <ArrowRight size={16} style={{ marginLeft: 6, verticalAlign: 'middle' }} />
                  </Btn>
                ) : (
                  <Btn variant="primary" onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Publication...' : 'Publier la mission'}
                  </Btn>
                )}
              </div>
            </div>
          </div>

          <aside className="post-project-sidebar">
            <div className="post-project-tips-card">
              <div className="post-project-tips-title">
                <Lightbulb size={20} />
                <h3>Conseils TAYSSIR</h3>
              </div>
              <ol className="post-project-tips-list">
                <li><span>1</span> Soyez précis sur les livrables et le contexte métier.</li>
                <li><span>2</span> Fixez un budget réaliste pour attirer les meilleurs profils.</li>
                <li><span>3</span> Listez les compétences clés pour filtrer les candidatures.</li>
              </ol>
              <blockquote>Un projet bien décrit reçoit en moyenne 4× plus d&apos;offres pertinentes.</blockquote>
            </div>

            <div className="card-premium post-project-escrow-card">
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div className="icon-circle icon-circle-primary"><Shield size={18} /></div>
                <div>
                  <h3 style={{ margin: '0 0 0.35rem', fontSize: '0.9rem', fontWeight: 800 }}>Sécurité & Paiement</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                    Vos fonds sont conservés en séquestre (escrow) et libérés après validation des livrables.
                  </p>
                  <button type="button" className="link-primary" style={{ marginTop: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                    En savoir plus sur la protection
                  </button>
                </div>
              </div>
            </div>

            <div className="post-project-help-box">
              <HelpCircle size={18} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.8rem' }}>Besoin d&apos;aide ?</div>
                <a href={`mailto:${platform.support_email}`} style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                  {platform.support_email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
};
