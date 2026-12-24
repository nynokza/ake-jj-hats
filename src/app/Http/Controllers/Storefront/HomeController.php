<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Models\Product;

class HomeController extends Controller
{
    public function __invoke()
    {
        $featuredProducts = Product::published()
            ->with(['images', 'variants'])
            ->where('is_featured', true)
            ->latest()
            ->take(8)
            ->get();

        return view('storefront.home', compact('featuredProducts'));
    }
}
