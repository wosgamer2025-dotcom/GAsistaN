"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Moon, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/ui/Input';

export default function SilentHoursOnboardingPage() {
  const router = useRouter();
  const [start, setStart] = useState("23:00");
  const [end, setEnd] = useState("07:00");

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Moon size={32} />
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2">Sessiz Saatler</h1>
            <p className="text-muted-foreground">Asistanınızın sizi rahatsız etmeyeceği zaman aralığını belirleyin.</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-8">
            <div className="flex gap-4">
                <Input label="Başlangıç" type="time" value={start} onChange={(e) => setStart(e.target.value)} className="text-center font-bold" />
                <Input label="Bitiş" type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="text-center font-bold" />
            </div>
            <Button size="lg" className="w-full h-14 text-xl font-bold gap-2" onClick={() => router.push('/onboarding/work-hours')}>
                Devam Et <ChevronRight />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}




















