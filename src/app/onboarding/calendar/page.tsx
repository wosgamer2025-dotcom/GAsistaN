"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Calendar, Globe, Mail, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function CalendarOnboardingPage() {
  const router = useRouter();
  const [connected, setConnected] = useState<string[]>([]);

  const connect = (provider: string) => {
      setConnected(prev => [...prev, provider]);
      toast.success(`${provider} başarıyla bağlandı.`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Calendar size={32} />
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2">Takvim Bağlantısı</h1>
            <p className="text-muted-foreground">Etkinliklerinizi ve toplantılarınızı asistanınızla senkronize edin.</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-6">
            <div className="grid grid-cols-1 gap-3">
                <Button 
                    variant={connected.includes('google') ? "secondary" : "outline"} 
                    className="h-14 justify-start gap-4 text-lg font-bold"
                    onClick={() => connect('google')}
                >
                    <Globe className="text-red-500" /> Google Takvim
                </Button>
                <Button 
                    variant={connected.includes('outlook') ? "secondary" : "outline"} 
                    className="h-14 justify-start gap-4 text-lg font-bold"
                    onClick={() => connect('outlook')}
                >
                    <Mail className="text-blue-500" /> Outlook Takvim
                </Button>
            </div>
            <Button size="lg" className="w-full h-14 text-xl font-bold gap-2" onClick={() => router.push('/onboarding/tips')}>
                Son Adım <ChevronRight />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}




















