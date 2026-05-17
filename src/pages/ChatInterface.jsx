import React from 'react';

export const ChatInterface = () => {
  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 80px)', backgroundColor: 'var(--color-bg)' }}>
      
      {/* Sidebar - Conversation List */}
      <div style={{ width: '320px', borderRight: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', display: 'flex', flexDirection: 'column' }}>
        
        {/* Search */}
        <div style={{ padding: '1.5rem 1rem' }}>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary)' }}>🔍</span>
            <input type="text" placeholder="Rechercher une conversation..." style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', fontSize: '0.875rem', outline: 'none' }} />
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {[
            { name: 'Karim B.', msg: 'Envoyez-moi les couleurs de vo...', time: '14:32', unread: 2, bg: '#14b8a6', active: true },
            { name: 'Yassine K.', msg: 'Parfait ! On se retrouve vendredi alor...', time: '11:08', unread: 0, bg: '#f59e0b', active: false },
            { name: 'Salma E.', msg: 'J\'ai terminé la première version de l\'a...', time: 'Hier', unread: 0, bg: '#10b981', active: false },
            { name: 'Support TAYSSIR', msg: 'Bienvenue sur TAYSSIR ! Comment pu...', time: '2j', unread: 0, bg: '#3b82f6', active: false },
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', padding: '1rem 1.5rem', cursor: 'pointer', backgroundColor: c.active ? 'var(--color-primary-light)' : 'transparent', borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: c.bg, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 800 }}>
                  {c.name[0]}
                </div>
                {i === 0 && <div style={{ position: 'absolute', bottom: '0', right: '0', width: '12px', height: '12px', backgroundColor: '#10b981', border: '2px solid var(--color-surface)', borderRadius: '50%' }}></div>}
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{c.name}</div>
                  <div style={{ fontSize: '0.75rem', color: c.active ? 'var(--color-primary)' : 'var(--color-text-light)', fontWeight: c.active ? 700 : 400 }}>{c.time}</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: c.active ? 'var(--color-text-main)' : 'var(--color-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: c.active ? 600 : 400 }}>
                    {c.msg}
                  </div>
                  {c.unread > 0 && (
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                      {c.unread}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-surface)' }}>
        
        {/* Chat Header */}
        <div style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#14b8a6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 800 }}>
              K
            </div>
            <div>
              <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-text-main)' }}>Karim B.</div>
              <div style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                <span style={{ width: '6px', height: '6px', backgroundColor: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span> En ligne · <span style={{ color: 'var(--color-text-light)' }}>Design Logo</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="hover-lift" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', border: '1px solid var(--color-border)', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              📋 Voir le service
            </button>
            <button className="hover-lift" style={{ backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: 'var(--shadow-md)' }}>
              🔒 Faire une offre
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div style={{ padding: '0.75rem 2rem', backgroundColor: 'var(--color-primary-light)', borderBottom: '1px solid var(--color-border)', fontSize: '0.875rem', color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          💡 <span style={{ fontWeight: 700 }}>Conseil:</span> Utilisez le bouton "Faire une offre" pour négocier le prix directement dans cette conversation.
        </div>

        {/* Chat History */}
        <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'var(--color-bg)' }}>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'transparent', color: '#14b8a6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 800 }}>K</div>
            <div>
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '1rem 1.25rem', borderRadius: '0 var(--radius-lg) var(--radius-lg) var(--radius-lg)', border: '1px solid var(--color-border)', fontSize: '0.875rem', color: 'var(--color-text-main)', lineHeight: 1.6, maxWidth: '600px' }}>
                Bonjour ! J'ai vu votre demande pour un logo. Pouvez-vous me partager votre brief et les couleurs que vous souhaitez ?
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--color-text-light)', marginTop: '0.25rem', textAlign: 'right' }}>14:20</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', alignSelf: 'flex-end', flexDirection: 'row-reverse' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 800 }}>A</div>
            <div>
              <div style={{ backgroundColor: '#2563eb', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg) 0 var(--radius-lg) var(--radius-lg)', fontSize: '0.875rem', color: 'white', lineHeight: 1.6, maxWidth: '600px' }}>
                Bonjour Karim ! Oui bien sûr. Je travaille sur une startup EdTech. Couleurs préférées : bleu et vert. Je veux quelque chose de moderne et épuré.
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>14:25</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'transparent', color: '#14b8a6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 800 }}>K</div>
            <div>
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '1rem 1.25rem', borderRadius: '0 var(--radius-lg) var(--radius-lg) var(--radius-lg)', border: '1px solid var(--color-border)', fontSize: '0.875rem', color: 'var(--color-text-main)', lineHeight: 1.6, maxWidth: '600px' }}>
                Super ! Est-ce que vous avez des exemples de logos que vous aimez ? Ça m'aidera à mieux cerner votre style.
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--color-text-light)', marginTop: '0.25rem', textAlign: 'right' }}>14:28</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'transparent', color: '#14b8a6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 800 }}>K</div>
            <div>
              <div style={{ backgroundColor: 'var(--color-surface)', padding: '1rem 1.25rem', borderRadius: '0 var(--radius-lg) var(--radius-lg) var(--radius-lg)', border: '1px solid var(--color-border)', fontSize: '0.875rem', color: 'var(--color-text-main)', lineHeight: 1.6, maxWidth: '600px' }}>
                Aussi, est-ce que vous voulez un logo avec ou sans icône ? Ou les deux versions ?
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--color-text-light)', marginTop: '0.25rem', textAlign: 'right' }}>14:28</div>
            </div>
          </div>

        </div>

        {/* Input Area */}
        <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button style={{ background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--color-text-muted)' }}>📎</button>
          <input type="text" placeholder="Écrire un message..." style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', fontSize: '0.875rem', outline: 'none' }} />
          <button style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>

      </div>
    </div>
  );
};
