<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ShuttleRoute extends Model
{
    protected $table = 'shuttle_routes';

    public function schedules()
    {
        return $this->hasMany(ShuttleSchedule::class, 'shuttle_route_id');
    }
}
