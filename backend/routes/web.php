<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});
Route::prefix('api')->group(function () {
    Route::get('/test', function () {
        static $count = 0;
        $count++;

        return response()->json([
            'message' => 'Hello from Laravel API!',
            'status' => 'success',
            'request_count' => $count,
            'local_time' => now()->setTimezone('Europe/Moscow')->format('H:i:s'),
        ]);
    });
});
