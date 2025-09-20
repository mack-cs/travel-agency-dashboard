import TripCard from '@/components/TripCard';
import AppLayout from '@/layouts/app-layout';
import { trips } from '@/routes';
import { PaginatedData, Trip, type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { PagerComponent } from '@syncfusion/ej2-react-grids';
import { useEffect } from 'react';
import { toast } from 'sonner';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Trips',
        href: trips().url,
    },
];


export default function Trips({trips,flash}:{trips?: PaginatedData<Trip>}) {
     useEffect(() => {
    if (flash?.success) toast.success(flash.success);
    if (flash?.error) toast.error(flash.error);
  }, [flash]);

    const allTrips = trips?.data?.map(({id, tripDetail, imageUrls, paymentLink,active,featured}) => ({
        id:id,
        ...tripDetail,
        imageUrls: imageUrls,
        paymentLink: paymentLink,
        active,
        featured

    }))

    // console.log(trips)
    return (
        <AppLayout
            breadcrumbs={breadcrumbs}
            title="Trips"
            description="View and edit AI Generated travel plans"
            ctaText="Create a trip"
            ctaUrl="/trips/create"
        >
            <Head title="Trips" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl  border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                   <section>
                    <h1 className='p-24-semibold text-dark-100 mb-4'>Manage Created Trips</h1>
                    <div className="trip-grid mb-4">
                         {
                                    allTrips?.map(({id, name, imageUrls, itinerary, interests, travelStyle, estimatedPrice, active, featured}) => (
                                        <TripCard
                                            id={id}
                                            key={id}
                                            name={name}
                                            location={itinerary?.[0].location ?? ''}
                                            imageUrl={imageUrls[0]}
                                            tags={[interests,travelStyle]}
                                            price={estimatedPrice}
                                            active={active}
                                            featured={featured}
                                        />
                                    ))
                                }
                    </div>

                    <PagerComponent
                        totalRecordsCount={trips?.meta?.total ?? 0}
                        pageSize={8}
                        currentPage={trips?.meta?.current_page?? 1}
                        click={(args) =>{
                            const link =trips?.meta?.links.find(l => l.page === args.currentPage );
                            if(link?.url) {
                                router.visit(link.url);
                            }
                        }
                        }
                        cssClass='!mb-4'
                    />
                   </section>
                </div>
            </div>
        </AppLayout>
    );
}
