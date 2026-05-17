import React from 'react';
import { C } from '../../constants/theme';
import { FREELANCERS } from '../../constants/mockData';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Btn } from '../../components/ui/Btn';
import { Avatar } from '../../components/ui/Avatar';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const AdminUsers = () => (
  <Card>
    <SectionHeader title="Gestion des utilisateurs" action={<input placeholder="🔍 Rechercher..." style={{ border:`1.5px solid ${C.grey100}`, borderRadius:8, padding:"6px 12px", fontSize:12, outline:"none", fontFamily:"inherit" }}/>}/>
    <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
      <thead>
        <tr style={{ background:C.grey50 }}>
          {["Utilisateur","Rôle","Statut","Inscrit le","Actions"].map(h => (
            <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontWeight:700, color:C.grey500, fontSize:11, textTransform:"uppercase", letterSpacing:0.5 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {[...FREELANCERS, { id:10, name:"Ahmed El Mansouri", avatar:"AE", school:"Client", city:"Casablanca", category:"Client", verified:true }].map((u,i) => (
          <tr key={u.id} style={{ borderBottom:`1px solid ${C.grey50}` }}>
            <td style={{ padding:"12px 14px" }}>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <Avatar initials={u.avatar} size={30} bg={[C.blueBright,C.gold,"#7C3AED",C.green,C.red][i%5]}/>
                <div>
                  <div style={{ fontWeight:700, color:C.navy }}>{u.name}</div>
                  <div style={{ fontSize:10, color:C.grey300 }}>{u.school}</div>
                </div>
              </div>
            </td>
            <td style={{ padding:"12px 14px" }}><Badge color={u.category==="Client"?"gold":"blue"}>{u.category==="Client"?"Client":"Freelancer"}</Badge></td>
            <td style={{ padding:"12px 14px" }}><Badge color={u.verified?"green":"amber"}>{u.verified?"Vérifié":"En attente"}</Badge></td>
            <td style={{ padding:"12px 14px", color:C.grey300, fontSize:12 }}>2025-0{i+1}-{10+i}</td>
            <td style={{ padding:"12px 14px" }}>
              <div style={{ display:"flex", gap:6 }}>
                <Btn variant="secondary" small>Voir</Btn>
                <Btn variant="danger" small>Suspendre</Btn>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Card>
);
