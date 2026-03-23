import { Card, CardContent } from '@/components/ui/card';
import { Performance, ComparisonResult } from '@/types';
import { Timer, BarChart3, Trophy } from 'lucide-react';

interface PerformanceStatsProps {
  performances: Performance[];
  comparisonResults: ComparisonResult[];
}

const PerformanceStats = ({ performances, comparisonResults }: PerformanceStatsProps) => {
  const qualified = comparisonResults.filter(r => r.qualified).length;
  const total = comparisonResults.length;

  const stats = [
    {
      label: 'Total Performances',
      value: performances.length,
      icon: Timer,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Events Tracked',
      value: new Set(performances.map(p => p.event)).size,
      icon: BarChart3,
      color: 'text-violet-600 bg-violet-50',
    },
    {
      label: 'Standards Met',
      value: `${qualified}/${total}`,
      icon: Trophy,
      color: qualified === total && total > 0 ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl ${stat.color} flex items-center justify-center shrink-0`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PerformanceStats;
