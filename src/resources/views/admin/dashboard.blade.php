@extends('layouts.storefront')
@section('title', 'Admin Dashboard — Ake.JJ.Hats')
@section('content')
<div class="mx-auto max-w-7xl px-5 py-12">
    <p class="text-xs font-bold uppercase tracking-[.25em] text-[#9A7445]">Administration</p>
    <h1 class="mt-2 text-4xl font-black">DASHBOARD</h1>
    <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        @foreach(['Products'=>$productCount,'Orders'=>$orderCount,'Custom Requests'=>$customOrderCount,'Payments to Review'=>$pendingPayments] as $label=>$value)
            <div class="rounded-2xl bg-white p-6 shadow-sm"><p class="text-sm text-black/50">{{ $label }}</p><p class="mt-2 text-4xl font-black">{{ number_format($value) }}</p></div>
        @endforeach
    </div>
    <p class="mt-8 text-sm text-black/50">Dashboard baseline. Add operational charts, filters and role-specific widgets in the admin implementation phase.</p>
</div>
@endsection
