import { Link } from '@inertiajs/react';
import Rating from './rating';
import { cn } from '@/lib/utils';

export default function FeatureCard({
    title,
    rating,
    activities,
    thumbnail,
    userImage,
    fullWidth=false,
    small=false
}: {
    title: string;
    rating: number;
    activities?: number;
    thumbnail?: string;
    userImage?: string;
    fullWidth?:boolean;
    small?:boolean
}) {


    return (
        // <div className={cn(fullWidth?'col-span-2':'col-span-2olg:col-span-1', small?'h-[10k0px]':'')}>
         <div className={cn(fullWidth?'col-span-2':(small?'col-span-2 sm:col-span-1 lg:col-span-2':'col-span-2 sm:col-span-1'), small?'col-span-2':'')}>
            <Link className="relative">
                <img src={thumbnail} className={cn(`rounded-[14px] object-cover w-full min-h-[310px] max-h-[310px]`,fullWidth?'lg:min-h-[310px] lg:max-h-[310px] ':(small?'lg:max-h-[230px] lg:min-h-[230px]':'lg:min-h-[390px]'))} alt={title} />
                <div className="absolute inset-0 rounded-[14px] bg-black/15"></div>
                <Rating rating={rating} small={small}/>
                <div className={cn("title absolute bottom-7 left-7.5 flex flex-col ",small?'gap-2':'gap-3.5')}>
                    <h3 className={cn(" text-white shadow text-2xl font-bold ", small? 'lg:font-semibold lg:text-lg':' lg:text-3xl ')}>{title}</h3>
                    <div className="activities flex gap-2.5">
                        <div className={cn("avatar size-7",small?'lg:size-4':'')}>
                            <img src={userImage} alt="" className={cn("rounded-full size-7",small?'lg:size-4':'')} />
                        </div>
                        <p className={cn(" text-white shadow font-normal",small? 'lg:text-xs':'lg:text-lg' )}>{activities} Activities</p>
                    </div>
                </div>
            </Link>
        </div>
    );
}
