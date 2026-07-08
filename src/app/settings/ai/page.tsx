"use client";
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';


export default function AISettingsPage() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="p-8">
      <Card>
        <CardHeader><CardTitle>Yapay Zekâ Ayarları</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>AI Önerileri</span>
            <Button onClick={() => setEnabled(!enabled)} variant={enabled ? 'default' : 'outline'}>
                {enabled ? 'Açık' : 'Kapalı'}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">AI önerilerini açarak daha kişiselleştirilmiş üretkenlik tavsiyeleri alabilirsin.</p>
        </CardContent>
      </Card>
    </div>
  );
}




















