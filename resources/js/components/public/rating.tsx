import { cn } from '@/lib/utils';

export default function Rating({ rating, small = false }: { rating: number; small?: boolean }) {
    if (!rating) return null;
    return (
        <span
            className={cn(
                `absolute  flex items-center justify-center rounded-[20px] bg-white px-4 py-1  font-bold text-red-100 shadow`,
                small ? 'text-base h-[20px] w-[49px] top-3.5 left-5' : 'text-lg top-7.5 left-7.5 h-[28px] w-[65px]',
            )}
        >
            {rating??0}
        </span>
    );
}
