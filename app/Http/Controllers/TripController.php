<?php

namespace App\Http\Controllers;

use Exception;
use App\Models\Trip;
use Inertia\Inertia;
use App\Enums\TripProgress;
use App\Http\Resources\TripResource;
use Illuminate\Http\Request;
use App\Services\TripService;
use App\Services\CountryService;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class TripController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $allTrips = Trip::where('progress', '=', 'ready')->paginate(8);
        Log::info('Trips', ['trips' => $allTrips->items()]);
        return Inertia::render('trips/trips',['trips' => TripResource::collection($allTrips)]);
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
    public function update(Request $request, Trip $trip)
    {
        // $this->authorize('update', $trip);
        Log::info('Trip update reached');
        try{
            $this->authorize('update', $trip);

        } catch (AuthorizationException $e){
            throw ValidationException::withMessages([
                'error' => 'You are not authorized to perform this action.'
            ]);
        }
        $data = $request->only(['active', 'featured']);
        Log::info('Trip update reached', ['data' => $data]);
        $trip->update($data);
        return back()->with('success','Trip updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Trip $trip)
    {
        try{
            $this->authorize('delete', $trip);
        }catch(AuthorizationException $e){
            throw ValidationException::withMessages(['error','You are not authorized to perform this action.']);
        }
        Log::info('Deleting now----',['Error'=>'Deleted']);
        $trip->delete();
        return redirect()->route('trips')->with('success', 'Trip successfully deleted');
    }
}
