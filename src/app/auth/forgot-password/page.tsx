"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { toast } from 'sonner';
import { Logo } from '@/components/Logo';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        toast.success('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.');
        setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50 font-sans">
      <Card className="w-full max-w-md border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
            <Logo className="mx-auto mb-4 w-16 h-16" />
            <h1 className="text-2xl font-black tracking-tight">Şifremi Unuttum</h1>
            <p className="text-sm text-muted-foreground mt-1">Sıfırlama bağlantısı için e-posta adresinizi girin.</p>
        </div>
        
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="E-Posta" type="email" placeholder="ad@ornek.com" icon={<Mail size={18}/>} required />
              <Button type="submit" className="w-full h-11 font-bold gap-2" disabled={loading}>
                  {loading ? "Gönderiliyor..." : <><span className="mr-1">Gönder</span> <Send size={18}/></>}
              </Button>
          </form>

          <Button variant="ghost" className="w-full gap-2" onClick={() => router.push('/auth/login')}>
              <ArrowLeft size={16}/> Giriş Ekranına Dön
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}




















