"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { ProgressBar } from "@/components/ProgressBar";
import { Award, Zap, Trophy, TrendingUp, Settings } from "lucide-react";
import { Button } from "@/ui/Button";

export default function GamificationPage() {
  const [userLevel, setUserLevel] = useState({ level: 5, xp: 450, maxXp: 1000 });

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Karakter Gelişimi</h1>
        <Button variant="ghost" size="icon" title="Ayarlar"><Settings size={20}/></Button>
      </div>

      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-6 flex items-center gap-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold border-2 border-white/40 shadow-xl">
                {userLevel.level}
            </div>
            <div className="flex-1">
                <p className="text-lg font-bold mb-1 italic">Pro Asistan</p>
                <ProgressBar value={(userLevel.xp / userLevel.maxXp) * 100} className="bg-white/20" />
                <p className="text-sm mt-2 font-medium">{userLevel.xp} / {userLevel.maxXp} XP</p>
            </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Trophy size={18}/> Rozetler</CardTitle></CardHeader>
              <CardContent className="flex gap-4">
                  <div className="text-center">
                    <Award className="text-yellow-500 mb-1" size={40} />
                    <p className="text-[10px] font-bold">HIZLI BİTİRİCİ</p>
                  </div>
                  <div className="text-center">
                    <Zap className="text-blue-500 mb-1" size={40} />
                    <p className="text-[10px] font-bold">SABAH İNSANI</p>
                  </div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp size={18}/> Başarılar</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1 font-medium"><span>100 Görev Tamamla</span><span>85/100</span></div>
                    <ProgressBar value={85} size="sm" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1 font-medium"><span>Haftalık Seri</span><span>4/7</span></div>
                    <ProgressBar value={57} size="sm" />
                  </div>
              </CardContent>
          </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-green-50 border-green-100">
              <CardContent className="p-4">
                  <p className="text-sm text-green-800 font-medium"><strong>Motivasyon:</strong> Harika gidiyorsun! Bugün 3 görev daha tamamlarsan bir sonraki seviyeye çok yaklaşacaksın.</p>
              </CardContent>
          </Card>
          <Card className="bg-blue-50 border-blue-100">
              <CardContent className="p-4">
                  <p className="text-sm text-blue-800 font-medium"><strong>İstatistik:</strong> Geçen haftaya göre %12 daha verimlisin.</p>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}







