<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TripResource extends JsonResource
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
            'imageUrls' => $this->imageUrls,
            'paymentLink' => $this->payment_link,
            'userId' => $this->user_id
        ];
    }
}
