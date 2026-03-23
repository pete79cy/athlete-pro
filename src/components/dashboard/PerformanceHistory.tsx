import { useState } from 'react';
import { Performance } from '@/types';
import PerformanceCard from '@/components/cards/PerformanceCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import PerformanceForm from '@/components/forms/PerformanceForm';
import { toast } from 'sonner';
import { Plus, Timer } from 'lucide-react';

interface PerformanceHistoryProps {
  performances: Performance[];
}

const PerformanceHistory = ({ performances }: PerformanceHistoryProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const sorted = [...performances].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Performance History</h2>
          <p className="text-xs text-muted-foreground">All your recorded performances</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Record
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Record New Performance</DialogTitle>
            </DialogHeader>
            <PerformanceForm
              onSuccess={() => { setIsOpen(false); toast.success("Performance recorded!"); }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {sorted.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map(p => (
            <PerformanceCard key={p.id} performance={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed rounded-xl">
          <Timer className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No performances recorded yet.</p>
        </div>
      )}
    </div>
  );
};

export default PerformanceHistory;
