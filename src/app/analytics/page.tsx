"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Skeleton } from '@/ui/Skeleton';
import { getAnalyticsStats, getPriorityDistribution, calculateProductivityScore } from '@/lib/analyticsService';
import { BarChart3, TrendingUp, CheckCircle2, AlertCircle, Calendar, Target, Zap } from 'lucide-react';
import { ProgressBar } from '@/components/ProgressBar';
import { cn } from '@/lib/utils';

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [dist, setDist] = useState<any>(null);
  const [score, setScore] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
        getAnalyticsStats('monthly'),
        getPriorityDistribution(),
        calculateProductivityScore()
    ]).then(([s, d, sc]) => {
        setStats(s);
        setDist(d);
        setScore(sc);
        setLoading(false);
    });
  }, []);

  if (loading) {
      return (
        <div className="p-8 space-y-4 max-w-6xl mx-auto">
            <Skeleton className="h-10 w-48"/>
            <Skeleton className="h-64 w-full"/>
        </div>
      );
  }

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <BarChart3 className="text-primary" size={32}/> Analitik & Verimlilik
        </h1>
        <p className="text-muted-foreground text-sm">Üretkenlik verilerinizi ve hedeflerinizi takip edin.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary text-primary-foreground border-none shadow-xl relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10"><TrendingUp size={120}/></div>
            <CardHeader className="pb-2"><CardTitle className="text-xs font-bold uppercase tracking-widest opacity-70">Verimlilik Skoru</CardTitle></CardHeader>
            <CardContent>
                <div className="text-5xl font-black mb-2">%{score}</div>
                <ProgressBar value={score} className="bg-white/20" />
                <p className="text-[10px] mt-4 font-medium opacity-80 italic">"Geçen haftaya göre %5 artış."</p>
            </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Görev Durumu</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-3xl font-black">{stats?.completed}</p>
                        <p className="text-[10px] font-bold text-green-600 uppercase">Tamamlandı</p>
                    </div>
                    <CheckCircle2 size={32} className="text-green-500 opacity-20" />
                </div>
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-3xl font-black">{stats?.bekliyor}</p>
                        <p className="text-[10px] font-bold text-blue-600 uppercase">Bekliyor</p>
                    </div>
                    <Calendar size={32} className="text-blue-500 opacity-20" />
                </div>
            </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Öncelik Dağılımı</CardTitle></CardHeader>
            <CardContent className="space-y-3">
                <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold uppercase"><span>Yüksek</span><span>{dist?.yüksek}</span></div>
                    <ProgressBar value={dist?.yüksek * 10} className="bg-red-100" />
                </div>
                <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold uppercase"><span>Orta</span><span>{dist?.orta}</span></div>
                    <ProgressBar value={dist?.orta * 10} className="bg-yellow-100" />
                </div>
                <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold uppercase"><span>Düşük</span><span>{dist?.düşük}</span></div>
                    <ProgressBar value={dist?.düşük * 10} className="bg-green-100" />
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
              <CardHeader><CardTitle className="text-sm font-bold flex items-center gap-2 text-primary"><Zap size={16}/> AI İçgörüleri</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                  <div className="p-4 bg-muted/30 rounded-xl border border-dashed text-sm italic leading-relaxed">
                      &quot;Genellikle sabah 09:00 - 11:00 arası daha fazla görev tamamlıyorsun. Bu saatleri derin çalışma için rezerve etmeni öneririm.&quot;
                  </div>
                  <Button variant="outline" size="sm" className="w-full">Detaylı AI Analizi Gör</Button>        
              </CardContent>
          </Card>
          
          <Card>
              <CardHeader><CardTitle className="text-sm font-bold flex items-center gap-2 text-primary"><Target size={16}/> Hedef Yakınlığı</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium"><span>Aylık Hedef (50 Görev)</span><span>%{Math.min(100, Math.round((stats?.completed / 50) * 100))}</span></div>
                    <ProgressBar value={Math.min(100, Math.round((stats?.completed / 50) * 100))} />
                  </div>
                  <p className="text-xs text-muted-foreground italic text-center">Ayın bitmesine 20 gün kaldı. Mevcut hızla hedefine ulaşacaksın.</p>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}







