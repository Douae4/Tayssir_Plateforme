<?php

return [
    'admin_email' => env('ADMIN_EMAIL', env('MAIL_FROM_ADDRESS', 'admin@tayssir.com')),
    'support_email' => env('SUPPORT_EMAIL', env('ADMIN_EMAIL', 'admin@tayssir.com')),
];
