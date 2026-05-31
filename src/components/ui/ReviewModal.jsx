import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import { Btn } from './Btn';

const StarRating = ({ value, onChange, label }) => (
  <div style={{ marginBottom: '1rem' }}>
    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>{label}</div>
    <div style={{ display: 'flex', gap: '4px' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <Star size={22} style={{ color: n <= value ? '#f59e0b' : '#e2e8f0', fill: n <= value ? '#f59e0b' : 'none' }} />
        </button>
      ))}
    </div>
  </div>
);

export const ReviewModal = ({ contract, onClose, onSuccess }) => {
  const [rating, setRating] = useState(5);
  const [quality, setQuality] = useState(5);
  const [deadline, setDeadline] = useState(5);
  const [communication, setCommunication] = useState(5);
  const [professionalism, setProfessionalism] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/contracts/${contract.id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating,
          quality_rating: quality,
          deadline_rating: deadline,
          communication_rating: communication,
          professionalism_rating: professionalism,
          comment: comment.trim() || null,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        onSuccess?.(data);
        onClose();
      } else {
        setError(data.message || 'Impossible d\'enregistrer l\'avis.');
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
        <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Évaluer le freelance</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          {contract?.mission?.title || 'Projet terminé'}
        </p>
        {error && (
          <div style={{ backgroundColor: '#fef2f2', color: '#dc2626', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <StarRating value={rating} onChange={setRating} label="Note globale" />
          <StarRating value={quality} onChange={setQuality} label="Qualité du travail" />
          <StarRating value={deadline} onChange={setDeadline} label="Respect des délais" />
          <StarRating value={communication} onChange={setCommunication} label="Communication" />
          <StarRating value={professionalism} onChange={setProfessionalism} label="Professionnalisme" />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Commentaire optionnel..."
            rows={4}
            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', fontSize: '0.875rem', resize: 'vertical', boxSizing: 'border-box', marginBottom: '1.5rem' }}
          />
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <Btn variant="secondary" type="button" onClick={onClose}>Annuler</Btn>
            <Btn variant="primary" type="submit" disabled={submitting}>
              {submitting ? 'Envoi...' : 'Publier l\'avis'}
            </Btn>
          </div>
        </form>
      </div>
    </div>
  );
};
