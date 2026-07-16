<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ShuttleRoute;
use App\Models\ShuttleSchedule;

class ShuttleController extends Controller
{
    public function getRoutes() {
        $routes = ShuttleRoute::all();

        return response()->json([
            'data' => $routes
        ]);
    }

    public function getSchedules(Request $request) {
        $query = ShuttleSchedule::query();

        if ($request->has('shuttle_route_id')) {
            $query->where('shuttle_route_id', $request->query('shuttle_route_id'));
        }

        return response() -> json([
            'data' => $query->get()
        ]);
    }
}
