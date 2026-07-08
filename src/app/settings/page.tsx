"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { useRouter } from 'next/navigation';
import { 
    Settings, 
    Bell, 
    Calendar, 
    Layout, 
    Palette, 
    Languages, 
    User, 
    Lock, 
    Cpu,
    Mail,
    ChevronRight,
    Search
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const router = useRouter();
  
  const settingGroups = [
    {
        title: "Genel",
        items: [
            { id: 'general', label: 'Dil ve Zaman', icon: <Languages size={20}/>, href: '/settings/general' },
            { id: 'appearance', label: 'Görünüm', icon: <Palette size={20}/>, href: '/settings/appearance' },
            { id: 'profile', label: 'Profil Bilgileri', icon: <User size={20}/>, href: '/profile' },
        ]
    },
    {
        title: "Asistan & AI",
        items: [
            { id: 'ai', label: 'Yapay Zeka Ayarları', icon: <Cpu size={20}/>, href: '/settings/ai' },
            { id: 'voice', label: 'Sesli Giriş Ayarları', icon: <Settings size={20}/>, href: '/settings/voice' },
            { id: 'automations', label: 'Otomasyon Kuralları', icon: <Settings size={20}/>, href: '/automations' },
        ]
    },
    {
        title: "Entegrasyonlar",
        items: [
            { id: 'calendar', label: 'Takvim (Google/Outlook)', icon: <Calendar size={20}/>, href: '/settings/calendar' },
            { id: 'gmail', label: 'Gmail Bağlantısı', icon: <Mail size={20}/>, href: '/settings/gmail' },
            { id: 'outlook', label: 'Outlook Bağlantısı', icon: <Mail size={20}/>, href: '/settings/outlook' },
        ]
    },
    {
        title: "Sistem",
        items: [
            { id: 'notifications', label: 'Bildirim Tercihleri', icon: <Bell size={20}/>, href: '/settings/notifications' },
            { id: 'widgets', label: 'Widget Yönetimi', icon: <Layout size={20}/>, href: '/settings/widgets' },
            { id: 'security', label: 'Güvenlik ve Gizlilik', icon: <Lock size={20}/>, href: '/profile' },
        ]
    }
  ];

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500">
      <header>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <Settings className="text-primary" size={32}/> Ayarlar
          </h1>
          <p className="text-muted-foreground text-sm">Tüm asistan tercihlerini tek yerden yönetin.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {settingGroups.map((group, i) => (
              <section key={i} className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground ml-1">{group.title}</h3>
                  <div className="grid gap-2">
                      {group.items.map((item) => (
                          <button 
                            key={item.id}
                            onClick={() => router.push(item.href)}
                            className="flex items-center gap-4 p-4 bg-card border rounded-2xl hover:border-primary/30 hover:shadow-md transition-all group text-left"
                          >
                              <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                  {item.icon}
                              </div>
                              <span className="flex-1 font-bold text-sm">{item.label}</span>
                              <ChevronRight size={16} className="text-muted-foreground opacity-30 group-hover:translate-x-1 transition-all" />
                          </button>
                      ))}
                  </div>
              </section>
          ))}
      </div>

      <Card className="bg-primary/5 border-dashed border-primary/20">
          <CardContent className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
              <div>
                  <h4 className="font-bold">Yardıma mı ihtiyacınız var?</h4>
                  <p className="text-sm text-muted-foreground italic">G Asistan kullanım kılavuzunu inceleyin.</p>
              </div>
              <Button onClick={() => router.push('/help')} variant="outline" className="gap-2">
                  <Search size={16}/> Yardım Merkezi
              </Button>
          </CardContent>
      </Card>
    </div>
  );
}




















