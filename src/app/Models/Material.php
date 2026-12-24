<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Material extends Model
{
    protected $fillable = ['name', 'sku', 'unit', 'stock_qty', 'reorder_level', 'is_active'];

    protected function casts(): array { return ['stock_qty' => 'decimal:3', 'reorder_level' => 'decimal:3', 'is_active' => 'boolean']; }

    public function movements(): HasMany { return $this->hasMany(StockMovement::class); }
}
