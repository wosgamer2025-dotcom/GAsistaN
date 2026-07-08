"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Clock, Check, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const times = [
    { label: "15 Dakika Önce", value: "15" },
    { label: "1 Saat Önce", value: "60" },
    { label: "1 Gün Önce", value: "1440" }
];

export default function RemindersOnboardingPage() {
  const router = useRouter();
  const [selected, setSelected] = useState("15");

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock size={32} />
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2">Hatırlatma Tercihleri</h1>
            <p className="text-muted-foreground">Görevlerden ne kadar önce bildirim almak istersiniz?</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-6">
            <div className="space-y-2">
                {times.map((t) => (
                    <button 
                        key={t.value}
                        onClick={() => setSelected(t.value)}
                        className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between font-bold ${selected === t.value ? 'border-primary bg-primary/5 text-primary' : 'border-muted text-muted-foreground hover:border-muted-foreground/20'}`}
                    >
                        <span>{t.label}</span>
                        {selected === t.value && <Check size={18} />}
                    </button>
                ))}
            </div>
            <Button size="lg" className="w-full h-14 text-xl font-bold gap-2" onClick={() => router.push('/onboarding/silent-hours')}>
                Devam Et <ChevronRight />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}




















