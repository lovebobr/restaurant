<?php

use App\Http\Controllers\API\TestController;
use Illuminate\Support\Facades\Route;


Route::get('/test', function () {
    return response()->json([
        'message' => 'Hello from Laravel API!',
        'status' => 'success',
        'server_time' => now()->format('H:i:s'),
        'date' => now()->format('d.m.Y'),
        'timezone' => config('app.timezone')
    ]);
});
