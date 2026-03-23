import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface ProfileData {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  sport: string;
}

const DEFAULT_PROFILE: ProfileData = {
  name: '',
  age: 18,
  gender: 'male',
  sport: 'Swimming',
};

export const useProfile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<ProfileData>(DEFAULT_PROFILE);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetch = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('name, age, gender, sport')
        .eq('id', user.id)
        .single();

      if (!error && data) {
        setProfileData({
          name: data.name ?? user.name,
          age: data.age ?? 18,
          gender: (data.gender as ProfileData['gender']) ?? 'male',
          sport: data.sport ?? 'Swimming',
        });
      } else {
        // Use auth user name as fallback
        setProfileData(prev => ({ ...prev, name: user.name }));
      }
      setIsLoading(false);
    };

    fetch();
  }, [user]);

  const saveProfile = useCallback(async (data: ProfileData): Promise<boolean> => {
    if (!user) return false;
    setIsSaving(true);
    const { error } = await supabase
      .from('profiles')
      .upsert({ id: user.id, ...data });
    setIsSaving(false);
    return !error;
  }, [user]);

  return { profileData, setProfileData, saveProfile, isLoading, isSaving };
};
