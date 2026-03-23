import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Pencil, Loader2 } from 'lucide-react';
import { ProfileData } from '@/hooks/useProfile';

interface AccountTabProps {
  profileData: ProfileData;
  setProfileData: (data: ProfileData) => void;
  userEmail: string | undefined;
  userRole: string | undefined;
  onSave?: (data: ProfileData) => Promise<boolean>;
}

const AccountTab = ({ profileData, setProfileData, userEmail, userRole, onSave }: AccountTabProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    const ok = onSave ? await onSave(profileData) : true;
    setIsSaving(false);
    if (ok) {
      toast.success('Account information updated!');
      setIsEditing(false);
    } else {
      toast.error('Failed to save. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">Account Information</h3>
        {isEditing ? (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsEditing(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} disabled={isSaving} className="gap-2">
              {isSaving && <Loader2 className="h-3 w-3 animate-spin" />}
              Save
            </Button>
          </div>
        ) : (
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setIsEditing(true)}>
            <Pencil className="h-3 w-3" />
            Edit
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full Name">
          {isEditing ? (
            <Input value={profileData.name} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} />
          ) : (
            <p className="font-medium">{profileData.name}</p>
          )}
        </Field>
        <Field label="Email">
          <p className="font-medium">{userEmail}</p>
        </Field>
        <Field label="Role">
          <p className="font-medium capitalize">{userRole}</p>
        </Field>
        <Field label="Sport">
          {isEditing ? (
            <Input value={profileData.sport} onChange={(e) => setProfileData({ ...profileData, sport: e.target.value })} />
          ) : (
            <p className="font-medium">{profileData.sport}</p>
          )}
        </Field>
        <Field label="Age">
          {isEditing ? (
            <Input
              type="number"
              value={profileData.age}
              onChange={(e) => setProfileData({ ...profileData, age: parseInt(e.target.value) || profileData.age })}
            />
          ) : (
            <p className="font-medium">{profileData.age}</p>
          )}
        </Field>
        <Field label="Gender">
          {isEditing ? (
            <select
              className="w-full p-2 border rounded-md font-medium text-sm bg-background"
              value={profileData.gender}
              onChange={(e) => setProfileData({ ...profileData, gender: e.target.value as ProfileData['gender'] })}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          ) : (
            <p className="font-medium capitalize">{profileData.gender}</p>
          )}
        </Field>
      </div>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="text-xs text-muted-foreground">{label}</label>
    <div className="mt-0.5">{children}</div>
  </div>
);

export default AccountTab;
