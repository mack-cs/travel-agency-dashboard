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
            'id' => $this->id,
            'tripDetail' => $this->trip_detail,
            'imageUrls' => $this->image_urls,
            'paymentLink' => $this->payment_link,
            'progress' => $this->progress,
            'userId' => $this->user_id,
            'active' => $this->active,
            'featured' => $this->featured,
            'createdAt' => $this->created_at,
            'updatedAt' => $this->updated_at
        ];
    }
}
