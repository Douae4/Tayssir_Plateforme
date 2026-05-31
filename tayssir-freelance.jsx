import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  navy: "#0F1F3D",
  navyMid: "#1A3362",
  blue: "#1E4DB7",
  blueBright: "#2563EB",
  blueLight: "#EFF6FF",
  gold: "#D4A843",
  goldLight: "#FEF3C7",
  goldDark: "#92400E",
  white: "#FFFFFF",
  offwhite: "#F8FAFC",
  grey50: "#F1F5F9",
  grey100: "#E2E8F0",
  grey300: "#94A3B8",
  grey500: "#64748B",
  grey700: "#334155",
  grey900: "#0F172A",
  green: "#059669",
  greenLight: "#ECFDF5",
  red: "#DC2626",
  redLight: "#FEF2F2",
  amber: "#D97706",
  amberLight: "#FFFBEB",
};

// ─── MOCK DATA ─────────────────────────────────────────────────────────────────
const CATEGORIES = ["Design Graphique","Développement Web","Rédaction","Marketing Digital","Vidéo & Montage","Traduction","Data & IA"];

const FREELANCERS = [
  { id:1, name:"Amine Tazi", avatar:"AT", school:"UM6P", city:"Ben Guerir", skills:["Logo","Branding","UI/UX"], rating:4.9, reviews:42, bio:"Designer passionné, spécialisé en identité visuelle.", verified:true, startFrom:120, category:"Design Graphique", portfolio:["Logo Startup","Brand Identity","UI Dashboard"], completedJobs:18 },
  { id:2, name:"Sara Kettani", avatar:"SK", school:"UIR", city:"Rabat", skills:["React","Laravel","TailwindCSS"], rating:4.7, reviews:28, bio:"Développeuse full-stack avec 2 ans d'expérience.", verified:true, startFrom:200, category:"Développement Web", portfolio:["E-commerce","Portfolio Site","API REST"], completedJobs:12 },
  { id:3, name:"Youssef Makki", avatar:"YM", school:"EMSI", city:"Casablanca", skills:["Montage","Motion Design","After Effects"], rating:4.8, reviews:65, bio:"Vidéaste créatif, expert en contenu digital.", verified:true, startFrom:150, category:"Vidéo & Montage", portfolio:["Spot Publicitaire","Teaser Event","Reels Instagram"], completedJobs:31 },
  { id:4, name:"Fatima Zahra", avatar:"FZ", school:"ENCG", city:"Fès", skills:["SEO","Copywriting","Social Media"], rating:4.6, reviews:19, bio:"Rédactrice et spécialiste marketing digital.", verified:false, startFrom:80, category:"Rédaction", portfolio:["Articles Blog","Fiches Produit","Scripts"], completedJobs:8 },
];

const MISSIONS = [
  { id:1, title:"Créer un logo pour ma startup FinTech", client:"Ahmed El Mansouri", category:"Design Graphique", budget:"400-800 DH", deadline:"5 jours", status:"Ouvert", desc:"Besoin d'un logo moderne et professionnel pour une startup dans le secteur FinTech. Inclure déclinaisons couleur/N&B.", applications:6, posted:"Il y a 2h" },
  { id:2, title:"Développer une application web React", client:"Karim Benali", category:"Développement Web", budget:"2000-4000 DH", deadline:"30 jours", status:"Ouvert", desc:"Plateforme de gestion RH avec authentification, tableau de bord, exports PDF.", applications:3, posted:"Il y a 5h" },
  { id:3, title:"Montage vidéo pour campagne publicitaire", client:"Nour Agency", category:"Vidéo & Montage", budget:"800-1500 DH", deadline:"10 jours", status:"En cours", desc:"Montage de 3 vidéos courtes (30s) pour réseaux sociaux. Fournir rushs bruts.", applications:8, posted:"Il y a 1j" },
  { id:4, title:"Rédaction de 10 articles SEO", client:"MarocBlog", category:"Rédaction", budget:"600-1000 DH", deadline:"15 jours", status:"Ouvert", desc:"Articles de 800 mots chacun sur la thématique voyage au Maroc.", applications:2, posted:"Il y a 3j" },
];

const MESSAGES = [
  { id:1, from:"Ahmed El Mansouri", avatar:"AE", preview:"Bonjour ! Avez-vous vu le cahier des charges ?", time:"14:33", unread:2, thread:[
    { side:"them", text:"Bonjour ! J'ai besoin du logo pour vendredi 🙏", time:"14:23" },
    { side:"them", text:"J'ai uploadé le cahier des charges ci-dessous.", time:"14:24", file:"Cahier_des_charges_V2.pdf" },
    { side:"me", text:"Bonjour Ahmed ! Je commence aujourd'hui. Je vous envoie 3 concepts demain soir.", time:"14:31" },
    { side:"them", text:"Parfait, merci beaucoup !", time:"14:33" },
  ]},
  { id:2, from:"Karim Benali", avatar:"KB", preview:"Le livrable est prêt pour review", time:"Hier", unread:0, thread:[
    { side:"them", text:"Bonjour, le livrable est prêt pour review.", time:"Hier 10:00" },
    { side:"me", text:"Je regarde ça maintenant !", time:"Hier 10:15" },
  ]},
];

const NOTIFICATIONS = [
  { id:1, type:"application", text:"Nouveau candidat sur votre mission Logo FinTech", time:"Il y a 2h", read:false, icon:"📨" },
  { id:2, type:"message", text:"Ahmed El Mansouri vous a envoyé un message", time:"Il y a 3h", read:false, icon:"💬" },
  { id:3, type:"verified", text:"Votre vérification étudiante a été approuvée !", time:"Hier", read:true, icon:"✅" },
  { id:4, type:"accepted", text:"Votre proposition a été acceptée par Karim Benali", time:"Il y a 2j", read:true, icon:"🎉" },
];

const ADMIN_STATS = { users:247, freelancers:189, clients:58, missions:124, verificationsPending:12, revenue:"48 500 DH" };

const VERIFICATION_REQUESTS = [
  { id:1, name:"Fatima Zahra", school:"ENCG Fès", doc:"carte_etud_fz.pdf", date:"2025-05-10", status:"pending" },
  { id:2, name:"Omar Cherkaoui", school:"EST Salé", doc:"attestation_omar.pdf", date:"2025-05-11", status:"pending" },
  { id:3, name:"Houda Raji", school:"ENSA Marrakech", doc:"carte_etud_hr.pdf", date:"2025-05-09", status:"approved" },
];

// ─── UTILITY COMPONENTS ────────────────────────────────────────────────────────
const Badge = ({ children, color="blue" }) => {
  const styles = {
    blue: { bg: C.blueLight, text: C.blueBright },
    green: { bg: C.greenLight, text: C.green },
    gold: { bg: C.goldLight, text: C.goldDark },
    red: { bg: C.redLight, text: C.red },
    grey: { bg: C.grey50, text: C.grey500 },
    amber: { bg: C.amberLight, text: C.amber },
    navy: { bg: C.navy, text: C.white },
  };
  const s = styles[color] || styles.blue;
  return (
    <span style={{ background: s.bg, color: s.text, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700, letterSpacing: 0.3 }}>
      {children}
    </span>
  );
};

const Avatar = ({ initials, size=36, bg=C.blueBright, color="#fff", fontSize=13 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: bg, color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize, flexShrink: 0, fontFamily: "inherit" }}>
    {initials}
  </div>
);

const Card = ({ children, style={}, hover=false }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{ background: C.white, border: `1px solid ${C.grey100}`, borderRadius: 14, padding: 20, transition: "box-shadow 0.2s, transform 0.2s", boxShadow: hovered ? "0 8px 32px rgba(15,31,61,0.10)" : "0 1px 4px rgba(15,31,61,0.06)", transform: hovered ? "translateY(-2px)" : "none", ...style }}
    >
      {children}
    </div>
  );
};

const StatCard = ({ label, value, sub, icon, accent=C.blueBright }) => (
  <Card style={{ flex: 1, minWidth: 140 }}>
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
      <span style={{ fontSize: 22 }}>{icon}</span>
      <span style={{ fontSize: 10, color: C.grey300, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{label}</span>
    </div>
    <div style={{ fontSize: 28, fontWeight: 800, color: accent, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: C.grey300, marginTop: 4 }}>{sub}</div>}
  </Card>
);

const Btn = ({ children, variant="primary", onClick, style={}, small=false }) => {
  const [hov, setHov] = useState(false);
  const base = { borderRadius: 8, fontWeight: 700, cursor: "pointer", border: "none", transition: "all 0.15s", fontSize: small ? 12 : 13, padding: small ? "6px 14px" : "10px 20px", fontFamily: "inherit" };
  const variants = {
    primary: { background: hov ? C.navyMid : C.blueBright, color: C.white, boxShadow: hov ? "0 4px 14px rgba(37,99,235,0.4)" : "none" },
    secondary: { background: hov ? C.grey50 : C.white, color: C.navy, border: `1.5px solid ${C.grey100}` },
    gold: { background: hov ? "#B8892E" : C.gold, color: C.white, boxShadow: hov ? "0 4px 14px rgba(212,168,67,0.4)" : "none" },
    danger: { background: hov ? "#B91C1C" : C.red, color: C.white },
    ghost: { background: "transparent", color: C.blueBright, padding: small ? "4px 8px" : "8px 14px" },
  };
  return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={onClick} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
};

const Input = ({ label, type="text", placeholder, value, onChange, style={} }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 5, ...style }}>
    {label && <label style={{ fontSize: 12, fontWeight: 700, color: C.grey700, letterSpacing: 0.3 }}>{label}</label>}
    <input type={type} placeholder={placeholder} value={value} onChange={onChange}
      style={{ border: `1.5px solid ${C.grey100}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, color: C.navy, background: C.offwhite, outline: "none", fontFamily: "inherit" }}
    />
  </div>
);

const Select = ({ label, options, value, onChange, style={} }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 5, ...style }}>
    {label && <label style={{ fontSize: 12, fontWeight: 700, color: C.grey700, letterSpacing: 0.3 }}>{label}</label>}
    <select value={value} onChange={onChange}
      style={{ border: `1.5px solid ${C.grey100}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, color: C.navy, background: C.offwhite, outline: "none", fontFamily: "inherit" }}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

const SectionHeader = ({ title, action }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
    <h3 style={{ fontSize: 15, fontWeight: 800, color: C.navy, margin: 0 }}>{title}</h3>
    {action}
  </div>
);

// Mini sparkline
const Sparkline = ({ data, color=C.blueBright, height=50 }) => {
  const w = 200, h = height;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * (h - 10) - 5;
    return `${x},${y}`;
  }).join(" ");
  const area = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#sg)"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={pts.split(" ").slice(-1)[0].split(",")[0]} cy={pts.split(" ").slice(-1)[0].split(",")[1]} r="4" fill={color}/>
    </svg>
  );
};

// ─── SIDEBAR ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = {
  freelancer: [
    { key:"dashboard", label:"Tableau de Bord", icon:"⊞" },
    { key:"missions", label:"Missions", icon:"📋" },
    { key:"applications", label:"Mes Candidatures", icon:"📨" },
    { key:"messages", label:"Messages", icon:"💬" },
    { key:"profile", label:"Mon Profil", icon:"👤" },
    { key:"notifications", label:"Notifications", icon:"🔔" },
    { key:"settings", label:"Paramètres", icon:"⚙️" },
  ],
  client: [
    { key:"dashboard", label:"Tableau de Bord", icon:"⊞" },
    { key:"my-missions", label:"Mes Missions", icon:"📁" },
    { key:"profile", label:"Mon Profil", icon:"👤" },
    { key:"messages", label:"Messages", icon:"💬" },
    { key:"notifications", label:"Notifications", icon:"🔔" },
    { key:"settings", label:"Paramètres", icon:"⚙️" },
  ],
  admin: [
    { key:"dashboard", label:"Dashboard", icon:"⊞" },
    { key:"users", label:"Utilisateurs", icon:"👥" },
    { key:"missions", label:"Missions", icon:"📋" },
    { key:"verifications", label:"Vérifications", icon:"🎓" },
    { key:"reclamations", label:"Réclamations", icon:"⚠️" },
    { key:"settings", label:"Paramètres", icon:"⚙️" },
  ],
};

const Sidebar = ({ role, active, onNav, onLogout, unreadCount = 0 }) => {
  const items = NAV_ITEMS[role] || [];
  const roleLabel = { freelancer: "Freelancer", client: "Client", admin: "Administrateur" }[role];
  const roleColor = { freelancer: C.blueBright, client: C.gold, admin: C.red }[role];
  return (
    <div style={{ width: 230, minHeight: "100vh", background: C.navy, display: "flex", flexDirection: "column", padding: "0 0 20px", flexShrink: 0 }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
        <div style={{ fontSize: 20, fontWeight: 900, color: C.white, letterSpacing: -0.5 }}>
          TAYSSIR<span style={{ color: C.gold }}>.</span>
        </div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 2, marginTop: 2, textTransform: "uppercase" }}>Freelance Platform</div>
      </div>

      {/* Role badge */}
      <div style={{ padding: "12px 20px", borderBottom: `1px solid rgba(255,255,255,0.05)` }}>
        <span style={{ fontSize: 10, fontWeight: 800, background: roleColor, color: "#fff", borderRadius: 20, padding: "3px 10px", letterSpacing: 0.5 }}>{roleLabel}</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 12px" }}>
        {items.map(item => {
          const isActive = active === item.key;
          return (
            <div key={item.key} onClick={() => onNav(item.key)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, cursor: "pointer", marginBottom: 2, background: isActive ? "rgba(37,99,235,0.25)" : "transparent", color: isActive ? C.white : "rgba(255,255,255,0.55)", fontWeight: isActive ? 700 : 400, fontSize: 13, transition: "all 0.15s", borderLeft: isActive ? `3px solid ${C.blueBright}` : "3px solid transparent" }}>
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              {item.label}
              {item.key === "notifications" && unreadCount > 0 && <span style={{ marginLeft: "auto", background: C.red, color: "#fff", borderRadius: 10, fontSize: 9, padding: "1px 6px", fontWeight: 800 }}>{unreadCount}</span>}
            </div>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: "0 12px" }}>
        <div onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 13, transition: "color 0.15s" }}>
          <span>🚪</span> Déconnexion
        </div>
      </div>
    </div>
  );
};

// ─── TOP BAR ──────────────────────────────────────────────────────────────────
const TopBar = ({ title, userName, avatarSrc, onNotif, unreadCount = 0 }) => (
  <div style={{ background: C.white, borderBottom: `1px solid ${C.grey100}`, padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 }}>
    <h2 style={{ fontSize: 17, fontWeight: 800, color: C.navy, margin: 0 }}>{title}</h2>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ position: "relative", cursor: "pointer" }} onClick={onNotif}>
        <span style={{ fontSize: 18 }}>🔔</span>
        {unreadCount > 0 && <span style={{ position: "absolute", top: -3, right: -3, background: C.red, color: "#fff", borderRadius: "50%", width: 14, height: 14, fontSize: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>{unreadCount}</span>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {avatarSrc ? <img src={avatarSrc} style={{width: 32, height: 32, borderRadius: "50%", objectFit: "cover"}} alt={userName} /> : <Avatar initials={userName?.split(" ").map(w => w[0]).join("").slice(0,2)} size={32} bg={C.blueBright}/>}
        <span style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{userName}</span>
      </div>
    </div>
  </div>
);

// ─── AUTH SCREENS ──────────────────────────────────────────────────────────────
const AuthScreen = ({ onLogin }) => {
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
        <div style={{ flex: 1, color: C.white, display: "flex", flexDirection: "column", gap: 20 }}>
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
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
            {["✅ Freelancers 100% étudiants vérifiés","🔒 Paiements sécurisés","⭐ Avis et notes clients","📱 Interface moderne et intuitive"].map(f => (
              <div key={f} style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14 }}>{f.split(" ")[0]}</span>
                {f.slice(3)}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 10 }}>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: C.gold }}>189</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Freelancers actifs</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: C.gold }}>124</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Missions publiées</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: C.gold }}>4.8★</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Note moyenne</div></div>
          </div>
        </div>

        {/* Auth card */}
        <div style={{ background: C.white, borderRadius: 20, padding: 36, width: 400, flexShrink: 0, boxShadow: "0 30px 80px rgba(0,0,0,0.4)" }}>
          {mode === "login" && (
            <>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: C.navy, margin: "0 0 6px" }}>Connexion</h2>
              <p style={{ fontSize: 12, color: C.grey300, margin: "0 0 24px" }}>Bienvenue sur TAYSSIR Freelance</p>

              {/* Role selector */}
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {[["freelancer","🎓 Étudiant"],["client","🏢 Client"],["admin","🔑 Admin"]].map(([r,l]) => (
                  <div key={r} onClick={() => setRole(r)} style={{ flex:1, textAlign:"center", padding:"8px 4px", borderRadius:8, border:`1.5px solid ${role===r ? C.blueBright : C.grey100}`, background: role===r ? C.blueLight : C.offwhite, cursor:"pointer", fontSize:11, fontWeight:700, color: role===r ? C.blueBright : C.grey500, transition:"all 0.15s" }}>
                    {l}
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
                {[["Google","#4285F4"],["Facebook","#1877F2"]].map(([n,c]) => (
                  <button key={n} style={{ flex:1, padding:"9px", border:`1px solid ${C.grey100}`, borderRadius:8, background:C.white, fontSize:12, fontWeight:600, color:c, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                    <span style={{ fontSize:14 }}>{n==="Google"?"🅶":"📘"}</span> {n}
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
                {[["freelancer","🎓 Étudiant Freelancer"],["client","🏢 Client"]].map(([r,l]) => (
                  <div key={r} onClick={() => setRole(r)} style={{ flex:1, textAlign:"center", padding:"10px 6px", borderRadius:8, border:`1.5px solid ${role===r ? C.blueBright : C.grey100}`, background: role===r ? C.blueLight : C.offwhite, cursor:"pointer", fontSize:11, fontWeight:700, color: role===r ? C.blueBright : C.grey500 }}>
                    {l}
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
                <p style={{ fontSize:12, color:C.goldDark, margin:0, lineHeight:1.6 }}>
                  🎓 Uploadez votre carte étudiante ou attestation d'inscription. L'admin validera votre compte sous 24h.
                </p>
              </div>
              <div style={{ border:`2px dashed ${C.grey100}`, borderRadius:12, padding:30, textAlign:"center", marginBottom:20, cursor:"pointer" }}>
                <div style={{ fontSize:32, marginBottom:8 }}>📄</div>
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

// ─── FREELANCER DASHBOARD ──────────────────────────────────────────────────────
const FreelancerDashboard = () => (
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

// ─── CLIENT DASHBOARD ──────────────────────────────────────────────────────────
const ClientDashboard = () => (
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

// ─── MISSIONS VIEW ─────────────────────────────────────────────────────────────
const MissionsView = ({ mode="browse", missionsList = MISSIONS, onAddMission }) => {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Toutes");
  const [showModal, setShowModal] = useState(false);
  const [newMission, setNewMission] = useState({ title: "", desc: "", budget: "", deadline: "", category: CATEGORIES[0] });

  const filtered = missionsList.filter(m =>
    (cat === "Toutes" || m.category === cat) &&
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const handlePublish = () => {
    if (onAddMission) {
      onAddMission({
        id: Date.now(),
        title: newMission.title || "Nouvelle Mission",
        desc: newMission.desc || "Description non fournie.",
        budget: newMission.budget || "À définir",
        deadline: newMission.deadline || "Flexible",
        category: newMission.category,
        client: "Ahmed El Mansouri",
        status: "Ouvert",
        applications: 0,
        posted: "À l'instant"
      });
    }
    setShowModal(false);
    setNewMission({ title: "", desc: "", budget: "", deadline: "", category: CATEGORIES[0] });
  };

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
              <Input label="Titre de la mission" placeholder="Ex: Créer un logo pour ma startup" value={newMission.title} onChange={e => setNewMission({...newMission, title: e.target.value})}/>
              <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                <label style={{ fontSize:12, fontWeight:700, color:C.grey700 }}>Description</label>
                <textarea placeholder="Décrivez votre mission en détail..." rows={4} style={{ border:`1.5px solid ${C.grey100}`, borderRadius:8, padding:"9px 12px", fontSize:13, color:C.navy, background:C.offwhite, outline:"none", fontFamily:"inherit", resize:"vertical" }} value={newMission.desc} onChange={e => setNewMission({...newMission, desc: e.target.value})}/>
              </div>
              <Select label="Catégorie" options={CATEGORIES} value={newMission.category} onChange={e => setNewMission({...newMission, category: e.target.value})}/>
              <div style={{ display:"flex", gap:12 }}>
                <Input label="Budget (DH)" placeholder="Ex: 500 - 1000 DH" style={{ flex:1 }} value={newMission.budget} onChange={e => setNewMission({...newMission, budget: e.target.value})}/>
                <Input label="Délai" placeholder="Ex: 7 jours" style={{ flex:1 }} value={newMission.deadline} onChange={e => setNewMission({...newMission, deadline: e.target.value})}/>
              </div>
              <Btn variant="primary" onClick={handlePublish} style={{ marginTop:4 }}>Publier la mission →</Btn>
            </div>
          </Card>
        </div>
      )}

      <div style={{ display:"flex", gap:12, marginBottom:20, alignItems:"center" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Rechercher une mission..." style={{ flex:1, border:`1.5px solid ${C.grey100}`, borderRadius:10, padding:"10px 16px", fontSize:13, color:C.navy, background:C.white, outline:"none", fontFamily:"inherit" }}/>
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
              <Badge color="grey">⏱ {m.deadline}</Badge>
              <Badge color="grey">👥 {m.applications} candidats</Badge>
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

// ─── BROWSE FREELANCERS ────────────────────────────────────────────────────────
const BrowseFreelancers = () => {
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

// ─── MESSAGING ─────────────────────────────────────────────────────────────────
const MessagingView = ({ messagesList = MESSAGES, onSendMessage }) => {
  const [active, setActive] = useState(messagesList[0]);
  const [msg, setMsg] = useState("");
  const [threads, setThreads] = useState(messagesList);

  useEffect(() => {
    setThreads(messagesList);
    setActive(prev => messagesList.find(m => m.id === prev.id) || messagesList[0]);
  }, [messagesList]);

  const send = () => {
    if (!msg.trim()) return;
    if (onSendMessage) {
      onSendMessage(active.id, msg);
    } else {
      setThreads(prev => prev.map(t => t.id === active.id ? { ...t, thread: [...t.thread, { side:"me", text:msg, time:"Maintenant" }] } : t));
      setActive(prev => ({ ...prev, thread: [...prev.thread, { side:"me", text:msg, time:"Maintenant" }] }));
    }
    setMsg("");
  };

  return (
    <div style={{ display:"flex", height:"calc(100vh - 130px)", gap:0, background:C.white, borderRadius:16, border:`1px solid ${C.grey100}`, overflow:"hidden" }}>
      {/* Conversation list */}
      <div style={{ width:270, borderRight:`1px solid ${C.grey100}`, display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 16px", borderBottom:`1px solid ${C.grey50}`, fontWeight:800, fontSize:14, color:C.navy }}>Messages</div>
        {threads.map(t => (
          <div key={t.id} onClick={() => setActive(t)} style={{ display:"flex", gap:10, padding:"12px 16px", cursor:"pointer", background: active.id===t.id ? C.blueLight : "transparent", borderBottom:`1px solid ${C.grey50}`, transition:"background 0.1s" }}>
            <Avatar initials={t.avatar} size={38} bg={active.id===t.id ? C.blueBright : C.grey100} color={active.id===t.id ? C.white : C.grey700}/>
            <div style={{ flex:1, overflow:"hidden" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:13, fontWeight:700, color:C.navy }}>{t.from}</span>
                <span style={{ fontSize:10, color:C.grey300 }}>{t.time}</span>
              </div>
              <div style={{ fontSize:11, color:C.grey400, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", marginTop:2 }}>{t.preview}</div>
            </div>
            {t.unread > 0 && <div style={{ width:18, height:18, borderRadius:"50%", background:C.blueBright, color:"#fff", fontSize:9, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, flexShrink:0 }}>{t.unread}</div>}
          </div>
        ))}
      </div>

      {/* Chat area */}
      <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 20px", borderBottom:`1px solid ${C.grey100}`, display:"flex", alignItems:"center", gap:10 }}>
          <Avatar initials={active.avatar} size={36} bg={C.blueBright}/>
          <div>
            <div style={{ fontSize:14, fontWeight:800, color:C.navy }}>{active.from}</div>
            <div style={{ fontSize:11, color:C.green }}>● En ligne</div>
          </div>
          <div style={{ marginLeft:"auto" }}>
            <Btn variant="secondary" small>Voir profil</Btn>
          </div>
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"20px", display:"flex", flexDirection:"column", gap:12, background:C.offwhite }}>
          {active.thread.map((m,i) => (
            <div key={i} style={{ display:"flex", flexDirection:"column", alignItems: m.side==="me" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth:"70%", background: m.side==="me" ? C.blueBright : C.white, color: m.side==="me" ? C.white : C.navy, borderRadius: m.side==="me" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", padding:"10px 14px", fontSize:13, lineHeight:1.5, border: m.side==="them" ? `1px solid ${C.grey100}` : "none" }}>
                {m.text}
                {m.file && (
                  <div style={{ marginTop:8, background: m.side==="me" ? "rgba(255,255,255,0.15)" : C.blueLight, borderRadius:8, padding:"8px 10px", display:"flex", alignItems:"center", gap:8 }}>
                    <span>📎</span>
                    <span style={{ fontSize:11, fontWeight:600, color: m.side==="me" ? "rgba(255,255,255,0.9)" : C.blueBright }}>{m.file}</span>
                  </div>
                )}
              </div>
              <div style={{ fontSize:10, color:C.grey300, marginTop:3 }}>{m.time}</div>
            </div>
          ))}
        </div>

        <div style={{ padding:"14px 20px", borderTop:`1px solid ${C.grey100}`, display:"flex", gap:10, alignItems:"center" }}>
          <span style={{ fontSize:18, cursor:"pointer", color:C.grey300 }}>📎</span>
          <input value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key==="Enter" && send()} placeholder="Écrire un message..." style={{ flex:1, border:`1.5px solid ${C.grey100}`, borderRadius:20, padding:"9px 16px", fontSize:13, color:C.navy, background:C.offwhite, outline:"none", fontFamily:"inherit" }}/>
          <button onClick={send} style={{ width:38, height:38, borderRadius:"50%", background:C.blueBright, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── NOTIFICATIONS VIEW ────────────────────────────────────────────────────────
const NotificationsView = ({ notificationsList = NOTIFICATIONS }) => (
  <Card>
    <SectionHeader title="Centre de notifications"/>
    <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
      {notificationsList.map((n,i) => (
        <div key={n.id} style={{ display:"flex", gap:14, padding:"14px 0", borderBottom: i<NOTIFICATIONS.length-1 ? `1px solid ${C.grey50}` : "none", background: n.read ? "transparent" : C.blueLight, borderRadius:8, paddingLeft: n.read ? 0 : 10 }}>
          <span style={{ fontSize:22, flexShrink:0 }}>{n.icon}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight: n.read ? 400 : 700, color: n.read ? C.grey700 : C.navy }}>{n.text}</div>
            <div style={{ fontSize:11, color:C.grey300, marginTop:3 }}>{n.time}</div>
          </div>
          {!n.read && <div style={{ width:8, height:8, borderRadius:"50%", background:C.blueBright, flexShrink:0, marginTop:6 }}/>}
        </div>
      ))}
    </div>
  </Card>
);

// ─── FREELANCER PROFILE ────────────────────────────────────────────────────────
const FreelancerProfile = () => {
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

// ─── CLIENT PROFILE ──────────────────────────────────────────────────────────────
const ClientProfile = ({ profile, onUpdateAvatar }) => {
  const [editing, setEditing] = useState(false);
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      onUpdateAvatar(url);
    }
  };
  return (
    <div style={{ display:"flex", gap:20 }}>
      <div style={{ flex:2, display:"flex", flexDirection:"column", gap:14 }}>
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
            <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
              <div style={{ position: "relative" }}>
                {profile?.avatarSrc ? 
                  <img src={profile.avatarSrc} style={{width: 60, height: 60, borderRadius: "50%", objectFit: "cover"}} /> :
                  <Avatar initials={profile?.name?.split(" ").map(w=>w[0]).join("").substring(0,2) || "C"} size={60} bg={C.blueBright} fontSize={20}/>
                }
                {editing && <input type="file" onChange={handleImageChange} style={{position:"absolute", inset:0, opacity:0, cursor:"pointer"}} accept="image/*" />}
                {editing && <div style={{position:"absolute", bottom:0, right:0, background:C.navy, color:"#fff", borderRadius:"50%", width:20, height:20, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, pointerEvents:"none"}}>+</div>}
              </div>
              <div>
                <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:4 }}>
                  <span style={{ fontSize:18, fontWeight:800, color:C.navy }}>{profile?.name}</span>
                </div>
                <div style={{ fontSize:12, color:C.grey300 }}>{profile?.city} · Client Partenaire TAYSSIR</div>
              </div>
            </div>
            <Btn variant={editing?"primary":"secondary"} small onClick={() => setEditing(!editing)}>{editing ? "Sauvegarder ✓" : "Modifier le profil"}</Btn>
          </div>
          {editing ? (
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <Input label="Nom de l'entreprise ou Nom complet" placeholder="Ahmed El Mansouri"/>
              <Input label="Ville" placeholder="Casablanca"/>
              <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                <label style={{ fontSize:12, fontWeight:700, color:C.grey700 }}>Description de l'entreprise</label>
                <textarea rows={3} style={{ border:`1.5px solid ${C.grey100}`, borderRadius:8, padding:"9px 12px", fontSize:13, color:C.navy, background:C.offwhite, outline:"none", fontFamily:"inherit", resize:"vertical" }} defaultValue="Entrepreneur à la recherche de talents universitaires."/>
              </div>
            </div>
          ) : (
            <p style={{ fontSize:13, color:C.grey700, lineHeight:1.7, margin:0 }}>Entrepreneur à la recherche de talents universitaires.</p>
          )}
        </Card>
      </div>
      <div style={{ flex:1, display:"flex", flexDirection:"column", gap:14 }}>
        <Card>
          <SectionHeader title="Statistiques Client"/>
          {[["Missions publiées","4"],["Freelancers engagés","3"],["Avis laissés","3"]].map(([l,v]) => (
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

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
const AdminDashboard = () => (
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

// ─── ADMIN: VERIFICATIONS ──────────────────────────────────────────────────────
const AdminVerifications = ({ onApprove }) => {
  const [reqs, setReqs] = useState(VERIFICATION_REQUESTS);
  const update = (id, status) => {
    setReqs(prev => prev.map(r => r.id===id ? {...r, status} : r));
    if (status === "approved" && onApprove) onApprove(id);
  };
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
                <td style={{ padding:"12px 14px" }}><a style={{ color:C.blueBright, fontSize:12 }}>📎 {r.doc}</a></td>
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

// ─── ADMIN: USERS ──────────────────────────────────────────────────────────────
const AdminUsers = () => (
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

// ─── SETTINGS ──────────────────────────────────────────────────────────────────
const Settings = ({ role }) => (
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

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
const PAGE_TITLES = {
  dashboard:"Tableau de Bord", missions:"Missions", applications:"Mes Candidatures", messages:"Messages", profile:"Mon Profil", notifications:"Notifications", settings:"Paramètres", "my-missions":"Mes Missions", browse:"Trouver un Freelancer", users:"Utilisateurs", verifications:"Vérifications", reclamations:"Réclamations"
};

const USER_NAMES = { freelancer:"Amine Tazi", client:"Ahmed El Mansouri", admin:"Admin TAYSSIR" };

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [role, setRole] = useState("freelancer");
  const [page, setPage] = useState("dashboard");

  // State
  const [missionsState, setMissionsState] = useState(MISSIONS);
  const [messagesState, setMessagesState] = useState(MESSAGES);
  const [notificationsState, setNotificationsState] = useState(NOTIFICATIONS);
  const [clientProfile, setClientProfile] = useState({ name: "Ahmed El Mansouri", city: "Casablanca", avatarSrc: null });

  const unreadCount = notificationsState.filter(n => !n.read).length;

  const handleLogin = (r) => { setRole(r); setAuthed(true); setPage("dashboard"); };
  const handleLogout = () => { setAuthed(false); setPage("dashboard"); };

  const handleAddMission = (mission) => {
    setMissionsState([mission, ...missionsState]);
  };

  const handleSendMessage = (threadId, text) => {
    setMessagesState(prev => prev.map(t => t.id === threadId ? { ...t, thread: [...t.thread, { side:"me", text, time:"Maintenant" }] } : t));
    addNotification({
      type: "message",
      text: "Nouveau message envoyé",
      icon: "💬"
    });
  };

  const addNotification = (notif) => {
    setNotificationsState([{ id: Date.now(), time: "À l'instant", read: false, ...notif }, ...notificationsState]);
  };

  const handleApproveVerification = (id) => {
    addNotification({
      type: "verified",
      text: "Vérification étudiante approuvée !",
      icon: "✅"
    });
  };

  if (!authed) return <AuthScreen onLogin={handleLogin}/>;

  const renderPage = () => {
    if (role === "freelancer") {
      if (page === "dashboard") return <FreelancerDashboard/>;
      if (page === "missions") return <MissionsView missionsList={missionsState} onAddMission={handleAddMission}/>;
      if (page === "messages") return <MessagingView messagesList={messagesState} onSendMessage={handleSendMessage}/>;
      if (page === "profile") return <FreelancerProfile/>;
      if (page === "notifications") return <NotificationsView notificationsList={notificationsState}/>;
      if (page === "settings") return <Settings role="freelancer"/>;
      if (page === "applications") return (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ display:"flex", gap:8 }}>
            {["Toutes","En attente","Acceptées","Refusées"].map((t,i) => (
              <div key={t} style={{ padding:"6px 14px", borderRadius:20, background: i===0 ? C.blueBright : C.white, color: i===0 ? C.white : C.grey500, border:`1.5px solid ${i===0 ? C.blueBright : C.grey100}`, fontSize:12, fontWeight:600, cursor:"pointer" }}>{t}</div>
            ))}
          </div>
          {[{ title:"Logo Startup FinTech", client:"Ahmed M.", budget:"800 DH", status:"En cours", statusC:"amber", date:"2025-05-10" },{ title:"App UI Design", client:"Sara K.", budget:"1 200 DH", status:"Acceptée", statusC:"green", date:"2025-05-08" },{ title:"Rédaction SEO x10", client:"MarocBlog", budget:"350 DH", status:"En attente", statusC:"blue", date:"2025-05-05" },{ title:"Développement API", client:"Karim B.", budget:"2 500 DH", status:"Refusée", statusC:"red", date:"2025-04-28" }].map((a,i) => (
            <Card key={i} hover>
              <div style={{ display:"flex", gap:14, alignItems:"center" }}>
                <div style={{ width:44, height:44, borderRadius:12, background:C.blueLight, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{["🎨","📱","✍️","💻"][i]}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:800, color:C.navy }}>{a.title}</div>
                  <div style={{ fontSize:11, color:C.grey300, marginTop:2 }}>Client: {a.client} · Soumis le {a.date}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:15, fontWeight:800, color:C.blueBright, marginBottom:4 }}>{a.budget}</div>
                  <Badge color={a.statusC}>{a.status}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      );
    }
    if (role === "client") {
      if (page === "dashboard") return <ClientDashboard/>;
      if (page === "my-missions") return <MissionsView mode="client" missionsList={missionsState} onAddMission={handleAddMission}/>;
      if (page === "profile") return <ClientProfile profile={clientProfile} onUpdateAvatar={(url) => setClientProfile({...clientProfile, avatarSrc: url})}/>;
      if (page === "messages") return <MessagingView messagesList={messagesState} onSendMessage={handleSendMessage}/>;
      if (page === "notifications") return <NotificationsView notificationsList={notificationsState}/>;
      if (page === "settings") return <Settings role="client"/>;
    }
    if (role === "admin") {
      if (page === "dashboard") return <AdminDashboard/>;
      if (page === "users") return <AdminUsers/>;
      if (page === "verifications") return <AdminVerifications onApprove={handleApproveVerification}/>;
      if (page === "missions") return <MissionsView missionsList={missionsState} onAddMission={handleAddMission}/>;
      if (page === "settings") return <Settings role="admin"/>;
      if (page === "reclamations") return (
        <Card>
          <SectionHeader title="Réclamations & Litiges"/>
          {[{ id:1, from:"Ahmed M.", about:"Mission #TAY-2041", desc:"Le freelancer n'a pas livré dans les délais", date:"2025-05-11", status:"Ouvert" },{ id:2, from:"Amine T.", about:"Mission #TAY-2035", desc:"Paiement non reçu après livraison", date:"2025-05-09", status:"En cours" }].map((r,i) => (
            <div key={r.id} style={{ padding:"14px 0", borderBottom: i<1 ? `1px solid ${C.grey50}` : "none" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                <div>
                  <span style={{ fontSize:13, fontWeight:700, color:C.navy }}>{r.from}</span>
                  <span style={{ fontSize:11, color:C.grey300, marginLeft:8 }}>re: {r.about}</span>
                </div>
                <Badge color={r.status==="Ouvert"?"red":"amber"}>{r.status}</Badge>
              </div>
              <p style={{ fontSize:12, color:C.grey500, margin:"0 0 10px" }}>{r.desc}</p>
              <div style={{ display:"flex", gap:8 }}>
                <Btn variant="primary" small>Traiter</Btn>
                <Btn variant="secondary" small>Contacter les parties</Btn>
              </div>
            </div>
          ))}
        </Card>
      );
    }
    return <div style={{ color:C.grey300, padding:40 }}>Page en construction...</div>;
  };

  return (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"'Segoe UI', 'Helvetica Neue', Arial, sans-serif", background:C.offwhite }}>
      <Sidebar role={role} active={page} onNav={setPage} onLogout={handleLogout} unreadCount={unreadCount}/>
      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
        <TopBar title={PAGE_TITLES[page] || "TAYSSIR"} userName={USER_NAMES[role]} avatarSrc={role === "client" ? clientProfile.avatarSrc : null} onNotif={() => setPage("notifications")} unreadCount={unreadCount}/>
        <main style={{ flex:1, padding:24, overflowY:"auto" }}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
