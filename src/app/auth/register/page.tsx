"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { toast } from 'sonner';
import { Logo } from '@/components/Logo';
import { Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        toast.success('Hesabınız başarıyla oluşturuldu!');
        router.push('/onboarding');
        setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50 font-sans">
      <Card className="w-full max-w-md border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
        <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
            <Logo className="mx-auto mb-4 w-16 h-16" />
            <h1 className="text-2xl font-black tracking-tight">Hesap Oluştur</h1>
            <p className="text-sm text-muted-foreground mt-1">G Asistan ile hayatınızı düzene sokun.</p>
        </div>
        
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleRegister} className="space-y-4">
              <Input label="Ad Soyad" placeholder="Ahmet Yılmaz" icon={<User size={18}/>} required />
              <Input label="E-Posta" type="email" placeholder="ad@ornek.com" icon={<Mail size={18}/>} required />
              <Input label="Şifre" type="password" placeholder="••••••••" icon={<Lock size={18}/>} required />
              
              <div className="flex items-center gap-2 px-1">
                  <ShieldCheck size={14} className="text-green-600" />
                  <p className="text-[10px] text-muted-foreground">Verileriniz uçtan uca şifrelenerek saklanır.</p>
              </div>

              <Button type="submit" className="w-full h-11 font-bold gap-2 mt-2" disabled={loading}>
                  {loading ? "Kaydediliyor..." : <><span className="mr-1">Kayıt Ol</span> <ArrowRight size={18}/></>}
              </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground pt-2">
            Zaten hesabınız var mı?{" "}
            <Link href="/auth/login" className="text-primary font-bold hover:underline">
              Giriş Yapın
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}




















