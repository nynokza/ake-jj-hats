@extends('layouts.storefront')
@section('title', 'Custom Order — Ake.JJ.Hats')
@section('content')
<div class="mx-auto max-w-3xl px-5 py-14">
    <p class="text-xs font-bold uppercase tracking-[.25em] text-[#9A7445]">Made for you</p>
    <h1 class="mt-2 text-4xl font-black">CUSTOM HAT REQUEST</h1>
    <p class="mt-4 text-black/60">ส่งรายละเอียดงาน ทีมงานจะตรวจสอบและติดต่อกลับพร้อมใบเสนอราคา</p>
    <form method="POST" action="{{ route('custom-orders.store') }}" enctype="multipart/form-data" class="mt-8 grid gap-5 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2">
        @csrf
        @foreach(['customer_name'=>'ชื่อผู้ติดต่อ','customer_email'=>'อีเมล','customer_phone'=>'โทรศัพท์','hat_type'=>'ประเภทหมวก','hat_color'=>'สีหมวก','quantity'=>'จำนวน','embroidery_text'=>'ข้อความที่ต้องการปัก','embroidery_position'=>'ตำแหน่งปัก','thread_color'=>'สีด้าย'] as $field=>$label)
            <label class="grid gap-2 text-sm font-semibold">{{ $label }}<input name="{{ $field }}" value="{{ old($field) }}" class="rounded-lg border border-black/15 px-4 py-3" @if(in_array($field,['customer_name','customer_email','hat_type','quantity'])) required @endif></label>
        @endforeach
        <label class="grid gap-2 text-sm font-semibold md:col-span-2">ไฟล์โลโก้ / แบบอ้างอิง<input type="file" name="artwork" accept=".jpg,.jpeg,.png,.pdf,.svg,.ai,.eps" class="rounded-lg border border-black/15 p-3"></label>
        <label class="grid gap-2 text-sm font-semibold md:col-span-2">รายละเอียดเพิ่มเติม<textarea name="notes" rows="4" class="rounded-lg border border-black/15 p-4">{{ old('notes') }}</textarea></label>
        @if($errors->any())<div class="md:col-span-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">{{ $errors->first() }}</div>@endif
        <button class="rounded-full bg-[#171717] px-7 py-4 font-bold text-white md:col-span-2">SUBMIT REQUEST</button>
    </form>
</div>
@endsection
