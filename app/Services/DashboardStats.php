<?php
namespace App\Services;

use App\Enums\TripProgress;
use App\Models\Trip;
use App\Models\User;

class DashboardStats {
    protected $now;

    public function __construct(){
        $this->now = now();
    }

    /**
     * Get start and end date for the given number of months from current date.
     */
    protected function period($monthsAgo = 0){
        $start = $this->now->copy()->subMonths($monthsAgo)->startOfMonth();
        $end = $monthsAgo === 0 ? $this->now : $this->now->copy()->subMonths($monthsAgo)->endOfMonth();
        return [$start, $end];
    }

    /**
     * Get total counts and monthly stats for users and trips.
     */
    public function getUsersAndTripsStats(){
        [$startCurrent, $now ]= $this->period();
        [$startPrev, $endPrev] = $this->period(1);

        return [
            'totalUsers' => User::count(),
            'usersJoined' => [
                'currentMonth' => User::whereBetween('created_at', [$startCurrent, $now])->count(),
                'lastMonth' => User::whereBetween('created_at', [$startPrev, $endPrev])->count(),
            ],
            'userRole' => [
                'total' => User::where('status','=', 'user')->count(),
                'currentMonth' => User::where('status','=', 'user')->whereBetween('created_at', [$startCurrent, $now])->count(),
                'lastMonth' => User::where('status','=', 'user')->whereBetween('created_at', [$startPrev, $endPrev])->count(),
            ],
            'totalTrips' => Trip::where('progress','=', TripProgress::Ready)->count(),
            'tripsCreated' => [
                'currentMonth' => Trip::whereBetween('created_at',[ $startCurrent, $now])->count(),
                'lastMonth' => Trip::whereBetween('created_at', [$startPrev, $endPrev])->count(),
            ]
        ];
    }

     /**
     * Get daily user growth
     */

     public function getUserGrowthPerDay(): array
     {
        $users = User::selectRaw("DATE_FORMAT(created_at, '%b %d') as day, COUNT(*) as count")
        ->groupBy('day')
        ->orderBy('day')
        ->get();

        // toArray
        return $users->map(fn($u) => [
            'day' => $u->day,
            'count' => (int) $u->count,
        ])->toArray();
     }

      /**
     * Get daily trip growth
     */

     public function getTripsCreatedPerDay(): array
     {
        $trips = Trip::selectRaw("DATE_FORMAT(created_at, '%b %d') as day, COUNT(*) as count")
        ->groupBy('day')
        ->orderBy('day')
        ->get();

        // toArray
        return $trips->map(fn($u) => [
            'day' => $u->day,
            'count' => (int) $u->count,
        ])->toArray();
     }


    /**
     * Get trips grouped by travel style
     */
    public function getTripsByTravelStyle(): array{
        $trips = Trip::selectRaw("JSON_UNQUOTE(JSON_EXTRACT(trip_detail, '$.travelStyle')) as travelStyle, COUNT(*) AS count")
        ->whereNotNull('trip_detail')
        ->groupBy('travelStyle')
        ->get()
        ->map(fn($t) => [
            'travelStyle' => $t->travelStyle,
            'count' => (int) $t->count,
        ])->toArray();

        return $trips;
    }

}
