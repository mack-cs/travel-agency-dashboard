import StatsCard from '@/components/StatsCard';
import TripCard from '@/components/TripCard';
import { allUsers, tripXAxis, tripYAxis, userXAxis, userYAxis } from '@/constants';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { ResourceCollection, SharedData, TripType, UsersItineraryCount, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import {
    Category,
    ChartComponent,
    ColumnsDirective,
    ColumnSeries,
    DataLabel,
    Inject,
    SeriesCollectionDirective,
    SeriesDirective,
    SplineAreaSeries,
    Tooltip,
} from '@syncfusion/ej2-react-charts';
import { ColumnDirective, GridComponent } from '@syncfusion/ej2-react-grids';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ trips, users, stats, userGrowth, tripsGrowth, tripsByStyle }: { trips?: ResourceCollection<TripType> }) {
    const { auth } = usePage<SharedData>().props;
    console.log(stats);
    const allTrips = trips?.data?.map(({ id, tripDetail, imageUrls,active, featured }) => ({
        id: id,
        ...tripDetail,
        imageUrls: imageUrls,
        active,
        featured
    }));
    const mappedUsers: UsersItineraryCount[] = users?.data?.map((user) => ({
        imageUrl: user.imageUrl,
        name: user.name,
        count: user.tripsCount,
    }));
    const tripsList = allTrips?.map((trip) => ({
        imageUrl: trip.imageUrls[0],
        name: trip.name,
        interest: trip.interests,
    }));
    const usersAndTrips = [
        {
            title: 'Latest user signups',
            dataSource: mappedUsers,
            field: 'count',
            headerText: 'Trips created',
        },
        {
            title: 'Trips based on interests',
            dataSource: tripsList,
            field: 'interest',
            headerText: 'Interests',
        },
    ];

    return (
        <AppLayout
            breadcrumbs={breadcrumbs}
            title={`Welcome ${auth.user.name.split(' ')[0]} 👋`}
            description="Track activity and popular destinations in real time"
        >
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section className="flex flex-col gap-6">
                    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
                        <StatsCard
                            headerTitle="Total Users"
                            total={stats.totalUsers}
                            currentMonthCount={stats.usersJoined.currentMonth}
                            lastMonthCount={stats.usersJoined.lastMonth}
                        />
                        <StatsCard
                            headerTitle="Total Trips"
                            total={stats.totalTrips}
                            currentMonthCount={stats.tripsCreated.currentMonth}
                            lastMonthCount={stats.tripsCreated.lastMonth}
                        />
                        <StatsCard
                            headerTitle="Active Users"
                            total={stats.userRole.total}
                            currentMonthCount={stats.userRole.currentMonth}
                            lastMonthCount={stats.userRole.lastMonth}
                        />
                    </div>
                </section>
                <div className="container">
                    <h1 className="mb-5 text-xl font-semibold text-dark-100">Created Trips</h1>
                    <div className="trip-grid">
                        {allTrips?.map((trip) => (
                            <TripCard
                                key={trip?.id}
                                id={trip?.id.toString()}
                                name={trip?.name}
                                imageUrl={trip?.imageUrls[0]}
                                location={trip?.itinerary?.[0]?.location ?? ''}
                                tags={[trip?.interests, trip?.travelStyle]}
                                price={trip?.estimatedPrice}
                                active={trip.active}
                                featured={trip.featured}
                            />
                        ))}
                    </div>
                </div>
                <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <ChartComponent id="chart-1" primaryXAxis={userXAxis} primaryYAxis={userYAxis} title="User Growth" tooltip={{ enable: true }}>
                        <Inject services={[ColumnSeries, SplineAreaSeries, Category, DataLabel, Tooltip]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective
                                dataSource={userGrowth}
                                xName="day"
                                yName="count"
                                type="Column"
                                name="Column"
                                columnWidth={0.3}
                                cornerRadius={{ topLeft: 10, topRight: 10 }}
                            ></SeriesDirective>
                            <SeriesDirective
                                dataSource={userGrowth}
                                xName="day"
                                yName="count"
                                type="SplineArea"
                                name="Wave"
                                fill="rgba(71,132, 238, 0.3)"
                                columnWidth={0.3}
                                cornerRadius={{ topLeft: 10, topRight: 10 }}
                                border={{ width: 2, color: '#4784ee' }}
                            ></SeriesDirective>
                        </SeriesCollectionDirective>
                    </ChartComponent>
                    <ChartComponent id="chart-2" primaryXAxis={tripXAxis} primaryYAxis={tripYAxis} title="Trip Trends" tooltip={{ enable: true }}>
                        <Inject services={[ColumnSeries, SplineAreaSeries, Category, DataLabel, Tooltip]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective
                                dataSource={tripsByStyle}
                                xName="travelStyle"
                                yName="count"
                                type="Column"
                                name="day"
                                columnWidth={0.3}
                                cornerRadius={{ topLeft: 10, topRight: 10 }}
                            ></SeriesDirective>
                        </SeriesCollectionDirective>
                    </ChartComponent>
                </section>

                <section className="user-trip wrapper">
                    {usersAndTrips.map(({ title, dataSource, field, headerText }, i) => (
                        <div key={i} className="flex flex-col gap-5">
                            <h3 className="p-20-semibold text-dark-100">{title}</h3>
                            <GridComponent dataSource={dataSource} gridLines="None">
                                <ColumnsDirective>
                                    <ColumnDirective
                                        field="name"
                                        headerText="Name"
                                        width="200"
                                        textAlign="Left"
                                        template={(props: UserData) => (
                                            <div className="flex items-center gap-1.5 px-4">
                                                <img
                                                    src={props.imageUrl}
                                                    alt="user"
                                                    className="aspect-square size-8 rounded-full"
                                                    referrerPolicy="no-referrer"
                                                />
                                                <span>{props.name}</span>
                                            </div>
                                        )}
                                    />
                                    <ColumnDirective
                                    field={field}
                                    headerText={headerText}
                                    width={150}
                                    textAlign='Left'
                                    />
                                </ColumnsDirective>
                            </GridComponent>
                        </div>
                    ))}
                </section>
            </div>
        </AppLayout>
    );
}
