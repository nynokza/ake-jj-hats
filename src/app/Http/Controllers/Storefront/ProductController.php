<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::published()
            ->with(['images', 'category', 'variants'])
            ->when($request->filled('category'), fn ($q) => $q->whereHas('category', fn ($c) => $c->where('slug', $request->string('category'))))
            ->when($request->filled('q'), fn ($q) => $q->where('name', 'like', '%' . $request->string('q') . '%'))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        $categories = ProductCategory::where('is_active', true)->orderBy('sort_order')->get();

        return view('storefront.shop.index', compact('products', 'categories'));
    }

    public function show(Product $product)
    {
        abort_unless($product->status === 'published', 404);
        $product->load(['images', 'variants', 'category']);

        return view('storefront.shop.show', compact('product'));
    }
}
