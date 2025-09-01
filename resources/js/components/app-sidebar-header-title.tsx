import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeaderTitle({ breadcrumbs = [],title="" }: { breadcrumbs?: BreadcrumbItemType[], title?: string }) {
    return (
        <header className="flex flex-col  h-28 shrink-0 items-start justify-center border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-28 md:px-4">
            <div className="flex  items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>
            <div >
                <h1 className='text-dark-100 text-2xl md:text-3xl font-bold'>{title}</h1>
                <p className='text-sm text-gray-500 font-light'>Track activity and popular destinations in real time</p>
            </div>
        </header>
    );
}
