"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Sparkles, Lightbulb, Zap, Rocket } from 'lucide-react';
import { set } from 'idb-keyval';

export default function TipsOnboardingPage() {
  const router = useRouter();

  const finish = async () => {
    await set('onboardingCompleted', true);
    router.push('/panel');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <div className="w-16 h-16 bg-yellow-50 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Lightbulb size={32} />
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2">Başlamaya Hazırsınız!</h1>
            <p className="text-muted-foreground text-pretty">İşte size yardımcı olacak birkaç ipucu.</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-8">
            <div className="space-y-4">
                <div className="flex gap-4 p-4 rounded-2xl bg-muted/50 border border-muted-foreground/10">
                    <Zap className="text-primary shrink-0" size={20}/>
                    <p className="text-sm font-medium">Hızlı görev eklemek için NLP çubuğunu kullanın.</p>
                </div>
                <div className="flex gap-4 p-4 rounded-2xl bg-muted/50 border border-muted-foreground/10">
                    <Sparkles className="text-primary shrink-0" size={20}/>
                    <p className="text-sm font-medium">AI özetleri ile gününüzü optimize edin.</p>
                </div>
            </div>
            <Button size="lg" className="w-full h-14 text-xl font-bold gap-2 shadow-xl" onClick={finish}>
                Uygulamayı Başlat <Rocket />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}





















