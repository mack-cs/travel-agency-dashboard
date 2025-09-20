import Featured from '@/front-sections/featured';
import Handpicked from '@/front-sections/handpicked';
import Header from '@/front-sections/header';
import Hero from '@/front-sections/hero';
import { PaginatedData, TripType, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';

export default function Home({featured, handpicked}:{active?:PaginatedData<TripType>, handpicked?:PaginatedData<TripType>}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Home">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <Header />
            <Hero />
            <Featured featured={featured} />
            <Handpicked handpicked={handpicked}/>
        </>
    );
}
