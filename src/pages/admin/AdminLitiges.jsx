import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Btn } from '../../components/ui/Btn';
import { Avatar } from '../../components/ui/Avatar';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const AdminLitiges = () => {
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [loadingChat, setLoadingChat] = useState(false);
  const [resolving, setResolving] = useState(false);

  const fetchDisputes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/admin/disputes', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setDisputes(data.disputes || []);
        
        // Auto-select first dispute if available
        if (data.disputes && data.disputes.length > 0 && !selectedDispute) {
          setSelectedDispute(data.disputes[0]);
        }
      }
    } catch (err) {
      console.error("Error fetching disputes:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchChatMessages = async (dispute) => {
    if (!dispute) return;
    setLoadingChat(true);
    setChatMessages([]);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/admin/disputes/${dispute.id}/messages`, {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setChatMessages(data.messages || []);
      }
    } catch (err) {
      console.error("Error fetching chat messages:", err);
    } finally {
      setLoadingChat(false);
    }
  };

  useEffect(() => {
    fetchDisputes();
    const interval = setInterval(fetchDisputes, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedDispute) {
      fetchChatMessages(selectedDispute);
    }
  }, [selectedDispute]);

  const handleResolve = async (action) => {
    if (!selectedDispute) return;
    const actionLabel = action === 'release_to_student' ? "Libérer les fonds pour l'Étudiant" : "Rembourser le Client (100%)";
    const confirmMsg = `Voulez-vous vraiment clore ce litige par l'action suivante : "${actionLabel}" ?`;
    
    if (!window.confirm(confirmMsg)) return;

    setResolving(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/admin/disputes/${selectedDispute.id}/resolve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ action })
      });

      if (response.ok) {
        alert("Le litige a été résolu avec succès !");
        
        // Refresh dispute list and update selection
        const oldId = selectedDispute.id;
        setSelectedDispute(null);
        await fetchDisputes();
      } else {
        const res = await response.json();
        alert(res.message || "Une erreur est survenue.");
      }
    } catch (err) {
      console.error("Error resolving dispute:", err);
      alert("Une erreur de réseau est survenue.");
    } finally {
      setResolving(false);
    }
  };

  if (loading) {
    return <div style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '3rem' }}>Chargement des litiges...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: 'calc(100vh - 8rem)' }}>
      <SectionHeader 
        title="Centre d'Arbitrage des Litiges" 
        subtitle="Examinez les réclamations des clients ou étudiants, accédez à leurs historiques de chat et décidez du versement ou remboursement de l'escrow."
      />

      <div style={{ display: 'flex', gap: '1.5rem', flex: 1, minHeight: 0 }}>
        
        {/* Left column: Disputes list */}
        <div style={{ flex: '1', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', maxW: '400px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>
            Litiges Signalés ({disputes.length})
          </h3>
          
          {disputes.length === 0 ? (
            <Card style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              Aucun litige signalé pour le moment.
            </Card>
          ) : (
            disputes.map((dispute) => {
              const isSelected = selectedDispute?.id === dispute.id;
              const contract = dispute.contract;
              const clientName = contract?.client ? `${contract.client.first_name} ${contract.client.last_name}` : "Client inconnu";
              const studentName = contract?.student ? `${contract.student.first_name} ${contract.student.last_name}` : "Étudiant inconnu";

              return (
                <div 
                  key={dispute.id}
                  onClick={() => setSelectedDispute(dispute)}
                  style={{
                    cursor: 'pointer',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-lg)',
                    border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                    backgroundColor: isSelected ? 'var(--color-primary-light)' : 'var(--color-card)',
                    boxShadow: isSelected ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                      Contrat #{contract?.id}
                    </span>
                    <Badge type={dispute.status === 'resolved' ? 'success' : 'warning'}>
                      {dispute.status === 'resolved' ? 'Résolu' : 'En attente'}
                    </Badge>
                  </div>
                  
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {contract?.mission?.title || "Mission supprimée"}
                  </div>

                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                    Signalé par : {dispute.reporter_id === contract?.client_id ? "Client" : "Étudiant"}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
                      {parseFloat(contract?.amount || 0).toFixed(2)} MAD
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                      {new Date(dispute.created_at).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right column: Selected Dispute review details */}
        <div style={{ flex: '2', display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: 0 }}>
          {selectedDispute ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', minHeight: 0 }}>
              
              {/* Top: Transaction Details & Resolution panel */}
              <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 0.5rem 0' }}>
                      Arbitrage de la mission : {selectedDispute.contract?.mission?.title}
                    </h3>
                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                      <div>
                        <strong style={{ color: 'var(--color-text-muted)' }}>Client : </strong>
                        <span style={{ color: 'var(--color-text-main)' }}>
                          {selectedDispute.contract?.client?.first_name} {selectedDispute.contract?.client?.last_name} ({selectedDispute.contract?.client?.email})
                        </span>
                      </div>
                      <div>
                        <strong style={{ color: 'var(--color-text-muted)' }}>Étudiant : </strong>
                        <span style={{ color: 'var(--color-text-main)' }}>
                          {selectedDispute.contract?.student?.first_name} {selectedDispute.contract?.student?.last_name} ({selectedDispute.contract?.student?.email})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>MONTANT SOUS SÉQUESTRE</div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-primary)' }}>
                      {parseFloat(selectedDispute.contract?.amount || 0).toFixed(2)} MAD
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', margin: '1rem 0', borderLeft: '4px solid var(--color-primary)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Motif du litige
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', lineHeight: '1.4' }}>
                    "{selectedDispute.reason}"
                  </div>
                  {selectedDispute.category && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', fontWeight: 700 }}>
                      Catégorie : {selectedDispute.category}
                    </div>
                  )}
                </div>

                {selectedDispute.attachments?.length > 0 && (
                  <div style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', margin: '0 0 1rem 0', border: '1px solid var(--color-border)' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>Pièces jointes ({selectedDispute.attachments.length})</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {selectedDispute.attachments.map((path, idx) => (
                        <a
                          key={idx}
                          href={`http://localhost:8000/storage/${path}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 700 }}
                        >
                          📎 Pièce jointe {idx + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Resolution buttons */}
                {selectedDispute.status === 'open' ? (
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <Btn 
                      variant="danger" 
                      onClick={() => handleResolve('refund_to_client')}
                      disabled={resolving}
                      style={{ flex: 1, padding: '0.75rem' }}
                    >
                      {resolving ? "Opération..." : "Rembourser 100% au Client"}
                    </Btn>
                    <Btn 
                      variant="success" 
                      onClick={() => handleResolve('release_to_student')}
                      disabled={resolving}
                      style={{ flex: 1, padding: '0.75rem' }}
                    >
                      {resolving ? "Opération..." : "Verser à l'Étudiant (Déduire commission 10%)"}
                    </Btn>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--color-success)', color: 'var(--color-success)', padding: '1rem', borderRadius: 'var(--radius-md)', fontWeight: 700 }}>
                    <CheckCircle2 size={18} />
                    <span>Litige résolu avec succès par un administrateur.</span>
                  </div>
                )}
              </Card>

              {/* Bottom: Project Chat History */}
              <Card style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '0 0 1rem 0' }}>
                  Historique de la discussion de commande
                </h4>
                
                {loadingChat ? (
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
                    Chargement des messages...
                  </div>
                ) : chatMessages.length === 0 ? (
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                    Aucun échange enregistré dans ce fil de discussion.
                  </div>
                ) : (
                  <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.5rem' }}>
                    {chatMessages.map((msg) => {
                      const isClient = msg.sender_id === selectedDispute.contract?.client_id;
                      const senderName = isClient 
                        ? `${selectedDispute.contract?.client?.first_name} (Client)` 
                        : `${selectedDispute.contract?.student?.first_name} (Étudiant)`;

                      return (
                        <div 
                          key={msg.id}
                          style={{
                            alignSelf: isClient ? 'flex-start' : 'flex-end',
                            maxWidth: '70%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: isClient ? 'flex-start' : 'flex-end'
                          }}
                        >
                          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.2rem' }}>
                            {senderName}
                          </div>
                          <div 
                            style={{
                              padding: '0.75rem 1rem',
                              borderRadius: 'var(--radius-lg)',
                              backgroundColor: isClient ? 'var(--color-bg)' : 'var(--color-primary)',
                              color: isClient ? 'var(--color-text-main)' : 'white',
                              border: isClient ? '1px solid var(--color-border)' : 'none',
                              fontSize: '0.875rem',
                              lineHeight: '1.4'
                            }}
                          >
                            {msg.content}
                          </div>
                          <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                            {new Date(msg.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </Card>

            </div>
          ) : (
            <Card style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              Sélectionnez un litige dans la liste pour voir l'historique et l'arbitrer.
            </Card>
          )}
        </div>

      </div>
    </div>
  );
};
