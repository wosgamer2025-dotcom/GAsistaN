"use client";
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { toast } from 'sonner';
import { 
    Users, 
    Database, 
    Cpu, 
    Settings as SettingsIcon, 
    ShieldCheck, 
    Activity,
    Save,
    RefreshCw
} from 'lucide-react';
import { get, set } from 'idb-keyval';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const isAdmin = status === 'authenticated' && 
    (session?.user?.email === 'gurhan@gursoft.com.tr' || session?.user?.email?.endsWith('@gursoft.com.tr'));

  const [stats, setStats] = useState({
      userCount: 1,
      projectSize: '124 MB',
      apiCalls: 450,
      systemHealth: '98%'
  });
  const [aiSettings, setAiSettings] = useState({
      model: 'gpt-4o',
      temperature: 0.7,
      maxTokens: 2048,
      provider: 'openai'
  });

  useEffect(() => {
    if (status === 'authenticated' && !isAdmin) {
        toast.error('Bu sayfaya erişim yetkiniz yok.');
        router.push('/panel');
    } else if (status === 'unauthenticated') {
        router.push('/auth/login');
    }
    
    if (isAdmin) {
        get('admin_ai_settings').then(s => s && setAiSettings(s));
    }
  }, [session, status, router, isAdmin]);

  const handleSaveAiSettings = async () => {
    await set('admin_ai_settings', aiSettings);
    toast.success('AI ayarları güncellendi.');
  };

  if (!isAdmin) return <div className="flex h-screen items-center justify-center font-bold">Yetkilendiriliyor...</div>;

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                <ShieldCheck className="text-primary" size={32}/> Admin Paneli
            </h1>
            <p className="text-muted-foreground text-sm">Sistem yönetimi ve AI yapılandırması.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2" onClick={() => window.location.reload()}>
            <RefreshCw size={16}/> Yenile
        </Button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
            { label: 'Kullanıcılar', value: stats.userCount, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
            { label: 'Proje Boyutu', value: stats.projectSize, icon: Database, color: 'text-purple-500', bg: 'bg-purple-50' },
            { label: 'API Çağrıları', value: stats.apiCalls, icon: Activity, color: 'text-orange-500', bg: 'bg-orange-50' },
            { label: 'Sistem Sağlığı', value: stats.systemHealth, icon: Cpu, color: 'text-green-500', bg: 'bg-green-50' },
        ].map((s, i) => (
            <Card key={i} className="border-none shadow-sm">
                <CardContent className="p-6 flex items-center gap-4">
                    <div className={`w-12 h-12 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center`}>
                        <s.icon size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{s.label}</p>
                        <p className="text-2xl font-black">{s.value}</p>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-xl">
            <CardHeader className="border-b">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <SettingsIcon size={20} className="text-primary"/> AI Motoru Ayarları
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Sağlayıcı</label>
                        <select 
                            className="w-full p-2.5 bg-muted/50 border rounded-xl font-medium outline-none focus:ring-2 focus:ring-primary/20"
                            value={aiSettings.provider}
                            onChange={(e) => setAiSettings({...aiSettings, provider: e.target.value})}
                        >
                            <option value="openai">OpenAI</option>
                            <option value="anthropic">Anthropic</option>
                            <option value="google">Google Gemini</option>
                            <option value="ollama">Local (Ollama)</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Model</label>
                        <Input 
                            value={aiSettings.model} 
                            onChange={(e) => setAiSettings({...aiSettings, model: e.target.value})}
                            className="bg-muted/50"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Temperature ({aiSettings.temperature})</label>
                        <input 
                            type="range" min="0" max="1" step="0.1" 
                            className="w-1/2 accent-primary"
                            value={aiSettings.temperature}
                            onChange={(e) => setAiSettings({...aiSettings, temperature: parseFloat(e.target.value)})}
                        />
                    </div>
                    <div className="flex justify-between items-center">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Max Tokens ({aiSettings.maxTokens})</label>
                        <input 
                            type="range" min="256" max="4096" step="256" 
                            className="w-1/2 accent-primary"
                            value={aiSettings.maxTokens}
                            onChange={(e) => setAiSettings({...aiSettings, maxTokens: parseInt(e.target.value)})}
                        />
                    </div>
                </div>

                <div className="pt-4 border-t flex justify-end">
                    <Button onClick={handleSaveAiSettings} className="gap-2">
                        <Save size={18}/> Ayarları Kaydet
                    </Button>
                </div>
            </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-slate-900 text-white">
            <CardHeader>
                <CardTitle className="text-lg font-bold">Sistem Günlüğü</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3 font-mono text-[10px] opacity-80">
                    <p className="text-green-400">[OK] Google Auth bağlantısı aktif.</p>
                    <p className="text-green-400">[OK] Firebase Hosting yayında.</p>
                    <p className="text-blue-400">[INFO] Yeni kullanıcı kaydı alındı.</p>
                    <p className="text-yellow-400">[WARN] Yüksek API kullanımı tespit edildi.</p>
                    <p className="text-green-400">[OK] Yedekleme başarıyla tamamlandı.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
