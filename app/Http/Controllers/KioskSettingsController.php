<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class KioskSettingsController extends Controller
{
    private const SETTINGS_FILE = 'kiosk/settings.json';

    public function login(Request $request): JsonResponse
    {
        $request->validate(['password' => ['required', 'string']]);

        if (! hash_equals((string) config('kiosk.settings_password'), (string) $request->string('password'))) {
            return response()->json(['message' => 'Incorrect password.'], 422);
        }

        $request->session()->put('kiosk.settings_access', true);

        return response()->json(['settings' => $this->settings()]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->session()->forget('kiosk.settings_access');

        return response()->json(status: 204);
    }

    public function show(Request $request): JsonResponse
    {
        return response()->json(['settings' => $this->settings()]);
    }

    public function update(Request $request): JsonResponse
    {
        abort_unless((bool) $request->session()->get('kiosk.settings_access'), 403);

        $validated = $request->validate([
            'services' => ['required', 'array', 'min:1'],
            'services.*.code' => ['required', 'string', 'max:12'],
            'services.*.en' => ['required', 'string', 'max:100'],
            'services.*.ar' => ['required', 'string', 'max:100'],
            'ticket.prefix' => ['required', 'string', 'max:3'],
            'ticket.color' => ['required', 'regex:/^#[0-9a-fA-F]{6}$/'],
            'ticket.numberSize' => ['required', 'integer', 'between:44,82'],
            'ticket.showService' => ['required', 'boolean'],
            'ticket.showMobile' => ['required', 'boolean'],
            'ticket.showDate' => ['required', 'boolean'],
        ]);

        Storage::disk('local')->put(self::SETTINGS_FILE, json_encode($validated, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return response()->json(['settings' => $validated]);
    }

    private function settings(): array
    {
        if (Storage::disk('local')->exists(self::SETTINGS_FILE)) {
            return json_decode(Storage::disk('local')->get(self::SETTINGS_FILE), true);
        }

        return config('kiosk.defaults');
    }
}
