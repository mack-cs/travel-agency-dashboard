<?php
namespace App\Clients;
use Gemini\Laravel\Facades\Gemini;
class GeminiClient{
    public function generateItinerary(string $prompt): ?array{
        $response = Gemini::generativeModel(model: 'gemini-2.0-flash')
        ->generateContent($prompt);

        return $this->parseMarkdownToJson($response->text());
    }

    private function  parseMarkdownToJson(string $markdownText): ?array
    {
        // Regex to capture ```json ... ```
        $regex = '/```json\n([\s\S]+?)\n```/';

        if (preg_match($regex, $markdownText, $matches)) {
            if (!empty($matches[1])) {
                $jsonString = $matches[1];

                // Try to decode JSON
                $decoded = json_decode($jsonString, true);

                if (json_last_error() === JSON_ERROR_NONE) {
                    return $decoded;
                } else {
                    error_log("Error parsing JSON: " . json_last_error_msg());
                    return null;
                }
            }
        }

        error_log("No valid JSON found in markdown text.");
        return null;
    }
}
