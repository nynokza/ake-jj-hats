@extends('layouts.storefront')
@section('title', $product->name . ' — Ake.JJ.Hats')
@section('content')
<div class="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-2">
    <div class="aspect-square rounded-2xl bg-[#E7E2D9]">
        @if($product->images->first())<img src="{{ Storage::url($product->images->first()->path) }}" alt="{{ $product->name }}" class="h-full w-full rounded-2xl object-cover">@endif
    </div>
    <div class="py-5">
        <p class="text-xs font-bold uppercase tracking-[.2em] text-[#9A7445]">{{ $product->category?->name }}</p>
        <h1 class="mt-3 text-4xl font-black">{{ $product->name }}</h1>
        <p class="mt-4 text-2xl font-bold">฿{{ number_format($product->price, 2) }}</p>
        <div class="prose mt-6 max-w-none">{{ $product->description }}</div>
        <p class="mt-8 text-sm text-black/60">Variant selection and secure checkout are part of the next commerce implementation milestone.</p>
        <a href="{{ route('custom-orders.create') }}" class="mt-5 inline-flex rounded-full bg-[#171717] px-7 py-3 text-sm font-bold text-white">REQUEST CUSTOM VERSION</a>
    </div>
</div>
@endsection
