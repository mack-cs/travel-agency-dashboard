import { cn, getFirstWord } from '@/lib/utils';
import { Link, router, usePage } from '@inertiajs/react';
import { ChipDirective, ChipListComponent, ChipsDirective } from '@syncfusion/ej2-react-buttons';
import { Switch } from './ui/switch';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
function TripCard({ id, name, location, imageUrl, tags, price, featured, active }) {
    const [isFeatured, setIsFeatured] = useState(Boolean(featured));
    const [isActive, setIsActive] = useState(Boolean(active));
    const { url, component, props } = usePage();


    const toggleFeatured = (value: boolean) => {
        const previous = isFeatured;
        setIsFeatured(value);

        router.patch(`trips/${id}`, {featured: value},{
            preserveScroll: true,
            onError:(errors)=> {
                setIsFeatured(previous);
                const errorMessage = errors?.error || 'Failed to update';
                toast.error(errorMessage)
            },
            onSuccess: (page) =>{
                toast.success('Updated successfully')
            }
        })
    }
    const toggleActive = (value: boolean) => {
        const previous = isActive;
        setIsActive(value);

        router.patch(`trips/${id}`, {active: value},{
            preserveScroll: true,
            onError:(errors)=> {
                setIsActive(previous);
                const errorMessage = errors?.error || 'Failed to update';
                toast.error(errorMessage)
            },
            onSuccess: (page) =>{
                // toast.success('Updated successfully')
            }
        })
    }
    return (
        <div className="trip-card">
            <Link href={`/trips/${id}`}>
                <img src={imageUrl} alt={name} />
                <div className='h-40'>
                    <article>
                        <h2 className='line-clamp-2 '>{name}</h2>
                        <figure>
                            <img src="/assets/icons/location-mark.svg" alt="Location" className="size-4" />
                            <figcaption>{location}</figcaption>
                        </figure>
                    </article>
                    <div className="mt-5 h-12 pr-3.5 pb-2 pl-[18px]">
                        <ChipListComponent id="travel-chip">
                            <ChipsDirective>
                                {tags.map((tag: string, index: number) => (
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
                </div>
            </Link>
            <div className="py-3 flex max-h-15 min-h-15 justify-between border-t-2 px-5" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center gap-2">
                    <span>Active</span>
                    <Switch checked={isActive} onCheckedChange={toggleActive} />
                </div>
                <div className="flex items-center gap-2">
                    <span>Featured</span>
                    <Switch checked={isFeatured} onCheckedChange={toggleFeatured}/>
                </div>
            </div>
        </div>
    );
}

export default TripCard;
