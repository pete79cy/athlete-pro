import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockQualificationStandards, mockAthletes, compareWithStandards } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { usePerformances } from '@/contexts/PerformanceContext';
import { Badge } from '@/components/ui/badge';
import QualificationCard from '@/components/cards/QualificationCard';
import { Check, X, Search, Target } from 'lucide-react';

const StandardsPage = () => {
  const { user } = useAuth();
  const { performances } = usePerformances();
  const [searchTerm, setSearchTerm] = useState('');
  const [ageGroupFilter, setAgeGroupFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [selectedAthlete, setSelectedAthlete] = useState(mockAthletes[0].id);
  const [mode, setMode] = useState<'compare' | 'browse'>('compare');

  const filteredStandards = useMemo(() => {
    let result = [...mockQualificationStandards];
    if (ageGroupFilter !== 'all') result = result.filter(s => s.ageGroup === ageGroupFilter);
    if (genderFilter !== 'all') result = result.filter(s => s.gender === genderFilter || s.gender === 'all');
    if (levelFilter !== 'all') result = result.filter(s => s.level === levelFilter);
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(s => s.event.toLowerCase().includes(term));
    }
    result.sort((a, b) => a.event.localeCompare(b.event));
    return result;
  }, [ageGroupFilter, genderFilter, levelFilter, searchTerm]);

  const comparisonResults = useMemo(
    () => compareWithStandards(selectedAthlete, performances),
    [selectedAthlete, performances]
  );

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Qualification Standards</h1>
        <p className="text-muted-foreground text-sm">View standards and compare your performance</p>
      </header>

      <div className="flex gap-2 mb-6">
        <Button
          variant={mode === 'compare' ? 'default' : 'outline'}
          onClick={() => setMode('compare')}
          className="flex-1 gap-2"
          size="sm"
        >
          <Target className="h-4 w-4" />
          Compare
        </Button>
        <Button
          variant={mode === 'browse' ? 'default' : 'outline'}
          onClick={() => setMode('browse')}
          className="flex-1 gap-2"
          size="sm"
        >
          <Search className="h-4 w-4" />
          Browse
        </Button>
      </div>

      {mode === 'compare' && (
        <>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1.5">Select Athlete</label>
            <Select value={selectedAthlete} onValueChange={setSelectedAthlete}>
              <SelectTrigger className="w-full md:w-[300px]">
                <SelectValue placeholder="Select athlete" />
              </SelectTrigger>
              <SelectContent>
                {mockAthletes.map(athlete => (
                  <SelectItem key={athlete.id} value={athlete.id}>{athlete.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {comparisonResults.length > 0 ? (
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
          )}
        </>
      )}

      {mode === 'browse' && (
        <>
          <div className="mb-6 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={ageGroupFilter} onValueChange={setAgeGroupFilter}>
              <SelectTrigger className="w-full md:w-[160px]">
                <SelectValue placeholder="Age Group" />
              </SelectTrigger>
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
              <SelectTrigger className="w-full md:w-[140px]">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-full md:w-[160px]">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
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
              {filteredStandards.map((standard) => {
                const comparison = comparisonResults.find(r =>
                  r.event === standard.event && r.qualificationStandard.id === standard.id
                );

                return (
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
                        {comparison && (
                          <div className="text-right">
                            {comparison.qualified ? (
                              <div className="flex items-center gap-1 text-emerald-600 text-xs font-medium">
                                <Check className="h-3.5 w-3.5" />
                                Qualified
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-red-500 text-xs font-medium">
                                <X className="h-3.5 w-3.5" />
                                Not Yet
                              </div>
                            )}
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Best: {comparison.bestPerformance.value} {standard.unit}
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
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
    </div>
  );
};

export default StandardsPage;
