import DeleteTrip from '@/components/delete-trip';
import InfoPill from '@/components/InfoPill';
import TripCard from '@/components/TripCard';
import AppLayout from '@/layouts/app-layout';
import { cn, getFirstWord } from '@/lib/utils';
import { trips } from '@/routes';
import { DataObjects, DayPlan, TripDetail, TripType, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { useEchoModel } from '@laravel/echo-react';
import { ChipDirective, ChipListComponent, ChipsDirective } from '@syncfusion/ej2-react-buttons';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Trips',
        href: trips.url(),
    },
    {
        title: 'Trip Details',
        href: '',
    },
];
interface TripsProps {
    allTrips: DataObjects<TripType>;
    [key: string]: any; // <-- this makes TS happy
}

// interface TripResource {
//     id: number;
//     active: boolean;
//     featured: boolean;
//     image_urls: string[] | null;
//     payment_link: string | null;
//     progress: string;
//     trip_detail: TripDetail | null;
//     user_id: number;
//     created_at: string;
//     updated_at: string;
// }
function normalizeTrip(trip: any): TripType {
    return {
        id: trip.id,
        imageUrls: trip.image_urls,
        paymentLink: trip.payment_link,
        progress: trip.progress,
        tripDetail: trip.trip_detail,
        userId: trip.user_id,
        createdAt: trip.created_at,
        updatedAt: trip.updated_at,
        active: trip.active,
        featured: trip.featured,
    };
}
export default function Trip({ trip: initialTrip }: { trip: TripType; initialTrip: TripType }) {
    const [tripData, setTripData] = useState<TripType | null>(normalizeTrip(initialTrip) ?? null);

    useEchoModel<TripType, 'App.Models.Trip'>('App.Models.Trip', initialTrip.id, ['.TripUpdated'], (e) => {
        console.log('Model trip', e.model);
        setTripData((prev) => (prev ? { ...prev, ...normalizeTrip(e.model) } : normalizeTrip(e.model)));
    });
    // const { allTrips } = usePage()?.props || [];
    // co
    const page = usePage<TripsProps>();
    const allTrips = page.props.allTrips;
    // console.log('All Trips', initialTrip);
    const { tripDetail } = tripData || {};
    const { imageUrls } = tripData ?? [];
    const {
        name,
        duration,
        itinerary,
        travelStyle,
        groupType,
        budget,
        interests,
        estimatedPrice,
        description,
        bestTimeToVisit,
        weatherInfo,
        country,
    } = tripDetail || {};

    // console.log(initialTrip)

    const pillItems = [
        { text: travelStyle, bg: '!bg-pink-50 !text-pink-500' },
        { text: groupType, bg: '!bg-primary-50 !text-primary-500' },
        { text: budget, bg: '!bg-success-50 !text-success-700' },
        { text: interests, bg: '!bg-navy-50 !text-navy-500' },
    ];

    const popularTrips = allTrips?.data?.map((trip: TripType) => ({
        id: trip.id,
        ...trip.tripDetail,
        imageUrls: trip.imageUrls ?? [],
        active: trip.active,
        featured: trip.featured,
    }));

    const currentId = tripData?.id;

    const finalPopularTrips = (() => {
        if (popularTrips?.some((t) => t.id === currentId)) {
            return popularTrips.filter((t) => t.id !== currentId).slice(0, 4);
        } else {
            return popularTrips?.slice(0, 4);
        }
    })();
    console.log('finalPopularTrips', finalPopularTrips);
    const visitTimeAndWeatherInfo = [
        { title: 'Best Time to Visit:', items: bestTimeToVisit },
        { title: 'Weather:', items: weatherInfo },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs} title="Trip Details" description="View and edit AI Generated travel plans">
            <Head title="Trips" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="travel-detail">
                    <section className="wrapper-md container">
                        <header>
                            <h1 className="p-40-semibold text-dark-100">{name}</h1>
                            <div className="flex items-center gap-5">
                                <InfoPill text={`${duration} day plan`} image="/assets/icons/calendar.svg" />
                                <InfoPill
                                    text={`${
                                        itinerary
                                            ?.slice(0, 5)
                                            .map((item) => item.location)
                                            .join(',') || ''
                                    } day plan`}
                                    image="/assets/icons/location-mark.svg"
                                />
                            </div>
                        </header>
                        <section className="gallery">
                            {imageUrls?.map((url: string, i: number) => (
                                <img
                                    src={url}
                                    key={i}
                                    alt="Trim image"
                                    className={cn(
                                        'w-full rounded-xl object-cover',
                                        i === 0 ? 'h-[330px] md:col-span-2 md:row-span-2' : 'h-[150px] md:row-span-1',
                                    )}
                                />
                            ))}
                        </section>
                        {/* <section className="flex flex-wrap items-center gap-3 md:gap-5"> */}
                        <section className="flex flex-wrap items-center gap-3 md:gap-5">
                            <ChipListComponent id="travel-chip">
                                <ChipsDirective>
                                    {pillItems.map((pill, i) => (
                                        <ChipDirective
                                            key={i}
                                            text={getFirstWord(pill?.text)}
                                            cssClass={`${pill.bg} !text-base !font-medium !px-4`}
                                        />
                                    ))}
                                </ChipsDirective>
                            </ChipListComponent>

                            <ul className="flex items-center gap-1">
                                {Array(5)
                                    .fill('')
                                    .map((_, index) => (
                                        <li key={index}>
                                            <img src="/assets/icons/star.svg" alt="star" className="size-[18px]" />
                                        </li>
                                    ))}
                                <li className="ml-1">
                                    <ChipListComponent>
                                        <ChipsDirective>
                                            <ChipDirective text="4.9/5" cssClass="!bg-yellow-50 !text-red-700" />
                                        </ChipsDirective>
                                    </ChipListComponent>
                                </li>
                            </ul>
                        </section>
                        <section className="title">
                            <article>
                                <h3>
                                    {duration}-Day {country} {travelStyle} Trip
                                </h3>
                                <p>
                                    {budget}, {groupType} and {interests}
                                </p>
                            </article>

                            <h2>{estimatedPrice}</h2>
                        </section>
                        <p className="text-sm font-normal text-dark-400 md:text-lg">{description}</p>
                        <ul className="itinerary">
                            {itinerary?.map((dayPlan: DayPlan, index: number) => (
                                <li key={index}>
                                    <h3>
                                        Day {dayPlan?.day}: {dayPlan?.location}
                                    </h3>
                                    <ul>
                                        {dayPlan?.activities?.map((activity, index: number) => (
                                            <li key={index}>
                                                <span className="p-18-semibold flex-shrink-0">{activity?.time}</span>
                                                <p className="flex-grow">{activity?.description}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                        {visitTimeAndWeatherInfo.map((section) => (
                            <section key={section.title} className="visit">
                                <div>
                                    <h3>{section.title}</h3>
                                    <ul>
                                        {section.items?.map((item) => (
                                            <li key={item}>
                                                <p className="flex-grow">{item}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>
                        ))}
                        <DeleteTrip tripId={initialTrip?.id} />
                    </section>
                    <section className="flex flex-col gap-6">
                        <h2 className="p-24-semibold text-dark-100">Popular Trips</h2>
                        <div className="trip-grid-col">
                            {finalPopularTrips.map((trip) => (
                                <TripCard
                                    id={trip.id}
                                    key={trip.id}
                                    name={trip.name}
                                    location={trip.location['city'] ?? ''}
                                    imageUrl={trip.imageUrls[0]}
                                    tags={[trip.interests, trip.travelStyle]}
                                    price={trip.estimatedPrice}
                                    active={trip.active}
                                    featured={trip.featured}
                                />
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </AppLayout>
    );
}
