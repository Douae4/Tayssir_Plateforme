<?php

namespace App\Support;

class MediaHelper
{
    public static function url(?string $path): ?string
    {
        if (!$path) {
            return null;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        $base = rtrim(config('app.url') ?: 'http://localhost:8000', '/');

        // Common local dev misconfiguration (APP_URL without port)
        if (app()->environment('local') && !preg_match('/:\d+$/', $base)) {
            $base = 'http://localhost:8000';
        }

        $relative = str_starts_with($path, '/storage/')
            ? ltrim($path, '/')
            : 'storage/' . ltrim($path, '/');

        return $base . '/' . $relative;
    }
}
