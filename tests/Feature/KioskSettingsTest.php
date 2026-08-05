<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class KioskSettingsTest extends TestCase
{
    public function test_settings_require_a_password_to_be_updated(): void
    {
        config()->set('kiosk.settings_password', 'test-password');
        Storage::fake('local');

        $this->getJson('/kiosk-settings')
            ->assertOk()
            ->assertJsonPath('settings.ticket.prefix', 'A');

        $this->putJson('/kiosk-settings', $this->settingsPayload())
            ->assertForbidden();

        $this->postJson('/kiosk-settings/login', ['password' => 'test-password'])
            ->assertOk();

        $this->putJson('/kiosk-settings', $this->settingsPayload())
            ->assertOk()
            ->assertJsonPath('settings.ticket.prefix', 'B')
            ->assertJsonPath('settings.ticket.showMobile', false);
    }

    private function settingsPayload(): array
    {
        return [
            'services' => [[
                'code' => '01',
                'en' => 'New learner registration',
                'ar' => 'تسجيل متعلم جديد',
            ]],
            'ticket' => [
                'prefix' => 'B',
                'color' => '#681D33',
                'numberSize' => 58,
                'showService' => true,
                'showMobile' => false,
                'showDate' => true,
            ],
        ];
    }
}
