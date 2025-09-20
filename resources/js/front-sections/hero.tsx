import { Element } from 'react-scroll';
import { Button } from '../components/ui/button';

export default function Hero() {
    return (
        <Element name="home">
            <div className="bg-gray-900s relative isolate overflow-hidden py-24 sm:py-32 lg:h-[680px]">
                <img
                    alt=""
                    src="/assets/images/hero-img.svg"
                    className="hero-image pl-100px object-[ left top] absolute inset-0 -z-10 size-full object-cover"
                />
                <div className="hero-section absolute top-0 -z-10 h-[680px] w-full"></div>

                {/* <div
                    aria-hidden="true"
                    className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:-top-112 sm:ml-16 sm:translate-x-0"
                >
                    <div
                        style={{
                            clipPath:
                                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                        }}
                        className="aspect-1097/845 w-274.25 bg-linear-to-tr from-[#ff4694] to-[#776fff] opacity-20"
                    />
                </div> */}
                <div className="mx-auto max-w-7xl px-6 lg:mt-20 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-dark flex flex-col gap-2 text-5xl font-semibold tracking-tight sm:text-7xl">
                            <span>Plan Your </span>
                            <span>Trip with Ease</span>
                        </h2>
                        <p className="mt-8 text-lg font-medium text-pretty text-gray-900 sm:text-xl/8">
                            Customize your travel itinerary in minutes--pick your destination set your preferences, and explore with confidence.
                        </p>
                        <Button className="mt-8 px-10 py-7 text-lg font-medium text-pretty text-gray-200 sm:text-xl/8">Get Started</Button>
                    </div>
                </div>
            </div>
        </Element>
    );
}
