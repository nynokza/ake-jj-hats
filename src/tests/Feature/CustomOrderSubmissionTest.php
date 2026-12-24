<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\CustomOrder;

class CustomOrderSubmissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_submit_a_custom_order_request(): void
    {
        $response = $this->post(route('custom-orders.store'), [
            'customer_name' => 'Test Customer',
            'customer_email' => 'customer@example.com',
            'hat_type' => 'Bucket Hat',
            'quantity' => 25,
        ]);

        $response->assertRedirect(route('custom-orders.create'));
        $this->assertDatabaseHas('custom_orders', [
            'customer_email' => 'customer@example.com',
            'quantity' => 25,
            'status' => 'submitted',
        ]);
    }
}
