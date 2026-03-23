import { Link } from 'react-router-dom';
import { ComparisonResult } from '@/types';
import { Button } from '@/components/ui/button';
import QualificationCard from '@/components/cards/QualificationCard';
import { Target, ArrowRight } from 'lucide-react';

interface QualificationSummaryProps {
  comparisonResults: ComparisonResult[];
}

const QualificationSummary = ({ comparisonResults }: QualificationSummaryProps) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Qualification Status</h2>
          <p className="text-xs text-muted-foreground">How your performances compare to standards</p>
        </div>
        {comparisonResults.length > 0 && (
          <Link to="/standards">
            <Button variant="outline" size="sm" className="gap-2">
              View All
              <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        )}
      </div>

      {comparisonResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {comparisonResults.slice(0, 3).map((result) => (
            <QualificationCard key={result.event} result={result} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed rounded-xl">
          <Target className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No performance data to compare.</p>
        </div>
      )}
    </div>
  );
};

export default QualificationSummary;
