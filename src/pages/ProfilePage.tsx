import { useAuth } from '@/contexts/AuthContext';
import { usePerformances } from '@/contexts/PerformanceContext';
import { useProfile } from '@/hooks/useProfile';
import { useStandards } from '@/hooks/useStandards';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import ProfileStats from '@/components/profile/ProfileStats';
import ProfileTabs from '@/components/profile/ProfileTabs';
import { Loader2 } from 'lucide-react';

const ProfilePage = () => {
  const { user } = useAuth();
  const { performances } = usePerformances();
  const { profileData, setProfileData, saveProfile, isLoading } = useProfile();
  const { standards } = useStandards();

  // Count only this user's performances
  const myPerformances = performances.filter(
    p => p.athleteId === user?.id || p.athleteId === 'current-user'
  );
  const uniqueEvents = new Set(myPerformances.map(p => p.event)).size;

  // Applicable standards based on profile age/gender
  const applicableStandards = standards.filter(s =>
    (s.gender === profileData.gender || s.gender === 'all') &&
    (
      (s.ageGroup === 'U14' && profileData.age <= 14) ||
      (s.ageGroup === 'U16' && profileData.age <= 16) ||
      (s.ageGroup === 'U18' && profileData.age <= 18) ||
      (s.ageGroup === 'U20' && profileData.age <= 20) ||
      (s.ageGroup === 'senior' && profileData.age > 20)
    )
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-card border rounded-xl p-6 shadow-sm">
            <ProfileAvatar
              profileData={profileData}
              setProfileData={setProfileData}
              userEmail={user?.email}
              userRole={user?.role}
              onSave={saveProfile}
            />
          </div>
          <ProfileStats
            performancesCount={myPerformances.length}
            eventsCount={uniqueEvents}
            standardsCount={applicableStandards.length}
          />
        </div>

        <div className="md:col-span-2">
          <ProfileTabs
            profileData={profileData}
            setProfileData={setProfileData}
            userEmail={user?.email}
            userRole={user?.role}
            onSave={saveProfile}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
