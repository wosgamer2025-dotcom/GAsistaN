"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/ui/Button';
import { Logo } from '@/components/Logo';

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8 text-center">
      <Logo className="mb-8 w-24 h-24" />
      <h1 className="text-4xl font-bold mb-4 tracking-tight">G Asistan</h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-lg text-pretty">
        Hayatınızı organize eden, sesli komutlarla çalışan ve yapay zeka destekli kişisel dijital asistanınız.
      </p>
      <div className="flex gap-4">
        <Button size="lg" onClick={() => router.push('/panel')}>Uygulamaya Git</Button>
        <Button size="lg" variant="outline" onClick={() => router.push('/auth/login')}>Giriş Yap</Button>
      </div>
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left max-w-4xl">
        <div className="p-4 border rounded-xl bg-white shadow-sm">
            <h3 className="font-bold mb-2 text-primary">Sesli Komutlar</h3>
            <p className="text-sm text-muted-foreground text-pretty">"Yarın sabah 9'da toplantı ekle" deyin, o halletsin.</p>
        </div>
        <div className="p-4 border rounded-xl bg-white shadow-sm">
            <h3 className="font-bold mb-2 text-primary">Akıllı Özetler</h3>
            <p className="text-sm text-muted-foreground text-pretty">Yapay zeka ile gününüzü ve verimliliğinizi analiz edin.</p>
        </div>
        <div className="p-4 border rounded-xl bg-white shadow-sm">
            <h3 className="font-bold mb-2 text-primary">Offline Desteği</h3>
            <p className="text-sm text-muted-foreground text-pretty">İnternet olmasa da verilerinize erişin ve yeni görevler ekleyin.</p>
        </div>
      </div>
    </div>
  );
}




















