import React, { useState } from 'react';
import { C } from '../constants/theme';
import { MESSAGES } from '../constants/mockData';
import { Avatar } from '../components/ui/Avatar';
import { Btn } from '../components/ui/Btn';

export const MessagingView = () => {
  const [active, setActive] = useState(MESSAGES[0]);
  const [msg, setMsg] = useState("");
  const [threads, setThreads] = useState(MESSAGES);

  const send = () => {
    if (!msg.trim()) return;
    setThreads(prev => prev.map(t => t.id === active.id ? { ...t, thread: [...t.thread, { side:"me", text:msg, time:"Maintenant" }] } : t));
    setActive(prev => ({ ...prev, thread: [...prev.thread, { side:"me", text:msg, time:"Maintenant" }] }));
    setMsg("");
  };

  return (
    <div style={{ display:"flex", height:"calc(100vh - 130px)", gap:0, background:C.white, borderRadius:16, border:`1px solid ${C.grey100}`, overflow:"hidden" }}>
      {/* Conversation list */}
      <div style={{ width:270, borderRight:`1px solid ${C.grey100}`, display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 16px", borderBottom:`1px solid ${C.grey50}`, fontWeight:800, fontSize:14, color:C.navy }}>Messages</div>
        {threads.map(t => (
          <div key={t.id} onClick={() => setActive(t)} style={{ display:"flex", gap:10, padding:"12px 16px", cursor:"pointer", background: active.id===t.id ? C.blueLight : "transparent", borderBottom:`1px solid ${C.grey50}`, transition:"background 0.1s" }}>
            <Avatar initials={t.avatar} size={38} bg={active.id===t.id ? C.blueBright : C.grey100} color={active.id===t.id ? C.white : C.grey700}/>
            <div style={{ flex:1, overflow:"hidden" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:13, fontWeight:700, color:C.navy }}>{t.from}</span>
                <span style={{ fontSize:10, color:C.grey300 }}>{t.time}</span>
              </div>
              <div style={{ fontSize:11, color:C.grey400, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", marginTop:2 }}>{t.preview}</div>
            </div>
            {t.unread > 0 && <div style={{ width:18, height:18, borderRadius:"50%", background:C.blueBright, color:"#fff", fontSize:9, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, flexShrink:0 }}>{t.unread}</div>}
          </div>
        ))}
      </div>

      {/* Chat area */}
      <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 20px", borderBottom:`1px solid ${C.grey100}`, display:"flex", alignItems:"center", gap:10 }}>
          <Avatar initials={active.avatar} size={36} bg={C.blueBright}/>
          <div>
            <div style={{ fontSize:14, fontWeight:800, color:C.navy }}>{active.from}</div>
            <div style={{ fontSize:11, color:C.green }}>● En ligne</div>
          </div>
          <div style={{ marginLeft:"auto" }}>
            <Btn variant="secondary" small>Voir profil</Btn>
          </div>
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"20px", display:"flex", flexDirection:"column", gap:12, background:C.offwhite }}>
          {active.thread.map((m,i) => (
            <div key={i} style={{ display:"flex", flexDirection:"column", alignItems: m.side==="me" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth:"70%", background: m.side==="me" ? C.blueBright : C.white, color: m.side==="me" ? C.white : C.navy, borderRadius: m.side==="me" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", padding:"10px 14px", fontSize:13, lineHeight:1.5, border: m.side==="them" ? `1px solid ${C.grey100}` : "none" }}>
                {m.text}
                {m.file && (
                  <div style={{ marginTop:8, background: m.side==="me" ? "rgba(255,255,255,0.15)" : C.blueLight, borderRadius:8, padding:"8px 10px", display:"flex", alignItems:"center", gap:8 }}>
                    <span>📎</span>
                    <span style={{ fontSize:11, fontWeight:600, color: m.side==="me" ? "rgba(255,255,255,0.9)" : C.blueBright }}>{m.file}</span>
                  </div>
                )}
              </div>
              <div style={{ fontSize:10, color:C.grey300, marginTop:3 }}>{m.time}</div>
            </div>
          ))}
        </div>

        <div style={{ padding:"14px 20px", borderTop:`1px solid ${C.grey100}`, display:"flex", gap:10, alignItems:"center" }}>
          <span style={{ fontSize:18, cursor:"pointer", color:C.grey300 }}>📎</span>
          <input value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key==="Enter" && send()} placeholder="Écrire un message..." style={{ flex:1, border:`1.5px solid ${C.grey100}`, borderRadius:20, padding:"9px 16px", fontSize:13, color:C.navy, background:C.offwhite, outline:"none", fontFamily:"inherit" }}/>
          <button onClick={send} style={{ width:38, height:38, borderRadius:"50%", background:C.blueBright, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};
