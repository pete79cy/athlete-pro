import { ComparisonResult } from '@/types';
import QualificationCard from '@/components/cards/QualificationCard';
import { Target } from 'lucide-react';

interface StandardsOverviewProps {
  comparisonResults: ComparisonResult[];
}

const StandardsOverview = ({ comparisonResults }: StandardsOverviewProps) => {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Qualification Standards Status</h2>
        <p className="text-xs text-muted-foreground">How your performances compare to qualification standards</p>
      </div>

      {comparisonResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {comparisonResults.map((result) => (
            <QualificationCard key={result.event} result={result} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed rounded-xl">
          <Target className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No performance data to compare against standards.</p>
        </div>
      )}
    </div>
  );
};

export default StandardsOverview;
