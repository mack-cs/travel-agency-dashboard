import HandpickedCard from '@/components/public/handpicked-card';
import SectionHead from '@/components/public/section-head';
import { Element } from 'react-scroll';

function Handpicked({ handpicked }) {
    console.log('Handpicked: => ', handpicked);
    return (
        <Element name="handpicked">
            <section className="mx-auto max-w-7xl px-2 py-16 sm:px-6 sm:py-6 lg:px-8 lg:py-0">
                <SectionHead title="Handpicked Trips" description="Browse well-planned trips designed for different travel styles and interests" />
                <div className="mt-7 grid grid-cols-1 gap-6.5 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-4">
                    {handpicked.data.map((trip) => (
                        <HandpickedCard
                            thumbnail={trip.imageUrls[0]}
                            name={trip.tripDetail.name}
                            tags={[trip.tripDetail.interests, trip.tripDetail.travelStyle]}
                            price={trip.tripDetail.estimatedPrice}
                            location={trip.tripDetail.itinerary?.[0].location ?? ''}
                        />
                    ))}
                </div>
            </section>
        </Element>
    );
}

export default Handpicked;
