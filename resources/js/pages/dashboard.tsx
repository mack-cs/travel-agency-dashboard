import ErrorButton from '@/components/ErrorButton';
import StatsCard from '@/components/StatsCard';
import TripCard from '@/components/TripCard';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { dashboardStats, user, allTrips } from '@/constants';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];




const  {totalUsers, usersJoined, totalTrips, tripsCreated, userRole} = dashboardStats;
export default function Dashboard() {
    const { auth } = usePage<SharedData>().props;


    return (
        <AppLayout breadcrumbs={breadcrumbs} title={`Welcome ${auth.user.name.split(' ')[0]} 👋`} description='Track activity and popular destinations in real time'>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section className="flex flex-col gap-6">
                    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
                        <StatsCard
                        headerTitle="Total Users"
                        total={totalUsers}
                        currentMonthCount={usersJoined.currentMonth}
                        lastMonthCount={usersJoined.lastMonth}
                        />
                        <StatsCard
                        headerTitle="Total Trips"
                        total={totalTrips}
                        currentMonthCount={tripsCreated.currentMonth}
                        lastMonthCount={tripsCreated.lastMonth}
                        />
                        <StatsCard
                        headerTitle="Active Users"
                        total={userRole.total}
                        currentMonthCount={userRole.currentMonth}
                        lastMonthCount={userRole.lastMonth}
                        />
                    </div>
                </section>
                <div className="container">
                    <h1 className="text-xl font-semibold text-dark-100 mb-5">Created Trips</h1>
                    <div className="trip-grid">
                        {allTrips.slice(0,  4).map(({id, name, imageUrls, itinerary, tags, estimatedPrice}) => (
                            <TripCard key={id} id={id.toString()} name={name} imageUrl={imageUrls[0]} location={itinerary?.[0]?.location ?? ''} tags={tags} price={estimatedPrice}/>
                        ))}
                    </div>
                </div>
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    {/* <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div> */}
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </AppLayout>
    );
}
