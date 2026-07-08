"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { toast } from 'sonner';
import { useSession } from 'next-auth/react';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';


export default function GeneralSettingsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const isAdmin = session?.user?.email?.endsWith('@gursoft.com.tr');

  return (
    <div className="p-4 sm:p-8 max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
        <CardHeader><CardTitle>Genel Ayarlar</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <select className="w-full p-2.5 bg-muted/50 border rounded-xl font-medium outline-none focus:ring-2 focus:ring-primary/20" title="Dil Seçimi ">
            <option>Dil: Türkçe</option>
            <option>Language: English</option>
          </select>
          <div className="flex gap-4">
            <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Sessiz Saat Başlangıcı </label>
                <Input type="time" defaultValue="23:00" />
            </div>
            <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Sessiz Saat Bitişi </label>
                <Input type="time" defaultValue="07:00" />
            </div>
          </div>
          
          <div className="pt-4 border-t space-y-4">
              <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30 border">
                <span className="text-sm font-medium">Veri Senkronizasyonu </span>
                <Button size="sm" variant="outline" className="bg-green-50 text-green-600 border-green-200">Aktif</Button>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30 border">
                <span className="text-sm font-medium">Offline Mod </span>
                <Button size="sm" variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">Aktif</Button>
              </div>
          </div>

          <div className="pt-4 border-t grid grid-cols-2 gap-3">
            <Button variant="outline" className="text-xs" onClick={() => toast.success('Yedekleme hazır.')}>Yedekle</Button>
            <Button variant="outline" className="text-xs" onClick={() => toast.success('Dışa aktarma hazır.')}>Dışa Aktar</Button>
          </div>

          {isAdmin && (
              <div className="pt-6 border-t">
                  <Button 
                    variant="primary" 
                    className="w-full h-12 gap-3 justify-between px-6 shadow-lg"
                    onClick={() => router.push('/admin')}
                  >
                    <div className="flex items-center gap-3">
                        <ShieldCheck size={20} />
                        <span className="font-black tracking-tight">Admin Paneli</span>
                    </div>
                    <ChevronRight size={18} />
                  </Button>
              </div>
          )}

          <div className="pt-4 flex justify-end">
            <Button onClick={() => toast.success('Ayarlar kaydedildi.')} className="px-8 font-bold">Kaydet</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-xl bg-destructive/5 text-destructive border border-destructive/10">
          <CardContent className="p-6 flex justify-between items-center">
              <div className="space-y-1">
                  <p className="font-bold">Tehlikeli Bölge</p>
                  <p className="text-xs opacity-70">Tüm verilerinizi kalıcı olarak siler.</p>
              </div>
              <Button variant="destructive" size="sm">Hesabı Sil</Button>
          </CardContent>
      </Card>
    </div>
  );
}




















