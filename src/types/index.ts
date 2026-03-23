export type UserRole = 'athlete' | 'coach' | 'admin' | 'parent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  /** Populated only when role === 'parent': athlete user IDs this parent can view */
  childIds?: string[];
}

export interface Athlete {
  id: string;
  userId: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  sport: string;
  profileImage?: string;
}

export interface Performance {
  id: string;
  athleteId: string;
  event: string;
  value: number;
  unit: string;
  date: string;
  notes?: string;
}

export interface QualificationStandard {
  id: string;
  event: string;
  ageGroup: 'U14' | 'U16' | 'U18' | 'U20' | 'senior';
  gender: 'male' | 'female' | 'all';
  level: 'regional' | 'national' | 'international';
  unit: string;
  threshold: number;
  higherIsBetter: boolean;
}

export interface ComparisonResult {
  event: string;
  bestPerformance: Performance;
  qualificationStandard: QualificationStandard;
  qualified: boolean;
  difference: number;
}
