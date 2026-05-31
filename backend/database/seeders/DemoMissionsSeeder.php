<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Mission;
use App\Models\MissionApplication;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoMissionsSeeder extends Seeder
{
    public function run(): void
    {
        $clients = $this->ensureDemoClients();
        $students = User::where('role', 'student')->where('status', 'active')->get();

        if ($students->isEmpty()) {
            $this->command?->warn('No active students found — run StudentProfilesSeeder first.');
            return;
        }

        $categories = $this->ensureCategories();

        $missions = [
            // ── Développement web ──
            [
                'client_email' => 'marocshop@tayssir.demo',
                'category' => 'Développement Web & Mobile',
                'title' => 'Boutique WooCommerce — artisanat marocain',
                'description' => "MarocShop lance sa vente en ligne de paniers tressés, zellige et cuir de Fès.\n\nLivrables attendus :\n• Catalogue 80+ produits avec variantes couleur/taille\n• Paiement CMI + virement, facture PDF\n• Back-office stocks et commandes\n• Pages FR/AR, SEO de base\n\nNous fournissons les visuels produits et l'hébergement. Deux points hebdo en visio.",
                'budget' => 8500,
                'deadline_days' => 45,
                'experience_level' => 'intermediate',
                'required_skills' => ['WordPress', 'WooCommerce', 'PHP', 'SEO'],
                'applications' => 7,
                'image' => 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
                'posted_days_ago' => 2,
            ],
            [
                'client_email' => 'techlabs@tayssir.demo',
                'category' => 'Développement Web & Mobile',
                'title' => 'Site vitrine Next.js — agence immobilière Casablanca',
                'description' => "TechLabs cherche un développeur pour refondre le site d'un promoteur immobilier (12 biens en ligne).\n\nStack souhaitée : Next.js 14, Tailwind, formulaire contact → webhook CRM.\nFonctions : filtres quartier/prix, fiches bien avec galerie, carte Google Maps.\nPerformance Lighthouse > 90 mobile obligatoire.",
                'budget' => 6200,
                'deadline_days' => 25,
                'experience_level' => 'intermediate',
                'required_skills' => ['React.js', 'TypeScript', 'TailwindCSS', 'SEO'],
                'applications' => 5,
                'image' => 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
                'posted_days_ago' => 4,
            ],
            [
                'client_email' => 'marocshop@tayssir.demo',
                'category' => 'Développement Web & Mobile',
                'title' => 'Intégration pixel-perfect — maquette Figma (8 pages)',
                'description' => "Pages : accueil, catalogue, fiche produit, panier, checkout, compte client, FAQ, contact.\n\nContraintes : HTML5 sémantique, Tailwind ou SCSS modulaire, breakpoints 375/768/1280.\nAnimations légères (hover, accordéons). Livraison Git + déploiement Netlify.\nPas de backend — données mockées en JSON.",
                'budget' => 3200,
                'deadline_days' => 14,
                'experience_level' => 'beginner',
                'required_skills' => ['HTML/CSS', 'TailwindCSS', 'Figma', 'Responsive Design'],
                'applications' => 11,
                'image' => 'https://images.unsplash.com/photo-1507238691740-1870915a97db?w=800',
                'posted_days_ago' => 1,
            ],
            [
                'client_email' => 'techlabs@tayssir.demo',
                'category' => 'Développement Web & Mobile',
                'title' => 'API REST Laravel — app réservation services',
                'description' => "Backend pour application mobile déjà en cours chez TechLabs.\n\nEndpoints : auth Sanctum, prestataires, créneaux, réservations, notifications, avis.\nPagination, filtres, validation FormRequest, tests Feature (couverture endpoints critiques).\nDocumentation Postman + guide déploiement VPS.",
                'budget' => 9500,
                'deadline_days' => 40,
                'experience_level' => 'expert',
                'required_skills' => ['Laravel', 'PHP', 'MySQL', 'API REST'],
                'applications' => 4,
                'image' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
                'posted_days_ago' => 7,
            ],
            // ── Design UI/UX ──
            [
                'client_email' => 'agencewave@tayssir.demo',
                'category' => 'Design & Graphisme',
                'title' => 'Identité visuelle — startup FinTech (série A)',
                'description' => "Agence Wave accompagne une néo-banque étudiante. Besoin d'une identité crédible face aux banques traditionnelles.\n\nLivrables : logo + déclinaisons, palette, typo, templates LinkedIn/Instagram, charte PDF 20 pages.\nRéférences : N26, Revolut — ton sérieux mais accessible Gen Z.",
                'budget' => 4200,
                'deadline_days' => 21,
                'experience_level' => 'intermediate',
                'required_skills' => ['Illustrator', 'Photoshop', 'Branding', 'UI/UX Design'],
                'applications' => 12,
                'image' => 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800',
                'posted_days_ago' => 1,
            ],
            [
                'client_email' => 'agencewave@tayssir.demo',
                'category' => 'Design & Graphisme',
                'title' => 'Refonte UX/UI — site corporate B2B (15 pages)',
                'description' => "Client industriel (équipements agricoles). Audit heuristique + refonte Figma complète.\n\nÉtapes : wireframes basse fidélité → prototype cliquable → design system (boutons, formulaires, grilles).\nHandoff développeur avec specs spacing et états hover/focus/error.",
                'budget' => 6800,
                'deadline_days' => 28,
                'experience_level' => 'expert',
                'required_skills' => ['Figma', 'UI/UX Design', 'Prototyping', 'Design System'],
                'applications' => 8,
                'image' => 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
                'posted_days_ago' => 6,
            ],
            [
                'client_email' => 'client@tayssir.com',
                'category' => 'Design & Graphisme',
                'title' => 'Maquettes mobile — app coaching sport étudiant',
                'description' => "20 écrans iOS/Android : onboarding, programme hebdo, suivi séances, profil, abonnement.\nStyle énergique, contrastes forts, accessibilité WCAG AA.\nLivrable Figma organisé en composants + flow utilisateur annoté.",
                'budget' => 4800,
                'deadline_days' => 18,
                'experience_level' => 'intermediate',
                'required_skills' => ['Figma', 'UI/UX Design', 'Prototyping'],
                'applications' => 6,
                'image' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
                'posted_days_ago' => 3,
            ],
            // ── Mobile apps ──
            [
                'client_email' => 'techlabs@tayssir.demo',
                'category' => 'Développement Web & Mobile',
                'title' => 'App Flutter — réservation services à domicile',
                'description' => "Ménage, plomberie, électricité à Casablanca et Rabat.\n\nÉcrans : onboarding OTP, carte prestataires, réservation créneau, paiement simulé, historique, chat basique.\nAPI REST documentée fournie. CI GitHub Actions souhaité.",
                'budget' => 12000,
                'deadline_days' => 60,
                'experience_level' => 'expert',
                'required_skills' => ['Flutter', 'Dart', 'API REST', 'Firebase'],
                'applications' => 5,
                'image' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
                'posted_days_ago' => 4,
            ],
            [
                'client_email' => 'nora.startup@tayssir.demo',
                'category' => 'Développement Web & Mobile',
                'title' => 'MVP React Native — marketplace mode seconde main',
                'description' => "Nora Startup teste un concept Vinted local (étudiants uniquement).\n\nFonctions MVP : inscription, publier article (photos), fil d'actualité, messagerie, signalement.\nBackend Firebase ou Supabase au choix du freelance, avec estimation coûts infra.",
                'budget' => 9800,
                'deadline_days' => 50,
                'experience_level' => 'expert',
                'required_skills' => ['React.js', 'Node.js', 'TypeScript', 'Firebase'],
                'applications' => 3,
                'image' => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
                'posted_days_ago' => 5,
            ],
            // ── Marketing digital ──
            [
                'client_email' => 'nora.startup@tayssir.demo',
                'category' => 'Marketing Digital',
                'title' => 'Community management — marque mode étudiante (3 mois)',
                'description' => "Instagram + TikTok + LinkedIn. 12 posts/mois, 8 stories, 2 Reels.\nCalendrier éditorial validé chaque mois. Reporting reach, engagement, clics bio.\nTon : créatif, inclusif, références culture marocaine et tendances campus.",
                'budget' => 3600,
                'deadline_days' => 90,
                'experience_level' => 'beginner',
                'required_skills' => ['Social Media', 'Copywriting', 'Canva', 'Analytics'],
                'applications' => 9,
                'image' => 'https://images.unsplash.com/photo-1611162616305-c69b3fa7bba0?w=800',
                'posted_days_ago' => 3,
            ],
            [
                'client_email' => 'nora.startup@tayssir.demo',
                'category' => 'Marketing Digital',
                'title' => 'Lancement produit — campagne Meta + Google Ads',
                'description' => "Budget média simulé 15 000 MAD. Landing copy, 3 variantes créatives, setup pixels, UTM.\nCible : 18-26 ans, grandes villes Maroc. Rapport hebdo CTR, CPC, conversions.\nCollaboration avec notre designer interne pour les visuels.",
                'budget' => 5400,
                'deadline_days' => 30,
                'experience_level' => 'intermediate',
                'required_skills' => ['Google Ads', 'SEO', 'Copywriting', 'Analytics'],
                'applications' => 10,
                'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                'posted_days_ago' => 2,
            ],
            [
                'client_email' => 'marocshop@tayssir.demo',
                'category' => 'Marketing Digital',
                'title' => 'Audit SEO + plan contenu e-commerce artisanat',
                'description' => "Site WordPress existant (~200 pages produits). Audit technique (Core Web Vitals, indexation), recherche mots-clés FR/AR, 10 articles blog optimisés.\nLivrable : rapport Notion + fichier mots-clés + briefs rédaction.",
                'budget' => 2900,
                'deadline_days' => 20,
                'experience_level' => 'intermediate',
                'required_skills' => ['SEO', 'Copywriting', 'WordPress', 'Analytics'],
                'applications' => 7,
                'image' => 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800',
                'posted_days_ago' => 8,
            ],
            // ── Data / analyse ──
            [
                'client_email' => 'client@tayssir.com',
                'category' => 'Développement Web & Mobile',
                'title' => 'Dashboard React — KPIs ventes & marketing',
                'description' => "Connexion API Laravel existante (JWT). Visualisations : CA mensuel, panier moyen, funnel conversion, top produits.\nLibrairies : Recharts ou Chart.js. Filtres date, export CSV/PDF.\nCode TypeScript, composants réutilisables, README déploiement.",
                'budget' => 7500,
                'deadline_days' => 35,
                'experience_level' => 'intermediate',
                'required_skills' => ['React.js', 'TypeScript', 'Laravel', 'API REST'],
                'applications' => 6,
                'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
                'posted_days_ago' => 5,
            ],
            [
                'client_email' => 'techlabs@tayssir.demo',
                'category' => 'Marketing Digital',
                'title' => 'Reporting Power BI — acquisition utilisateurs app',
                'description' => "Sources : Google Analytics 4, Firebase, export CSV CRM.\nModèle star schema, 6 pages : DAU/MAU, rétention cohortes, canaux acquisition, géographie, événements clés.\nFormation 1h pour notre équipe produit. Fichier .pbix + documentation mesures DAX.",
                'budget' => 5800,
                'deadline_days' => 22,
                'experience_level' => 'intermediate',
                'required_skills' => ['Analytics', 'Python', 'SQL', 'Google Ads'],
                'applications' => 4,
                'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
                'posted_days_ago' => 6,
            ],
            [
                'client_email' => 'agencewave@tayssir.demo',
                'category' => 'Marketing Digital',
                'title' => 'Analyse données campagnes — tableau Looker Studio',
                'description' => "Consolidation Meta Ads + Google Ads + GA4 pour 3 clients agence.\nDashboard partagé : ROAS, CPA, créatifs performants, recommandations mensuelles.\nAutomatisation refresh données si possible (connecteurs natifs).",
                'budget' => 4100,
                'deadline_days' => 16,
                'experience_level' => 'beginner',
                'required_skills' => ['Analytics', 'Google Ads', 'SEO', 'Social Media'],
                'applications' => 8,
                'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                'posted_days_ago' => 2,
            ],
            [
                'client_email' => 'client@tayssir.com',
                'category' => 'Développement Web & Mobile',
                'title' => 'Pipeline ETL Python — consolidation ventes multi-boutiques',
                'description' => "3 sources CSV (POS, WooCommerce, marketplace). Script Python pandas : nettoyage, dédoublonnage, agrégation journalière.\nSortie : base PostgreSQL + vues pour Grafana.\nDocumentation + exécution planifiée (cron). Environnement Docker fourni.",
                'budget' => 6700,
                'deadline_days' => 30,
                'experience_level' => 'expert',
                'required_skills' => ['Python', 'MySQL', 'API REST', 'Laravel'],
                'applications' => 3,
                'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
                'posted_days_ago' => 9,
            ],
        ];

        foreach ($missions as $data) {
            $client = $clients[$data['client_email']] ?? $clients['client@tayssir.com'];
            $category = $categories->get($data['category']);

            if (!$category) {
                $this->command?->warn("Category not found: {$data['category']}");
                continue;
            }

            $mission = Mission::updateOrCreate(
                [
                    'client_id' => $client->id,
                    'title' => $data['title'],
                ],
                [
                    'category_id' => $category->id,
                    'description' => $data['description'],
                    'budget' => $data['budget'],
                    'deadline' => now()->addDays($data['deadline_days'])->toDateString(),
                    'status' => 'open',
                    'experience_level' => $data['experience_level'],
                    'required_skills' => $data['required_skills'],
                    'image' => $data['image'],
                    'created_at' => now()->subDays($data['posted_days_ago']),
                    'updated_at' => now()->subDays($data['posted_days_ago']),
                ]
            );

            $this->seedApplications($mission, $students, $data['applications']);
        }

        $this->command?->info('Demo missions seeding complete.');
    }

    private function ensureCategories(): \Illuminate\Support\Collection
    {
        $definitions = [
            ['name' => 'Développement Web & Mobile', 'name_fr' => 'Développement Web & Mobile', 'name_en' => 'Web & Mobile Development', 'icon' => 'code'],
            ['name' => 'Design & Graphisme', 'name_fr' => 'Design & Graphisme', 'name_en' => 'Design & Graphics', 'icon' => 'palette'],
            ['name' => 'Rédaction & Traduction', 'name_fr' => 'Rédaction & Traduction', 'name_en' => 'Writing & Translation', 'icon' => 'edit'],
            ['name' => 'Marketing Digital', 'name_fr' => 'Marketing Digital', 'name_en' => 'Digital Marketing', 'icon' => 'trending-up'],
            ['name' => 'Audiovisuel & Animation', 'name_fr' => 'Audiovisuel & Animation', 'name_en' => 'Audiovisual & Animation', 'icon' => 'video'],
        ];

        foreach ($definitions as $cat) {
            Category::firstOrCreate(['name' => $cat['name']], $cat);
        }

        return Category::all()->keyBy('name');
    }

    private function ensureDemoClients(): array
    {
        $definitions = [
            [
                'email' => 'nora.startup@tayssir.demo',
                'first_name' => 'Nora', 'last_name' => 'Chraibi',
                'company_name' => 'Nora Startup', 'city' => 'Rabat',
            ],
            [
                'email' => 'techlabs@tayssir.demo',
                'first_name' => 'Karim', 'last_name' => 'Benjelloun',
                'company_name' => 'TechLabs Maroc', 'city' => 'Casablanca',
            ],
            [
                'email' => 'marocshop@tayssir.demo',
                'first_name' => 'Salma', 'last_name' => 'Fassi',
                'company_name' => 'MarocShop Artisanat', 'city' => 'Fès',
            ],
            [
                'email' => 'agencewave@tayssir.demo',
                'first_name' => 'Hassan', 'last_name' => 'Alaoui',
                'company_name' => 'Agence Wave', 'city' => 'Marrakech',
            ],
        ];

        $clients = [];

        $existing = User::where('email', 'client@tayssir.com')->first();
        if ($existing) {
            $clients['client@tayssir.com'] = $existing;
        } else {
            $clients['client@tayssir.com'] = User::create([
                'first_name' => 'Mehdi',
                'last_name' => 'El Alami',
                'email' => 'client@tayssir.com',
                'password' => Hash::make('client123'),
                'role' => 'client',
                'phone' => '+212611111111',
                'status' => 'active',
                'language' => 'fr',
                'dark_mode' => false,
            ]);
            $clients['client@tayssir.com']->wallet()->create(['balance' => 15000]);
        }

        foreach ($definitions as $def) {
            $client = User::updateOrCreate(
                ['email' => $def['email']],
                [
                    'first_name' => $def['first_name'],
                    'last_name' => $def['last_name'],
                    'password' => Hash::make('client123'),
                    'role' => 'client',
                    'phone' => '+2126' . random_int(10000000, 99999999),
                    'status' => 'active',
                    'company_name' => $def['company_name'],
                    'city' => $def['city'],
                    'bio' => 'Client professionnel sur la plateforme TAYSSIR.',
                    'language' => 'fr',
                    'dark_mode' => false,
                ]
            );
            $client->wallet()->firstOrCreate(['user_id' => $client->id], ['balance' => 15000]);
            $clients[$def['email']] = $client;
        }

        return $clients;
    }

    private function seedApplications(Mission $mission, $students, int $count): void
    {
        MissionApplication::where('mission_id', $mission->id)->delete();

        $proposals = [
            "Bonjour, j'ai réalisé un projet similaire en stage chez une PME de Casablanca. Je propose une première livraison sous 10 jours avec revue intermédiaire.",
            "Étudiant en dernière année ENSA, disponible 15h/semaine. Mon portfolio inclut 2 projets comparables — je peux partager les liens en message.",
            "Votre brief correspond exactement à mon stack principal. J'utilise une méthode agile : sprint hebdo, démo vendredi, documentation Notion incluse.",
            "J'ai déjà intégré ce type de solution pour un client local (avis 5/5). Budget proposé légèrement en dessous pour démarrer rapidement cette semaine.",
            "Passionné par ce domaine, je maîtrise les outils listés et peux m'adapter à vos contraintes de délai. Première version testable sous 7 jours.",
            "Freelance étudiant vérifié TAYSSIR, habitué aux livrables professionnels. Je propose un call de cadrage gratuit avant de commencer.",
            "Mon approche : audit rapide (J1-J2), maquette/plan (J3-J5), développement itératif avec points de validation. Disponible en soirée et week-end.",
            "Références disponibles sur demande. Je travaille avec Figma + Git et respecte les deadlines — 4 missions complétées sur la plateforme.",
            "Intéressé par votre mission. J'ai les compétences requises et une bonne expérience en équipe projet universitaire (hackathon winners 2025).",
            "Je peux livrer une version MVP fonctionnelle rapidement, puis itérer selon vos retours. Tarif négociable selon périmètre final.",
            "Profil technique solide + sens du détail UX. Je lis votre description attentivement et poserai les bonnes questions au kick-off.",
            "Disponible immédiatement. J'ai suivi une formation récente sur les bonnes pratiques de ce type de projet et je suis motivé pour un long terme.",
        ];

        $picked = $students->shuffle()->take(min($count, $students->count()));

        foreach ($picked as $index => $student) {
            MissionApplication::create([
                'mission_id' => $mission->id,
                'student_id' => $student->id,
                'proposal' => $proposals[$index % count($proposals)],
                'proposed_price' => round($mission->budget * (0.82 + ($index * 0.025)), -1),
                'estimated_days' => max(7, (int) now()->diffInDays($mission->deadline, false) - random_int(3, 12)),
                'status' => 'pending',
                'created_at' => $mission->created_at->copy()->addHours($index * 3 + random_int(1, 5)),
            ]);
        }
    }
}
