"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';


export default function VoiceSettingsPage() {
  return (
    <div className="p-8">
      <Card>
        <CardHeader><CardTitle>Sesli Giriş Ayarları</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Sesli Geri Bildirim</span>
            <Button>Açık</Button>
          </div>
          <div className="flex justify-between items-center">
            <span>Otomatik Kayıt Başlat</span>
            <Button variant="outline">Kapalı</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}




















