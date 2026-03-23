import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { usePerformances } from '@/contexts/PerformanceContext';
import { Form } from '@/components/ui/form';
import EventSelector from './performance/EventSelector';
import TimeInput from './performance/TimeInput';
import DateSelector from './performance/DateSelector';
import NotesInput from './performance/NotesInput';
import AthleteInfo from './performance/AthleteInfo';
import { FormValues, formSchema } from './performance/types';
import { format } from 'date-fns';

interface PerformanceFormProps {
  onSuccess?: () => void;
  athlete?: { id: string; name: string };
}

const PerformanceForm = ({ onSuccess, athlete }: PerformanceFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const { addPerformance } = usePerformances();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      event: '',
      value: '',
      unit: 'seconds',
      date: new Date(),
      notes: '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    try {
      const newPerformance = {
        id: crypto.randomUUID(),
        athleteId: athlete?.id || 'current-user',
        event: values.event,
        value: Number(values.value),
        unit: values.unit,
        date: format(values.date, 'yyyy-MM-dd'),
        notes: values.notes || ''
      };

      addPerformance(newPerformance);
      form.reset();
      onSuccess?.();
    } catch {
      toast.error('Failed to record performance');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEventChange = (event: string) => {
    form.setValue('event', event);
    form.setValue('unit', 'seconds');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <AthleteInfo athlete={athlete} />
        <EventSelector form={form} onEventChange={handleEventChange} />
        <TimeInput form={form} />
        <DateSelector form={form} />
        <NotesInput form={form} />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Recording...' : 'Record Performance'}
        </Button>
      </form>
    </Form>
  );
};

export default PerformanceForm;
