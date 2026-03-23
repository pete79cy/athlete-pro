import { useState, useEffect } from 'react';
import { QualificationStandard } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { mockQualificationStandards } from '@/data/mockData';

// Map Supabase snake_case → our camelCase type
const mapRow = (row: {
  id: string;
  event: string;
  age_group: 'U14' | 'U16' | 'U18' | 'U20' | 'senior';
  gender: 'male' | 'female' | 'all';
  level: 'regional' | 'national' | 'international';
  unit: string;
  threshold: number;
  higher_is_better: boolean;
}): QualificationStandard => ({
  id: row.id,
  event: row.event,
  ageGroup: row.age_group,
  gender: row.gender,
  level: row.level,
  unit: row.unit,
  threshold: row.threshold,
  higherIsBetter: row.higher_is_better,
});

export const useStandards = () => {
  const [standards, setStandards] = useState<QualificationStandard[]>(mockQualificationStandards);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data, error } = await supabase
        .from('qualification_standards')
        .select('*')
        .order('event');

      if (error || !data || data.length === 0) {
        // Fall back to mock data if DB not yet seeded
        setStandards(mockQualificationStandards);
      } else {
        setStandards(data.map(mapRow));
      }
      setIsLoading(false);
    };
    fetch();
  }, []);

  return { standards, isLoading };
};
