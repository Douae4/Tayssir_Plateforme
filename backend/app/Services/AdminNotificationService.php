<?php

namespace App\Services;

use App\Mail\AdminAlertMail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class AdminNotificationService
{
    public static function adminEmail(): string
    {
        return config('tayssir.admin_email', 'admin@tayssir.com');
    }

    public static function supportEmail(): string
    {
        return config('tayssir.support_email', self::adminEmail());
    }

    public static function notify(string $subject, string $heading, array $lines = [], ?string $actionUrl = null): void
    {
        $to = self::adminEmail();

        try {
            Mail::to($to)->send(new AdminAlertMail($subject, $heading, $lines, $actionUrl));
        } catch (\Throwable $e) {
            Log::warning('Admin notification email failed: ' . $e->getMessage(), [
                'subject' => $subject,
                'to' => $to,
            ]);
        }
    }

    public static function verificationSubmitted(string $studentName, string $email, int $verificationId): void
    {
        self::notify(
            '[TAYSSIR] Nouvelle demande de vérification',
            'Demande de vérification étudiant',
            [
                "Étudiant : {$studentName}",
                "Email : {$email}",
                "ID vérification : #{$verificationId}",
            ],
            rtrim(config('app.url'), '/') . '/admin/verifications'
        );
    }

    public static function reportSubmitted(string $reporterName, string $reportedName, string $reason): void
    {
        self::notify(
            '[TAYSSIR] Nouveau signalement',
            'Signalement utilisateur',
            [
                "Signalé par : {$reporterName}",
                "Utilisateur signalé : {$reportedName}",
                "Motif : {$reason}",
            ]
        );
    }

    public static function disputeOpened(string $missionTitle, string $openedBy, int $disputeId): void
    {
        self::notify(
            '[TAYSSIR] Nouvelle réclamation / litige',
            'Litige ouvert sur un contrat',
            [
                "Mission : {$missionTitle}",
                "Ouvert par : {$openedBy}",
                "ID litige : #{$disputeId}",
            ]
        );
    }

    public static function contactMessage(string $name, string $email, string $message): void
    {
        self::notify(
            '[TAYSSIR] Message de contact',
            'Nouveau message depuis le formulaire de contact',
            [
                "Nom : {$name}",
                "Email : {$email}",
                "Message : {$message}",
            ],
            'mailto:' . $email
        );
    }
}
