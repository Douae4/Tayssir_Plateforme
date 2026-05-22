import React, { useState } from 'react';
import { CheckCircle, ShieldCheck, Star, Smartphone, GraduationCap, Building, Key, FileText } from 'lucide-react';
import { C } from '../constants/theme';
import { Input } from '../components/ui/Input';
import { Btn } from '../components/ui/Btn';

export const AuthScreen = ({ onLogin }) => {
  const [mode, setMode] = useState("login"); // login | register | forgot
  const [role, setRole] = useState("freelancer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [step, setStep] = useState(1);

  const handleLogin = () => {
    if (email && password) onLogin(role);
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 50%, #1E3A8A 100%)`, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "inherit" }}>
      {/* Decorative circles */}
      <div style={{ position: "fixed", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.05)" }}/>
      <div style={{ position: "fixed", bottom: -150, left: -150, width: 500, height: 500, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.04)" }}/>

      <div style={{ display: "flex", gap: 40, alignItems: "center", maxWidth: 1000, width: "100%" }}>
        {/* Left branding */}
        <div style={{ flex: 1, color: C.white, display: "flex", flexDirection: "column", gap: 20, zIndex: 1 }}>
          <div>
            <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1 }}>TAYSSIR<span style={{ color: C.gold }}>.</span></div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: 3, textTransform: "uppercase", marginTop: 4 }}>Freelance Platform</div>
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.3, margin: 0, color: C.white }}>
            La plateforme freelance<br/>des <span style={{ color: C.gold }}>étudiants marocains</span>
          </h1>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, margin: 0 }}>
            Connectez-vous avec des talents étudiants vérifiés dans le design, le développement, la vidéo et bien plus encore.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
            {[
              { text: "Freelancers 100% étudiants vérifiés", icon: <CheckCircle size={16} style={{ color: '#10b981' }} /> },
              { text: "Paiements sécurisés", icon: <ShieldCheck size={16} style={{ color: '#10b981' }} /> },
              { text: "Avis et notes clients", icon: <Star size={16} style={{ fill: '#f59e0b', stroke: '#f59e0b' }} /> },
              { text: "Interface moderne et intuitive", icon: <Smartphone size={16} style={{ color: '#60a5fa' }} /> }
            ].map((item, idx) => (
              <div key={idx} style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: 8 }}>
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 10 }}>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: C.gold }}>189</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Freelancers actifs</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: C.gold }}>124</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Missions publiées</div></div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 22, fontWeight: 800, color: C.gold }}>
                <span>4.8</span>
                <Star size={16} style={{ fill: C.gold, stroke: C.gold }} />
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Note moyenne</div>
            </div>
          </div>
        </div>

        {/* Auth card */}
        <div style={{ background: C.white, borderRadius: 20, padding: 36, width: 400, flexShrink: 0, boxShadow: "0 30px 80px rgba(0,0,0,0.4)", zIndex: 1 }}>
          {mode === "login" && (
            <>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy, margin: "0 0 6px" }}>Connexion</h2>
              <p style={{ fontSize: 12, color: C.grey300, margin: "0 0 24px" }}>Bienvenue sur TAYSSIR Freelance</p>

              {/* Role selector */}
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {[
                  { r: "freelancer", l: "Étudiant", icon: <GraduationCap size={14} /> },
                  { r: "client", l: "Client", icon: <Building size={14} /> },
                  { r: "admin", l: "Admin", icon: <Key size={14} /> }
                ].map(({ r, l, icon }) => (
                  <div 
                    key={r} 
                    onClick={() => setRole(r)} 
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', padding: "8px 4px", borderRadius: 8, border: `1.5px solid ${role === r ? C.blueBright : C.grey100}`, background: role === r ? C.blueLight : C.offwhite, cursor: "pointer", fontSize: 11, fontWeight: 700, color: role === r ? C.blueBright : C.grey500, transition: "all 0.15s" }}
                  >
                    {icon}
                    <span>{l}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
                <Input label="Adresse e-mail" type="email" placeholder="votre@email.com" value={email} onChange={e => setEmail(e.target.value)}/>
                <Input label="Mot de passe" type="password" placeholder="••••••••••" value={password} onChange={e => setPassword(e.target.value)}/>
              </div>
              <div style={{ textAlign: "right", marginBottom: 16 }}>
                <span onClick={() => setMode("forgot")} style={{ fontSize: 12, color: C.blueBright, cursor: "pointer", fontWeight: 600 }}>Mot de passe oublié ?</span>
              </div>
              <Btn variant="primary" onClick={handleLogin} style={{ width: "100%", padding: "12px" }}>
                Se connecter →
              </Btn>
              <div style={{ textAlign: "center", margin: "16px 0", fontSize: 12, color: C.grey300 }}>— ou continuer avec —</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {[["Google","#4285F4","G"],["Facebook","#1877F2","F"]].map(([n,c,char]) => (
                  <button key={n} style={{ flex:1, padding:"9px", border:`1px solid ${C.grey100}`, borderRadius:8, background:C.white, fontSize:12, fontWeight:600, color:c, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                    <span style={{ fontWeight: 800, fontSize: 13 }}>{char}</span> {n}
                  </button>
                ))}
              </div>
              <p style={{ textAlign: "center", fontSize: 12, color: C.grey300, margin: 0 }}>
                Pas encore membre ?{" "}
                <span onClick={() => setMode("register")} style={{ color: C.blueBright, fontWeight: 700, cursor: "pointer" }}>S'inscrire</span>
              </p>
            </>
          )}

          {mode === "register" && step === 1 && (
            <>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy, margin: "0 0 6px" }}>Créer un compte</h2>
              <p style={{ fontSize: 12, color: C.grey300, margin: "0 0 20px" }}>Rejoignez TAYSSIR Freelance</p>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {[
                  { r: "freelancer", l: "Étudiant Freelancer", icon: <GraduationCap size={14} /> },
                  { r: "client", l: "Client", icon: <Building size={14} /> }
                ].map(({ r, l, icon }) => (
                  <div 
                    key={r} 
                    onClick={() => setRole(r)} 
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', padding: "10px 6px", borderRadius: 8, border: `1.5px solid ${role === r ? C.blueBright : C.grey100}`, background: role === r ? C.blueLight : C.offwhite, cursor: "pointer", fontSize: 11, fontWeight: 700, color: role === r ? C.blueBright : C.grey500 }}
                  >
                    {icon}
                    <span>{l}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
                <Input label="Nom complet" placeholder="Votre nom et prénom" value={name} onChange={e => setName(e.target.value)}/>
                <Input label="E-mail" type="email" placeholder="votre@email.com" value={email} onChange={e => setEmail(e.target.value)}/>
                <Input label="Mot de passe" type="password" placeholder="Min. 8 caractères" value={password} onChange={e => setPassword(e.target.value)}/>
                {role === "freelancer" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: C.grey700 }}>Nom de l'université</label>
                    <input placeholder="Ex: UM6P, UIR, ENCG..." style={{ border:`1.5px solid ${C.grey100}`, borderRadius:8, padding:"9px 12px", fontSize:13, color:C.navy, background:C.offwhite, outline:"none", fontFamily:"inherit" }}/>
                  </div>
                )}
              </div>
              <Btn variant="primary" onClick={() => role === "freelancer" ? setStep(2) : handleLogin()} style={{ width: "100%", padding: "12px" }}>
                {role === "freelancer" ? "Suivant : Documents →" : "Créer le compte →"}
              </Btn>
              <p style={{ textAlign: "center", fontSize: 12, color: C.grey300, margin: "14px 0 0" }}>
                Déjà membre ?{" "}
                <span onClick={() => setMode("login")} style={{ color: C.blueBright, fontWeight: 700, cursor: "pointer" }}>Se connecter</span>
              </p>
            </>
          )}

          {mode === "register" && step === 2 && (
            <>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
                <span onClick={() => setStep(1)} style={{ cursor:"pointer", color:C.grey300, fontSize:18 }}>←</span>
                <h2 style={{ fontSize:18, fontWeight:800, color:C.navy, margin:0 }}>Vérification Étudiant</h2>
              </div>
              <div style={{ background:C.goldLight, border:`1px solid ${C.gold}`, borderRadius:10, padding:12, marginBottom:20 }}>
                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize:12, color:C.goldDark, margin:0, lineHeight:1.6 }}>
                  <GraduationCap size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Uploadez votre carte étudiante ou attestation d'inscription. L'admin validera votre compte sous 24h.</span>
                </p>
              </div>
              <div style={{ border:`2px dashed ${C.grey100}`, borderRadius:12, padding:30, textAlign:"center", marginBottom:20, cursor:"pointer" }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
                  <FileText size={32} style={{ color: 'var(--color-text-muted)' }} />
                </div>
                <div style={{ fontSize:13, fontWeight:700, color:C.navy }}>Cliquez pour uploader</div>
                <div style={{ fontSize:11, color:C.grey300, marginTop:4 }}>PDF, JPG, PNG · Max 5MB</div>
              </div>
              <Btn variant="primary" onClick={handleLogin} style={{ width:"100%", padding:"12px" }}>Soumettre la demande ✓</Btn>
            </>
          )}

          {mode === "forgot" && (
            <>
              <h2 style={{ fontSize:20, fontWeight:800, color:C.navy, margin:"0 0 6px" }}>Mot de passe oublié</h2>
              <p style={{ fontSize:12, color:C.grey300, margin:"0 0 20px" }}>Entrez votre email pour recevoir un lien de réinitialisation.</p>
              <Input label="Adresse e-mail" type="email" placeholder="votre@email.com" value={email} onChange={e => setEmail(e.target.value)} style={{ marginBottom:16 }}/>
              <Btn variant="primary" style={{ width:"100%", padding:"12px" }}>Envoyer le lien →</Btn>
              <p style={{ textAlign:"center", fontSize:12, color:C.grey300, margin:"14px 0 0" }}>
                <span onClick={() => setMode("login")} style={{ color:C.blueBright, fontWeight:700, cursor:"pointer" }}>← Retour à la connexion</span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
