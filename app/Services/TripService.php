<?php
namespace App\Services;
use Exception;
use App\Clients\GeminiClient;
use App\Clients\UnsplashClient;

class TripService {
    public function __construct(
        private GeminiClient $gemini,
        private UnsplashClient $unsplash
    ){}

    public function createTrip(array $data): array
    {
        $prompt = $this->buildPrompt($data);
        $result = $this->gemini->generateItinerary($prompt);

        if (is_null($result)){
            throw new Exception("Itinerary could not be generated at this time");
        }
         $images = $this->unsplash->searchImages("{$data['country']} {$data['interests']} {$data['travelStyle']}");
        return [
            'trip_detail' => $result,
            'image_urls' => $images,
            'user_id' => $data['userId'],
        ];
    }
    private function buildPrompt(array $data): string
    {
        return  <<<EOT
                Generate a {$data['numberOfDays']}-day travel itinerary for {$data['country']} based on the following user information:
                Budget: '{$data['budget']}'
                Interests: '{$data['interests']}'
                TravelStyle: '{$data['travelStyle']}'
                GroupType: '{$data['groupType']}'
                Return the itinerary and lowest estimated price in a clean, non-markdown JSON format with the following structure:
                {
                "name": "A descriptive title for the trip",
                "description": "A brief description of the trip and its highlights not exceeding 100 words",
                "estimatedPrice": "Lowest average price for the trip in USD, e.g. \$price",
                "duration": {$data['numberOfDays']},
                "budget": "{$data['budget']}",
                "travelStyle": "{$data['travelStyle']}",
                "country": "{$data['country']}",
                "interests": "{$data['interests']}",
                "groupType": "{$data['groupType']}",
                "bestTimeToVisit": [
                    "🌸 Season (from month to month): reason to visit",
                    "☀️ Season (from month to month): reason to visit",
                    "🍁 Season (from month to month): reason to visit",
                    "❄️ Season (from month to month): reason to visit"
                ],
                "weatherInfo": [
                    "☀️ Season: temperature range in Celsius (temperature range in Fahrenheit)",
                    "🌦️ Season: temperature range in Celsius (temperature range in Fahrenheit)",
                    "🌧️ Season: temperature range in Celsius (temperature range in Fahrenheit)",
                    "❄️ Season: temperature range in Celsius (temperature range in Fahrenheit)"
                ],
                "location": {
                    "city": "name of the city or region",
                    "coordinates": [latitude, longitude],
                    "openStreetMap": "link to open street map"
                },
                "itinerary": [
                {
                    "day": 1,
                    "location": "City/Region Name",
                    "activities": [
                    {"time": "Morning", "description": "🏰 Visit the local historic castle and enjoy a scenic walk"},
                    {"time": "Afternoon", "description": "🖼️ Explore a famous art museum with a guided tour"},
                    {"time": "Evening", "description": "🍷 Dine at a rooftop restaurant with local wine"}
                    ]
                },
                ...
                ]
                }
            EOT;


    }
}
