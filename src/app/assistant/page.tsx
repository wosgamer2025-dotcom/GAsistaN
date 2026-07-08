"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { generateDailySummary, getOverdueSummary, getUpcomingSummary, getCriticalSummary, getPrioritySuggestions, analyzeDeferralRisk, analyzeTaskDensity, getTaskConflicts, generateDayStartSummary, generateDayEndSummary, generateWeeklyReview } from '@/lib/assistantService';
import { SuggestionCard } from '@/components/SuggestionCard';
import { Sparkles } from 'lucide-react';


export default function AssistantPage() {
  const [data, setData] = useState<Record<string, any>>({});

  useEffect(() => {
    const fetchData = async () => {
        const [daily, overdue, upcoming, critical, suggestions, deferRisk, density, conflicts, startSum, endSum, weeklyRev] = await Promise.all([
            generateDailySummary(), getOverdueSummary(), getUpcomingSummary(),
            getCriticalSummary(), getPrioritySuggestions(), analyzeDeferralRisk(),
            analyzeTaskDensity(), getTaskConflicts(),
            generateDayStartSummary(), generateDayEndSummary(), generateWeeklyReview()
        ]);
        setData({ daily, overdue, upcoming, critical, suggestions, deferRisk, density, conflicts, startSum, endSum, weeklyRev });
    };
    fetchData();
  }, []);

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-black tracking-tight mb-6">Asistan Özetleri</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
              <CardHeader><CardTitle className="text-sm font-bold">Bugün Özeti</CardTitle></CardHeader>
              <CardContent className='space-y-1'>
                  <p className="text-sm">Toplam: {data.daily?.total || 0}</p>
                  <p className="text-sm">Tamamlanan: {data.daily?.completed || 0}</p>
                  <p className="text-sm text-destructive">Geciken: {data.daily?.overdue || 0}</p>
              </CardContent>
          </Card>

          <Card>
              <CardHeader><CardTitle className="text-sm font-bold text-destructive">Gecikenler</CardTitle></CardHeader>
              <CardContent className='space-y-1'>
                  <p className="text-2xl font-black">{data.overdue?.count || 0}</p>
                  <div className="text-[10px] text-muted-foreground truncate">
                      {data.overdue?.titles?.join(', ')}
                  </div>
              </CardContent>
          </Card>

          <Card>
              <CardHeader><CardTitle className="text-sm font-bold text-primary">Kritik Görevler</CardTitle></CardHeader>
              <CardContent className='space-y-1'>
                  <p className="text-2xl font-black">{data.critical?.count || 0}</p>
                  <div className="text-[10px] text-muted-foreground truncate">
                      {data.critical?.titles?.join(', ')}
                  </div>
              </CardContent>
          </Card>
      </div>

      <Card className="border-none shadow-xl bg-primary text-primary-foreground">
          <CardHeader><CardTitle className="text-lg font-bold flex items-center gap-2"><Sparkles size={20}/> AI Değerlendirmesi</CardTitle></CardHeader>
          <CardContent className='space-y-4'>
              <div className="grid gap-2">
                {data.startSum && <p className="text-sm font-medium border-l-2 border-white/30 pl-3">· {data.startSum}</p>}
                {data.endSum && <p className="text-sm font-medium border-l-2 border-white/30 pl-3">· {data.endSum}</p>}
                {data.weeklyRev && <p className="text-sm font-medium border-l-2 border-white/30 pl-3">· {data.weeklyRev}</p>}
              </div>
          </CardContent>
      </Card>
    </div>
  );
}




















