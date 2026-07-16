<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ShuttleSchedule extends Model
{
    protected $table = 'shuttle_schedules';

    public function route() {
        return $this->belongsTo(ShuttleRoute::class, 'shuttle_route_id');
    }
}
