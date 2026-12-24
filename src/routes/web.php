<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Storefront\HomeController;
use App\Http\Controllers\Storefront\ProductController;
use App\Http\Controllers\Storefront\CustomOrderController;
use App\Http\Controllers\Storefront\WholesaleController;
use App\Http\Controllers\Admin\DashboardController;

Route::get('/', HomeController::class)->name('home');
Route::get('/shop', [ProductController::class, 'index'])->name('shop');
Route::get('/product/{product:slug}', [ProductController::class, 'show'])->name('products.show');
Route::get('/custom-order', [CustomOrderController::class, 'create'])->name('custom-orders.create');
Route::post('/custom-order', [CustomOrderController::class, 'store'])->name('custom-orders.store');
Route::get('/wholesale', [WholesaleController::class, 'create'])->name('wholesale.create');
Route::post('/wholesale', [WholesaleController::class, 'store'])->name('wholesale.store');

Route::middleware(['auth'])->prefix('account')->name('account.')->group(function () {
    Route::view('/', 'account.dashboard')->name('dashboard');
});

Route::middleware(['auth', 'role:admin|super_admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', DashboardController::class)->name('dashboard');
});
