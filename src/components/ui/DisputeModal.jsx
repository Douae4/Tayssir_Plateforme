import React, { useState } from 'react';
import { X, Paperclip } from 'lucide-react';
import { Btn } from './Btn';

const CATEGORIES = [
  { value: 'non_delivery', label: 'Non-livraison' },
  { value: 'poor_quality', label: 'Mauvaise qualité' },
  { value: 'no_communication', label: 'Non-communication' },
  { value: 'other', label: 'Autre' },
];

export const DisputeModal = ({ contract, onClose, onSuccess }) => {
  const [category, setCategory] = useState('non_delivery');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (description.trim().length < 10) {
      setError('Veuillez décrire le problème (minimum 10 caractères).');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('category', category);
      formData.append('description', description.trim());
      files.forEach((file) => formData.append('attachments[]', file));

      const response = await fetch(`http://localhost:8000/api/contracts/${contract.id}/dispute`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });
      const data = await response.json();
      if (response.ok) {
        onSuccess?.(data);
        onClose();
      } else {
        setError(data.message || 'Impossible d\'ouvrir la réclamation.');
      }
    } catch {
      setError('Erreur de connexion au serveur.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="modal-panel" style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', maxWidth: '520px', width: '100%', padding: '2rem', boxShadow: 'var(--shadow-xl)', position: 'relative' }}>
        <button type="button" onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)' }}>
          <X size={22} />
        </button>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Ouvrir une réclamation</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          {contract?.mission?.title || 'Contrat actif'}
        </p>
        {error && (
          <div style={{ backgroundColor: '#fef2f2', color: '#dc2626', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Motif</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', marginBottom: '1rem', fontSize: '0.875rem' }}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Description détaillée</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Décrivez le problème rencontré..."
            rows={5}
            required
            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', fontSize: '0.875rem', resize: 'vertical', boxSizing: 'border-box', marginBottom: '1rem' }}
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem', cursor: 'pointer' }}>
            <Paperclip size={14} /> Pièces jointes (PDF, images, max 5)
          </label>
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))}
            style={{ marginBottom: '1.5rem', fontSize: '0.8rem' }}
          />
          {files.length > 0 && (
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
              {files.map((f) => f.name).join(', ')}
            </div>
          )}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <Btn variant="secondary" type="button" onClick={onClose}>Annuler</Btn>
            <Btn variant="primary" type="submit" disabled={submitting} style={{ backgroundColor: '#ef4444' }}>
              {submitting ? 'Envoi...' : 'Soumettre la réclamation'}
            </Btn>
          </div>
        </form>
      </div>
    </div>
  );
};
