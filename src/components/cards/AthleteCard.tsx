import { Athlete } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface AthleteCardProps {
  athlete: Athlete;
}

const AthleteCard = ({ athlete }: AthleteCardProps) => {
  return (
    <Card className="hover:shadow-md transition-all">
      <CardContent className="p-5">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {athlete.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="font-semibold truncate">{athlete.name}</h3>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              <Badge variant="secondary" className="text-xs font-normal">Age {athlete.age}</Badge>
              <Badge variant="secondary" className="text-xs font-normal capitalize">{athlete.gender}</Badge>
              <Badge variant="secondary" className="text-xs font-normal">{athlete.sport}</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AthleteCard;
