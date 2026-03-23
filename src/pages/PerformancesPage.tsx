import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockAthletes, getBestPerformance } from '@/data/mockData';
import PerformanceForm from '@/components/forms/PerformanceForm';
import PerformanceCard from '@/components/cards/PerformanceCard';
import { useAuth } from '@/contexts/AuthContext';
import { usePerformances } from '@/contexts/PerformanceContext';
import { toast } from 'sonner';
import { Plus, Search, Timer } from 'lucide-react';

const PerformancesPage = () => {
  const { user } = useAuth();
  const { performances } = usePerformances();
  const [isPerformanceDialogOpen, setIsPerformanceDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [eventFilter, setEventFilter] = useState<string>('all');
  const [selectedAthlete, setSelectedAthlete] = useState<string>('_all');

  const isCoachOrAdmin = user?.role === 'coach' || user?.role === 'admin';
  const isParent = user?.role === 'parent';
  // Parents see all their children's performances (already filtered by context/RLS)
  const currentAthleteId = isCoachOrAdmin
    ? (selectedAthlete === '_all' ? '' : selectedAthlete)
    : mockAthletes[0].id;

  const allEvents = useMemo(
    () => Array.from(new Set(performances.map(p => p.event))),
    [performances]
  );

  const filteredPerformances = useMemo(() => {
    let result = [...performances];

    if (isCoachOrAdmin && selectedAthlete !== '_all') {
      result = result.filter(p => p.athleteId === selectedAthlete);
    } else if (!isCoachOrAdmin && !isParent) {
      result = result.filter(p =>
        p.athleteId === currentAthleteId || p.athleteId === 'current-user'
      );
    }
    // For parents, the context already contains only their children's performances

    if (eventFilter !== 'all') {
      result = result.filter(p => p.event === eventFilter);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.event.toLowerCase().includes(term) ||
        p.notes?.toLowerCase().includes(term)
      );
    }

    result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return result;
  }, [performances, isCoachOrAdmin, selectedAthlete, currentAthleteId, eventFilter, searchTerm]);

  const personalBests = useMemo(() => {
    const bests: Record<string, string> = {};
    if (currentAthleteId) {
      allEvents.forEach(event => {
        const best = getBestPerformance(currentAthleteId, event, performances);
        if (best) bests[best.id] = event;
      });
    }
    return bests;
  }, [currentAthleteId, allEvents, performances]);

  const selectedAthleteObj = mockAthletes.find(a => a.id === selectedAthlete);

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <header className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">Performances</h1>
          <p className="text-muted-foreground text-sm">
            {isParent ? 'Your child\'s performance history (read-only)' : 'Track and review athletic performances'}
          </p>
        </div>

        {/* Parents cannot record performances */}
        {!isParent && (
          <Dialog open={isPerformanceDialogOpen} onOpenChange={setIsPerformanceDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Record Performance
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Record New Performance</DialogTitle>
              </DialogHeader>
              <PerformanceForm
                onSuccess={() => {
                  setIsPerformanceDialogOpen(false);
                  toast.success("Performance recorded!");
                }}
                athlete={selectedAthleteObj}
              />
            </DialogContent>
          </Dialog>
        )}
      </header>

      <div className="mb-6 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search performances..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={eventFilter} onValueChange={setEventFilter}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter by event" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            {allEvents.map(event => (
              <SelectItem key={event} value={event}>{event}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {isCoachOrAdmin && (
          <Select value={selectedAthlete} onValueChange={setSelectedAthlete}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Select athlete" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="_all">All Athletes</SelectItem>
              {mockAthletes.map(athlete => (
                <SelectItem key={athlete.id} value={athlete.id}>{athlete.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {filteredPerformances.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPerformances.map(performance => (
            <PerformanceCard
              key={performance.id}
              performance={performance}
              isPersonalBest={!!personalBests[performance.id]}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-xl">
          <Timer className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-muted-foreground mb-1">No performances found</p>
          <p className="text-xs text-muted-foreground mb-4">
            {isParent
              ? 'No performances have been recorded yet.'
              : 'Try adjusting your filters or record a new performance'}
          </p>
          {!isParent && (
            <Dialog open={isPerformanceDialogOpen} onOpenChange={setIsPerformanceDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Record Performance
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Record New Performance</DialogTitle>
                </DialogHeader>
                <PerformanceForm
                  onSuccess={() => {
                    setIsPerformanceDialogOpen(false);
                    toast.success("Performance recorded!");
                  }}
                  athlete={selectedAthleteObj}
                />
              </DialogContent>
            </Dialog>
          )}
        </div>
      )}
    </div>
  );
};

export default PerformancesPage;
