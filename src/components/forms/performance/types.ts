
import { z } from 'zod';

export const formSchema = z.object({
  event: z.string().min(1, { message: 'Event is required' }),
  value: z.string().refine(val => !isNaN(Number(val)) && Number(val) > 0, {
    message: 'Value must be a positive number',
  }),
  unit: z.string().min(1, { message: 'Unit is required' }),
  date: z.date({ required_error: 'Date is required' }),
  notes: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;
