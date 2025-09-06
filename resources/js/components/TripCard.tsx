import { cn, getFirstWord } from '@/lib/utils';
import { Link, usePage } from '@inertiajs/react';
import { ChipDirective, ChipListComponent, ChipsDirective } from '@syncfusion/ej2-react-buttons';
function TripCard({ id, name, location, imageUrl, tags, price }) {
    const { url, component, props } = usePage();
    // console.log(props, '=>>>>>>');
    return (
        <Link href={`/trips/${id}`} className='trip-card'>
            <img src={imageUrl} alt={name} />
            <article>
                <h2>{name}</h2>
                <figure>
                    <img src="/assets/icons/location-mark.svg" alt="Location" className="size-4" />
                    <figcaption>{location}</figcaption>
                </figure>
            </article>
            <div className="mt-5 pr-3.5 pb-5 pl-[18px]">
                <ChipListComponent id="travel-chip">
                    <ChipsDirective>
                        {tags.map((tag, index) => (
                            <ChipDirective
                                key={index}
                                text={getFirstWord(tag)}
                                cssClass={cn(index === 1 ? '!text-ping-500 !bg-pink-50' : '!bg-success-50 !text-success-700')}
                            />
                        ))}
                    </ChipsDirective>
                </ChipListComponent>
            </div>
            <article className="tripCard-pill">{price}</article>
        </Link>
    );
}

export default TripCard;
