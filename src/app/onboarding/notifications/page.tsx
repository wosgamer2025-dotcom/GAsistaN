"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Bell, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function NotificationsOnboardingPage() {
  const router = useRouter();
  const [granted, setGranted] = useState(false);

  const requestPermission = async () => {
    const result = await Notification.requestPermission();
    if (result === 'granted') {
      setGranted(true);
      toast.success('Bildirimler aktif edildi!');
    } else {
      toast.error('Bildirim izni verilmedi.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 transition-all duration-500 ${granted ? 'bg-green-50 text-green-600 rotate-[360deg]' : 'bg-primary/5 text-primary'}`}>
                {granted ? <CheckCircle2 size={40} /> : <Bell size={40} />}
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2">Her Zaman Haberdar Kalın</h1>
            <p className="text-muted-foreground">Görev hatırlatmaları ve önemli güncellemeler için bildirimleri aktif edin.</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-6">
            {!granted ? (
                <Button size="lg" className="w-full h-14 text-xl font-bold" onClick={requestPermission}>
                    Bildirimleri Aktif Et
                </Button>
            ) : (
                <Button size="lg" variant="secondary" className="w-full h-14 text-xl font-bold gap-2 no-pointer-events cursor-default">
                    <ShieldCheck size={20} /> İzin Verildi
                </Button>
            )}
            <Button variant="ghost" className="w-full font-bold" onClick={() => router.push('/onboarding/reminders')}>
                {granted ? "Devam Et" : "Şimdilik Atla"}
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}




















