import React, { useState, useEffect } from 'react';
import { DollarSign, Lock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Btn } from '../../components/ui/Btn';
import { Avatar } from '../../components/ui/Avatar';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const AdminRevenus = () => {
  const [stats, setStats] = useState({ total_revenue: 0, pending_escrow: 0, withdrawal_requests: [] });
  const [loading, setLoading] = useState(true);
  const [actioningId, setActioningId] = useState(null);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/admin/revenues', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Error fetching revenue statistics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleWithdrawalAction = async (requestId, action) => {
    const confirmMsg = action === 'approve' 
      ? "Êtes-vous sûr de vouloir approuver cette demande de retrait ? Le montant a déjà été déduit du solde de l'étudiant."
      : "Êtes-vous sûr de vouloir rejeter cette demande de retrait ? Le montant sera remboursé sur le portefeuille de l'étudiant.";
    
    if (!window.confirm(confirmMsg)) return;

    setActioningId(requestId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/admin/withdrawals/${requestId}/${action}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        alert(action === 'approve' ? "Demande de retrait approuvée avec succès." : "Demande de retrait rejetée et fonds remboursés.");
        fetchStats();
      } else {
        const res = await response.json();
        alert(res.message || "Une erreur est survenue.");
      }
    } catch (err) {
      console.error("Error updating withdrawal request status:", err);
      alert("Une erreur de réseau est survenue.");
    } finally {
      setActioningId(null);
    }
  };

  if (loading) {
    return <div style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '3rem' }}>Chargement des données financières...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SectionHeader 
        title="Gestion des Revenus & Escrow" 
        subtitle="Suivi des commissions de la plateforme, des fonds bloqués en escrow et validation des demandes de retraits étudiants."
      />

      {/* Grid containing revenue summaries */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        
        {/* Total Platform Revenue Card */}
        <Card style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Revenus Totaux Collectés (Commission 10%)
              </div>
              <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--color-success)', letterSpacing: '-1px' }}>
                {stats.total_revenue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} <span style={{ fontSize: '1.25rem' }}>MAD</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
                Somme accumulée sur tous les contrats terminés.
              </div>
            </div>
            <DollarSign size={40} style={{ opacity: 0.15, color: 'var(--color-success)' }} />
          </div>
        </Card>

        {/* Pending Escrow Funds Card */}
        <Card style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Fonds Actuellement en Escrow (Sécurisés)
              </div>
              <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--color-primary)', letterSpacing: '-1px' }}>
                {stats.pending_escrow.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} <span style={{ fontSize: '1.25rem' }}>MAD</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
                Fonds bloqués pour les missions en cours ou en litige.
              </div>
            </div>
            <Lock size={40} style={{ opacity: 0.15, color: 'var(--color-primary)' }} />
          </div>
        </Card>

      </div>

      {/* Withdrawal Requests table */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', margin: 0 }}>
            Demandes de retrait bancaire (RIB)
          </h2>
          <Badge type="info">{stats.withdrawal_requests.length} demandes au total</Badge>
        </div>

        {stats.withdrawal_requests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--color-text-muted)' }}>
            Aucune demande de retrait soumise pour le moment.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                  <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Étudiant</th>
                  <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Montant demandé</th>
                  <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Coordonnées Bancaires (RIB)</th>
                  <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Date de demande</th>
                  <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Statut</th>
                  <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {stats.withdrawal_requests.map((req) => (
                  <tr key={req.id} style={{ borderBottom: '1px solid var(--color-border)', verticalAlign: 'middle' }}>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Avatar src={req.user?.avatar} name={`${req.user?.first_name} ${req.user?.last_name}`} size="sm" />
                        <div>
                          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                            {req.user ? `${req.user.first_name} ${req.user.last_name}` : "Utilisateur inconnu"}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{req.user?.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                      {parseFloat(req.amount).toFixed(2)} MAD
                    </td>
                    <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--color-text-main)' }}>
                      {req.bank_details}
                    </td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      {new Date(req.created_at).toLocaleDateString('fr-FR', {
                        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <Badge type={
                        req.status === 'approved' ? 'success' :
                        req.status === 'rejected' ? 'danger' : 'warning'
                      }>
                        {req.status === 'approved' ? 'Validé' :
                         req.status === 'rejected' ? 'Refusé' : 'En attente'}
                      </Badge>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      {req.status === 'pending' ? (
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <Btn 
                            variant="success" 
                            size="sm"
                            disabled={actioningId !== null} 
                            onClick={() => handleWithdrawalAction(req.id, 'approve')}
                          >
                            Approuver
                          </Btn>
                          <Btn 
                            variant="danger" 
                            size="sm"
                            disabled={actioningId !== null} 
                            onClick={() => handleWithdrawalAction(req.id, 'reject')}
                          >
                            Rejeter
                          </Btn>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                          Aucune action requise
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};
