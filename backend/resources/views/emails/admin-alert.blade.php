<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>{{ $heading }}</title>
</head>
<body style="font-family: Inter, Arial, sans-serif; background: #f8fafc; padding: 24px;">
    <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; padding: 32px;">
        <div style="font-size: 22px; font-weight: 800; color: #0ea5e9; margin-bottom: 8px;">TAYSSIR</div>
        <h1 style="font-size: 18px; color: #0f172a; margin: 0 0 20px;">{{ $heading }}</h1>
        @foreach($lines as $line)
            <p style="font-size: 14px; color: #64748b; margin: 0 0 8px; line-height: 1.5;">{{ $line }}</p>
        @endforeach
        @if($actionUrl)
            <p style="margin-top: 24px;">
                <a href="{{ $actionUrl }}" style="display: inline-block; background: #0ea5e9; color: #fff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 14px;">Voir dans l'administration</a>
            </p>
        @endif
    </div>
</body>
</html>
