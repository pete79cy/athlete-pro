import { useState } from 'react';
import { Performance } from '@/types';
import { Button } from '@/components/ui/button';
import PerformanceCard from '@/components/cards/PerformanceCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import PerformanceForm from '@/components/forms/PerformanceForm';
import { toast } from 'sonner';
import { Plus, Timer } from 'lucide-react';

interface RecentPerformancesProps {
  performances: Performance[];
}

const RecentPerformances = ({ performances }: RecentPerformancesProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const recentPerformances = [...performances]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Recent Performances</h2>
          <p className="text-xs text-muted-foreground">Your latest recorded results</p>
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

      {recentPerformances.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentPerformances.map(p => (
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

export default RecentPerformances;
