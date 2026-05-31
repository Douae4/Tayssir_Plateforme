<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Category;
use App\Models\Skill;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed default Categories
        $categories = [
            ['name' => 'Développement Web & Mobile', 'name_fr' => 'Développement Web & Mobile', 'name_en' => 'Web & Mobile Development', 'name_ar' => 'تطوير الويب والموبايل', 'icon' => 'code'],
            ['name' => 'Design & Graphisme', 'name_fr' => 'Design & Graphisme', 'name_en' => 'Design & Graphics', 'name_ar' => 'التصميم والجرافيك', 'icon' => 'palette'],
            ['name' => 'Rédaction & Traduction', 'name_fr' => 'Rédaction & Traduction', 'name_en' => 'Writing & Translation', 'name_ar' => 'الكتابة والترجمة', 'icon' => 'edit'],
            ['name' => 'Marketing Digital', 'name_fr' => 'Marketing Digital', 'name_en' => 'Digital Marketing', 'name_ar' => 'التسويق الرقمي', 'icon' => 'trending-up'],
            ['name' => 'Audiovisuel & Animation', 'name_fr' => 'Audiovisuel & Animation', 'name_en' => 'Audiovisual & Animation', 'name_ar' => 'السمعي البصري والأنيميشن', 'icon' => 'video'],
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate(['name' => $cat['name']], $cat);
        }

        // 2. Seed default Skills
        $skills = [
            'Laravel', 'React.js', 'Vue.js', 'Python', 'UI/UX Design', 
            'Photoshop', 'Illustrator', 'Copywriting', 'SEO', 'WordPress',
            'Node.js', 'TypeScript', 'Motion Design', 'Traduction'
        ];

        foreach ($skills as $skillName) {
            Skill::firstOrCreate(['name' => $skillName]);
        }

        // 3. Seed an active Admin account for moderation testing
        $admin = User::firstOrCreate(
            ['email' => 'admin@tayssir.com'],
            [
                'first_name' => 'Admin',
                'last_name' => 'Tayssir',
                'password' => Hash::make('Admin123'),
                'role' => 'admin',
                'phone' => '+212600000000',
                'status' => 'active',
                'bio' => 'Platform administrator dashboard moderator account.',
                'language' => 'fr',
                'dark_mode' => false,
            ]
        );

        // Ensure admin has a wallet
        $admin->wallet()->firstOrCreate(['user_id' => $admin->id], ['balance' => 0.00]);

        // 4. Seed a Demo Client
        $client = User::firstOrCreate(
            ['email' => 'client@tayssir.com'],
            [
                'first_name' => 'Mehdi',
                'last_name' => 'El Alami',
                'password' => Hash::make('client123'),
                'role' => 'client',
                'phone' => '+212611111111',
                'status' => 'active',
                'bio' => 'Entrepreneur à la recherche de talents universitaires.',
                'language' => 'fr',
                'dark_mode' => false,
            ]
        );
        
        $clientWallet = $client->wallet()->firstOrCreate(['user_id' => $client->id], ['balance' => 0.00]);
        // Give demo client some starting money for testing escrow orders
        if ($clientWallet->balance == 0) {
            $clientWallet->balance = 500.00;
            $clientWallet->save();
        }

        // 5. Seed a Demo Student (Pending admin verification initially)
        $student = User::firstOrCreate(
            ['email' => 'student@tayssir.com'],
            [
                'first_name' => 'Yasmine',
                'last_name' => 'Bennani',
                'password' => Hash::make('student123'),
                'role' => 'student',
                'phone' => '+212622222222',
                'status' => 'pending', // Starts pending admin verification
                'bio' => 'Étudiante en informatique passionnée par le développement fullstack.',
                'language' => 'fr',
                'dark_mode' => true,
            ]
        );

        $student->wallet()->firstOrCreate(['user_id' => $student->id], ['balance' => 0.00]);

        // Attach skills to demo student
        $skillIds = Skill::whereIn('name', ['Laravel', 'React.js', 'TypeScript'])->pluck('id');
        $student->skills()->sync($skillIds);

        // Create student verification placeholder
        $student->studentVerification()->firstOrCreate(
            ['user_id' => $student->id],
            [
                'school_name' => 'ENSA Paris / Rabat',
                'diploma_file' => 'verifications/diplomas/sample.pdf',
                'student_card' => 'verifications/cards/sample.png',
                'verification_status' => 'pending',
            ]
        );

        $this->call(StudentProfilesSeeder::class);
        $this->call(DemoMissionsSeeder::class);
    }
}
