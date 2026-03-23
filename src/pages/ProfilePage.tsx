import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { usePerformances } from '@/contexts/PerformanceContext';
import { mockAthletes, mockQualificationStandards } from '@/data/mockData';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import ProfileStats from '@/components/profile/ProfileStats';
import ProfileTabs from '@/components/profile/ProfileTabs';

const ProfilePage = () => {
  const { user } = useAuth();
  const { performances } = usePerformances();
  const athlete = mockAthletes[0];

  const [profileData, setProfileData] = useState({
    name: athlete.name,
    age: athlete.age,
    gender: athlete.gender,
    sport: athlete.sport,
  });

  // Use context performances instead of mock
  const athletePerformances = performances.filter(p => p.athleteId === athlete.id || p.athleteId === 'current-user');
  const uniqueEvents = new Set(athletePerformances.map(p => p.event));

  const applicableStandards = mockQualificationStandards.filter(
    s => (s.gender === athlete.gender || s.gender === 'all') &&
        ((s.ageGroup === 'U14' && athlete.age <= 14) ||
         (s.ageGroup === 'U16' && athlete.age <= 16) ||
         (s.ageGroup === 'U18' && athlete.age <= 18) ||
         (s.ageGroup === 'U20' && athlete.age <= 20) ||
         (s.ageGroup === 'senior' && athlete.age > 20))
  );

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
            />
          </div>

          <ProfileStats
            performancesCount={athletePerformances.length}
            eventsCount={uniqueEvents.size}
            standardsCount={applicableStandards.length}
          />
        </div>

        <div className="md:col-span-2">
          <ProfileTabs
            profileData={profileData}
            setProfileData={setProfileData}
            userEmail={user?.email}
            userRole={user?.role}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
