"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { CheckCircle2, Flame, Award, BarChart3, Calendar, Target } from "lucide-react";
import { toast } from "sonner";

export default function HabitsPage() {
  const [habits, setHabits] = useState([
    { id: 1, title: "Kitap Oku", streak: 5, completedToday: true },
    { id: 2, title: "Su İç", streak: 12, completedToday: false }
  ]);

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Alışkanlık Yönetimi</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {habits.map((h) => (
          <Card key={h.id}>
            <CardContent className="p-4 flex items-center justify-between">
                <div>
                    <p className="font-bold">{h.title}</p>
                    <div className="flex items-center gap-1 text-orange-500 text-sm font-medium">
                        <Flame size={14}/> {h.streak} Günlük Seri
                    </div>
                </div>
                <Button 
                    variant={h.completedToday ? "default" : "outline"} 
                    size="sm"
                    onClick={() => {
                        const updated = habits.map(item => item.id === h.id ? {...item, completedToday: !item.completedToday} : item);
                        setHabits(updated);
                        if (!h.completedToday) toast.success('Harika! Alışkanlık tamamlandı.');
                    }}
                >
                    <CheckCircle2 className="mr-2 h-4 w-4"/> {h.completedToday ? 'Bitti' : 'Tamamla'}
                </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-muted/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Award size={24} className="text-yellow-500 mb-2"/>
                  <p className="text-xs font-bold uppercase">Rozetler</p>
              </CardContent>
          </Card>
          <Card className="bg-muted/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <BarChart3 size={24} className="text-blue-500 mb-2"/>
                  <p className="text-xs font-bold uppercase">Analiz</p>
              </CardContent>
          </Card>
          <Card className="bg-muted/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Calendar size={24} className="text-green-500 mb-2"/>
                  <p className="text-xs font-bold uppercase">Takvim</p>
              </CardContent>
          </Card>
          <Card className="bg-muted/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Target size={24} className="text-purple-500 mb-2"/>
                  <p className="text-xs font-bold uppercase">Hedefler</p>
              </CardContent>
          </Card>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
          <p className="text-sm text-blue-800"><strong>Öneri:</strong> Sabah rutinlerini %10 daha erken başlatman verimliliğini artırabilir.</p>
      </div>

      <Button className="w-full" onClick={() => toast.success('Yeni alışkanlık ekranı açıldı.')}>Yeni Alışkanlık Ekle</Button>
    </div>
  );
}







