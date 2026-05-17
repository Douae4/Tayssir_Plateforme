export const CATEGORIES = ["Design Graphique","Développement Web","Rédaction","Marketing Digital","Vidéo & Montage","Traduction","Data & IA"];

export const FREELANCERS = [
  { id:1, name:"Amine Tazi", avatar:"AT", school:"UM6P", city:"Ben Guerir", skills:["Logo","Branding","UI/UX"], rating:4.9, reviews:42, bio:"Designer passionné, spécialisé en identité visuelle.", verified:true, startFrom:120, category:"Design Graphique", portfolio:["Logo Startup","Brand Identity","UI Dashboard"], completedJobs:18 },
  { id:2, name:"Sara Kettani", avatar:"SK", school:"UIR", city:"Rabat", skills:["React","Laravel","TailwindCSS"], rating:4.7, reviews:28, bio:"Développeuse full-stack avec 2 ans d'expérience.", verified:true, startFrom:200, category:"Développement Web", portfolio:["E-commerce","Portfolio Site","API REST"], completedJobs:12 },
  { id:3, name:"Youssef Makki", avatar:"YM", school:"EMSI", city:"Casablanca", skills:["Montage","Motion Design","After Effects"], rating:4.8, reviews:65, bio:"Vidéaste créatif, expert en contenu digital.", verified:true, startFrom:150, category:"Vidéo & Montage", portfolio:["Spot Publicitaire","Teaser Event","Reels Instagram"], completedJobs:31 },
  { id:4, name:"Fatima Zahra", avatar:"FZ", school:"ENCG", city:"Fès", skills:["SEO","Copywriting","Social Media"], rating:4.6, reviews:19, bio:"Rédactrice et spécialiste marketing digital.", verified:false, startFrom:80, category:"Rédaction", portfolio:["Articles Blog","Fiches Produit","Scripts"], completedJobs:8 },
];

export const MISSIONS = [
  { id:1, title:"Créer un logo pour ma startup FinTech", client:"Ahmed El Mansouri", category:"Design Graphique", budget:"400-800 DH", deadline:"5 jours", status:"Ouvert", desc:"Besoin d'un logo moderne et professionnel pour une startup dans le secteur FinTech. Inclure déclinaisons couleur/N&B.", applications:6, posted:"Il y a 2h" },
  { id:2, title:"Développer une application web React", client:"Karim Benali", category:"Développement Web", budget:"2000-4000 DH", deadline:"30 jours", status:"Ouvert", desc:"Plateforme de gestion RH avec authentification, tableau de bord, exports PDF.", applications:3, posted:"Il y a 5h" },
  { id:3, title:"Montage vidéo pour campagne publicitaire", client:"Nour Agency", category:"Vidéo & Montage", budget:"800-1500 DH", deadline:"10 jours", status:"En cours", desc:"Montage de 3 vidéos courtes (30s) pour réseaux sociaux. Fournir rushs bruts.", applications:8, posted:"Il y a 1j" },
  { id:4, title:"Rédaction de 10 articles SEO", client:"MarocBlog", category:"Rédaction", budget:"600-1000 DH", deadline:"15 jours", status:"Ouvert", desc:"Articles de 800 mots chacun sur la thématique voyage au Maroc.", applications:2, posted:"Il y a 3j" },
];

export const MESSAGES = [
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

export const NOTIFICATIONS = [
  { id:1, type:"application", text:"Nouveau candidat sur votre mission Logo FinTech", time:"Il y a 2h", read:false, icon:"📨" },
  { id:2, type:"message", text:"Ahmed El Mansouri vous a envoyé un message", time:"Il y a 3h", read:false, icon:"💬" },
  { id:3, type:"verified", text:"Votre vérification étudiante a été approuvée !", time:"Hier", read:true, icon:"✅" },
  { id:4, type:"accepted", text:"Votre proposition a été acceptée par Karim Benali", time:"Il y a 2j", read:true, icon:"🎉" },
];

export const ADMIN_STATS = { users:247, freelancers:189, clients:58, missions:124, verificationsPending:12, revenue:"48 500 DH" };

export const VERIFICATION_REQUESTS = [
  { id:1, name:"Fatima Zahra", school:"ENCG Fès", doc:"carte_etud_fz.pdf", date:"2025-05-10", status:"pending" },
  { id:2, name:"Omar Cherkaoui", school:"EST Salé", doc:"attestation_omar.pdf", date:"2025-05-11", status:"pending" },
  { id:3, name:"Houda Raji", school:"ENSA Marrakech", doc:"carte_etud_hr.pdf", date:"2025-05-09", status:"approved" },
];
