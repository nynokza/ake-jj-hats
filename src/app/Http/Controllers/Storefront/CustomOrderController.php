<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Models\CustomOrder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CustomOrderController extends Controller
{
    public function create()
    {
        return view('storefront.custom-orders.create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'customer_name' => ['required', 'string', 'max:150'],
            'customer_email' => ['required', 'email', 'max:190'],
            'customer_phone' => ['nullable', 'string', 'max:40'],
            'hat_type' => ['required', 'string', 'max:100'],
            'hat_color' => ['nullable', 'string', 'max:80'],
            'quantity' => ['required', 'integer', 'min:1', 'max:100000'],
            'embroidery_text' => ['nullable', 'string', 'max:500'],
            'embroidery_position' => ['nullable', 'string', 'max:100'],
            'thread_color' => ['nullable', 'string', 'max:80'],
            'notes' => ['nullable', 'string', 'max:3000'],
            'artwork' => ['nullable', 'file', 'mimes:jpg,jpeg,png,pdf,svg,ai,eps', 'max:10240'],
        ]);

        return DB::transaction(function () use ($request, $data) {
            $data['request_number'] = 'CUS-' . now()->format('ymd') . '-' . Str::upper(Str::random(6));
            $data['user_id'] = auth()->id();
            $data['status'] = 'submitted';
            unset($data['artwork']);

            $customOrder = CustomOrder::create($data);

            if ($request->hasFile('artwork')) {
                $file = $request->file('artwork');
                $path = $file->store('custom-orders/' . $customOrder->id, 'local');
                $customOrder->files()->create([
                    'file_path' => $path,
                    'original_name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getMimeType(),
                    'file_size' => $file->getSize(),
                ]);
            }

            return redirect()->route('custom-orders.create')
                ->with('success', __('messages.custom_order_submitted', ['number' => $customOrder->request_number]));
        });
    }
}
