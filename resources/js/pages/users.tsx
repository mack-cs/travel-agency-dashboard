import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Switch } from '@/components/ui/switch';
import AppLayout from '@/layouts/app-layout';
import { cn, formatDate } from '@/lib/utils';
import { users } from '@/routes';
import { UserData, type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import {ColumnsDirective, ColumnDirective,GridComponent} from '@syncfusion/ej2-react-grids';
import { toast } from 'sonner';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Users',
        href: users().url,
    },
];

export default function Users({allUsers}) {
    const {auth} = usePage().props;
    const isCurrentUserAdmin = auth?.user?.status === 'admin';
    const currentUser = auth?.user;

    return (
        <AppLayout breadcrumbs={breadcrumbs} title='Manage Users' description="Filter, sort, and access detailed user profiles">
            <Head title="Users" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <GridComponent dataSource={allUsers?.data} gridLines='None'>
                    <ColumnsDirective>
                        <ColumnDirective field="name" headerText="Name" width="200" textAlign='Left' template={(props: UserData) => (
                            <div className='flex items-center gap-1.5 px-4'>
                                <img src={props.imageUrl} alt="user" className='rounded-full size-8 aspect-square' referrerPolicy='no-referrer' />
                                <span>{props.name}</span>
                            </div>
                        )}/>
                        <ColumnDirective field='email' headerText='Email Address' width="200" textAlign='Left'/>
                        <ColumnDirective field='joinedAt' headerText='Date Joined' width="120" textAlign='Left' template={({joinedAt}:{joinedAt: string}) => formatDate(joinedAt)}/>
                        <ColumnDirective field='Status' headerText='Type' width="100" textAlign='Left' template={({status}: UserData) => (
                            <article className={cn('status-column',status === 'user'? 'bg-success-50':'bg-light-300')}>
                                <div className={cn('size-1.5 rounded-full', status === 'user'? 'bg-success-500':'bg-gray-500')}/>
                                <h3 className={cn('font-inter text-xs font-medium', status === 'user'? 'text-success-700':'text-gray-500')}>{status}</h3>
                            </article>
                        )}/>
                          <ColumnDirective field='Change Type' headerText='Change Type' width="110" textAlign='Left' template={({status, id, name}: UserData) => (
                            <Switch checked={status == 'admin'} disabled={!isCurrentUserAdmin || Number(currentUser.id) === Number(id)} onCheckedChange={(value) => {
                                if (!isCurrentUserAdmin) return;
                                router.patch(`/users/${id}`, {status: value ? 'admin':'user'}, {
                                    preserveScroll: true,
                                    onError: (errors) => {
                                        toast.error(errors.error)
                                    },
                                    onSuccess:(page) => {
                                        toast.success('Status updated successfully');
                                    }
                                })
                            }}/>
                        )}/>
                    </ColumnsDirective>

                </GridComponent>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </AppLayout>
    );
}
