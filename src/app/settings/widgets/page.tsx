"use client";
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { useWidgetConfig } from '@/hooks/useWidgetConfig';


export default function WidgetSettingsPage() {
  const { config, toggleWidget } = useWidgetConfig();
  
  const widgets = ['today', 'gecikmiş', 'followup', 'calendar', 'notification', 'performance'];

  return (
    <div className="p-8">
      <Card>
        <CardHeader><CardTitle>Widget Ayarları</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {widgets.map(w => (
            <div key={w} className="flex justify-between items-center">
                <span>{w.charAt(0).toUpperCase() + w.slice(1)} Görünür</span>
                <Button onClick={() => toggleWidget(w)} variant={config.visibleWidgets.includes(w) ? 'default' : 'outline'}>
                    {config.visibleWidgets.includes(w) ? 'Açık' : 'Kapalı'}
                </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}




















