import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  fr: {
    // Navbar / Header
    find_service: "Trouver un service",
    post_project: "Poster un projet",
    dashboard: "Tableau de bord",
    login: "Connexion",
    register: "Inscription",
    logout: "Déconnexion",
    admin_panel: "Admin Panel",

    // Landing Page
    hero_title: "Propulsez vos projets grâce aux talents étudiants",
    hero_subtitle: "Trouvez des freelances qualifiés parmi les meilleurs profils universitaires du Maroc pour vos missions.",
    cta_client: "Je recrute des talents",
    cta_student: "Je propose mes services",
    cta_start: "Commencer maintenant",
    cta_browse: "Parcourir les services",
    how_it_works: "Comment ça marche ?",
    how_it_works_sub: "Un processus simple et sécurisé pour connecter les clients aux meilleurs talents universitaires.",
    step1_title: "Trouvez votre talent",
    step1_desc: "Parcourez les profils d'étudiants vérifiés et filtrés par compétences, avis et budget.",
    step2_title: "Collaborez en direct",
    step2_desc: "Discutez des détails de votre projet via notre messagerie intégrée et validez les étapes.",
    step3_title: "Paiement sécurisé",
    step3_desc: "Validez le travail final. Les fonds sont débloqués uniquement lorsque vous êtes 100% satisfait.",
    stats_students: "Étudiants freelances",
    stats_projects: "Projets réalisés",
    stats_rating: "Satisfaction client",

    // Marketplace / Freelancers
    title_freelancers: "Trouver un Freelancer",
    filter_search_title: "Filtres de recherche",
    filter_search: "Recherche",
    filter_city: "Ville",
    filter_category: "Catégorie",
    filter_school: "Universités / Écoles",
    btn_details: "Voir profil →",
    no_freelancers: "Aucun freelancer trouvé",
    reset_filters: "Réinitialiser les filtres",
    from_price: "Dès",
    per_mission: "par mission",

    // Client Dashboard
    welcome: "Bonjour",
    active_projects: "Projets Actifs",
    wallet_balance: "Solde Wallet",
    monthly_expenditures: "Dépenses Mois",
    no_projects_client: "Bienvenue ! Vous n'avez pas encore commencé de projet.",
    no_projects_client_sub: "Bienvenue sur votre espace client. Trouvez des talents étudiants compétents et qualifiés pour vos missions de développement, design, rédaction, et plus encore.",
    btn_post_project: "Poster un projet",
    btn_search_talents: "Rechercher des Talents",
    recent_talents: "Talents Récents",
    no_talents_recruited: "Aucun talent recruté pour le moment.",
    notifications: "Notifications",
    no_notifications: "Aucune notification pour le moment.",

    // Student Dashboard
    verify_warning: "Votre compte étudiant doit être vérifié et validé par un administrateur pour configurer votre profil professionnel, vos compétences et votre portfolio.",
    student_welcome: "Bonjour,",
    student_subtitle: "Suivez vos candidatures, vos contrats en cours et gérez votre portefeuille.",
    my_proposals: "Mes Propositions",
    my_contracts: "Mes Contrats",
    completed_contracts: "Missions Terminées",
    no_projects_student: "Bienvenue ! Vous n'avez pas encore commencé de projet.",
    no_projects_student_sub: "Votre compte est actif ! Vous pouvez postuler à des missions ou configurer votre portfolio.",
    btn_explore_missions: "Explorer les missions",

    // Auth Pages
    dont_have_account: "Nouveau sur TAYSSIR ?",
    sign_up: "Créer un compte",
    already_have_account: "Vous avez déjà un compte ?",
    sign_in: "Connectez-vous",
    email_placeholder: "Adresse email",
    password_placeholder: "Mot de passe",
    no_reviews_yet: "Aucun avis pour le moment."
  },
  en: {
    // Navbar / Header
    find_service: "Find a service",
    post_project: "Post a project",
    dashboard: "Dashboard",
    login: "Login",
    register: "Register",
    logout: "Logout",
    admin_panel: "Admin Panel",

    // Landing Page
    hero_title: "Boost your projects with student talent",
    hero_subtitle: "Find qualified freelancers among the best university profiles in Morocco for your missions.",
    cta_client: "Hire Talent",
    cta_student: "Offer My Services",
    cta_start: "Get Started Now",
    cta_browse: "Browse Services",
    how_it_works: "How it works?",
    how_it_works_sub: "A simple and secure process to connect clients with the best university talents.",
    step1_title: "Find Your Talent",
    step1_desc: "Browse student profiles verified and filtered by skills, reviews, and budget.",
    step2_title: "Direct Collaboration",
    step2_desc: "Discuss project details via our integrated messenger and validate stages.",
    step3_title: "Secure Payment",
    step3_desc: "Validate the final work. Funds are released only when you are 100% satisfied.",
    stats_students: "Student Freelancers",
    stats_projects: "Projects Completed",
    stats_rating: "Client Satisfaction",

    // Marketplace / Freelancers
    title_freelancers: "Find a Freelancer",
    filter_search_title: "Search Filters",
    filter_search: "Search",
    filter_city: "City",
    filter_category: "Category",
    filter_school: "Universities / Schools",
    btn_details: "View profile →",
    no_freelancers: "No freelancer found",
    reset_filters: "Reset filters",
    from_price: "From",
    per_mission: "per mission",

    // Client Dashboard
    welcome: "Hello",
    active_projects: "Active Projects",
    wallet_balance: "Wallet Balance",
    monthly_expenditures: "Monthly Spend",
    no_projects_client: "Welcome! You haven't started any projects yet.",
    no_projects_client_sub: "Welcome to your client workspace. Find competent and qualified student talents for your development, design, writing missions, and more.",
    btn_post_project: "Post a Project",
    btn_search_talents: "Search for Talents",
    recent_talents: "Recent Talents",
    no_talents_recruited: "No talent recruited yet.",
    notifications: "Notifications",
    no_notifications: "No notifications yet.",

    // Student Dashboard
    verify_warning: "Your student account must be verified and validated by an administrator to configure your professional profile, skills, and portfolio.",
    student_welcome: "Hello,",
    student_subtitle: "Track your applications, active contracts, and manage your wallet.",
    my_proposals: "My Proposals",
    my_contracts: "My Contracts",
    completed_contracts: "Completed Missions",
    no_projects_student: "Welcome! You haven't started any projects yet.",
    no_projects_student_sub: "Your account is active! You can apply for missions or configure your portfolio.",
    btn_explore_missions: "Explore Missions",

    // Auth Pages
    dont_have_account: "New to TAYSSIR?",
    sign_up: "Sign Up",
    already_have_account: "Already have an account?",
    sign_in: "Sign In",
    email_placeholder: "Email address",
    password_placeholder: "Password",
    no_reviews_yet: "No reviews yet."
  },
  ar: {
    // Navbar / Header
    find_service: "البحث عن خدمة",
    post_project: "نشر مشروع",
    dashboard: "لوحة التحكم",
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    logout: "تسجيل الخروج",
    admin_panel: "لوحة المسؤول",

    // Landing Page
    hero_title: "ادفع مشاريعك للأمام بفضل مواهب الطلاب",
    hero_subtitle: "اعثر على مستقلين مؤهلين من بين أفضل الملفات الجامعية بالمغرب لإنجاز مهامك.",
    cta_client: "أنا أوظف مواهب",
    cta_student: "أنا أقدم خدماتي",
    cta_start: "ابدأ الآن",
    cta_browse: "تصفح الخدمات المتاحة",
    how_it_works: "كيف يعمل الموقع؟",
    how_it_works_sub: "عملية بسيطة وآمنة لربط العملاء بأفضل المواهب الجامعية.",
    step1_title: "اعثر على موهبتك",
    step1_desc: "تصفح ملفات الطلاب الموثقة والمصفاة حسب المهارات والتقييمات والميزانية.",
    step2_title: "تعاون مباشر",
    step2_desc: "ناقش تفاصيل مشروعك عبر نظام المحادثة المدمج وقم بتأكيد مراحل الإنجاز.",
    step3_title: "دفع آمن",
    step3_desc: "اعتمد العمل النهائي. يتم تحرير الأموال فقط عندما تكون راضياً بنسبة 100%.",
    stats_students: "طلاب مستقلون",
    stats_projects: "مشاريع منجزة",
    stats_rating: "رضا العملاء",

    // Marketplace / Freelancers
    title_freelancers: "البحث عن مستقل",
    filter_search_title: "فلاتر البحث",
    filter_search: "بحث",
    filter_city: "المدينة",
    filter_category: "التصنيف",
    filter_school: "الجامعات / المدارس",
    btn_details: "عرض الملف الشخصي ←",
    no_freelancers: "لم يتم العثور على مستقلين",
    reset_filters: "إعادة ضبط الفلاتر",
    from_price: "ابتداءً من",
    per_mission: "لكل مهمة",

    // Client Dashboard
    welcome: "مرحباً",
    active_projects: "المشاريع النشطة",
    wallet_balance: "رصيد المحفظة",
    monthly_expenditures: "المصاريف الشهرية",
    no_projects_client: "مرحباً بك! لم تبدأ أي مشاريع بعد.",
    no_projects_client_sub: "مرحباً بك في مساحتك الخاصة بالعميل. اعثر على مواهب طلابية كفؤة ومؤهلة لمشاريع التطوير، التصميم، الكتابة وغيرها.",
    btn_post_project: "نشر مشروع جديد",
    btn_search_talents: "البحث عن مواهب",
    recent_talents: "المواهب الأخيرة",
    no_talents_recruited: "لم يتم توظيف أي موهبة بعد.",
    notifications: "الإشعارات",
    no_notifications: "لا توجد إشعارات حالياً.",

    // Student Dashboard
    verify_warning: "يجب التحقق من حسابك كطالب والموافقة عليه من قبل المسؤول لتكوين ملفك المهني، مهاراتك ومعرض أعمالك.",
    student_welcome: "مرحباً بك،",
    student_subtitle: "تابع طلبات تقديمك، عقودك الجارية وإدارتك لمحفظتك المادية.",
    my_proposals: "عروضي المقدمة",
    my_contracts: "عقودي الحالية",
    completed_contracts: "المهمات المكتملة",
    no_projects_student: "مرحباً بك! لم تبدأ أي مشاريع بعد.",
    no_projects_student_sub: "حسابك نشط الآن! يمكنك التقديم على العروض أو إعداد معرض أعمالك.",
    btn_explore_missions: "استكشاف المهام المتاحة",

    // Auth Pages
    dont_have_account: "جديد في تيسير ؟",
    sign_up: "إنشاء حساب جديد",
    already_have_account: "لديك حساب بالفعل ؟",
    sign_in: "تسجيل الدخول",
    email_placeholder: "البريد الإلكتروني",
    password_placeholder: "كلمة المرور",
    no_reviews_yet: "لا توجد تقييمات بعد."
  }
};

export const LanguageProvider = ({ children }) => {
  const [locale, setLocale] = useState(() => {
    const saved = localStorage.getItem('locale');
    return saved && translations[saved] ? saved : 'fr';
  });

  const changeLanguage = (newLocale) => {
    if (translations[newLocale]) {
      setLocale(newLocale);
      localStorage.setItem('locale', newLocale);

      // Sync URL routing prefix (/locale/view)
      const path = window.location.pathname;
      const match = path.match(/^\/(en|fr|ar)\/([a-zA-Z0-9_-]+)/);
      const currentView = match ? match[2] : (localStorage.getItem('currentView') || 'landing');
      window.history.pushState(null, '', `/${newLocale}/${currentView}`);
    }
  };

  const t = (key) => {
    return translations[locale][key] || key;
  };

  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;

    // Dynamically load Arabic Tajawal font if AR is selected
    if (locale === 'ar') {
      if (!document.getElementById('arabic-font')) {
        const link = document.createElement('link');
        link.id = 'arabic-font';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap';
        document.head.appendChild(link);
      }
      document.body.style.fontFamily = "'Tajawal', system-ui, -apple-system, sans-serif";
    } else {
      document.body.style.fontFamily = "'Outfit', 'Inter', system-ui, sans-serif";
    }
  }, [locale, dir]);

  return (
    <LanguageContext.Provider value={{ locale, changeLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
