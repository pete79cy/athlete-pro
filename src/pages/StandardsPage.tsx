import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { compareWithStandards } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { usePerformances } from '@/contexts/PerformanceContext';
import { useStandards } from '@/hooks/useStandards';
import { Badge } from '@/components/ui/badge';
import QualificationCard from '@/components/cards/QualificationCard';
import { Check, X, Search, Target, Loader2 } from 'lucide-react';

const StandardsPage = () => {
  const { user } = useAuth();
  const { performances } = usePerformances();
  const { standards, isLoading: standardsLoading } = useStandards();

  const [searchTerm, setSearchTerm] = useState('');
  const [ageGroupFilter, setAgeGroupFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [mode, setMode] = useState<'compare' | 'browse'>('compare');

  // For compare mode: use current logged-in user's performances
  const comparisonResults = useMemo(() => {
    if (!user) return [];
    // Build comparison using user's performances and DB standards
    const userPerformances = performances.filter(p => p.athleteId === user.id || p.athleteId === 'current-user');
    const events = [...new Set(userPerformances.map(p => p.event))];

    return events.flatMap(event => {
      const best = userPerformances
        .filter(p => p.event === event)
        .reduce<typeof userPerformances[0] | null>((b, c) => {
          if (!b) return c;
          return c.value < b.value ? c : b; // lower is better (swimming)
        }, null);
      if (!best) return [];

      const standard = standards.find(s =>
        s.event === event &&
        (s.gender === user.role ? false : true) && // gender handled below
        true
      );
      // simple: find first matching standard for this event
      const matchedStandard = standards.find(s => s.event === event);
      if (!matchedStandard || !best) return [];

      const qualified = matchedStandard.higherIsBetter
        ? best.value >= matchedStandard.threshold
        : best.value <= matchedStandard.threshold;

      const difference = matchedStandard.higherIsBetter
        ? best.value - matchedStandard.threshold
        : matchedStandard.threshold - best.value;

      return [{
        event,
        bestPerformance: best,
        qualificationStandard: matchedStandard,
        qualified,
        difference,
      }];
    });
  }, [user, performances, standards]);

  const filteredStandards = useMemo(() => {
    let result = [...standards];
    if (ageGroupFilter !== 'all') result = result.filter(s => s.ageGroup === ageGroupFilter);
    if (genderFilter !== 'all') result = result.filter(s => s.gender === genderFilter || s.gender === 'all');
    if (levelFilter !== 'all') result = result.filter(s => s.level === levelFilter);
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(s => s.event.toLowerCase().includes(term));
    }
    result.sort((a, b) => a.event.localeCompare(b.event));
    return result;
  }, [standards, ageGroupFilter, genderFilter, levelFilter, searchTerm]);

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Qualification Standards</h1>
        <p className="text-muted-foreground text-sm">View standards and compare your performance</p>
      </header>

      <div className="flex gap-2 mb-6">
        <Button variant={mode === 'compare' ? 'default' : 'outline'} onClick={() => setMode('compare')} className="flex-1 gap-2" size="sm">
          <Target className="h-4 w-4" /> Compare
        </Button>
        <Button variant={mode === 'browse' ? 'default' : 'outline'} onClick={() => setMode('browse')} className="flex-1 gap-2" size="sm">
          <Search className="h-4 w-4" /> Browse
        </Button>
      </div>

      {standardsLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {mode === 'compare' && (
            comparisonResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {comparisonResults.map((result) => (
                  <QualificationCard key={result.event} result={result} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 border-2 border-dashed rounded-xl">
                <Target className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground mb-1">No performances to compare</p>
                <p className="text-xs text-muted-foreground">Record performances to see qualification comparisons.</p>
              </div>
            )
          )}

          {mode === 'browse' && (
            <>
              <div className="mb-6 flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search events..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-9" />
                </div>
                <Select value={ageGroupFilter} onValueChange={setAgeGroupFilter}>
                  <SelectTrigger className="w-full md:w-[160px]"><SelectValue placeholder="Age Group" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ages</SelectItem>
                    <SelectItem value="U14">Under 14</SelectItem>
                    <SelectItem value="U16">Under 16</SelectItem>
                    <SelectItem value="U18">Under 18</SelectItem>
                    <SelectItem value="U20">Under 20</SelectItem>
                    <SelectItem value="senior">Senior</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={genderFilter} onValueChange={setGenderFilter}>
                  <SelectTrigger className="w-full md:w-[140px]"><SelectValue placeholder="Gender" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger className="w-full md:w-[160px]"><SelectValue placeholder="Level" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="regional">Regional</SelectItem>
                    <SelectItem value="national">National</SelectItem>
                    <SelectItem value="international">International</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {filteredStandards.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredStandards.map((standard) => (
                    <Card key={standard.id} className="hover:shadow-md transition-all">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-base">{standard.event}</CardTitle>
                          <div className="flex gap-1">
                            <Badge variant="secondary" className="text-xs capitalize">{standard.ageGroup}</Badge>
                            <Badge variant="secondary" className="text-xs capitalize">{standard.level}</Badge>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground capitalize">
                          {standard.gender === 'all' ? 'All Genders' : standard.gender}
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-xs text-muted-foreground">Threshold</p>
                            <p className="font-semibold text-lg tabular-nums">
                              {standard.threshold} <span className="text-xs text-muted-foreground">{standard.unit}</span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {standard.higherIsBetter ? 'Higher is better' : 'Lower is better'}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-xl">
                  <Target className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                  <p className="text-muted-foreground mb-1">No standards found</p>
                  <p className="text-xs text-muted-foreground">Try adjusting your search criteria.</p>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default StandardsPage;
