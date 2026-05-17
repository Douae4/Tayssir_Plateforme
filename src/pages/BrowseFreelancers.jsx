import React, { useState } from 'react';
import { C } from '../constants/theme';
import { CATEGORIES, FREELANCERS } from '../constants/mockData';
import { Card } from '../components/ui/Card';
import { Btn } from '../components/ui/Btn';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { SectionHeader } from '../components/ui/SectionHeader';

export const BrowseFreelancers = () => {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Toutes");
  const [selected, setSelected] = useState(null);

  const filtered = FREELANCERS.filter(f =>
    (cat === "Toutes" || f.category === cat) &&
    (f.name.toLowerCase().includes(search.toLowerCase()) || f.skills.some(s => s.toLowerCase().includes(search.toLowerCase())))
  );

  if (selected) return (
    <div>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
        <Btn variant="secondary" small onClick={() => setSelected(null)}>← Retour</Btn>
        <h3 style={{ margin:0, fontSize:16, fontWeight:800, color:C.navy }}>Profil Freelancer</h3>
      </div>
      <div style={{ display:"flex", gap:20 }}>
        <div style={{ flex:1 }}>
          <Card style={{ marginBottom:14 }}>
            <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
              <Avatar initials={selected.avatar} size={60} bg={C.blueBright} fontSize={20}/>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                  <span style={{ fontSize:17, fontWeight:800, color:C.navy }}>{selected.name}</span>
                  {selected.verified && <Badge color="green">✓ Vérifié</Badge>}
                </div>
                <div style={{ fontSize:12, color:C.grey300, marginBottom:8 }}>{selected.school} · {selected.city} · {selected.category}</div>
                <p style={{ fontSize:13, color:C.grey700, lineHeight:1.6, margin:0 }}>{selected.bio}</p>
              </div>
            </div>
          </Card>
          <Card style={{ marginBottom:14 }}>
            <SectionHeader title="Compétences"/>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {selected.skills.map(s => <Badge key={s} color="blue">{s}</Badge>)}
            </div>
          </Card>
          <Card>
            <SectionHeader title="Portfolio"/>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
              {selected.portfolio.map((p,i) => (
                <div key={p} style={{ height:80, borderRadius:10, background:`linear-gradient(135deg,${[C.navy,C.blueBright,"#7C3AED"][i%3]},${["#1E3A8A","#60A5FA","#A78BFA"][i%3]})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.9)", textAlign:"center", padding:"0 6px" }}>{p}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div style={{ width:260 }}>
          <Card style={{ marginBottom:14 }}>
            <div style={{ textAlign:"center", marginBottom:16 }}>
              <div style={{ fontSize:28, fontWeight:900, color:C.blueBright }}>À partir de {selected.startFrom} DH</div>
              <div style={{ fontSize:11, color:C.grey300, marginTop:4 }}>par mission</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16 }}>
              {[[`⭐ ${selected.rating}`,`${selected.reviews} avis`],["✅",`${selected.completedJobs} missions complétées`],["🎓",`${selected.school}`]].map(([icon,label]) => (
                <div key={label} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13 }}>
                  <span>{icon}</span>
                  <span style={{ color:C.grey700 }}>{label}</span>
                </div>
              ))}
            </div>
            <Btn variant="primary" style={{ width:"100%", marginBottom:8 }}>Envoyer une offre →</Btn>
            <Btn variant="secondary" style={{ width:"100%" }}>💬 Envoyer un message</Btn>
          </Card>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display:"flex", gap:12, marginBottom:20 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Rechercher un freelancer, compétence..." style={{ flex:1, border:`1.5px solid ${C.grey100}`, borderRadius:10, padding:"10px 16px", fontSize:13, color:C.navy, background:C.white, outline:"none", fontFamily:"inherit" }}/>
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {["Toutes",...CATEGORIES].map(c => (
          <div key={c} onClick={() => setCat(c)} style={{ padding:"6px 14px", borderRadius:20, border:`1.5px solid ${cat===c ? C.blueBright : C.grey100}`, background: cat===c ? C.blueBright : C.white, color: cat===c ? C.white : C.grey500, fontSize:12, fontWeight:600, cursor:"pointer" }}>
            {c}
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:14 }}>
        {filtered.map(f => (
          <Card key={f.id} hover style={{ cursor:"pointer" }}>
            <div style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:12 }}>
              <Avatar initials={f.avatar} size={44} bg={C.blueBright} fontSize={16}/>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                  <span style={{ fontSize:14, fontWeight:800, color:C.navy }}>{f.name}</span>
                  {f.verified && <span style={{ color:C.green, fontSize:12 }}>✓</span>}
                </div>
                <div style={{ fontSize:11, color:C.grey300 }}>{f.school} · {f.city}</div>
                <div style={{ fontSize:11, color:C.gold, marginTop:2 }}>⭐ {f.rating} ({f.reviews} avis)</div>
              </div>
            </div>
            <p style={{ fontSize:12, color:C.grey500, lineHeight:1.5, marginBottom:10 }}>{f.bio}</p>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:12 }}>
              {f.skills.map(s => <Badge key={s} color="grey">{s}</Badge>)}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:13, fontWeight:800, color:C.blueBright }}>Dès {f.startFrom} DH</span>
              <Btn variant="primary" small onClick={() => setSelected(f)}>Voir profil →</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
