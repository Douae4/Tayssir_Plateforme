import React, { useState } from 'react';
import { C } from '../constants/theme';
import { Card } from '../components/ui/Card';
import { Btn } from '../components/ui/Btn';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { SectionHeader } from '../components/ui/SectionHeader';

export const FreelancerProfile = () => {
  const [editing, setEditing] = useState(false);
  return (
    <div style={{ display:"flex", gap:20 }}>
      <div style={{ flex:2, display:"flex", flexDirection:"column", gap:14 }}>
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
            <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
              <Avatar initials="AT" size={60} bg={C.blueBright} fontSize={20}/>
              <div>
                <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:4 }}>
                  <span style={{ fontSize:18, fontWeight:800, color:C.navy }}>Amine Tazi</span>
                  <Badge color="green">✓ UM6P Verified</Badge>
                </div>
                <div style={{ fontSize:12, color:C.grey300 }}>Ben Guerir, Maroc · Design Graphique</div>
                <div style={{ fontSize:12, color:C.gold, marginTop:3 }}>⭐ 4.9 (42 avis) · 18 missions complétées</div>
              </div>
            </div>
            <Btn variant={editing?"primary":"secondary"} small onClick={() => setEditing(!editing)}>{editing ? "Sauvegarder ✓" : "Modifier le profil"}</Btn>
          </div>
          {editing ? (
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <Input label="Nom complet" placeholder="Amine Tazi"/>
              <Input label="Ville" placeholder="Ben Guerir"/>
              <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                <label style={{ fontSize:12, fontWeight:700, color:C.grey700 }}>Bio</label>
                <textarea rows={3} style={{ border:`1.5px solid ${C.grey100}`, borderRadius:8, padding:"9px 12px", fontSize:13, color:C.navy, background:C.offwhite, outline:"none", fontFamily:"inherit", resize:"vertical" }} defaultValue="Designer passionné, spécialisé en identité visuelle."/>
              </div>
            </div>
          ) : (
            <p style={{ fontSize:13, color:C.grey700, lineHeight:1.7, margin:0 }}>Designer passionné, spécialisé en identité visuelle. J'aide les startups et entreprises à créer des marques mémorables avec des logos professionnels et des chartes graphiques cohérentes.</p>
          )}
        </Card>

        <Card>
          <SectionHeader title="Compétences" action={<Btn variant="ghost" small>+ Ajouter</Btn>}/>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {["Logo Design","Branding","UI/UX","Adobe Illustrator","Figma","Photoshop","Identité visuelle","Motion Design"].map(s => (
              <div key={s} style={{ padding:"5px 12px", borderRadius:20, background:C.blueLight, color:C.blueBright, fontSize:12, fontWeight:600, cursor:"pointer" }}>{s} {editing && "×"}</div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Portfolio" action={<Btn variant="primary" small>+ Ajouter un projet</Btn>}/>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {[["Logo Startup","#1E40AF","#3B82F6"],["Brand Identity","#7C3AED","#A78BFA"],["UI Dashboard","#065F46","#34D399"],["Print Design","#92400E","#F59E0B"],["Motion Design","#991B1B","#F87171"],["App UI","#0F766E","#2DD4BF"]].map(([l,c1,c2]) => (
              <div key={l} style={{ height:90, borderRadius:10, background:`linear-gradient(135deg,${c1},${c2})`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative" }}>
                <span style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.9)" }}>{l}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ width:250, display:"flex", flexDirection:"column", gap:14 }}>
        <Card>
          <div style={{ textAlign:"center", marginBottom:16 }}>
            <div style={{ fontSize:11, color:C.grey300, marginBottom:4 }}>Tarif de base</div>
            <div style={{ fontSize:28, fontWeight:900, color:C.blueBright }}>120 DH</div>
            <div style={{ fontSize:11, color:C.grey300 }}>par mission</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {[["🗓","Disponibilité","Immédiate"],["⏱","Délai moyen","3 jours"],["🔄","Révisions","2 incluses"],["📦","Livraison","ZIP + PDF"]].map(([icon,label,val]) => (
              <div key={label} style={{ display:"flex", justifyContent:"space-between", fontSize:12 }}>
                <span style={{ color:C.grey500 }}>{icon} {label}</span>
                <span style={{ fontWeight:700, color:C.navy }}>{val}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Statistiques"/>
          {[["Missions complétées","18"],["Taux de satisfaction","96%"],["Délai de réponse","< 2h"],["Profil vu","1 247x"]].map(([l,v]) => (
            <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, padding:"6px 0", borderBottom:`1px solid ${C.grey50}` }}>
              <span style={{ color:C.grey500 }}>{l}</span>
              <span style={{ fontWeight:800, color:C.navy }}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};
