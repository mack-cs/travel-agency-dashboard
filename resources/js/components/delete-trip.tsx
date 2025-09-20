import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {  router } from '@inertiajs/react';
import { toast } from 'sonner';

export default function DeleteTrip({ tripId }:{tripId?: number|null;}) {
  const handleDelete = () => {
    router.delete(`/trips/${tripId}`, {
      onSuccess: () => {
        toast.success('Trip deleted successfully');
      },
      onError: (errors) => {
        if (errors.error) {
          toast.error(errors.error);
        } else {
          toast.error('Error deleting trip');
        }
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-lg border border-red-100 bg-red-50 p-4 dark:border-red-200/10 dark:bg-red-700/10">
        <div className="relative space-y-0.5 text-red-600 dark:text-red-100">
          <p className="font-medium">Warning</p>
          <p className="text-sm">Please proceed with caution, this cannot be undone.</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive">Delete Trip</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Are you sure you want to delete this trip?</DialogTitle>
            <DialogDescription>
              Once deleted, all trip data will be permanently removed.
            </DialogDescription>

            <DialogFooter className="gap-2">
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button variant="destructive" onClick={handleDelete}>
                Delete Trip
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
