import { Performance } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { format } from 'date-fns';
import { Trophy, Calendar } from 'lucide-react';

interface PerformanceCardProps {
  performance: Performance;
  isPersonalBest?: boolean;
}

const PerformanceCard = ({ performance, isPersonalBest = false }: PerformanceCardProps) => {
  const date = new Date(performance.date);

  return (
    <Card className={`transition-all hover:shadow-md ${isPersonalBest ? 'ring-2 ring-primary/20 border-primary/30' : ''}`}>
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-semibold text-base">{performance.event}</h3>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
              <Calendar className="h-3 w-3" />
              {format(date, 'MMM d, yyyy')}
            </div>
          </div>
          {isPersonalBest && (
            <div className="flex items-center gap-1 bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded-md">
              <Trophy className="h-3 w-3" />
              PB
            </div>
          )}
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-bold tabular-nums">{performance.value}</span>
          <span className="text-sm text-muted-foreground">{performance.unit}</span>
        </div>
        {performance.notes && (
          <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{performance.notes}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default PerformanceCard;
