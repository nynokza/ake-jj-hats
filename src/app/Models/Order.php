<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends Model
{
    protected $fillable = ['order_number', 'user_id', 'status', 'currency', 'subtotal', 'shipping_total', 'discount_total', 'grand_total', 'shipping_address'];

    protected function casts(): array
    {
        return [
            'subtotal' => 'decimal:2', 'shipping_total' => 'decimal:2',
            'discount_total' => 'decimal:2', 'grand_total' => 'decimal:2',
            'shipping_address' => 'array',
        ];
    }

    public function items(): HasMany { return $this->hasMany(OrderItem::class); }
    public function payments(): HasMany { return $this->hasMany(Payment::class); }
    public function user(): BelongsTo { return $this->belongsTo(User::class); }
}
