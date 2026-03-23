import { User, Athlete, Performance, QualificationStandard, ComparisonResult } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Swimmer',
    email: 'john@example.com',
    role: 'athlete',
  },
  {
    id: '2',
    name: 'Sarah Coach',
    email: 'sarah@example.com',
    role: 'coach',
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
  },
];

export const mockAthletes: Athlete[] = [
  {
    id: '1',
    userId: '1',
    name: 'John Swimmer',
    age: 16,
    gender: 'male',
    sport: 'Swimming',
  },
  {
    id: '2',
    userId: '4',
    name: 'Emma Freestyler',
    age: 15,
    gender: 'female',
    sport: 'Swimming',
  },
  {
    id: '3',
    userId: '5',
    name: 'Michael Butterflyer',
    age: 17,
    gender: 'male',
    sport: 'Swimming',
  },
];

export const mockPerformances: Performance[] = [
  {
    id: '1',
    athleteId: '1',
    event: '100m Freestyle',
    value: 52.34,
    unit: 'seconds',
    date: '2023-05-15',
    notes: 'Personal best',
  },
  {
    id: '2',
    athleteId: '1',
    event: '200m Backstroke',
    value: 125.67,
    unit: 'seconds',
    date: '2023-05-15',
    notes: 'Competition result',
  },
  {
    id: '3',
    athleteId: '1',
    event: '100m Freestyle',
    value: 53.21,
    unit: 'seconds',
    date: '2023-04-10',
    notes: 'Training session',
  },
  {
    id: '4',
    athleteId: '2',
    event: '50m Butterfly',
    value: 28.45,
    unit: 'seconds',
    date: '2023-05-20',
    notes: 'Competition result',
  },
  {
    id: '5',
    athleteId: '2',
    event: '200m Individual Medley',
    value: 145.32,
    unit: 'seconds',
    date: '2023-05-20',
    notes: 'Personal best',
  },
  {
    id: '6',
    athleteId: '3',
    event: '100m Breaststroke',
    value: 68.75,
    unit: 'seconds',
    date: '2023-05-18',
    notes: 'Competition result',
  },
];

export const mockQualificationStandards: QualificationStandard[] = [
  {
    id: '1',
    event: '100m Freestyle',
    ageGroup: 'U18',
    gender: 'male',
    level: 'national',
    unit: 'seconds',
    threshold: 53.0,
    higherIsBetter: false,
  },
  {
    id: '2',
    event: '200m Backstroke',
    ageGroup: 'U18',
    gender: 'male',
    level: 'national',
    unit: 'seconds',
    threshold: 130.0,
    higherIsBetter: false,
  },
  {
    id: '3',
    event: '50m Butterfly',
    ageGroup: 'U16',
    gender: 'female',
    level: 'national',
    unit: 'seconds',
    threshold: 29.0,
    higherIsBetter: false,
  },
  {
    id: '4',
    event: '200m Individual Medley',
    ageGroup: 'U16',
    gender: 'female',
    level: 'national',
    unit: 'seconds',
    threshold: 150.0,
    higherIsBetter: false,
  },
  {
    id: '5',
    event: '100m Breaststroke',
    ageGroup: 'U18',
    gender: 'male',
    level: 'national',
    unit: 'seconds',
    threshold: 70.0,
    higherIsBetter: false,
  },
];

// Helper: get best performance from a given list of performances
export const getBestPerformance = (
  athleteId: string,
  event: string,
  allPerformances?: Performance[]
): Performance | null => {
  const source = allPerformances ?? mockPerformances;
  const performances = source.filter(
    (p) => p.athleteId === athleteId && p.event === event
  );

  if (performances.length === 0) return null;

  const standard = mockQualificationStandards.find(s => s.event === event);
  const higherIsBetter = standard?.higherIsBetter ?? false;

  if (higherIsBetter) {
    return performances.reduce((best, current) =>
      current.value > best.value ? current : best,
      performances[0]
    );
  } else {
    return performances.reduce((best, current) =>
      current.value < best.value ? current : best,
      performances[0]
    );
  }
};

// Compare athlete performance with qualification standards (FIXED operator precedence)
export const compareWithStandards = (
  athleteId: string,
  allPerformances?: Performance[]
): ComparisonResult[] => {
  const athlete = mockAthletes.find(a => a.id === athleteId);
  if (!athlete) return [];

  const source = allPerformances ?? mockPerformances;
  const athleteEvents = [...new Set(
    source
      .filter(p => p.athleteId === athleteId)
      .map(p => p.event)
  )];

  return athleteEvents.map(event => {
    const bestPerformance = getBestPerformance(athleteId, event, source);
    if (!bestPerformance) return null;

    // FIXED: wrapped age-group conditions in outer parentheses
    const standard = mockQualificationStandards.find(s =>
      s.event === event &&
      s.gender === athlete.gender &&
      (
        (s.ageGroup === 'U14' && athlete.age <= 14) ||
        (s.ageGroup === 'U16' && athlete.age <= 16) ||
        (s.ageGroup === 'U18' && athlete.age <= 18) ||
        (s.ageGroup === 'U20' && athlete.age <= 20) ||
        (s.ageGroup === 'senior' && athlete.age > 20)
      )
    );

    if (!standard) return null;

    const qualified = standard.higherIsBetter
      ? bestPerformance.value >= standard.threshold
      : bestPerformance.value <= standard.threshold;

    const difference = standard.higherIsBetter
      ? bestPerformance.value - standard.threshold
      : standard.threshold - bestPerformance.value;

    return {
      event,
      bestPerformance,
      qualificationStandard: standard,
      qualified,
      difference,
    };
  }).filter(Boolean) as ComparisonResult[];
};

export const getApplicableStandards = (athlete: Athlete): QualificationStandard[] => {
  let ageGroup: 'U14' | 'U16' | 'U18' | 'U20' | 'senior';

  if (athlete.age <= 14) ageGroup = 'U14';
  else if (athlete.age <= 16) ageGroup = 'U16';
  else if (athlete.age <= 18) ageGroup = 'U18';
  else if (athlete.age <= 20) ageGroup = 'U20';
  else ageGroup = 'senior';

  return mockQualificationStandards.filter(
    standard => (standard.gender === athlete.gender || standard.gender === 'all') &&
                standard.ageGroup === ageGroup
  );
};
