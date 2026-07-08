"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { signIn, useSession } from 'next-auth/react';
import { Calendar, CheckCircle2 } from 'lucide-react';

export default function CalendarSettingsPage() {
  const { data: session } = useSession();
  const isConnected = !!session?.accessToken;

  return (
    <div className="p-4 sm:p-8 max-w-2xl mx-auto space-y-6">
      <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="text-primary" /> Takvim Ayarları
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-between items-center p-4 bg-muted/30 rounded-2xl border">
            <div className="space-y-1">
              <p className="font-bold">Google Takvim</p>
              <p className="text-xs text-muted-foreground">Etkinliklerinizi G Asistan ile senkronize edin.</p>
            </div>
            {isConnected ? (
              <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
                <CheckCircle2 size={18} /> Bağlı
              </div>
            ) : (
              <Button onClick={() => signIn('google')}>Bağlan</Button>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Ayarlar</h3>
            <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer text-sm p-3 rounded-xl bg-background border">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-primary" />
                    Yeni görevleri otomatik takvime ekle
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm p-3 rounded-xl bg-background border">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-primary" />
                    Takvimdeki çakışmaları bildir
                </label>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}




















