<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\KioskSettingsController;
use App\Http\Controllers\TicketController;
Route::get('/', function () {
    return view('welcome');
});

Route::post('/kiosk-settings/login', [KioskSettingsController::class, 'login'])->name('kiosk-settings.login');
Route::post('/kiosk-settings/logout', [KioskSettingsController::class, 'logout'])->name('kiosk-settings.logout');
Route::get('/kiosk-settings', [KioskSettingsController::class, 'show'])->name('kiosk-settings.show');
Route::put('/kiosk-settings', [KioskSettingsController::class, 'update'])->name('kiosk-settings.update');
Route::post('/issue-ticket', [TicketController::class, 'issue']);