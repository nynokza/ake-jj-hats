<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\CustomOrder;
use App\Models\Payment;

class DashboardController extends Controller
{
    public function __invoke()
    {
        return view('admin.dashboard', [
            'productCount' => Product::count(),
            'orderCount' => Order::count(),
            'customOrderCount' => CustomOrder::count(),
            'pendingPayments' => Payment::where('status', 'pending_review')->count(),
        ]);
    }
}
