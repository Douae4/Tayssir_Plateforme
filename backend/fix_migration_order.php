<?php
$dir = __DIR__ . '/database/migrations/';
$files = scandir($dir);

// Desired execution order prefix
$order = [
    'create_users_table' => '01',
    'create_skills_table' => '02',
    'create_categories_table' => '03',
    'create_conversations_table' => '04',
    'create_missions_table' => '05',
    'create_wallets_table' => '06',
    
    'create_student_verifications_table' => '10',
    'create_user_skills_table' => '11',
    'create_portfolios_table' => '12',
    'create_mission_applications_table' => '13',
    'create_contracts_table' => '14',
    'create_wallet_transactions_table' => '15',
    
    'create_reviews_table' => '20',
    'create_conversation_users_table' => '21',
    'create_messages_table' => '22',
    'create_disputes_table' => '23',
    'create_reports_table' => '24',
    'create_admin_logs_table' => '25',
];

foreach ($files as $file) {
    if (strpos($file, '.php') === false) continue;
    
    foreach ($order as $key => $prefix) {
        if (strpos($file, $key) !== false) {
            // New name: 2026_05_17_0000XX_$key.php
            $newName = "2026_05_17_0000{$prefix}_{$key}.php";
            if ($file !== $newName) {
                rename($dir . $file, $dir . $newName);
                echo "Renamed $file to $newName\n";
            }
        }
    }
}
