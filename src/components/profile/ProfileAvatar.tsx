import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useState } from 'react';
import { Pencil, Loader2 } from 'lucide-react';
import { ProfileData } from '@/hooks/useProfile';

interface ProfileAvatarProps {
  profileData: ProfileData;
  setProfileData: (data: ProfileData) => void;
  userEmail: string | undefined;
  userRole: string | undefined;
  onSave?: (data: ProfileData) => Promise<boolean>;
}

const ProfileAvatar = ({ profileData, userEmail, userRole, setProfileData, onSave }: ProfileAvatarProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    const ok = onSave ? await onSave(profileData) : true;
    setIsSaving(false);
    if (ok) {
      toast.success('Profile updated!');
      setIsEditing(false);
    } else {
      toast.error('Failed to save. Please try again.');
    }
  };

  return (
    <div className="flex flex-col items-center text-center">
      <Avatar className="h-24 w-24">
        <AvatarFallback className="bg-primary/10 text-primary text-3xl font-bold">
          {profileData.name.charAt(0) || '?'}
        </AvatarFallback>
      </Avatar>

      {isEditing ? (
        <Input
          className="mt-4 text-center font-semibold"
          value={profileData.name}
          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
        />
      ) : (
        <h2 className="mt-4 text-xl font-bold">{profileData.name}</h2>
      )}
      <p className="text-sm text-muted-foreground">{userEmail}</p>

      <div className="flex gap-2 mt-2">
        <Badge className="capitalize">{userRole}</Badge>
        <Badge variant="secondary" className="capitalize">{profileData.sport}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5 w-full">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <p className="text-xs text-muted-foreground mb-0.5">Age</p>
          {isEditing ? (
            <Input
              type="number"
              className="font-bold text-center text-lg h-8"
              value={profileData.age}
              onChange={(e) => setProfileData({ ...profileData, age: parseInt(e.target.value) || profileData.age })}
            />
          ) : (
            <p className="font-bold text-lg">{profileData.age}</p>
          )}
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <p className="text-xs text-muted-foreground mb-0.5">Gender</p>
          {isEditing ? (
            <select
              className="font-bold text-center w-full bg-transparent text-lg"
              value={profileData.gender}
              onChange={(e) => setProfileData({ ...profileData, gender: e.target.value as ProfileData['gender'] })}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          ) : (
            <p className="font-bold text-lg capitalize">{profileData.gender}</p>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="flex gap-2 mt-5 w-full">
          <Button variant="outline" className="flex-1" size="sm" onClick={() => setIsEditing(false)} disabled={isSaving}>
            Cancel
          </Button>
          <Button className="flex-1 gap-2" size="sm" onClick={handleSave} disabled={isSaving}>
            {isSaving && <Loader2 className="h-3 w-3 animate-spin" />}
            Save
          </Button>
        </div>
      ) : (
        <Button variant="outline" className="mt-5 w-full gap-2" size="sm" onClick={() => setIsEditing(true)}>
          <Pencil className="h-3 w-3" />
          Edit Profile
        </Button>
      )}
    </div>
  );
};

export default ProfileAvatar;
