"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { toast } from "sonner";
import { Share2, Star, ThumbsUp } from "lucide-react";

export default function TemplatesPage() {
  const templates = [
    { id: 1, title: "Proje Toplantısı ", category: "İş", rating: 4.5 },
    { id: 2, title: "Sabah Rutini ", category: "Kişisel", rating: 4.8 },
    { id: 3, title: "Satış Takibi ", category: "Satış", rating: 4.2 }
  ];

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Şablon Galerisi </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((t) => (
          <Card key={t.id}>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle>{t.title}</CardTitle>
                    <div className="flex items-center gap-1 text-xs text-yellow-500">
                        <ThumbsUp size={12}/> {t.rating} 
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Kategori: {t.category}</p>
                <div className="flex gap-2">
                    <Button onClick={() => toast.success('Şablon uygulandı.')}>Kullan </Button>
                    <Button variant="outline" onClick={() => toast.info('Şablon paylaşıldı.')} title="Paylaş "><Share2 size={16}/></Button>
                    <Button variant="outline" onClick={() => toast.success('Favorilere eklendi.')} title="Favori "><Star size={16}/></Button>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
          <CardHeader><CardTitle>Topluluk Şablonları </CardTitle></CardHeader>
          <CardContent>
              <p className="text-sm">Yakında topluluk tarafından paylaşılan şablonlara buradan erişebileceksiniz.</p>
          </CardContent>
      </Card>
    </div>
  );
}




















