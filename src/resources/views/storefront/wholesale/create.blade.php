@extends('layouts.storefront')
@section('title', 'Wholesale — Ake.JJ.Hats')
@section('content')
<div class="mx-auto max-w-3xl px-5 py-14">
    <p class="text-xs font-bold uppercase tracking-[.25em] text-[#9A7445]">For brands & teams</p>
    <h1 class="mt-2 text-4xl font-black">WHOLESALE & BULK PRODUCTION</h1>
    <p class="mt-4 text-black/60">แจ้งจำนวนและรายละเอียดสินค้าเพื่อขอใบเสนอราคาสำหรับงานผลิตจำนวนมาก</p>
    <form method="POST" action="{{ route('wholesale.store') }}" class="mt-8 grid gap-5 rounded-2xl bg-white p-6 shadow-sm">
        @csrf
        @foreach(['company_name'=>'ชื่อบริษัท / แบรนด์','contact_name'=>'ชื่อผู้ติดต่อ','email'=>'อีเมล','phone'=>'โทรศัพท์','quantity'=>'จำนวนที่ต้องการ'] as $field=>$label)
            <label class="grid gap-2 text-sm font-semibold">{{ $label }}<input name="{{ $field }}" value="{{ old($field) }}" class="rounded-lg border border-black/15 px-4 py-3" required></label>
        @endforeach
        <label class="grid gap-2 text-sm font-semibold">รายละเอียดงาน<textarea name="requirements" rows="5" class="rounded-lg border border-black/15 p-4" required>{{ old('requirements') }}</textarea></label>
        <button class="rounded-full bg-[#171717] px-7 py-4 font-bold text-white">REQUEST A QUOTE</button>
    </form>
</div>
@endsection
