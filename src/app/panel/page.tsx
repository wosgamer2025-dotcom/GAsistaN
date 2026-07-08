"use client";

import { useOnboardingCheck } from "@/hooks/useOnboardingCheck";
import { GreetingCard } from "@/components/GreetingCard";
import { DateDisplay } from "@/components/DateDisplay";
import { TimeDisplay } from "@/components/TimeDisplay";
import { 
  TodaysTasksWidget,
  OverdueTasksWidget,
  FollowupTasksWidget,
  CalendarWidget,
  NotificationWidget,
  PerformanceWidget,
  QuickTaskWidget,
  VoiceTaskWidget,
  AIInsightWidget
} from "@/widgets/PanelWidgets";
import { useWidgetConfig } from "@/hooks/useWidgetConfig";
import { Button } from "@/ui/Button";
import { useState, useEffect } from 'react';
import { get } from 'idb-keyval';
import { Plus, Mic, Sparkles, Calendar, Settings } from 'lucide-react';
import { useRouter } from "next/navigation";

export default function PanelPage() {
  const router = useRouter();
  const { isOnboardingCompleted } = useOnboardingCheck();
  const { config } = useWidgetConfig();
  const [preferences, setPreferences] = useState<any>({});
  const [lastSync, setLastSync] = useState('');

  useEffect(() => {
    get('userPreferences').then(prefs => prefs && setPreferences(prefs));
    get('lastSyncTime').then(time => time && setLastSync(time as string));
  }, []);

  if (isOnboardingCompleted === null) return <div className="flex h-screen items-center justify-center">Yükleniyor...</div>;

  const allWidgets = [
    { id: 'today', component: <TodaysTasksWidget /> },
    { id: 'gecikmiş', component: <OverdueTasksWidget /> },
    { id: 'followup', component: <FollowupTasksWidget /> },
    { id: 'calendar', component: <CalendarWidget /> },
    { id: 'notification', component: <NotificationWidget /> },
    { id: 'performance', component: <PerformanceWidget /> },
    { id: 'ai', component: <AIInsightWidget /> },
  ];

  return (
    <div className="p-4 sm:p-8 space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Hoş geldin, {preferences.userName || "Kullanıcı"}</h1>
            <p className="text-muted-foreground mt-1">İşte bugünkü özetin.</p>
        </div>
        <div className='flex items-center gap-4 bg-card p-3 rounded-xl border shadow-sm'>
            <div className="text-right border-r pr-4">
                <TimeDisplay />
                <DateDisplay />
            </div>
            <Button 
                size="icon" 
                variant="primary" 
                className="rounded-full shadow-lg" 
                onClick={() => router.push('/tasks/new')}
                aria-label="Yeni Görev"
            >
                <Plus size={24} />
            </Button>
        </div>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
            <section>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="text-yellow-500" size={20}/>
                    Asistan İçgörüleri
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AIInsightWidget />
                    <QuickTaskWidget />
                </div>
            </section>

            <section>
                <h2 className="text-lg font-bold mb-4">Görevlerin & Takvimin</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {allWidgets
                        .filter(w => config.visibleWidgets.includes(w.id))
                        .map(w => (
                            <div key={w.id} className="h-full">{w.component}</div>
                        ))
                    }
                </div>
            </section>
        </div>

        <aside className="space-y-6">
            <section>
                <h2 className="text-lg font-bold mb-4">Hızlı Aksiyonlar</h2>
                <div className="space-y-3">
                    <VoiceTaskWidget />
                    <Button variant="outline" className="w-full justify-start h-12 gap-3" onClick={() => router.push('/calendar')}>
                        <Calendar size={18} className="text-blue-500" />
                        Takvimi Aç
                    </Button>
                    <Button variant="outline" className="w-full justify-start h-12 gap-3" onClick={() => router.push('/settings')}>
                        <Settings size={18} className="text-gray-500" />
                        Ayarlar
                    </Button>
                </div>
            </section>
            
            {lastSync && (
                <div className="p-4 bg-muted/50 rounded-xl border border-dashed text-center">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Son Senkronizasyon</p>
                    <p className="text-xs mt-1">{new Date(lastSync).toLocaleString('tr-TR')}</p>
                </div>
            )}
        </aside>
      </div>
      
    </div>
  );
}










