<?php

namespace App\Http\Controllers\Api\V1;

use Exception;
use App\Models\Trip;
use Inertia\Inertia;
use App\Enums\TripProgress;
use App\Jobs\ProcessTripJob;
use Illuminate\Http\Request;
use App\Services\TripService;
use App\Filters\V1\TripFilter;
use App\Services\V1\TripQuery;
use App\Services\CountryService;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;
use App\Http\Requests\V1\StoreTripRequest;
use App\Http\Resources\V1\TripApiResource;
use App\Http\Resources\V1\TripApiCollection;
use App\Http\Requests\V1\UpdateCustomerRequest;
use Illuminate\Support\Facades\Auth;

class TripApiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $filter = new TripFilter();
        $queryItems = $filter->transform($request); // ['column', 'operator', 'value']
        if(count($queryItems) === 0){
            return new TripApiCollection(Trip::paginate());
        }
        Log::info('Query',['qItems' => $queryItems]);
        $trips = Trip::where($queryItems)->paginate();
        return new TripApiCollection($trips->appends($request->query()));
    }

    /**
     * Show the form for creating a new resource.
     */



    public function store(StoreTripRequest $request, TripService $tripService)
    {
        $data = $request->validated();
        try {
            // $trip_details = $tripService->createTrip($data);
            // if(is_null($trip_details)) {
            //     return response()->json([
            //         'status' => 'error',
            //         'message' => 'Itinerary could not be generated at this time'
            //     ], 502);
            // }
            $user = Auth::user();
            Log::info('Logged User', ['data' => $user]);
            $trip = Trip::create([
                'user_id' => $user->id,
                'progress' => TripProgress::Pending
            ]);

            ProcessTripJob::dispatch($trip->id, $data);
            return response()->json([
                'tripId' => $trip->id,
                'progress' => $trip->progress,
                'message' => 'Trip created. Now processing details .....'
            ]);
        }catch(\Exception $e){
            return response()->json(['error'=>$e->getMessage()], 422);
        }catch(\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 500);
        }
    }
        /**
     * Display the specified resource.
     */
    public function show(Trip $trip)
    {
        return new TripApiResource($trip);
    }


    /**
     * Show the form for editing the specified resource.
     */


    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCustomerRequest $request, string $id)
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
