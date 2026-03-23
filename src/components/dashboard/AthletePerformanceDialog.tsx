
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button, ButtonProps } from '@/components/ui/button';
import PerformanceForm from '@/components/forms/PerformanceForm';
import { toast } from 'sonner';

interface AthletePerformanceDialogProps extends ButtonProps {
  buttonText: string;
  dialogTitle: string;
  athlete?: { id: string; name: string };
}

const AthletePerformanceDialog = ({ 
  buttonText, 
  dialogTitle,
  athlete,
  ...buttonProps 
}: AthletePerformanceDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button {...buttonProps}>{buttonText}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
        </DialogHeader>
        <PerformanceForm 
          athlete={athlete}
          onSuccess={() => {
            setIsOpen(false);
            toast.success("Performance added successfully!");
          }} 
        />
      </DialogContent>
    </Dialog>
  );
};

export default AthletePerformanceDialog;
