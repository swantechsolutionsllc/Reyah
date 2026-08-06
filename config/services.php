<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],
    'ooredoo' => [
        'url'          => env('OOREDOO_SMS_URL', 'https://messaging.ooredoo.qa/bms/soap/Messenger.asmx/HTTP_SendSms'),
        'customer_id'  => env('OOREDOO_CUSTOMER_ID', '6007'),
        'username'     => env('OOREDOO_USERNAME', 'rdsweb'),
        'password'     => env('OOREDOO_PASSWORD'),
        'originator'   => env('OOREDOO_ORIGINATOR', 'RAYAHSCHOOL'),
    ],

];
