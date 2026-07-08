"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { ProgressBar } from "@/components/ProgressBar";
import { toast } from "sonner";
import { BarChart2, TrendingUp } from "lucide-react";

export default function GoalsPage() {
  const [goals, setGoals] = useState([
    { id: 1, title: "Günlük Hedef", progress: 75, type: "daily" },
    { id: 2, title: "Haftalık Hedef", progress: 40, type: "weekly" },
    { id: 3, title: "Aylık Hedef", progress: 20, type: "monthly" },
    { id: 4, title: "Yıllık Hedef", progress: 10, type: "yearly" }
  ]);

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Hedef Yönetimi</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((g) => (
          <Card key={g.id}>
            <CardHeader><CardTitle>{g.title}</CardTitle></CardHeader>
            <CardContent>
                <ProgressBar value={g.progress} />
                <p className="text-sm mt-2 font-medium">{g.progress}% Tamamlandı</p>
                <p className="text-xs text-muted-foreground mt-1">KPI: Hedeflenen çıktı oranı %90</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><BarChart2 size={18}/> Hedef Raporları</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm">Başarı Oranı: %55</p>
                  <Button variant="outline" size="sm" className="mt-2">Raporu İndir</Button>
              </CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp size={18}/> Öneriler</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm">Haftalık hedefini %20 artırabilirsin.</p>
                  <Button variant="outline" size="sm" className="mt-2">Öneriyi Uygula</Button>
              </CardContent>
          </Card>
      </div>

      <Button className="w-full" onClick={() => toast.success('Yeni hedef formu açıldı.')}>Yeni Hedef Oluştur</Button>
    </div>
  );
}







