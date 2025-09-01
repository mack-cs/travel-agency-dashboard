import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeaderTitle } from '@/components/app-sidebar-header-title';
import { type BreadcrumbItem } from '@/types';
import { type PropsWithChildren } from 'react';

export default function AppSidebarLayout({ children,title, breadcrumbs = [] }: PropsWithChildren<{ breadcrumbs?: BreadcrumbItem[], title?: string }>) {
    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar" className="overflow-x-hidden">
                {/* <AppSidebarHeader breadcrumbs={breadcrumbs} /> */}
                <AppSidebarHeaderTitle  breadcrumbs={breadcrumbs} title={title}  />
                {children}
            </AppContent>
        </AppShell>
    );
}
