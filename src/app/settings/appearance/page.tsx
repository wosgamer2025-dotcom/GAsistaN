"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';


export default function AppearanceSettingsPage() {
  return (
    <div className="p-8">
      <Card>
        <CardHeader><CardTitle>Görünüm Ayarları</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Tema</span>
            <div className="flex gap-2">
                <Button>Aydınlık</Button>
                <Button variant="outline">Koyu</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}




















