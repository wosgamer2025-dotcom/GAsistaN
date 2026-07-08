"use client";
import { Button } from "@/ui/Button";
import { useRouter } from 'next/navigation';
import { ProgressBar } from '@/components/ProgressBar';
import { set } from 'idb-keyval';

export default function HelpPage() {
  const router = useRouter();

  const handleFinish = async () => {
    await set('onboardingCompleted', true);
    router.push('/panel');
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <ProgressBar value={100} className="max-w-xs" />
      <h2 className="text-2xl font-semibold">Yardım Ekranı</h2>
      <p>G Asistan'ı kullanırken yardıma mı ihtiyacınız var? SSS sayfasını ziyaret edin.</p>
      <div className="flex gap-4">
        <Button variant="outline" onClick={() => router.push('/onboarding/tips')}>Geri Dön</Button>
        <Button onClick={handleFinish}>Tamamla ve Başla</Button>
      </div>
    </div>
  );
}








