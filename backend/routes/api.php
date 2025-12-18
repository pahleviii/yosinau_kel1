<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MateriController;
use App\Http\Controllers\Api\KuisController;
use App\Http\Controllers\Api\SoalKuisController;
use App\Http\Controllers\Api\PercobaanKuisController;
use App\Http\Controllers\Api\TugasController;
use App\Http\Controllers\Api\GamifikasiController;

// ========================================
// PUBLIC ROUTES
// ========================================
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// ========================================
// PROTECTED ROUTES
// ========================================
Route::middleware('auth:sanctum')->group(function () {
    
    // ========================================
    // AUTH
    // ========================================
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::put('/auth/profile', [AuthController::class, 'updateProfile']);
    Route::put('/auth/password', [AuthController::class, 'changePassword']);
    
    // ========================================
    // MATERI
    // ========================================
    Route::prefix('materi')->group(function () {
        Route::get('/', [MateriController::class, 'index']);
        Route::get('/{id}', [MateriController::class, 'show']);
        Route::post('/', [MateriController::class, 'store'])->middleware('role:guru,admin');
        Route::put('/{id}', [MateriController::class, 'update'])->middleware('role:guru,admin');
        Route::delete('/{id}', [MateriController::class, 'destroy'])->middleware('role:guru,admin');
        
        // Progress & Complete
        Route::post('/{id}/complete', [MateriController::class, 'complete']);
        Route::get('/progress/my', [MateriController::class, 'myProgress']);
    });
    
    // ========================================
    // KUIS
    // ========================================
    Route::prefix('kuis')->group(function () {
        Route::get('/', [KuisController::class, 'index']);
        Route::get('/{id}', [KuisController::class, 'show']);
        Route::post('/', [KuisController::class, 'store'])->middleware('role:guru,admin');
        Route::put('/{id}', [KuisController::class, 'update'])->middleware('role:guru,admin');
        Route::delete('/{id}', [KuisController::class, 'destroy'])->middleware('role:guru,admin');
        
        // Soal Kuis
        Route::prefix('{kuisId}/soal')->group(function () {
            Route::get('/', [SoalKuisController::class, 'index']);
            Route::post('/', [SoalKuisController::class, 'store'])->middleware('role:guru,admin');
            Route::put('/{soalId}', [SoalKuisController::class, 'update'])->middleware('role:guru,admin');
            Route::delete('/{soalId}', [SoalKuisController::class, 'destroy'])->middleware('role:guru,admin');
        });
        
        // Percobaan Kuis (Siswa)
        Route::post('/{id}/mulai', [PercobaanKuisController::class, 'mulai']);
        Route::get('/percobaan/{percobaanId}', [PercobaanKuisController::class, 'show']);
        Route::post('/percobaan/{percobaanId}/jawab', [PercobaanKuisController::class, 'jawab']);
        Route::post('/percobaan/{percobaanId}/submit', [PercobaanKuisController::class, 'submit']);
        Route::get('/my-attempts', [PercobaanKuisController::class, 'myAttempts']);
    });
    
    // ========================================
    // TUGAS
    // ========================================
    Route::prefix('tugas')->group(function () {
        Route::get('/', [TugasController::class, 'index']);
        Route::get('/{id}', [TugasController::class, 'show']);
        Route::post('/', [TugasController::class, 'store'])->middleware('role:guru,admin');
        Route::put('/{id}', [TugasController::class, 'update'])->middleware('role:guru,admin');
        Route::delete('/{id}', [TugasController::class, 'destroy'])->middleware('role:guru,admin');
        
        // Submit & Grading
        Route::post('/{id}/submit', [TugasController::class, 'submit'])->middleware('role:siswa');
        Route::get('/{id}/pengumpulan', [TugasController::class, 'pengumpulan'])->middleware('role:guru,admin');
        Route::post('/pengumpulan/{id}/nilai', [TugasController::class, 'nilai'])->middleware('role:guru,admin');
        Route::get('/my-submissions', [TugasController::class, 'mySubmissions'])->middleware('role:siswa');
    });
    
    // ========================================
    // GAMIFIKASI
    // ========================================
    Route::prefix('gamifikasi')->group(function () {
        
        // Dashboard (Siswa Only)
        Route::get('/dashboard', [GamifikasiController::class, 'dashboard'])->middleware('role:siswa');
        
        // ========================================
        // POIN
        // ========================================
        Route::prefix('poin')->group(function () {
            // History transaksi poin (siswa)
            Route::get('/history', [GamifikasiController::class, 'poinHistory'])->middleware('role:siswa');
            
            // Redeem poin (siswa)
            Route::post('/redeem', [GamifikasiController::class, 'redeemPoin'])->middleware('role:siswa');
            
            // Give poin manual (admin only)
            Route::post('/give', [GamifikasiController::class, 'givePoin'])->middleware('role:admin');
        });
        
        // ========================================
        // LENCANA
        // ========================================
        Route::prefix('lencana')->group(function () {
            // List semua lencana (public untuk siswa/guru)
            Route::get('/', [GamifikasiController::class, 'lencana']);
            
            // My lencana (siswa only)
            Route::get('/my', [GamifikasiController::class, 'myLencana'])->middleware('role:siswa');
            
            // Check lencana otomatis (siswa only)
            Route::post('/check', [GamifikasiController::class, 'checkLencana'])->middleware('role:siswa');
            
            // Admin: CRUD Lencana
            Route::middleware('role:admin')->group(function () {
                Route::post('/', [GamifikasiController::class, 'createLencana']);
                Route::put('/{id}', [GamifikasiController::class, 'updateLencana']);
                Route::delete('/{id}', [GamifikasiController::class, 'deleteLencana']);
            });
        });
        
        // ========================================
        // LEADERBOARD
        // ========================================
        Route::prefix('leaderboard')->group(function () {
            // Leaderboard public
            Route::get('/', [GamifikasiController::class, 'leaderboard']);
            
            // My rank (siswa only)
            Route::get('/my-rank', [GamifikasiController::class, 'myRank'])->middleware('role:siswa');
        });
    });
});
