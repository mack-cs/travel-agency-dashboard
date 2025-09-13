<?php

namespace App\Http\Controllers;

use Exception;
use App\Models\Trip;
use Inertia\Inertia;
use App\Enums\TripProgress;
use Illuminate\Http\Request;
use App\Services\TripService;
use App\Services\CountryService;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;


class TripController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('trips/trips');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(CountryService $countryService)
    {
        $countries = $countryService->getCountries();
        return Inertia::render('trips/create-trip', [
            'countries' => $countries,
        ]);
    }


    public function store(Request $request, TripService $tripService)
    {
         $validator = Validator::make($request->all(),[
            'country'=>'required',
            'numberOfDays'=>'required|integer|max:10|min:1', //between 1 and 10
            'travelStyle'=>'string|required',
            'interests'=>'required',
            'budget'=>'required',
            'groupType'=>'required',
            'userId'=>'required'
        ]);
        if($validator->fails()){
            return response()->json(['error'=>$validator->errors()], 422);
        }

        $data = $validator->validated();
        try {
            $trip_details = $tripService->createTrip($data);
            if(is_null($trip_details)) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Itinerary could not be generated at this time'
                ], 502);
            }
            $trip = Trip::create($trip_details);
        }catch(\Exception $e){
            return response()->json(['error'=>$e->getMessage()], 422);
        }
        return response()->json(['message' => 'Trip successfully created!', 'trip' => $trip]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Trip $trip)
    {
        return Inertia::render('trips/trip', [
            'trip' => $trip,
            'listen' => in_array($trip->progress, [TripProgress::Pending, TripProgress::Processing]),
            'progress' => $trip->progress,
        ]);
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
