"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { User, ChevronRight } from 'lucide-react';
import { set } from 'idb-keyval';

export default function NamePage() {
  const router = useRouter();
  const [name, setName] = useState('');

  const handleNext = async () => {
    if (name.trim()) {
      await set('userPreferences', { userName: name });
      router.push('/onboarding/personalize');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="p-12 pb-6 text-center">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <User size={32} />
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2">Size Nasıl Hitap Edelim?</h1>
            <p className="text-muted-foreground">Kişisel bir asistan deneyimi için isminizi öğrenebilir miyiz?</p>
        </div>
        <CardContent className="p-12 pt-0 space-y-6">
            <Input 
                placeholder="İsminiz..." 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="text-lg h-14 text-center font-bold"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
            />
            <Button size="lg" className="w-full h-14 text-xl font-bold gap-2" onClick={handleNext} disabled={!name.trim()}>
                Devam Et <ChevronRight />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}





















