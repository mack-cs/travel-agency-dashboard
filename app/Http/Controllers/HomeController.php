<?php

namespace App\Http\Controllers;

use App\Models\Trip;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Resources\TripResource;

class HomeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $featured = Trip::where('featured', true)->where('active', true)->limit(6)->get();
        $handpicked = Trip::where('active', true)->where('featured', false)->paginate(8);
        Log::info('Handpicked',['hady'=>$handpicked]);
        return Inertia::render('home',['featured' => TripResource::collection($featured), 'handpicked' => TripResource::collection($handpicked)]);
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
