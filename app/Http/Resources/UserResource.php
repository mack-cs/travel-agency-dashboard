<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            "id" => $this->id,
            "name" => $this->name,
            "email" => $this->email,
            "imageUrl" => $this->img_url ? $this->img_url:"/assets/images/david.webp",
            "joinedAt" => $this->created_at->format('Y-m-d'),
            "status" => $this->status,
            "tripsCount" => $this->trips_count
        ];
    }
}
