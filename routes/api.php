<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\ProjectController;


Route::apiResource('tasks', TaskController::class);
Route::apiResource('projects', ProjectController::class)->only(['index', 'store']);
