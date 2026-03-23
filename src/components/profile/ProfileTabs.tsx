import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AccountTab from './AccountTab';
import SecurityTab from './SecurityTab';
import PreferencesTab from './PreferencesTab';
import { ProfileData } from '@/hooks/useProfile';

interface ProfileTabsProps {
  profileData: ProfileData;
  setProfileData: (data: ProfileData) => void;
  userEmail: string | undefined;
  userRole: string | undefined;
  onSave?: (data: ProfileData) => Promise<boolean>;
}

const ProfileTabs = ({ profileData, setProfileData, userEmail, userRole, onSave }: ProfileTabsProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="account" className="space-y-6">
          <TabsList className="grid grid-cols-3 bg-muted/50">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          <TabsContent value="account">
            <AccountTab
              profileData={profileData}
              setProfileData={setProfileData}
              userEmail={userEmail}
              userRole={userRole}
              onSave={onSave}
            />
          </TabsContent>

          <TabsContent value="security">
            <SecurityTab />
          </TabsContent>

          <TabsContent value="preferences">
            <PreferencesTab />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ProfileTabs;
