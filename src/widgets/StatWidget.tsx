import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';

interface StatWidgetProps {
  title: string;
  count: number;
}

export const StatWidget = ({ title, count }: StatWidgetProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{count}</div>
      </CardContent>
    </Card>
  );
};


















