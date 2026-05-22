import React, { useState, useEffect } from 'react';
import { Lock, ShieldCheck, CheckCircle, DollarSign, CreditCard } from 'lucide-react';
import { C } from '../../constants/theme';
import { Card } from '../../components/ui/Card';
import { Btn } from '../../components/ui/Btn';
import { Badge } from '../../components/ui/Badge';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const WalletView = () => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [depositAmount, setDepositAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('token');

  const fetchWalletData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/wallet', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      if (!response.ok) throw new Error('Impossible de charger le solde.');
      const data = await response.json();
      setBalance(data.balance);
      setTransactions(data.transactions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWalletData();
  }, []);

  const handleDepositSubmit = async (e) => {
    e.preventDefault();
    if (!depositAmount || isNaN(depositAmount) || Number(depositAmount) < 10) {
      setError('Veuillez entrer un montant valide (min. 10 DH)');
      return;
    }

    setSubmitLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch('http://localhost:8000/api/wallet/deposit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify({ amount: Number(depositAmount) })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Le dépôt a échoué.');
      }

      setMessage(`Rechargement réussi de +${depositAmount} DH !`);
      setBalance(data.balance);
      setDepositAmount('');
      // Refresh transactions
      fetchWalletData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: 'var(--color-text-muted)' }}>
        Chargement de votre portefeuille...
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Balance Card and Deposit */}
      <div style={{ flex: 1, minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Glassmorphism Wallet balance display */}
        <div style={{ 
          background: 'linear-gradient(135deg, #0ea5e9, #2563eb)', 
          borderRadius: 'var(--radius-lg)', 
          padding: '2rem', 
          color: 'white', 
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Background circles */}
          <div style={{ position: 'absolute', right: '-20px', bottom: '-20px', width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
          <div style={{ position: 'absolute', right: '40px', top: '-10px', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)' }}></div>

          <div style={{ fontSize: '0.875rem', fontWeight: 600, opacity: 0.85, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
            Solde Disponible (TAYSSIR Escrow)
          </div>
          <div style={{ fontSize: '3rem', fontWeight: 900, display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            {balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}
            <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>DH</span>
          </div>
          <div style={{ fontSize: '0.75rem', marginTop: '1.5rem', opacity: 0.9, backgroundColor: 'rgba(255,255,255,0.15)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={12} />
            <span>Fonds sécurisés par le système de séquestre</span>
          </div>
        </div>

        {/* Deposit Simulated Funds Card */}
        <Card>
          <SectionHeader title="Recharger mon solde (Simulation)" />
          
          {message && (
            <div style={{ backgroundColor: 'var(--color-success-light)', color: 'var(--color-success)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', marginBottom: '1rem', fontWeight: 700 }}>
              {message}
            </div>
          )}

          {error && (
            <div style={{ backgroundColor: 'var(--color-danger-bg)', color: 'var(--color-danger)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', marginBottom: '1rem', fontWeight: 700 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleDepositSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Montant à déposer (DH)</label>
              <input 
                type="number"
                placeholder="Ex: 500"
                value={depositAmount}
                onChange={e => setDepositAmount(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-bg)',
                  color: 'var(--color-text-main)',
                  outline: 'none',
                  fontSize: '1rem'
                }}
              />
            </div>
            <Btn variant="primary" style={{ padding: '0.875rem 1.5rem' }} disabled={submitLoading}>
              {submitLoading ? 'Rechargement...' : 'Déposer →'}
            </Btn>
          </form>
        </Card>

      </div>

      {/* Transaction History Card */}
      <div style={{ flex: 2, minWidth: '320px' }}>
        <Card style={{ height: '100%' }}>
          <SectionHeader title="Historique des transactions" />
          
          {transactions.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left', color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <th style={{ padding: '10px 14px' }}>TYPE & DESCRIPTION</th>
                    <th style={{ padding: '10px 14px' }}>DATE</th>
                    <th style={{ padding: '10px 14px', textAlign: 'right' }}>MONTANT</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(tx => (
                    <tr key={tx.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '1rem 14px' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-bg)', flexShrink: 0 }}>
                            {tx.type === 'deposit' ? (
                              <DollarSign size={16} style={{ color: '#10b981' }} />
                            ) : tx.type === 'escrow_hold' ? (
                              <Lock size={16} style={{ color: '#ef4444' }} />
                            ) : (
                              <CheckCircle size={16} style={{ color: '#10b981' }} />
                            )}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--color-text-main)' }}>{tx.type === 'deposit' ? 'Dépôt par carte' : tx.description}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>ID: {tx.uuid || tx.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '1rem 14px', color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
                        {new Date(tx.created_at).toLocaleDateString('fr-FR', {
                          day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </td>
                      <td style={{ 
                        padding: '1rem 14px', 
                        textAlign: 'right', 
                        fontWeight: 800, 
                        color: tx.type === 'deposit' || tx.type === 'payout' ? '#10b981' : '#ef4444' 
                      }}>
                        {tx.type === 'deposit' || tx.type === 'payout' ? '+' : '-'} {tx.amount} DH
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--color-text-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <CreditCard size={40} style={{ color: 'var(--color-text-muted)' }} />
              </div>
              <div style={{ fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>Aucune transaction</div>
              <div>Votre historique de paiement apparaîtra ici.</div>
            </div>
          )}
        </Card>
      </div>

    </div>
  );
};
