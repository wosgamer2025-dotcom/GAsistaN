"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Logo } from '@/components/Logo';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden text-center">
        <div className="bg-primary/5 p-12">
            <Logo className="mx-auto mb-8 w-24 h-24 shadow-2xl" />
            <h1 className="text-4xl font-black tracking-tight mb-4">G Asistan'a Hoş Geldin</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
                Modern, akıllı ve her an yanında olan dijital yardımcın kurulum için hazır.
            </p>
        </div>
        <CardContent className="p-8">
            <Button size="lg" className="w-full h-14 text-xl font-bold gap-2" onClick={() => router.push('/onboarding/name')}>
                Sizi Tanıyalım <ArrowRight />
            </Button>
            <p className="text-[10px] text-muted-foreground mt-4 uppercase tracking-[0.2em] font-bold">Kurulum Yaklaşık 2 Dakika Sürer</p>
        </CardContent>
      </Card>
    </div>
  );
}




















