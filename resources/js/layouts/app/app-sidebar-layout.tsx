import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { AppSidebarHeaderTitle } from '@/components/app-sidebar-header-title';
import { type BreadcrumbItem } from '@/types';
import { type PropsWithChildren } from 'react';

export default function AppSidebarLayout({
    children,
    title,
    description,
    ctaText,
    ctaUrl,
    breadcrumbs = [],
}: PropsWithChildren<{ breadcrumbs?: BreadcrumbItem[]; title?: string; description?: string; ctaText?: string; ctaUrl?: string }>) {
    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar" className="overflow-x-hidden">
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                <AppSidebarHeaderTitle title={title} description={description} ctaText={ctaText} ctaUrl={ctaUrl} />
                {children}
            </AppContent>
        </AppShell>
    );
}
