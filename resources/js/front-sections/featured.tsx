import { Element } from 'react-scroll';
import FeatureCard from '../components/public/feature-card';
import SectionHead from '@/components/public/section-head';
import { PaginatedData, TripType, TripTypeHome } from '@/types';

const featuredSide = [
    {
        title: 'South Africa Tour',
        rating: 4.8,
        activities: 901,
        thumbnail: '/assets/images/sample1.jpg',
        userImage: '/assets/images/james.webp',
    },
    {
        title: 'China Tour',
        rating: 4.8,
        activities: 1,
        thumbnail: '/assets/images/sample2.jpg',
        userImage: '/assets/images/james.webp',
    },
    {
        title: 'Bahamas Tour',
        rating: 2.8,
        activities: 3,
        thumbnail: '/assets/images/sample3.jpg',
        userImage: '/assets/images/james.webp',
    },
];
// If each day looks like this:
type Day = {
  activities: string[];
};

export default function Featured({featured}:{featured?:PaginatedData<TripTypeHome>}) {
    const featuredWithActivities = featured?.data?.map((trip) => (
        {
            ...trip,
            activities: trip.tripDetail.itinerary.reduce((count, day) => (count + day.activities.length),0)
        }
    ))
    // trip?.tripDetail?.itinerary.reduce((count: number, day: Day) =>count + day.activities.length, 0) ?? 0
    const data = featured?.data
    data?.forEach(trip => {
        console.log(trip.tripDetail.itinerary)
    })
    // console.log(data.tripDetail)

    return (
        <Element name="featured">
            <section className="mx-auto max-w-7xl px-2 py-16 sm:px-6 sm:py-10 lg:px-8 lg:py-22">
                <SectionHead title='Featured Travel Destinations' description='Check out some of the bets places you can visit around the word'/>
                <div className="grid grid-cols-1 mt-6 lg:grid-cols-3 gap-7.5 lg:mt-10">
                    <div className="lg:col-span-2 grid grid-cols-2 gap-7.5">
                        {featuredWithActivities?.slice(0,3).map((feat, index) => (
                            <FeatureCard
                            key={index}
                                title={feat.tripDetail.name}
                                rating={feat.rating}
                                activities={feat.activities}
                                thumbnail={feat?.imageUrls?.[0]?? '/assets/images/card-img-1.png'}
                                userImage={feat?.imageUrls?.[1]??'/assets/images/card-img-2.png'}
                                fullWidth={index === 0}
                            />
                        ))}
                    </div>
                    {/* <div className="lg:col-span-1 flex flex-col gap-7.5 lg:gap-5"> */}
                    <div className=" lg:col-span-1 grid grid-cols-2   gap-7.5 lg:gap-5">
                        {featuredWithActivities?.slice(3,6).map((feat,index) => (
                            <FeatureCard
                               key={index}
                                title={feat.tripDetail.name}
                                rating={feat.rating}
                                activities={feat.activities}
                                thumbnail={feat?.imageUrls?.[0]?? '/assets/images/card-img-1.png'}
                                userImage={feat?.imageUrls?.[1]??'/assets/images/card-img-2.png'}
                                small={true}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </Element>
    );
}
