
import React from 'react';

interface AthleteInfoProps {
  athlete?: { id: string; name: string };
}

const AthleteInfo = ({ athlete }: AthleteInfoProps) => {
  if (!athlete) return null;
  
  return (
    <div className="mb-4 p-3 bg-athletic-purple/5 rounded-md">
      <p className="text-sm text-muted-foreground">Recording time for:</p>
      <p className="font-medium">{athlete.name}</p>
    </div>
  );
};

export default AthleteInfo;
