"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { toast } from 'sonner';
import { useSession, signOut } from 'next-auth/react';
import { Share, Download, Trash2, LogOut, Smartphone } from 'lucide-react';

export default function ProfilePage() {
  const { data: session } = useSession();
  const [name, setName] = useState(session?.user?.name || 'Kullanıcı');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        toast.success('Kısayol oluşturuldu!');
      }
      setDeferredPrompt(null);
    } else {
      toast.info('Uygulama zaten yüklü veya tarayıcınız bu özelliği desteklemiyor. (Safari: Paylaş -> Ana Ekrana Ekle)');
    }
  };

  const exportData = () => {
    toast.success('Veriler dışa aktarılıyor...');
  };

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-2xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-3xl font-black tracking-tight">Profil</h1>
      
      <div className="grid gap-6">
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader><CardTitle className="text-lg">Kullanıcı Bilgileri</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-black">
                        {name[0].toUpperCase()}
                    </div>
                    <div>
                        <p className="font-bold text-xl">{name}</p>
                        <p className="text-xs text-muted-foreground">{session?.user?.email || 'Yerel Hesap'}</p>
                    </div>
                </div>
                <Input label="Ad Soyad" value={name} onChange={(e) => setName(e.target.value)} />
                <div className="flex gap-2">
                    <Button onClick={() => toast.success('Profil güncellendi.')} className="flex-1">Güncelle</Button>
                    <Button variant="outline" onClick={() => signOut()} className="gap-2"><LogOut size={16}/> Çıkış</Button>
                </div>
            </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader><CardTitle className="text-lg">Cihaz ve Kısayol</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Uygulamayı telefonunuza yükleyerek daha hızlı erişebilirsiniz.</p>
                <Button variant="primary" className="w-full gap-2 h-12 shadow-lg" onClick={handleInstall}>
                    <Smartphone size={18} /> Ana Ekrana Kısayol Ekle
                </Button>
            </CardContent>
        </Card>
        
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader><CardTitle className="text-lg">Veri Yönetimi</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Tüm verilerinizi JSON formatında indirebilirsiniz.</p>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={exportData} className="flex-1 gap-2"><Download size={16}/> Verileri İndir</Button>
                    <Button variant="outline" onClick={() => toast.success('Veriler paylaşıldı.')} className="gap-2"><Share size={16}/> Paylaş</Button>
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="pt-8 flex justify-center">
          <Button variant="link" className="text-destructive font-bold gap-2">
              <Trash2 size={16} /> Hesabı ve Verileri Kalıcı Olarak Sil
          </Button>
      </div>
    </div>
  );
}







