<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StockMovement extends Model
{
    protected $fillable = ['material_id', 'movement_type', 'quantity', 'reference_type', 'reference_id', 'reason', 'actor_id'];

    protected function casts(): array { return ['quantity' => 'decimal:3']; }

    public function material(): BelongsTo { return $this->belongsTo(Material::class); }
}
