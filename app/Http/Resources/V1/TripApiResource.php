<?php

namespace App\Http\Resources\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TripApiResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'tripDetail' => $this->trip_detail,
            'imageUrls' => $this->image_urls,
            'paymentLink' => $this->payment_link,
            'userId' => $this->user_id,
            'createdAt' => $this->created_at,
        ];
    }
}
