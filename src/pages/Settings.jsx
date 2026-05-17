import React from 'react';
import { C } from '../constants/theme';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Btn } from '../components/ui/Btn';
import { SectionHeader } from '../components/ui/SectionHeader';

export const Settings = ({ role }) => (
  <div style={{ display:"flex", gap:20 }}>
    <div style={{ width:200 }}>
      <Card>
        {["Informations générales","Sécurité","Notifications","Confidentialité"].map((s,i) => (
          <div key={s} style={{ padding:"10px 8px", borderRadius:8, fontSize:13, color: i===0 ? C.blueBright : C.grey500, fontWeight: i===0 ? 700 : 400, cursor:"pointer", background: i===0 ? C.blueLight : "transparent", marginBottom:2 }}>{s}</div>
        ))}
      </Card>
    </div>
    <div style={{ flex:1, display:"flex", flexDirection:"column", gap:14 }}>
      <Card>
        <SectionHeader title="Informations générales"/>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
          <Input label="Prénom" placeholder="Amine"/>
          <Input label="Nom" placeholder="Tazi"/>
          <Input label="E-mail" type="email" placeholder="amine@um6p.ma"/>
          <Input label="Téléphone" placeholder="+212 6XX XX XX XX"/>
          <Input label="Ville" placeholder="Ben Guerir"/>
          {role === "freelancer" && <Input label="Université" placeholder="UM6P"/>}
        </div>
        <Btn variant="primary">Sauvegarder les modifications</Btn>
      </Card>
      <Card>
        <SectionHeader title="Sécurité"/>
        <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:14 }}>
          <Input label="Mot de passe actuel" type="password" placeholder="••••••••"/>
          <Input label="Nouveau mot de passe" type="password" placeholder="••••••••"/>
          <Input label="Confirmer le mot de passe" type="password" placeholder="••••••••"/>
        </div>
        <Btn variant="primary">Changer le mot de passe</Btn>
      </Card>
    </div>
  </div>
);
