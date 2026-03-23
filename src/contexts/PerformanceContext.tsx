import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Performance } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { mockPerformances } from '@/data/mockData';

type PerformanceContextType = {
  performances: Performance[];
  isLoading: boolean;
  addPerformance: (performance: Omit<Performance, 'id'>) => Promise<void>;
  deletePerformance: (id: string) => Promise<void>;
};

const PerformanceContext = createContext<PerformanceContextType | undefined>(undefined);

// Map Supabase DB row → our Performance type
const mapRow = (row: {
  id: string;
  user_id: string;
  event: string;
  value: number;
  unit: string;
  date: string;
  notes: string | null;
}): Performance => ({
  id: row.id,
  athleteId: row.user_id,
  event: row.event,
  value: row.value,
  unit: row.unit,
  date: row.date,
  notes: row.notes ?? undefined,
});

export const PerformanceProvider = ({ children }: { children: ReactNode }) => {
  const { user, isAuthenticated } = useAuth();
  const [performances, setPerformances] = useState<Performance[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ── Fetch from Supabase whenever the logged-in user changes ──────────────
  useEffect(() => {
    if (!isAuthenticated || !user) {
      // Not logged in → show mock data for landing preview
      setPerformances(mockPerformances);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const fetchPerformances = async () => {
      const { data, error } = await supabase
        .from('performances')
        .select('*')
        .order('date', { ascending: false });

      if (error) {
        console.error('Error fetching performances:', error.message);
        setPerformances([]);
      } else {
        setPerformances((data ?? []).map(mapRow));
      }
      setIsLoading(false);
    };

    fetchPerformances();

    // ── Realtime subscription: keep UI in sync across tabs/devices ──────────
    const channel = supabase
      .channel(`performances:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'performances',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setPerformances(prev => [mapRow(payload.new as Parameters<typeof mapRow>[0]), ...prev]);
          } else if (payload.eventType === 'DELETE') {
            setPerformances(prev => prev.filter(p => p.id !== payload.old.id));
          } else if (payload.eventType === 'UPDATE') {
            setPerformances(prev =>
              prev.map(p => p.id === payload.new.id ? mapRow(payload.new as Parameters<typeof mapRow>[0]) : p)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, isAuthenticated]);

  // ── Add ─────────────────────────────────────────────────────────────────
  const addPerformance = async (performance: Omit<Performance, 'id'>) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('performances')
      .insert({
        user_id: user.id,
        event: performance.event,
        value: performance.value,
        unit: performance.unit,
        date: performance.date,
        notes: performance.notes ?? null,
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding performance:', error.message);
      throw error;
    }
    if (data) {
      // Optimistic update (realtime will also fire, deduped by id)
      setPerformances(prev => {
        if (prev.find(p => p.id === data.id)) return prev;
        return [mapRow(data), ...prev];
      });
    }
  };

  // ── Delete ───────────────────────────────────────────────────────────────
  const deletePerformance = async (id: string) => {
    const { error } = await supabase
      .from('performances')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting performance:', error.message);
      throw error;
    }
    setPerformances(prev => prev.filter(p => p.id !== id));
  };

  return (
    <PerformanceContext.Provider value={{ performances, isLoading, addPerformance, deletePerformance }}>
      {children}
    </PerformanceContext.Provider>
  );
};

export const usePerformances = () => {
  const context = useContext(PerformanceContext);
  if (!context) throw new Error('usePerformances must be used within a PerformanceProvider');
  return context;
};
