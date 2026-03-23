import { ComparisonResult } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Check, X } from 'lucide-react';

interface QualificationCardProps {
  result: ComparisonResult;
}

const QualificationCard = ({ result }: QualificationCardProps) => {
  const calculateProgress = () => {
    const { bestPerformance, qualificationStandard } = result;
    const { threshold, higherIsBetter } = qualificationStandard;

    if (higherIsBetter) {
      return Math.min((bestPerformance.value / threshold) * 100, 100);
    } else {
      if (bestPerformance.value <= threshold) return 100;
      return Math.min((threshold / bestPerformance.value) * 100, 99);
    }
  };

  const progressPercentage = calculateProgress();

  return (
    <Card className="hover:shadow-md transition-all">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-semibold">{result.event}</h3>
          {result.qualified ? (
            <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 text-xs font-medium px-2 py-1 rounded-full">
              <Check className="h-3 w-3" />
              Qualified
            </div>
          ) : (
            <div className="flex items-center gap-1 text-red-600 bg-red-50 text-xs font-medium px-2 py-1 rounded-full">
              <X className="h-3 w-3" />
              Not Yet
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Your Best</p>
            <p className="font-semibold text-lg tabular-nums">
              {result.bestPerformance.value}<span className="text-xs text-muted-foreground ml-1">{result.bestPerformance.unit}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Standard</p>
            <p className="font-semibold text-lg tabular-nums">
              {result.qualificationStandard.threshold}<span className="text-xs text-muted-foreground ml-1">{result.qualificationStandard.unit}</span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span className="font-medium">{Math.round(progressPercentage)}%</span>
          </div>
          <Progress
            value={progressPercentage}
            className={result.qualified ? "bg-emerald-100" : "bg-gray-100"}
          />
        </div>

        <p className={`text-xs mt-3 font-medium ${result.qualified ? 'text-emerald-600' : 'text-red-500'}`}>
          {result.qualified
            ? (result.qualificationStandard.higherIsBetter
                ? `Exceeding by ${result.difference.toFixed(2)} ${result.qualificationStandard.unit}`
                : `Faster by ${result.difference.toFixed(2)} ${result.qualificationStandard.unit}`)
            : (result.qualificationStandard.higherIsBetter
                ? `Needs ${Math.abs(result.difference).toFixed(2)} ${result.qualificationStandard.unit} more`
                : `Improve by ${Math.abs(result.difference).toFixed(2)} ${result.qualificationStandard.unit}`)
          }
        </p>
      </CardContent>
    </Card>
  );
};

export default QualificationCard;
