<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
// use App\Models\ShuttleRoute;
// use App\Models\ShuttleSchedule;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ShuttleController extends Controller
{
    public function apiBase(): string{
        return rtrim(env('VITE_EXTERNAL_API_BASE', 'https://qa.admin.visitcamsur.com/api'), '/');
    }
    public function getRoutes() {
        try {
            $client = Http::timeout(8) -> acceptJson();

            // Disable SSL verification for local development environments[cite: 10]
            if (!app()->environment('production')) {
                $client = $client->withoutVerifying();
            }

            // Fetch from the live QA server
            $response = $client->get($this->apiBase() . "/shuttle/routes");

            if ($response -> successful()) {
                return response() -> json($response -> json());
            }

            return response() -> json(['error' => 'Failed to fetch from live QA API'], $response->status());
        } catch (\Throwable $e) {
            Log::error("ShuttleController Proxy Error: Failed to fetch routes", [
                'message' => $e -> getMessage(),
            ]);
            return response()->json(['error' => 'Server proxy error', 'details' => $e->getMessage], 500);
        }

        // $routes = ShuttleRoute::all();

        // return response()->json([
        //     'data' => $routes
        // ]);
    }

    public function getSchedules(Request $request) {
        // $query = ShuttleSchedule::query();

        // if ($request->has('shuttle_route_id')) {
        //     $query->where('shuttle_route_id', $request->query('shuttle_route_id'));
        // }

        // return response() -> json([
        //     'data' => $query->get()
        // ]);
    }
}
