import React from 'react';
import { C } from '../constants/theme';
import { MISSIONS, NOTIFICATIONS } from '../constants/mockData';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Sparkline } from '../components/ui/Sparkline';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Btn } from '../components/ui/Btn';

export const FreelancerDashboard = () => (
  <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
    {/* Welcome + stats */}
    <div style={{ background:`linear-gradient(135deg, ${C.navy}, ${C.navyMid})`, borderRadius:16, padding:24, color:C.white }}>
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20 }}>
        <Avatar initials="AT" size={52} bg="rgba(255,255,255,0.15)" fontSize={18}/>
        <div>
          <div style={{ fontSize:18, fontWeight:800 }}>Bonjour, Amine Tazi 👋</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.6)", marginTop:2 }}>
            <Badge color="green">✓ Vérifié UM6P</Badge>
            <span style={{ marginLeft:8 }}>Design Graphique</span>
          </div>
        </div>
        <div style={{ marginLeft:"auto", textAlign:"right" }}>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)" }}>Solde disponible</div>
          <div style={{ fontSize:26, fontWeight:900, color:C.gold }}>4 850 DH</div>
        </div>
      </div>
      <div style={{ display:"flex", gap:12 }}>
        {[["18","Projets finis"],["4.9★","Note moy."],["3","En cours"],["1 200 DH","En attente"]].map(([v,l]) => (
          <div key={l} style={{ flex:1, background:"rgba(255,255,255,0.08)", borderRadius:10, padding:"12px 10px", textAlign:"center" }}>
            <div style={{ fontSize:18, fontWeight:800 }}>{v}</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.5)", marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Stats row */}
    <div style={{ display:"flex", gap:14 }}>
      <Card style={{ flex:1 }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.grey500, marginBottom:8 }}>Revenus — 6 mois</div>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:C.navy }}>12 400 DH</div>
            <div style={{ fontSize:11, color:C.green }}>↑ +18% vs période précédente</div>
          </div>
          <Sparkline data={[800,1200,950,1800,2100,2400,3150]} color={C.blueBright}/>
        </div>
      </Card>
      <Card style={{ flex:1 }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.grey500, marginBottom:8 }}>Vues du profil — 6 mois</div>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:C.navy }}>1 247</div>
            <div style={{ fontSize:11, color:C.green }}>↑ +34% ce mois</div>
          </div>
          <Sparkline data={[60,120,95,180,210,240,340]} color={C.gold}/>
        </div>
      </Card>
    </div>

    {/* Recent missions + Portfolio */}
    <div style={{ display:"flex", gap:14 }}>
      <div style={{ flex:2, display:"flex", flexDirection:"column", gap:14 }}>
        <Card>
          <SectionHeader title="Candidatures récentes" action={<Btn variant="ghost" small>Voir tout</Btn>}/>
          {[
            { title:"Logo Startup FinTech", client:"Ahmed M.", budget:"800 DH", status:"En cours", statusC:"amber" },
            { title:"App UI Design", client:"Sara K.", budget:"1 200 DH", status:"Acceptée", statusC:"green" },
            { title:"Rédaction SEO", client:"Karim B.", budget:"350 DH", status:"En attente", statusC:"blue" },
          ].map((a,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom: i<2 ? `1px solid ${C.grey50}` : "none" }}>
              <div style={{ width:36, height:36, borderRadius:10, background:C.blueLight, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>
                {["🎨","📱","✍️"][i]}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700, color:C.navy }}>{a.title}</div>
                <div style={{ fontSize:11, color:C.grey300 }}>{a.client}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:13, fontWeight:800, color:C.blueBright, marginBottom:3 }}>{a.budget}</div>
                <Badge color={a.statusC}>{a.status}</Badge>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <SectionHeader title="Missions recommandées" action={<Btn variant="ghost" small>Toutes les missions</Btn>}/>
          {MISSIONS.slice(0,2).map((m,i) => (
            <div key={m.id} style={{ padding:"12px 0", borderBottom: i<1 ? `1px solid ${C.grey50}` : "none" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                <div style={{ fontSize:13, fontWeight:700, color:C.navy }}>{m.title}</div>
                <Badge color="blue">{m.budget}</Badge>
              </div>
              <div style={{ fontSize:11, color:C.grey300, marginBottom:8 }}>{m.category} · {m.deadline} · {m.applications} candidatures</div>
              <Btn variant="primary" small>Postuler →</Btn>
            </div>
          ))}
        </Card>
      </div>

      <div style={{ flex:1, display:"flex", flexDirection:"column", gap:14 }}>
        <Card>
          <SectionHeader title="Portfolio" action={<Btn variant="ghost" small>+</Btn>}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {[["Logo","#1E40AF","#3B82F6"],["UI/UX","#7C3AED","#A78BFA"],["Brand","#065F46","#34D399"],["Print","#92400E","#F59E0B"]].map(([l,c1,c2]) => (
              <div key={l} style={{ height:64, borderRadius:10, background:`linear-gradient(135deg,${c1},${c2})`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                <span style={{ fontSize:11, fontWeight:800, color:"rgba(255,255,255,0.9)" }}>{l}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Notifications" action={<Badge color="red">2</Badge>}/>
          {NOTIFICATIONS.slice(0,3).map((n,i) => (
            <div key={n.id} style={{ display:"flex", gap:10, padding:"8px 0", borderBottom: i<2 ? `1px solid ${C.grey50}` : "none" }}>
              <span style={{ fontSize:16, flexShrink:0 }}>{n.icon}</span>
              <div>
                <div style={{ fontSize:11, color: n.read ? C.grey500 : C.navy, fontWeight: n.read ? 400 : 700, lineHeight:1.4 }}>{n.text}</div>
                <div style={{ fontSize:10, color:C.grey300, marginTop:2 }}>{n.time}</div>
              </div>
              {!n.read && <div style={{ width:7, height:7, borderRadius:"50%", background:C.blueBright, flexShrink:0, marginTop:4 }}/>}
            </div>
          ))}
        </Card>
      </div>
    </div>
  </div>
);
