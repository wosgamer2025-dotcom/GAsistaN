import React from 'react';
import { Button } from '@/ui/Button';
import { Plus } from 'lucide-react';

export const MobileQuickTask = () => {
  return (
    <div className="fixed bottom-4 right-4 md:hidden">
      <Button className="rounded-full h-14 w-14 shadow-lg">
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
};


















