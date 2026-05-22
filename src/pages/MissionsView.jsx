import React, { useState } from 'react';
import { Search, Clock, Users } from 'lucide-react';
import { C } from '../constants/theme';
import { CATEGORIES, MISSIONS } from '../constants/mockData';
import { Card } from '../components/ui/Card';
import { Btn } from '../components/ui/Btn';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';

export const MissionsView = ({ mode="browse" }) => {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Toutes");
  const [showModal, setShowModal] = useState(false);

  const filtered = MISSIONS.filter(m =>
    (cat === "Toutes" || m.category === cat) &&
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {showModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Card style={{ width:500, maxHeight:"80vh", overflowY:"auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <h3 style={{ margin:0, fontSize:17, fontWeight:800, color:C.navy }}>Publier une mission</h3>
              <span onClick={() => setShowModal(false)} style={{ cursor:"pointer", fontSize:20, color:C.grey300 }}>×</span>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <Input label="Titre de la mission" placeholder="Ex: Créer un logo pour ma startup"/>
              <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                <label style={{ fontSize:12, fontWeight:700, color:C.grey700 }}>Description</label>
                <textarea placeholder="Décrivez votre mission en détail..." rows={4} style={{ border:`1.5px solid ${C.grey100}`, borderRadius:8, padding:"9px 12px", fontSize:13, color:C.navy, background:C.offwhite, outline:"none", fontFamily:"inherit", resize:"vertical" }}/>
              </div>
              <Select label="Catégorie" options={CATEGORIES} value={cat} onChange={e => setCat(e.target.value)}/>
              <div style={{ display:"flex", gap:12 }}>
                <Input label="Budget (DH)" placeholder="Ex: 500 - 1000 DH" style={{ flex:1 }}/>
                <Input label="Délai" placeholder="Ex: 7 jours" style={{ flex:1 }}/>
              </div>
              <Btn variant="primary" onClick={() => setShowModal(false)} style={{ marginTop:4 }}>Publier la mission →</Btn>
            </div>
          </Card>
        </div>
      )}

      <div style={{ display:"flex", gap:12, marginBottom:20, alignItems:"center", width: '100%' }}>
        <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
          <Search size={16} style={{ position: 'absolute', left: '14px', color: 'var(--color-text-muted)', pointerEvents: 'none' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une mission..." style={{ width: '100%', border:`1.5px solid ${C.grey100}`, borderRadius:10, padding:"10px 16px 10px 38px", fontSize:13, color:C.navy, background:C.white, outline:"none", fontFamily:"inherit", boxSizing: 'border-box' }}/>
        </div>
        <Btn variant="gold" onClick={() => setShowModal(true)}>+ Publier une mission</Btn>
      </div>

      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {["Toutes",...CATEGORIES].map(c => (
          <div key={c} onClick={() => setCat(c)} style={{ padding:"6px 14px", borderRadius:20, border:`1.5px solid ${cat===c ? C.blueBright : C.grey100}`, background: cat===c ? C.blueBright : C.white, color: cat===c ? C.white : C.grey500, fontSize:12, fontWeight:600, cursor:"pointer", transition:"all 0.15s" }}>
            {c}
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(340px, 1fr))", gap:14 }}>
        {filtered.map(m => (
          <Card key={m.id} hover>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
              <div>
                <div style={{ fontSize:14, fontWeight:800, color:C.navy, marginBottom:4 }}>{m.title}</div>
                <Badge color={m.status==="Ouvert" ? "green" : "amber"}>{m.status}</Badge>
              </div>
              <Badge color="blue">{m.budget}</Badge>
            </div>
            <p style={{ fontSize:12, color:C.grey500, lineHeight:1.6, marginBottom:12 }}>{m.desc.slice(0,100)}...</p>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:12 }}>
              <Badge color="grey">{m.category}</Badge>
              <Badge color="grey" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={12} />
                <span>{m.deadline}</span>
              </Badge>
              <Badge color="grey" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Users size={12} />
                <span>{m.applications} candidats</span>
              </Badge>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:11, color:C.grey300 }}>Par {m.client} · {m.posted}</div>
              <Btn variant="primary" small>Postuler →</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
