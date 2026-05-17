import React, { useState } from 'react';
import { C } from '../../constants/theme';
import { VERIFICATION_REQUESTS } from '../../constants/mockData';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Btn } from '../../components/ui/Btn';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const AdminVerifications = () => {
  const [reqs, setReqs] = useState(VERIFICATION_REQUESTS);
  const update = (id, status) => setReqs(prev => prev.map(r => r.id===id ? {...r, status} : r));
  return (
    <Card>
      <SectionHeader title="Demandes de vérification étudiante" action={<Badge color={reqs.filter(r=>r.status==="pending").length>0?"red":"green"}>{reqs.filter(r=>r.status==="pending").length} en attente</Badge>}/>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead>
            <tr style={{ background:C.grey50 }}>
              {["Nom","École","Document","Date","Statut","Actions"].map(h => (
                <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontWeight:700, color:C.grey500, fontSize:11, textTransform:"uppercase", letterSpacing:0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reqs.map((r,i) => (
              <tr key={r.id} style={{ borderBottom:`1px solid ${C.grey50}` }}>
                <td style={{ padding:"12px 14px", fontWeight:700, color:C.navy }}>{r.name}</td>
                <td style={{ padding:"12px 14px", color:C.grey500 }}>{r.school}</td>
                <td style={{ padding:"12px 14px" }}><a style={{ color:C.blueBright, fontSize:12, cursor:"pointer" }}>📎 {r.doc}</a></td>
                <td style={{ padding:"12px 14px", color:C.grey300, fontSize:12 }}>{r.date}</td>
                <td style={{ padding:"12px 14px" }}>
                  <Badge color={r.status==="approved"?"green":r.status==="pending"?"amber":"red"}>{r.status==="approved"?"Approuvé":r.status==="pending"?"En attente":"Rejeté"}</Badge>
                </td>
                <td style={{ padding:"12px 14px" }}>
                  {r.status==="pending" && (
                    <div style={{ display:"flex", gap:6 }}>
                      <Btn variant="primary" small onClick={() => update(r.id,"approved")}>✓ Approuver</Btn>
                      <Btn variant="danger" small onClick={() => update(r.id,"rejected")}>✗ Rejeter</Btn>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
