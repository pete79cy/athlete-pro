import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { usePerformances } from '@/contexts/PerformanceContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PerformanceHistory from '@/components/dashboard/PerformanceHistory';
import PerformanceStats from '@/components/dashboard/PerformanceStats';
import RecentPerformances from '@/components/dashboard/RecentPerformances';
import { Users, Timer, LayoutDashboard, Loader2 } from 'lucide-react';

interface ChildProfile {
  id: string;
  name: string;
  sport: string;
  age: number | null;
  gender: string | null;
}

const ParentDashboard = () => {
  const { user } = useAuth();
  const { performances, isLoading: perfLoading } = usePerformances();
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [profilesLoading, setProfilesLoading] = useState(true);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.childIds?.length) {
      setProfilesLoading(false);
      return;
    }

    supabase
      .from('profiles')
      .select('id, name, sport, age, gender')
      .in('id', user.childIds)
      .then(({ data }) => {
        const profiles = (data ?? []) as ChildProfile[];
        setChildren(profiles);
        if (profiles.length > 0) setSelectedChildId(profiles[0].id);
        setProfilesLoading(false);
      });
  }, [user]);

  const isLoading = profilesLoading || perfLoading;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-24">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
      </div>
    );
  }

  if (!user?.childIds?.length || children.length === 0) {
    return (
      <div className="text-center py-20 border-2 border-dashed rounded-xl">
        <Users className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
        <h3 className="font-semibold text-lg mb-1">No athletes linked yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          Your account hasn't been linked to an athlete yet.
          Please contact your child's coach and ask them to link your account.
        </p>
      </div>
    );
  }

  const selectedChild = children.find(c => c.id === selectedChildId) ?? children[0];
  const childPerformances = performances.filter(p => p.athleteId === selectedChild.id);

  return (
    <div className="space-y-6">
      {/* Child selector (shown when parent has multiple children) */}
      {children.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {children.map(child => (
            <button
              key={child.id}
              onClick={() => setSelectedChildId(child.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                selectedChildId === child.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background hover:bg-muted border-border text-foreground'
              }`}
            >
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                  {child.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              {child.name}
            </button>
          ))}
        </div>
      )}

      {/* Child profile card */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                {selectedChild.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold truncate">{selectedChild.name}</h2>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {selectedChild.sport && (
                  <Badge variant="secondary" className="capitalize">{selectedChild.sport}</Badge>
                )}
                {selectedChild.age && (
                  <Badge variant="outline">Age {selectedChild.age}</Badge>
                )}
                {selectedChild.gender && (
                  <Badge variant="outline" className="capitalize">{selectedChild.gender}</Badge>
                )}
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-2xl font-bold">{childPerformances.length}</p>
              <p className="text-xs text-muted-foreground">performances</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="overview" className="gap-2">
            <LayoutDashboard className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="all" className="gap-2">
            <Timer className="h-4 w-4" />
            All Performances
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {childPerformances.length > 0 ? (
            <>
              <PerformanceStats performances={childPerformances} comparisonResults={[]} />
              <RecentPerformances performances={childPerformances} />
            </>
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-xl">
              <Timer className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No performances recorded yet.</p>
              <p className="text-xs text-muted-foreground mt-1">
                Ask the coach to record {selectedChild.name}'s performances.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="all">
          <PerformanceHistory performances={childPerformances} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ParentDashboard;
