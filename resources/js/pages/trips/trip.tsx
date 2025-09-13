import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useEcho, useEchoModel } from '@laravel/echo-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Trips',
        href: '',
    },
];

interface TripDetail {
    name: string;
    budget: string;
    country: string;
    duration: number;
    location: {
        // adjust if you know the exact shape
        [key: string]: any;
    };
    // add other known fields here…
}

export interface Trip {
    id: number;
    imageUrls: string[];
    paymentLink: string | null;
    progress: string;
    tripDetail: TripDetail;
    userId: number;
    createdAt: string; // ISO datetime string
    updatedAt: string; // ISO datetime string
}

function normalizeTrip(trip: any): Trip {
    return {
        ...trip,
        imgUrls: trip.image_urls,
        paymentLink: trip.payment_link,
        tripDetail: trip.trip_detail,
        userId: trip.user_id,
        createdAt: trip.created_at,
        updatedAt: trip.updated_at,
    }
}
export default function Trip({ trip: initialTrip }: { initialTrip?: Trip}) {
    const [tripData, setTripData] = useState<Trip | null>(normalizeTrip(initialTrip) ?? null);


    useEchoModel<Trip, 'App.Models.Trip'>('App.Models.Trip', initialTrip?.id, ['.TripUpdated'], (e) => {
        console.log('Model trip', e.model);
        setTripData((prev) => prev ? {...prev, ...normalizeTrip(e.model)}:normalizeTrip(e.model));
    });
    console.log('Model => ', tripData);
    console.log('Progress => ', tripData);

    return (
        <AppLayout breadcrumbs={breadcrumbs} title="Trip" description="View and edit AI Generated travel plans">
            <Head title="Trips" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <div>
                        <div>Progress: {tripData?.progress}</div>
                        <div>
                            {tripData && tripData?.tripDetail ? (
                                <pre>{JSON.stringify(tripData?.tripDetail, null, 2)}</pre>
                            ) : (
                                <div>Waiting for trip details...</div>
                            )}
                        </div>
                    </div>
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </AppLayout>
    );
}
