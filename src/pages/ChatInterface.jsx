import React, { useState, useEffect, useRef } from 'react';
import { C } from '../constants/theme';

export const ChatInterface = ({ onNavigate, activeConversationId, setActiveConversationId, user }) => {
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Check if student status blocks them from sending messages
  const isStudentUnverified = user?.role === 'student' && user?.status !== 'active';

  // Fetch all conversations
  const fetchConversations = async (silent = false) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const response = await fetch('http://localhost:8000/api/conversations', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const res = await response.json();
        setConversations(res.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch conversations:", err);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  // Fetch messages for a specific conversation
  const fetchMessages = async (conversationId, silent = false) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const response = await fetch(`http://localhost:8000/api/conversations/${conversationId}/messages`, {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const res = await response.json();
        setMessages(res.data || []);
        // Mark conversation messages as seen
        fetch(`http://localhost:8000/api/messages/seen`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ conversation_id: conversationId })
        }).catch(err => console.error("Failed to mark messages as seen:", err));
      }
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  };

  // Load initial data and select active conversation if passed from browse/profile
  useEffect(() => {
    fetchConversations().then(() => {
      if (activeConversationId) {
        // Find if conversation exists in list
        const found = conversations.find(c => c.id === activeConversationId);
        if (found) {
          setActiveConversation(found);
          fetchMessages(found.id);
        } else {
          // Fetch specific conversation if not fully loaded yet
          const token = localStorage.getItem('token');
          fetch('http://localhost:8000/api/conversations', {
            headers: {
              'Accept': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          }).then(res => res.json()).then(res => {
            const list = res.data || [];
            setConversations(list);
            const target = list.find(c => c.id === activeConversationId);
            if (target) {
              setActiveConversation(target);
              fetchMessages(target.id);
            }
          });
        }
        // Reset active conversation ID state to prevent locking
        if (setActiveConversationId) {
          setActiveConversationId(null);
        }
      }
    });
  }, [activeConversationId]);

  // Periodic poll for new messages (real-time experience)
  useEffect(() => {
    const timer = setInterval(() => {
      fetchConversations(true);
      if (activeConversation) {
        fetchMessages(activeConversation.id, true);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [activeConversation]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSelectConversation = (conv) => {
    setActiveConversation(conv);
    fetchMessages(conv.id);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() && !attachment) return;
    if (!activeConversation) return;

    if (isStudentUnverified) {
      alert("Votre compte doit être validé par un administrateur pour pouvoir envoyer des messages.");
      return;
    }

    setSending(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('message', inputText);
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const response = await fetch(`http://localhost:8000/api/conversations/${activeConversation.id}/messages`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        setInputText("");
        setAttachment(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        fetchMessages(activeConversation.id, true);
        fetchConversations(true);
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Impossible d'envoyer le message.");
      }
    } catch (err) {
      alert("Erreur de connexion avec le serveur.");
    } finally {
      setSending(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flex: 1, height: 'calc(100vh - 80px)', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bg)' }}>
        <div style={{ fontSize: '1.125rem', color: 'var(--color-text-muted)' }}>Chargement des conversations...</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 80px)', backgroundColor: 'var(--color-bg)' }}>
      
      {/* Sidebar - Conversation List */}
      <div style={{ width: '320px', borderRight: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', display: 'flex', flexDirection: 'column' }}>
        
        {/* Header */}
        <div style={{ padding: '1.5rem 1.5rem 0.5rem 1.5rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)' }}>Discussions</h3>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 0' }}>
          {conversations.length === 0 ? (
            <div style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
              <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>💬</span>
              Aucune discussion en cours.<br/>Visitez le profil d'un talent ou d'un client pour commencer.
            </div>
          ) : (
            conversations.map((c) => {
              const otherUser = c.other_user || { name: "Utilisateur", role: "client" };
              const isActive = activeConversation?.id === c.id;
              const initials = otherUser.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
              const lastMsgText = c.latest_message ? c.latest_message.message : "Pièce jointe";
              const time = c.latest_message ? new Date(c.latest_message.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : "";

              return (
                <div 
                  key={c.id} 
                  onClick={() => handleSelectConversation(c)}
                  className="hover-lift"
                  style={{ 
                    display: 'flex', gap: '1rem', padding: '1rem 1.5rem', cursor: 'pointer', 
                    backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent', 
                    borderBottom: '1px solid var(--color-border)',
                    transition: 'background-color 0.2s'
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <div style={{ 
                      width: '44px', height: '44px', borderRadius: '50%', 
                      backgroundColor: otherUser.role === 'client' ? '#0284c7' : '#0d9488', 
                      color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                      fontSize: '1.15rem', fontWeight: 800 
                    }}>
                      {initials}
                    </div>
                  </div>
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{otherUser.name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-light)' }}>{time}</div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ 
                        fontSize: '0.75rem', color: isActive ? 'var(--color-text-main)' : 'var(--color-text-muted)', 
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', 
                        fontWeight: isActive ? 600 : 400 
                      }}>
                        {lastMsgText}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-surface)' }}>
        
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--color-surface)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '44px', height: '44px', borderRadius: '50%', 
                  backgroundColor: activeConversation.other_user?.role === 'client' ? '#0284c7' : '#0d9488', 
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontSize: '1.15rem', fontWeight: 800 
                }}>
                  {activeConversation.other_user?.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2)}
                </div>
                <div>
                  <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
                    {activeConversation.other_user?.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                    {activeConversation.other_user?.role === 'client' ? 'Client (Entreprise)' : 'Freelance Étudiant'}
                  </div>
                </div>
              </div>
            </div>

            {/* Verification Alert Banner for Students */}
            {isStudentUnverified && (
              <div style={{ padding: '0.75rem 2rem', backgroundColor: 'var(--color-danger-bg)', borderBottom: '1px solid var(--color-border)', fontSize: '0.85rem', color: 'var(--color-danger)', fontWeight: 600 }}>
                ⚠️ Votre compte étudiant est en attente de vérification. Vous ne pouvez pas envoyer de messages.
              </div>
            )}

            {/* Chat History */}
            <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem', backgroundColor: 'var(--color-bg)' }}>
              {messages.length === 0 ? (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-light)', fontSize: '0.875rem' }}>
                  Aucun message dans cette conversation. Envoyez un premier message !
                </div>
              ) : (
                messages.map((m) => {
                  const isMe = m.sender_id === user?.id;
                  const time = new Date(m.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

                  return (
                    <div 
                      key={m.id} 
                      style={{ 
                        display: 'flex', 
                        gap: '0.75rem', 
                        alignItems: 'flex-start', 
                        alignSelf: isMe ? 'flex-end' : 'flex-start', 
                        flexDirection: isMe ? 'row-reverse' : 'row' 
                      }}
                    >
                      <div style={{ 
                        width: '32px', height: '32px', borderRadius: '50%', 
                        backgroundColor: isMe ? 'var(--color-primary)' : '#cbd5e1', 
                        color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                        fontSize: '0.85rem', fontWeight: 800 
                      }}>
                        {isMe ? 'M' : (activeConversation.other_user?.name?.[0] || 'O')}
                      </div>
                      <div>
                        <div style={{ 
                          backgroundColor: isMe ? 'var(--color-primary)' : 'var(--color-surface)', 
                          color: isMe ? 'white' : 'var(--color-text-main)', 
                          padding: '0.85rem 1.15rem', 
                          borderRadius: isMe ? 'var(--radius-lg) 0 var(--radius-lg) var(--radius-lg)' : '0 var(--radius-lg) var(--radius-lg) var(--radius-lg)', 
                          border: isMe ? 'none' : '1px solid var(--color-border)', 
                          fontSize: '0.875rem', 
                          lineHeight: 1.5, 
                          maxWidth: '500px',
                          boxShadow: 'var(--shadow-sm)'
                        }}>
                          {m.message}
                          {m.attachment && (
                            <div style={{ marginTop: '0.5rem', borderTop: isMe ? '1px solid rgba(255,255,255,0.2)' : '1px solid var(--color-border)', paddingTop: '0.5rem' }}>
                              <a href={m.attachment} target="_blank" rel="noreferrer" style={{ color: isMe ? 'white' : 'var(--color-primary)', fontWeight: 700, fontSize: '0.75rem', textDecoration: 'underline' }}>
                                📎 Pièce jointe
                              </a>
                            </div>
                          )}
                        </div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--color-text-light)', marginTop: '0.25rem', textAlign: isMe ? 'right' : 'left' }}>
                          {time}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSendMessage} style={{ padding: '1.25rem 2rem', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isStudentUnverified}
                style={{ background: 'transparent', border: 'none', fontSize: '1.35rem', cursor: 'pointer', color: 'var(--color-text-muted)' }}
              >
                📎
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                style={{ display: 'none' }} 
              />
              
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder={isStudentUnverified ? "Envoi de messages désactivé" : "Écrire un message..."}
                  disabled={isStudentUnverified}
                  style={{ width: '100%', padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', fontSize: '0.875rem', color: 'var(--color-text-main)', outline: 'none' }} 
                />
                {attachment && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 700, paddingLeft: '1rem' }}>
                    📎 Fichier sélectionné : {attachment.name}
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                disabled={isStudentUnverified || sending}
                style={{ 
                  width: '44px', height: '44px', borderRadius: '50%', 
                  backgroundColor: 'var(--color-primary)', color: 'white', 
                  border: 'none', cursor: 'pointer', display: 'flex', 
                  alignItems: 'center', justifyContent: 'center', 
                  boxShadow: 'var(--shadow-md)', opacity: (isStudentUnverified || sending) ? 0.5 : 1
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </form>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', backgroundColor: 'var(--color-bg)' }}>
            <span style={{ fontSize: '4rem', marginBottom: '1rem' }}>💬</span>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>
              Messagerie TAYSSIR
            </div>
            <div>Sélectionnez une discussion à gauche pour commencer à envoyer des messages.</div>
          </div>
        )}

      </div>
    </div>
  );
};
