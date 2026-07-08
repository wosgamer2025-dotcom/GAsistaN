"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Briefcase, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/ui/Input';

export default function WorkHoursOnboardingPage() {
  const router = useRouter();
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("18:00");

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Briefcase size={32} />
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2">Çalışma Saatleri</h1>
            <p className="text-muted-foreground">İş yoğunluğunuzu ve odaklanma sürelerinizi optimize etmek için çalışma saatlerinizi girin.</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-8">
            <div className="flex gap-4">
                <Input label="Mesai Başlangıç" type="time" value={start} onChange={(e) => setStart(e.target.value)} className="text-center font-bold" />
                <Input label="Mesai Bitiş" type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="text-center font-bold" />
            </div>
            <Button size="lg" className="w-full h-14 text-xl font-bold gap-2" onClick={() => router.push('/onboarding/calendar')}>
                Devam Et <ChevronRight />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}




















