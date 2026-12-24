<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CustomOrder extends Model
{
    protected $fillable = ['request_number', 'user_id', 'customer_name', 'customer_email', 'customer_phone', 'hat_type', 'hat_color', 'quantity', 'embroidery_text', 'embroidery_position', 'thread_color', 'notes', 'status'];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function files(): HasMany { return $this->hasMany(CustomOrderFile::class); }
    public function quotations(): HasMany { return $this->hasMany(Quotation::class); }
}
