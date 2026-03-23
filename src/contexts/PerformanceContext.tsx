import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Performance } from '@/types';
import { mockPerformances } from '@/data/mockData';

type PerformanceContextType = {
  performances: Performance[];
  addPerformance: (performance: Performance) => void;
  deletePerformance: (id: string) => void;
};

const PerformanceContext = createContext<PerformanceContextType | undefined>(undefined);

export const PerformanceProvider = ({ children }: { children: ReactNode }) => {
  const [performances, setPerformances] = useState<Performance[]>(() => {
    const saved = localStorage.getItem('performancesData');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return mockPerformances;
      }
    }
    return mockPerformances;
  });

  useEffect(() => {
    localStorage.setItem('performancesData', JSON.stringify(performances));
  }, [performances]);

  const addPerformance = (newPerformance: Performance) => {
    setPerformances(prev => [newPerformance, ...prev]);
  };

  const deletePerformance = (id: string) => {
    setPerformances(prev => prev.filter(p => p.id !== id));
  };

  return (
    <PerformanceContext.Provider value={{ performances, addPerformance, deletePerformance }}>
      {children}
    </PerformanceContext.Provider>
  );
};

export const usePerformances = () => {
  const context = useContext(PerformanceContext);
  if (context === undefined) {
    throw new Error('usePerformances must be used within a PerformanceProvider');
  }
  return context;
};
