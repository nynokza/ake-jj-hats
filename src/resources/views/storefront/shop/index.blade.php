@extends('layouts.storefront')
@section('title', 'Shop — Ake.JJ.Hats')
@section('content')
<div class="mx-auto max-w-7xl px-5 py-12">
    <p class="text-xs font-bold uppercase tracking-[.25em] text-[#9A7445]">The collection</p>
    <h1 class="mt-2 text-4xl font-black">SHOP ALL HATS</h1>
    <form class="mt-7 flex flex-wrap gap-3">
        <input name="q" value="{{ request('q') }}" placeholder="Search products..." class="min-w-0 flex-1 rounded-full border border-black/15 bg-white px-5 py-3">
        <select name="category" class="rounded-full border border-black/15 bg-white px-5 py-3"><option value="">All categories</option>@foreach($categories as $category)<option value="{{ $category->slug }}" @selected(request('category') === $category->slug)>{{ $category->name }}</option>@endforeach</select>
        <button class="rounded-full bg-[#171717] px-6 py-3 font-bold text-white">Filter</button>
    </form>
    <div class="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
        @forelse($products as $product)
            <a href="{{ route('products.show', $product) }}">
                <div class="aspect-square rounded-xl bg-[#E7E2D9]">@if($product->images->first())<img src="{{ Storage::url($product->images->first()->path) }}" alt="{{ $product->name }}" class="h-full w-full rounded-xl object-cover">@endif</div>
                <h2 class="mt-3 font-bold">{{ $product->name }}</h2><p class="text-sm text-black/60">฿{{ number_format($product->price, 2) }}</p>
            </a>
        @empty <p class="col-span-full">No products found.</p> @endforelse
    </div>
    <div class="mt-8">{{ $products->links() }}</div>
</div>
@endsection
