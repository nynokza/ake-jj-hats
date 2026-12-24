<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Ake.JJ.Hats — Custom Hats & Embroidery')</title>
    <meta name="description" content="@yield('meta_description', 'Custom hats, embroidery and wholesale production.')">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @livewireStyles
</head>
<body class="bg-[#F5F1E8] text-[#171717] antialiased">
<header class="border-b border-black/10 bg-[#F5F1E8]">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <a href="{{ route('home') }}" class="text-xl font-black tracking-tight">AKE.JJ.HATS<span class="text-[#C49A62]">.</span></a>
        <nav class="hidden gap-7 text-sm font-semibold md:flex">
            <a href="{{ route('shop') }}">Shop</a>
            <a href="{{ route('custom-orders.create') }}">Custom Order</a>
            <a href="{{ route('wholesale.create') }}">Wholesale</a>
        </nav>
        <div class="flex items-center gap-3 text-sm">
            <a href="{{ route('shop') }}" aria-label="Search products">Search</a>
            <a href="{{ route('login') }}">Account</a>
        </div>
    </div>
</header>
<main class="min-h-[65vh]">
    @if (session('success'))
        <div class="mx-auto mt-5 max-w-7xl rounded-lg bg-green-100 px-4 py-3 text-green-900">{{ session('success') }}</div>
    @endif
    @yield('content')
</main>
<footer class="mt-20 bg-[#171717] text-[#F5F1E8]">
    <div class="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-3">
        <div><div class="text-xl font-black">AKE.JJ.HATS</div><p class="mt-3 text-sm text-white/60">CUSTOM HATS & EMBROIDERY</p></div>
        <div><h3 class="font-bold">Explore</h3><div class="mt-3 grid gap-2 text-sm text-white/70"><a href="{{ route('shop') }}">Shop</a><a href="{{ route('custom-orders.create') }}">Custom Order</a><a href="{{ route('wholesale.create') }}">Wholesale</a></div></div>
        <div><h3 class="font-bold">Contact</h3><p class="mt-3 text-sm text-white/70">Add official business contact details before launch.</p></div>
    </div>
</footer>
@livewireScripts
</body>
</html>
