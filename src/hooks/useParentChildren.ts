import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface LinkedParent {
  parentId: string;
  parentName: string;
  parentEmail: string;
}

export interface AthleteWithParents {
  athleteId: string;
  athleteName: string;
  athleteSport: string;
  parents: LinkedParent[];
}

export const useParentChildren = () => {
  const [athletes, setAthletes] = useState<AthleteWithParents[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setIsLoading(true);

    // Fetch all athlete profiles
    const { data: athleteProfiles, error: athleteErr } = await supabase
      .from('profiles')
      .select('id, name, sport')
      .eq('role', 'athlete');

    if (athleteErr || !athleteProfiles) {
      setIsLoading(false);
      return;
    }

    // Fetch all parent-child links
    const { data: links } = await supabase
      .from('parent_children')
      .select('parent_id, athlete_id');

    // Fetch all parent profiles (to get name + email)
    const { data: parentProfiles } = await supabase
      .from('profiles')
      .select('id, name, email')
      .eq('role', 'parent');

    const result: AthleteWithParents[] = athleteProfiles.map(athlete => ({
      athleteId: athlete.id,
      athleteName: athlete.name ?? 'Unnamed Athlete',
      athleteSport: athlete.sport ?? '',
      parents: (links ?? [])
        .filter(l => l.athlete_id === athlete.id)
        .map(l => {
          const p = parentProfiles?.find(pr => pr.id === l.parent_id);
          return {
            parentId: l.parent_id,
            parentName: p?.name ?? 'Unknown',
            parentEmail: p?.email ?? '',
          };
        }),
    }));

    setAthletes(result);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /**
   * Link a parent (looked up by their email) to an athlete.
   * The parent must have already signed up with role = 'parent'.
   */
  const linkParent = async (athleteId: string, parentEmail: string): Promise<boolean> => {
    if (!parentEmail.trim()) return false;

    // Look up the parent profile by email
    const { data: parentProfile, error: lookupErr } = await supabase
      .from('profiles')
      .select('id')
      .eq('email', parentEmail.trim().toLowerCase())
      .eq('role', 'parent')
      .maybeSingle();

    if (lookupErr) {
      toast.error('Error searching for parent account.');
      return false;
    }
    if (!parentProfile) {
      toast.error('No parent account found with that email. Ask them to sign up first with the "Parent" role.');
      return false;
    }

    const { error: insertErr } = await supabase
      .from('parent_children')
      .insert({ parent_id: parentProfile.id, athlete_id: athleteId });

    if (insertErr) {
      if (insertErr.code === '23505') {
        toast.error('This parent is already linked to this athlete.');
      } else {
        toast.error('Failed to link parent. Please try again.');
      }
      return false;
    }

    toast.success('Parent linked successfully!');
    await fetchData();
    return true;
  };

  /**
   * Remove the link between a parent and an athlete.
   */
  const unlinkParent = async (parentId: string, athleteId: string): Promise<boolean> => {
    const { error } = await supabase
      .from('parent_children')
      .delete()
      .eq('parent_id', parentId)
      .eq('athlete_id', athleteId);

    if (error) {
      toast.error('Failed to remove parent link.');
      return false;
    }

    toast.success('Parent access removed.');
    await fetchData();
    return true;
  };

  return { athletes, isLoading, linkParent, unlinkParent, refresh: fetchData };
};
