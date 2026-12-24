<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Quotation extends Model
{
    protected $fillable = ['custom_order_id', 'quote_number', 'status', 'subtotal', 'discount_total', 'shipping_total', 'grand_total', 'valid_until', 'terms'];

    protected function casts(): array
    {
        return ['subtotal' => 'decimal:2', 'discount_total' => 'decimal:2', 'shipping_total' => 'decimal:2', 'grand_total' => 'decimal:2', 'valid_until' => 'date'];
    }

    public function customOrder(): BelongsTo { return $this->belongsTo(CustomOrder::class); }
    public function items(): HasMany { return $this->hasMany(QuotationItem::class); }
}
