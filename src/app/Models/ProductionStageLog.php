<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductionStageLog extends Model
{
    protected $fillable = ['production_job_id', 'stage', 'status', 'actor_id', 'notes', 'completed_at'];

    protected function casts(): array { return ['completed_at' => 'datetime']; }

    public function productionJob(): BelongsTo { return $this->belongsTo(ProductionJob::class); }
}
