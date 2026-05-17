import React from 'react';
import { C } from '../constants/theme';
import { MISSIONS, FREELANCERS } from '../constants/mockData';
import { Card } from '../components/ui/Card';
import { Btn } from '../components/ui/Btn';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { SectionHeader } from '../components/ui/SectionHeader';

export const ClientDashboard = () => (
  <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
    <div style={{ background:`linear-gradient(135deg, ${C.navyMid}, #1E3A8A)`, borderRadius:16, padding:24, color:C.white }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <div style={{ fontSize:18, fontWeight:800 }}>Bonjour, Ahmed El Mansouri 👋</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.6)", marginTop:2 }}>Compte Client · Casablanca</div>
        </div>
        <Btn variant="gold">+ Publier une mission</Btn>
      </div>
    </div>

    <div style={{ display:"flex", gap:14 }}>
      {[["📁","4","Missions actives",""],["👥","12","Candidatures reçues",""],["✅","3","Missions terminées",""],["💬","2","Messages","non lus"]].map(([icon,v,l,sub]) => (
        <Card key={l} style={{ flex:1, textAlign:"center" }}>
          <div style={{ fontSize:26, marginBottom:6 }}>{icon}</div>
          <div style={{ fontSize:26, fontWeight:800, color:C.navy }}>{v}</div>
          <div style={{ fontSize:11, color:C.grey500 }}>{l}</div>
          {sub && <Badge color="red">{sub}</Badge>}
        </Card>
      ))}
    </div>

    <div style={{ display:"flex", gap:14 }}>
      <Card style={{ flex:2 }}>
        <SectionHeader title="Mes missions récentes" action={<Btn variant="ghost" small>Voir tout</Btn>}/>
        {MISSIONS.slice(0,3).map((m,i) => (
          <div key={m.id} style={{ display:"flex", gap:12, padding:"12px 0", borderBottom: i<2 ? `1px solid ${C.grey50}` : "none" }}>
            <div style={{ width:40, height:40, borderRadius:10, background:C.blueLight, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>
              {["🎨","💻","🎬"][i]}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:700, color:C.navy }}>{m.title}</div>
              <div style={{ fontSize:11, color:C.grey300, marginTop:2 }}>{m.category} · {m.deadline} · {m.applications} candidature(s)</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <Badge color={m.status==="En cours" ? "amber" : "blue"}>{m.status}</Badge>
              <div style={{ fontSize:11, color:C.grey300, marginTop:4 }}>{m.budget}</div>
            </div>
          </div>
        ))}
      </Card>

      <Card style={{ flex:1 }}>
        <SectionHeader title="Candidatures en attente"/>
        {FREELANCERS.slice(0,3).map((f,i) => (
          <div key={f.id} style={{ display:"flex", gap:10, padding:"10px 0", borderBottom: i<2 ? `1px solid ${C.grey50}` : "none" }}>
            <Avatar initials={f.avatar} size={34} bg={[C.blueBright,C.gold,"#7C3AED"][i]}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.navy }}>{f.name}</div>
              <div style={{ fontSize:10, color:C.grey300 }}>{f.category}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
              <Btn variant="primary" small>✓</Btn>
              <Btn variant="secondary" small>✗</Btn>
            </div>
          </div>
        ))}
      </Card>
    </div>
  </div>
);
