<?php

namespace Database\Seeders;

use App\Models\Portfolio;
use App\Models\Skill;
use App\Models\StudentVerification;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class StudentProfilesSeeder extends Seeder
{
    public function run(): void
    {
        $profiles = [
            [
                'email' => 'amine.tazi@tayssir.demo',
                'first_name' => 'Amine', 'last_name' => 'Tazi',
                'avatar' => 'https://i.pravatar.cc/300?img=11',
                'bio' => 'Développeur full-stack passionné par React, Laravel et les architectures scalables. 12 projets livrés pour des startups marocaines.',
                'city' => 'Casablanca',
                'title' => 'Développeur Web Full-Stack',
                'skills' => ['React.js', 'Laravel', 'TypeScript', 'Node.js'],
                'experience_level' => 'intermediate',
                'rating' => 4.9, 'reviews' => 18,
                'education' => [['school' => 'ENSET Mohammedia', 'degree' => 'Ingénieur Informatique', 'years' => '2022-2026']],
                'experiences' => [['role' => 'Dev Freelance', 'company' => 'Startups locales', 'duration' => '2 ans', 'description' => 'Sites vitrines, dashboards et APIs REST.']],
                'languages' => [['name' => 'Français', 'level' => 'fluent'], ['name' => 'Arabe', 'level' => 'bilingual'], ['name' => 'Anglais', 'level' => 'intermediate']],
                'certifications' => [['title' => 'React Developer', 'issuer' => 'Meta', 'year' => '2024']],
                'portfolios' => [
                    ['title' => 'Plateforme E-commerce', 'description' => 'Boutique en ligne avec paiement et admin.', 'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600'],
                    ['title' => 'Dashboard Analytics', 'description' => 'Visualisation de KPIs temps réel.', 'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600'],
                ],
            ],
            [
                'email' => 'sara.kettani@tayssir.demo',
                'first_name' => 'Sara', 'last_name' => 'Kettani',
                'avatar' => 'https://i.pravatar.cc/300?img=5',
                'bio' => 'Designer UI/UX orientée produit. Je transforme des idées en interfaces claires, accessibles et convertissantes.',
                'city' => 'Rabat',
                'title' => 'Designer UI/UX',
                'skills' => ['UI/UX Design', 'Photoshop', 'Illustrator'],
                'experience_level' => 'expert',
                'rating' => 4.8, 'reviews' => 24,
                'education' => [['school' => 'UIR Rabat', 'degree' => 'Design Numérique', 'years' => '2021-2025']],
                'experiences' => [['role' => 'UI Designer', 'company' => 'Agence créative', 'duration' => '18 mois', 'description' => 'Design systems, prototypes Figma, tests utilisateurs.']],
                'languages' => [['name' => 'Français', 'level' => 'fluent'], ['name' => 'Anglais', 'level' => 'fluent']],
                'certifications' => [['title' => 'Google UX Design', 'issuer' => 'Coursera', 'year' => '2023']],
                'portfolios' => [
                    ['title' => 'App Mobile Banking', 'description' => 'Refonte UX complète.', 'image' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600'],
                ],
                'behance_url' => 'https://behance.net/',
                'dribbble_url' => 'https://dribbble.com/',
            ],
            [
                'email' => 'youssef.makki@tayssir.demo',
                'first_name' => 'Youssef', 'last_name' => 'Makki',
                'avatar' => 'https://i.pravatar.cc/300?img=12',
                'bio' => 'Développeur mobile Flutter & React Native. Applications performantes pour iOS et Android.',
                'city' => 'Marrakech',
                'title' => 'Développeur Mobile',
                'skills' => ['React.js', 'TypeScript', 'Python'],
                'experience_level' => 'intermediate',
                'rating' => 4.7, 'reviews' => 15,
                'education' => [['school' => 'EMSI', 'degree' => 'Génie Logiciel', 'years' => '2020-2024']],
                'portfolios' => [
                    ['title' => 'App Livraison', 'description' => 'Tracking GPS et notifications push.', 'image' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600'],
                ],
                'github_url' => 'https://github.com/',
            ],
            [
                'email' => 'fatima.zahra@tayssir.demo',
                'first_name' => 'Fatima', 'last_name' => 'Zahra',
                'avatar' => 'https://i.pravatar.cc/300?img=9',
                'bio' => 'Spécialiste marketing digital & SEO. Campagnes social media et content strategy pour PME.',
                'city' => 'Fès',
                'title' => 'Marketing Digital',
                'skills' => ['SEO', 'Copywriting'],
                'experience_level' => 'beginner',
                'rating' => 4.6, 'reviews' => 11,
                'education' => [['school' => 'ENCG Fès', 'degree' => 'Commerce & Marketing', 'years' => '2022-2026']],
                'portfolios' => [
                    ['title' => 'Campagne Instagram', 'description' => '+40% engagement en 3 mois.', 'image' => 'https://images.unsplash.com/photo-1611162616305-c69b3fa7bba0?w=600'],
                ],
            ],
            [
                'email' => 'omar.bennis@tayssir.demo',
                'first_name' => 'Omar', 'last_name' => 'Bennis',
                'avatar' => 'https://i.pravatar.cc/300?img=15',
                'bio' => 'Data analyst étudiant. Python, SQL, Power BI et tableaux de bord décisionnels.',
                'city' => 'Tanger',
                'title' => 'Data Analyst',
                'skills' => ['Python', 'WordPress'],
                'experience_level' => 'intermediate',
                'rating' => 4.8, 'reviews' => 9,
                'education' => [['school' => 'FST Tanger', 'degree' => 'Mathématiques & Data', 'years' => '2021-2025']],
                'portfolios' => [
                    ['title' => 'Dashboard Ventes', 'description' => 'ETL + visualisation Power BI.', 'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600'],
                ],
            ],
            [
                'email' => 'leila.ouazzani@tayssir.demo',
                'first_name' => 'Leila', 'last_name' => 'Ouazzani',
                'avatar' => 'https://i.pravatar.cc/300?img=20',
                'bio' => 'Monteuse vidéo & motion designer. Spots publicitaires, reels et contenus brandés.',
                'city' => 'Agadir',
                'title' => 'Vidéo & Motion Design',
                'skills' => ['Motion Design'],
                'experience_level' => 'expert',
                'rating' => 4.9, 'reviews' => 31,
                'portfolios' => [
                    ['title' => 'Spot Startup', 'description' => 'Montage 4K + sound design.', 'image' => 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600'],
                ],
            ],
            [
                'email' => 'karim.el.idrissi@tayssir.demo',
                'first_name' => 'Karim', 'last_name' => 'El Idrissi',
                'avatar' => 'https://i.pravatar.cc/300?img=33',
                'bio' => 'Développeur backend Laravel & APIs sécurisées. Passionné DevOps et bonnes pratiques.',
                'city' => 'Casablanca',
                'title' => 'Backend Developer',
                'skills' => ['Laravel', 'Node.js', 'TypeScript'],
                'experience_level' => 'expert',
                'rating' => 5.0, 'reviews' => 22,
                'gitlab_url' => 'https://gitlab.com/',
                'github_url' => 'https://github.com/',
                'portfolios' => [
                    ['title' => 'API Marketplace', 'description' => 'Microservices + Sanctum auth.', 'image' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600'],
                ],
            ],
            [
                'email' => 'nadia.chaoui@tayssir.demo',
                'first_name' => 'Nadia', 'last_name' => 'Chaoui',
                'avatar' => 'https://i.pravatar.cc/300?img=25',
                'bio' => 'Rédactrice SEO bilingue FR/AR. Articles optimisés, fiches produits et scripts vidéo.',
                'city' => 'Oujda',
                'title' => 'Rédactrice & SEO',
                'skills' => ['SEO', 'Copywriting', 'Traduction'],
                'experience_level' => 'intermediate',
                'rating' => 4.7, 'reviews' => 14,
                'portfolios' => [
                    ['title' => 'Blog Voyage Maroc', 'description' => '50+ articles SEO top 10 Google.', 'image' => 'https://images.unsplash.com/photo-1455390574751-1bafaeb7be35?w=600'],
                ],
            ],
        ];

        foreach ($profiles as $data) {
            $student = User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'first_name' => $data['first_name'],
                    'last_name' => $data['last_name'],
                    'password' => Hash::make('demo1234'),
                    'role' => 'student',
                    'phone' => '+2126' . random_int(10000000, 99999999),
                    'status' => 'active',
                    'bio' => $data['bio'],
                    'city' => $data['city'],
                    'avatar' => $data['avatar'],
                    'language' => 'fr',
                    'dark_mode' => false,
                    'education' => $data['education'] ?? [],
                    'experiences' => $data['experiences'] ?? [],
                    'languages' => $data['languages'] ?? [],
                    'certifications' => $data['certifications'] ?? [],
                    'linkedin_url' => $data['linkedin_url'] ?? null,
                    'github_url' => $data['github_url'] ?? null,
                    'behance_url' => $data['behance_url'] ?? null,
                    'dribbble_url' => $data['dribbble_url'] ?? null,
                    'gitlab_url' => $data['gitlab_url'] ?? null,
                ]
            );

            $student->wallet()->firstOrCreate(['user_id' => $student->id], ['balance' => 0]);

            StudentVerification::updateOrCreate(
                ['user_id' => $student->id],
                [
                    'school_name' => $data['education'][0]['school'] ?? 'Université partenaire',
                    'diploma_file' => 'verifications/diplomas/sample.pdf',
                    'student_card' => 'verifications/cards/sample.png',
                    'verification_status' => 'approved',
                ]
            );

            $skillIds = Skill::whereIn('name', $data['skills'])->pluck('id');
            if ($skillIds->isEmpty()) {
                foreach ($data['skills'] as $name) {
                    $skillIds->push(Skill::firstOrCreate(['name' => $name])->id);
                }
            }
            $student->skills()->sync($skillIds);

            $student->portfolios()->delete();
            foreach ($data['portfolios'] ?? [] as $p) {
                Portfolio::create([
                    'user_id' => $student->id,
                    'title' => $p['title'],
                    'description' => $p['description'],
                    'image' => $p['image'],
                    'project_url' => $p['project_url'] ?? null,
                ]);
            }

        }
    }
}
