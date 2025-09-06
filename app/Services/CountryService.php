<?php
namespace App\Services;

use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;

class CountryService {
    public function fetchAll(): Collection
    {
        $response = Http::get('https://restcountries.com/v3.1/all?fields=name,flag,latlng,maps');

        $countries = collect($response->json())->map(function($country) {
            return [
                'name'          => ($country['flag'] ?? '') . ' ' . ($country['name']['common'] ?? ''),
                'coordinates'   => $country['latlng'] ?? null,
                'value'         => $country['name']['common'] ?? null,
                'openStreetMap' => $country['maps']['openStreetMap'] ?? null,
            ];
        })->values();

        Log::info('Countries API Call', ['data' => $countries]);

        return $countries;
    }
}
