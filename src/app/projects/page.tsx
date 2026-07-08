"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { ProgressBar } from "@/components/ProgressBar";
import { toast } from "sonner";
import { FileText, BookOpen, BarChart, Archive, Layout } from "lucide-react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Proje G Asistan ", progress: 45 },
    { id: 2, title: "E-Ticaret Sitesi", progress: 80 }
  ]);

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Proje panel </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <Card key={p.id}>
            <CardHeader><CardTitle>{p.title}</CardTitle></CardHeader>
            <CardContent>
                <ProgressBar value={p.progress} />
                <p className="text-sm mt-2 font-medium">{p.progress}% İlerleme </p>
                
                <div className="grid grid-cols-2 gap-2 mt-4">
                    <Button size="xs" variant="outline" className="justify-start gap-2"><Layout size={14}/> Görevler </Button>
                    <Button size="xs" variant="outline" className="justify-start gap-2"><FileText size={14}/> Dosyalar </Button>
                    <Button size="xs" variant="outline" className="justify-start gap-2"><BookOpen size={14}/> Notlar </Button>
                    <Button size="xs" variant="outline" className="justify-start gap-2"><BarChart size={14}/> Raporlar </Button>
                </div>

                <div className="flex gap-2 mt-2">
                    <Button size="xs" variant="ghost" className="gap-2 text-muted-foreground"><Archive size={14}/> Arşivle </Button>
                    <Button size="xs" variant="ghost" className="gap-2 text-muted-foreground"><Layout size={14}/> Şablon </Button>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button className="w-full" onClick={() => toast.success('Yeni proje ekranı açıldı.')}>Yeni Proje Oluştur</Button>
    </div>
  );
}




















