import React from 'react';
import { C } from '../constants/theme';
import { ADMIN_STATS } from '../constants/mockData';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';

export const AdminDashboard = () => (
  <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
    <div style={{ background:`linear-gradient(135deg, #1a1a2e, #16213e)`, borderRadius:16, padding:24, color:C.white }}>
      <div style={{ fontSize:17, fontWeight:800, marginBottom:4 }}>Panneau d'Administration</div>
      <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)" }}>TAYSSIR Freelance · Mise à jour le 12 mai 2026</div>
    </div>
    <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
      {[["👥",ADMIN_STATS.users,"Utilisateurs totaux","↑ +12 ce mois",C.blueBright],["🎓",ADMIN_STATS.freelancers,"Freelancers vérifiés","",C.green],["🏢",ADMIN_STATS.clients,"Clients actifs","",C.gold],["📋",ADMIN_STATS.missions,"Missions publiées","↑ +8 cette semaine",C.navy],["⏳",ADMIN_STATS.verificationsPending,"Vérifications en attente","À traiter",C.red],["💰",ADMIN_STATS.revenue,"Volume de missions","Ce mois",C.blueBright]].map(([icon,val,label,sub,color]) => (
        <div key={label} style={{ flex:1, minWidth:150, background:C.white, border:`1px solid ${C.grey100}`, borderRadius:14, padding:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <span style={{ fontSize:22 }}>{icon}</span>
            <span style={{ fontSize:10, color:C.grey300, fontWeight:600, textTransform:"uppercase", letterSpacing:0.5 }}>{label}</span>
          </div>
          <div style={{ fontSize:24, fontWeight:900, color }}>{val}</div>
          {sub && <div style={{ fontSize:10, color: sub.includes("↑") ? C.green : C.grey300, marginTop:3 }}>{sub}</div>}
        </div>
      ))}
    </div>

    <div style={{ display:"flex", gap:14 }}>
      <Card style={{ flex:2 }}>
        <SectionHeader title="Activité récente"/>
        {[
          { icon:"🆕", text:"Nouveau utilisateur inscrit : Omar Cherkaoui", time:"Il y a 10 min" },
          { icon:"📋", text:"Mission publiée : Développement App Mobile", time:"Il y a 25 min" },
          { icon:"✅", text:"Vérification approuvée : Houda Raji (ENSA)", time:"Il y a 1h" },
          { icon:"⚠️", text:"Réclamation reçue sur la mission #TAY-2041", time:"Il y a 3h" },
          { icon:"💬", text:"48 messages échangés aujourd'hui", time:"Aujourd'hui" },
        ].map((a,i) => (
          <div key={i} style={{ display:"flex", gap:10, padding:"10px 0", borderBottom: i<4 ? `1px solid ${C.grey50}` : "none" }}>
            <span style={{ fontSize:16 }}>{a.icon}</span>
            <div style={{ flex:1, fontSize:12, color:C.grey700 }}>{a.text}</div>
            <div style={{ fontSize:10, color:C.grey300, flexShrink:0 }}>{a.time}</div>
          </div>
        ))}
      </Card>

      <Card style={{ flex:1 }}>
        <SectionHeader title="Répartition par catégorie"/>
        {[["Design Graphique",38],["Développement Web",29],["Rédaction",15],["Vidéo & Montage",11],["Autres",7]].map(([cat,pct]) => (
          <div key={cat} style={{ marginBottom:10 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, marginBottom:4 }}>
              <span style={{ color:C.grey700 }}>{cat}</span>
              <span style={{ fontWeight:700, color:C.navy }}>{pct}%</span>
            </div>
            <div style={{ height:6, background:C.grey50, borderRadius:4 }}>
              <div style={{ height:6, background:C.blueBright, borderRadius:4, width:`${pct}%`, transition:"width 0.5s" }}/>
            </div>
          </div>
        ))}
      </Card>
    </div>
  </div>
);
