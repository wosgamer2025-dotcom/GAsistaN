import React from 'react';
import { Card, CardContent } from '@/ui/Card';

export const GreetingCard = ({ name }: { name: string }) => {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold">Merhaba, {name}!</h2>
        <p className="text-muted-foreground">Bugün senin için neler yapabilirim?</p>
      </CardContent>
    </Card>
  );
};


















