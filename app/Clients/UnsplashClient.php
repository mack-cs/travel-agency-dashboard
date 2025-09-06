<?php
namespace App\Clients;
use Illuminate\Support\Facades\Http;

class UnsplashClient {
    public function searchImages(string $query){
        $response = Http::get("https://api.unsplash.com/search/photos", [
            'query' => $query,
            'per_page' => config('services.unsplash.per_page'),
            'client_id' => config('services.unsplash.access_key')
        ]);

        $response_json = $response->json();
        $image_urls = collect($response_json['results'])->pluck('urls.regular');

        return !empty($image_urls) ? $image_urls : [
            "https://images.unsplash.com/photo-1714785896928-3dcc90c9677b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MDEwMDl8MHwxfHNlYXJjaHwxfHxaaW1iYWJ3ZSUyMFNob3BwaW5nJTIwTHV4dXJ5fGVufDB8fHx8MTc1NzE3NjE5OXww&ixlib=rb-4.1.0&q=80&w=1080"
        ];

    }
}
