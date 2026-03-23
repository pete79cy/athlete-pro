import { Card, CardContent } from '@/components/ui/card';
import { Timer, BarChart3, Target } from 'lucide-react';

interface ProfileStatsProps {
  performancesCount: number;
  eventsCount: number;
  standardsCount: number;
}

const ProfileStats = ({ performancesCount, eventsCount, standardsCount }: ProfileStatsProps) => {
  const stats = [
    { label: 'Performances', value: performancesCount, icon: Timer },
    { label: 'Events', value: eventsCount, icon: BarChart3 },
    { label: 'Standards', value: standardsCount, icon: Target },
  ];

  return (
    <Card>
      <CardContent className="p-5">
        <h3 className="text-sm font-semibold mb-3">Stats Summary</h3>
        <div className="space-y-3">
          {stats.map(stat => (
            <div key={stat.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <stat.icon className="h-4 w-4" />
                {stat.label}
              </div>
              <span className="font-semibold">{stat.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileStats;
