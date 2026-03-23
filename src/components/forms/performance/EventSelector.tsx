import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from './types';

const swimmingEvents = [
  '50m Freestyle', '100m Freestyle', '200m Freestyle', '400m Freestyle', '800m Freestyle',
  '1500m Freestyle', '50m Backstroke', '100m Backstroke', '200m Backstroke',
  '50m Breaststroke', '100m Breaststroke', '200m Breaststroke',
  '50m Butterfly', '100m Butterfly', '200m Butterfly',
  '200m Individual Medley', '400m Individual Medley', 'Other'
];

interface EventSelectorProps {
  form: UseFormReturn<FormValues>;
  onEventChange: (event: string) => void;
}

const EventSelector = ({ form, onEventChange }: EventSelectorProps) => {
  return (
    <FormField
      control={form.control}
      name="event"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Event</FormLabel>
          <Select onValueChange={onEventChange} value={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select swimming event" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {swimmingEvents.map((event) => (
                <SelectItem key={event} value={event}>
                  {event}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default EventSelector;
