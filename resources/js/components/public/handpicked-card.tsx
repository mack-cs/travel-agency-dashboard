import { cn, getFirstWord } from '@/lib/utils';
import { ChipDirective, ChipListComponent, ChipsDirective } from '@syncfusion/ej2-react-buttons';

export default function HandpickedCard({ name, tags, location, thumbnail, price }) {
    return (
        <div className="rounded-[20px] bg-white shadow cursor-pointer">
            <div className="card-top relative">
                <img src={thumbnail} alt={name} className="max-h-45 min-h-45 w-full rounded-t-[20px] object-cover" />
                <span className="absolute top-4 right-7.5 rounded-[20px] bg-white px-2.5 py-1 text-sm font-semibold shadow">{price}</span>
            </div>
            <div className="card-body px-4.5 py-4">
                <h4 className="pb-3 h-23m text-lg font-semibold line-clamp-2">{name}</h4>
                <p className="flex items-center gap-1">
                    <img src="/assets/icons/location-mark.svg" alt="Location" />
                    <span className="text-sm text-gray-100">{location}</span>
                </p>
                {/* <div className="flex gap-1">
                <HandpickedBadge/>
            </div> */}
                <div className="mt-5 h-12 pr-3.5 pb-2 ">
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
            </div>
        </div>
    );
}
