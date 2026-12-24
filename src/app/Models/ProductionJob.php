<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ProductionJob extends Model
{
    protected $fillable = ['job_number', 'order_id', 'custom_order_id', 'status', 'priority', 'planned_start_at', 'planned_finish_at'];

    protected function casts(): array { return ['planned_start_at' => 'datetime', 'planned_finish_at' => 'datetime']; }

    public function stageLogs(): HasMany { return $this->hasMany(ProductionStageLog::class); }
}
