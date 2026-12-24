@extends('layouts.storefront')
@section('title', 'Ake.JJ.Hats — Custom Hats & Embroidery')
@section('content')
<section class="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
    <div>
        <p class="text-xs font-bold uppercase tracking-[.3em] text-[#9A7445]">Custom Hats & Embroidery</p>
        <h1 class="mt-5 text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">MAKE YOUR<br>OWN STYLE.</h1>
        <p class="mt-6 max-w-lg text-lg text-black/60">หมวกแฟชั่น งานปักเฉพาะตัว และบริการผลิตสำหรับแบรนด์และองค์กร</p>
        <div class="mt-8 flex flex-wrap gap-3">
            <a href="{{ route('shop') }}" class="rounded-full bg-[#171717] px-7 py-3 text-sm font-bold text-white">SHOP COLLECTION</a>
            <a href="{{ route('custom-orders.create') }}" class="rounded-full border border-black/30 px-7 py-3 text-sm font-bold">CUSTOM ORDER</a>
        </div>
    </div>
    <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-[#DDD5C7]">
        <img src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=85" alt="Streetwear cap collection" class="h-full w-full object-cover">
    </div>
</section>
<section class="mx-auto max-w-7xl px-5 pb-16">
    <div class="flex items-end justify-between"><div><p class="text-xs font-bold uppercase tracking-[.25em] text-[#9A7445]">Curated for you</p><h2 class="mt-2 text-3xl font-black">FEATURED PRODUCTS</h2></div><a href="{{ route('shop') }}" class="text-sm font-bold underline">VIEW ALL</a></div>
    <div class="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
        @forelse($featuredProducts as $product)
            <a href="{{ route('products.show', $product) }}" class="group">
                <div class="aspect-square overflow-hidden rounded-xl bg-[#E7E2D9]">
                    @if($product->images->first())
                        <img src="{{ Storage::url($product->images->first()->path) }}" alt="{{ $product->images->first()->alt ?? $product->name }}" class="h-full w-full object-cover transition group-hover:scale-105">
                    @endif
                </div>
                <h3 class="mt-3 font-bold">{{ $product->name }}</h3><p class="text-sm text-black/60">฿{{ number_format($product->price, 2) }}</p>
            </a>
        @empty
            <p class="col-span-full rounded-xl border border-dashed border-black/20 p-8 text-center text-black/50">Products will appear here after the admin adds and publishes them.</p>
        @endforelse
    </div>
</section>
@endsection
