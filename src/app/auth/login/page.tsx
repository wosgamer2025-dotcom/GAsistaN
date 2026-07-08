"use client";
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { toast } from 'sonner';
import { Logo } from '@/components/Logo';
import { Mail, ArrowRight, Lock, User, Globe, Command } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
        await signIn('google', { callbackUrl: '/panel' });
    } catch (error) {
        toast.error('Google girişi başarısız.');
        setLoading(false);
    }
  };

  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
        const res = await signIn('credentials', { 
            email: 'demo@gursoft.com.tr', 
            password: 'password', 
            redirect: false 
        });
        if (res?.error) {
            toast.error('Giriş başarısız. Bilgilerinizi kontrol edin.');
        } else {
            toast.success('Giriş başarılı!');
            router.push('/panel');
        }
    } catch (error) {
        toast.error('Giriş işlemi sırasında bir hata oluştu.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50 font-sans">
      <Card className="w-full max-w-md border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
            <Logo className="mx-auto mb-4 w-16 h-16" />
            <h1 className="text-2xl font-black tracking-tight">Tekrar Hoş Geldin</h1>
            <p className="text-sm text-muted-foreground mt-1">G Asistan hesabınıza giriş yapın.</p>
        </div>
        
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleCredentialsLogin} className="space-y-4">
              <Input label="E-Posta" placeholder="ad@ornek.com" icon={<Mail size={18}/>} defaultValue="demo@gursoft.com.tr" />
              <Input label="Şifre" type="password" placeholder="••••••••" icon={<Lock size={18}/>} defaultValue="password" />
              <Button type="submit" className="w-full h-11 font-bold gap-2" disabled={loading}>
                  Giriş Yap <ArrowRight size={18}/>
              </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-muted-foreground font-bold">Veya şununla devam et</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={handleGoogleLogin} className="gap-2 h-11" disabled={loading}>
              <Globe size={18} /> Google
            </Button>
            <Button variant="outline" className="gap-2 h-11" disabled={loading}>
              <Command size={18} /> GitHub
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Hesabınız yok mu?{" "}
            <Link href="/auth/register" className="text-primary font-bold hover:underline">
              Kayıt Olun
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}




















