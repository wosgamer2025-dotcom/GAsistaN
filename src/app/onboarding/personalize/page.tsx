"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Sparkles, Briefcase, Heart, User, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const preferences = [
  { id: 'work', label: 'İş & Kariyer', icon: <Briefcase /> },
  { id: 'health', label: 'Sağlık & Yaşam', icon: <Heart /> },
  { id: 'personal', label: 'Kişisel Gelişim', icon: <User /> },
  { id: 'smart', label: 'Yapay Zeka Önerileri', icon: <Sparkles /> }
];

export default function PersonalizePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(['smart']);

  const toggle = (id: string) => {
      setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <h1 className="text-3xl font-black tracking-tight mb-2">Deneyimi Kişiselleştirin</h1>
            <p className="text-muted-foreground text-pretty px-4">Size en iyi hizmeti verebilmemiz için ilgi alanlarınızı seçin.</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-8">
            <div className="grid grid-cols-2 gap-4">
                {preferences.map((p) => (
                    <button 
                        key={p.id}
                        onClick={() => toggle(p.id)}
                        className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 relative overflow-hidden ${selected.includes(p.id) ? 'border-primary bg-primary/5' : 'border-muted hover:border-muted-foreground/30'}`}
                    >
                        <div className={`${selected.includes(p.id) ? 'text-primary' : 'text-muted-foreground'}`}>{p.icon}</div>
                        <span className="text-xs font-bold uppercase tracking-tighter">{p.label}</span>
                        {selected.includes(p.id) && (
                            <div className="absolute top-2 right-2 bg-primary text-white p-0.5 rounded-full">
                                <Check size={10} />
                            </div>
                        )}
                    </button>
                ))}
            </div>
            <Button size="lg" className="w-full h-14 text-xl font-bold" onClick={() => router.push('/onboarding/notifications')}>
                Harika, Devam Et
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}




















