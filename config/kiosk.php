<?php

return [
    'settings_password' => env('KIOSK_SETTINGS_PASSWORD', 'admin123'),
    'defaults' => [
        'services' => [
            ['code' => '01', 'en' => 'New learner registration', 'ar' => 'تسجيل متعلم جديد'],
            ['code' => '02', 'en' => 'Driving course enquiry', 'ar' => 'استفسار عن دورة القيادة'],
            ['code' => '03', 'en' => 'Theory test booking', 'ar' => 'حجز اختبار النظري'],
            ['code' => '04', 'en' => 'Road test booking', 'ar' => 'حجز اختبار الطريق'],
            ['code' => '05', 'en' => 'License renewal', 'ar' => 'تجديد الرخصة'],
            ['code' => '06', 'en' => 'Certificate collection', 'ar' => 'استلام الشهادات'],
            ['code' => '07', 'en' => 'Payment & accounts', 'ar' => 'الدفع والحسابات'],
            ['code' => '08', 'en' => 'Customer support', 'ar' => 'خدمة العملاء'],
            ['code' => '09', 'en' => 'Training schedule', 'ar' => 'جدول التدريب'],
        ],
        'ticket' => [
            'prefix' => 'A',
            'color' => '#681d33',
            'numberSize' => 61,
            'showService' => true,
            'showMobile' => true,
            'showDate' => true,
        ],
    ],
];
