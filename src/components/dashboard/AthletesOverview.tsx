import { Athlete } from '@/types';
import AthleteCard from '@/components/cards/AthleteCard';
import { Users } from 'lucide-react';

interface AthletesOverviewProps {
  athletes: Athlete[];
}

const AthletesOverview = ({ athletes }: AthletesOverviewProps) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Your Athletes</h2>
          <p className="text-xs text-muted-foreground">Manage and track athlete performances</p>
        </div>
      </div>

      {athletes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {athletes.map(athlete => (
            <AthleteCard key={athlete.id} athlete={athlete} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed rounded-xl">
          <Users className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No athletes found.</p>
        </div>
      )}
    </div>
  );
};

export default AthletesOverview;
