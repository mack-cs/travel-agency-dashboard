import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export function AppSidebarHeaderTitle({ title, description, ctaText, ctaUrl}: { breadcrumbs?: BreadcrumbItemType[], title?: string, description?:string , ctaText?: string, ctaUrl?: string}) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-15 pt-3 mb-3 px-6 md:px-4">
            <div className='flex flex-col gap-1'>
                <h1 className='text-dark-100 text-2xl md:text-3xl font-bold'>{title}</h1>
                <p className='text-sm text-gray-500 font-light'>{description}</p>
            </div>
            {
                ctaText && ctaUrl && (
                    <Link href={ctaUrl}>
                        <Button className='p-16-semibold py-5 cursor-pointer' ><img src="/assets/icons/plus.svg" alt="plus"  />Create a trip</Button>
                        {/* <ButtonComponent type='button' className='button-class !h-11 !w-full md:w-[240px]'>
                            <img src="/assets/icons/plus.svg" alt="plus" className='size-5' />
                            <span className='p-16-semibold text-white'>{ctaText}</span>
                        </ButtonComponent> */}
                    </Link>
                )
            }
        </header>
    );
}
