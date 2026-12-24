<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class WholesaleController extends Controller
{
    public function create()
    {
        return view('storefront.wholesale.create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'company_name' => ['required', 'string', 'max:190'],
            'contact_name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:190'],
            'phone' => ['required', 'string', 'max:40'],
            'quantity' => ['required', 'integer', 'min:10', 'max:100000'],
            'requirements' => ['required', 'string', 'max:3000'],
        ]);

        // Wholesale leads are stored as contact messages until the dedicated CRM
        // and quotation pipeline is implemented in a later phase.
        DB::table('contact_messages')->insert([
            'name' => $data['contact_name'] . ' (' . $data['company_name'] . ')',
            'email' => $data['email'],
            'phone' => $data['phone'],
            'subject' => 'Wholesale request ' . Str::upper(Str::random(6)),
            'message' => 'Quantity: ' . $data['quantity'] . PHP_EOL . $data['requirements'],
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return back()->with('success', __('messages.wholesale_submitted'));
    }
}
