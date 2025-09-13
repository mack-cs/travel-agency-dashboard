<?php

namespace App\Jobs;

use App\Events\TripFailed;
use App\Models\Trip;
use App\Enums\TripProgress;
use App\Events\TripUpdated;
use App\Services\TripService;
use Illuminate\Bus\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Queue\SerializesModels;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;

class ProcessTripJob implements ShouldQueue
{
    use Queueable, InteractsWithQueue, Dispatchable, SerializesModels;

    /**
     * Create a new job instance.
     */
    public function __construct(
        private int $tripId,
        private array $inputData
        )
    {

    }

    /**
     * Execute the job.
     */
    public function handle(TripService $tripService): void
    {
        $trip = Trip::find($this->tripId);
        if(!$trip) {
            return;
        }
        // Log::info('Data In PTJ: ', $this->inputData);

        try{
            // mark as processing
            $trip->update(['progress' => TripProgress::Processing]);

            // generate details + images
            $details = $tripService->createTrip($this->inputData);

            $trip->update([
                'trip_detail' => $details['trip_detail'],
                'image_urls' => $details['image_urls'],
                'progress' => TripProgress::Ready
            ]);
            event(new TripUpdated($trip));
        } catch(\Throwable $e){
            Log::error("Trip {$this->tripId} failed".$e->getMessage());
            $trip->update(['progress' => TripProgress::Failed]);
            event(new TripUpdated($trip));
        }
    }
}
