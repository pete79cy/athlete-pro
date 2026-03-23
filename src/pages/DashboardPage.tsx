import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { usePerformances } from '@/contexts/PerformanceContext';
import { mockAthletes, compareWithStandards } from '@/data/mockData';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import PerformanceStats from '@/components/dashboard/PerformanceStats';
import RecentPerformances from '@/components/dashboard/RecentPerformances';
import QualificationSummary from '@/components/dashboard/QualificationSummary';
import AthletesOverview from '@/components/dashboard/AthletesOverview';
import PerformanceHistory from '@/components/dashboard/PerformanceHistory';
import StandardsOverview from '@/components/dashboard/StandardsOverview';
import ManageParents from '@/components/dashboard/ManageParents';
import ParentDashboard from '@/components/dashboard/ParentDashboard';
import { LayoutDashboard, Timer, Target, Users, UserCheck } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const { performances } = usePerformances();

  const isCoachOrAdmin = user?.role === 'coach' || user?.role === 'admin';
  const isParent = user?.role === 'parent';

  // ── Parent: dedicated read-only child view ─────────────────────────────────
  if (isParent) {
    return (
      <div className="container mx-auto py-8 px-4 max-w-6xl">
        <DashboardHeader />
        <ParentDashboard />
      </div>
    );
  }

  // ── Athlete / Coach / Admin ────────────────────────────────────────────────
  const currentAthlete = mockAthletes[0];
  const athletePerformances = performances.filter(
    p => p.athleteId === currentAthlete.id || p.athleteId === 'current-user'
  );
  const comparisonResults = compareWithStandards(currentAthlete.id, performances);

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <DashboardHeader />

      <Tabs defaultValue={isCoachOrAdmin ? 'athletes' : 'overview'} className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          {!isCoachOrAdmin && (
            <TabsTrigger value="overview" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </TabsTrigger>
          )}
          {isCoachOrAdmin && (
            <TabsTrigger value="athletes" className="gap-2">
              <Users className="h-4 w-4" />
              Athletes
            </TabsTrigger>
          )}
          <TabsTrigger value="performances" className="gap-2">
            <Timer className="h-4 w-4" />
            Performances
          </TabsTrigger>
          <TabsTrigger value="standards" className="gap-2">
            <Target className="h-4 w-4" />
            Qualifications
          </TabsTrigger>
          {isCoachOrAdmin && (
            <TabsTrigger value="parents" className="gap-2">
              <UserCheck className="h-4 w-4" />
              Parents
            </TabsTrigger>
          )}
        </TabsList>

        {!isCoachOrAdmin && (
          <TabsContent value="overview" className="space-y-8">
            <PerformanceStats
              performances={athletePerformances}
              comparisonResults={comparisonResults}
            />
            <RecentPerformances performances={athletePerformances} />
            <QualificationSummary comparisonResults={comparisonResults} />
          </TabsContent>
        )}

        {isCoachOrAdmin && (
          <TabsContent value="athletes" className="space-y-6">
            <AthletesOverview athletes={mockAthletes} />
          </TabsContent>
        )}

        <TabsContent value="performances" className="space-y-6">
          <PerformanceHistory performances={athletePerformances} />
        </TabsContent>

        <TabsContent value="standards" className="space-y-6">
          <StandardsOverview comparisonResults={comparisonResults} />
        </TabsContent>

        {isCoachOrAdmin && (
          <TabsContent value="parents" className="space-y-6">
            <ManageParents />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default DashboardPage;
