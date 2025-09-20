<?php

namespace App\Http\Controllers;

use App\Http\Resources\TripResource;
use App\Http\Resources\UserResource;
use App\Models\Trip;
use Inertia\Inertia;
use App\Enums\TripProgress;
use App\Models\User;
use Illuminate\Http\Request;
use App\Services\DashboardStats;

class DashboardController extends Controller
{
    protected $dashboardStats;

    public function __construct(DashboardStats $dashboardStats){
        $this->dashboardStats = $dashboardStats;
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $trips = Trip::where('progress','=', TripProgress::Ready)->limit(4)->get();
        $users = User::where('status','=', 'user')
        ->withCount('trips')
        ->limit(4)
        ->get();
        return Inertia::render('dashboard', [
            'trips' => TripResource::collection($trips),
            'users' => UserResource::collection($users),
            'stats' => $this->dashboardStats->getUsersAndTripsStats(),
            'userGrowth' => $this->dashboardStats->getUserGrowthPerDay(),
            'tripsGrowth' => $this->dashboardStats->getTripsCreatedPerDay(),
            'tripsByStyle' => $this->dashboardStats->getTripsByTravelStyle(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
