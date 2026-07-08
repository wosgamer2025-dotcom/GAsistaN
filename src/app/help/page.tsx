"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { toast } from "sonner";

export default function HelpPage() {
  const [search, setSearch] = useState("");

  const faqs = [
    { q: "G Asistan nedir?", a: "Kişisel üretkenlik asistanıdır." },
    { q: "Nasıl görev eklerim?", a: "Sesli veya metinle hızlıca ekleyebilirsiniz." }
  ];

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Yardım Merkezi </h1>
      <Input placeholder="Yardım ara... " value={search} onChange={(e) => setSearch(e.target.value)} />

      <Card>
        <CardHeader><CardTitle>Sıkça Sorulan Sorular </CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i}>
              <p className="font-semibold">{f.q}</p>
              <p className="text-sm text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Button variant="outline" onClick={() => toast.info('Ürün turu başlatılıyor...')}>Ürün Turu </Button>
        <Button variant="outline" onClick={() => toast.info('Eğitim modülü açılıyor...')}>Eğitim Modülü </Button>
        <Button variant="outline" onClick={() => toast.info('Kullanım sihirbazı başlatılıyor...')}>Kullanım Sihirbazı </Button>
        <Button variant="outline" onClick={() => toast.info('Demo görevler oluşturuluyor...')}>Demo Görevler </Button>
      </div>
      
      <Card>
          <CardHeader><CardTitle>Kullanım Rehberi </CardTitle></CardHeader>
          <CardContent>
              <p className="text-sm">İlk haftanız için öneriler burada listelenir.</p>
          </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center">Tüm hakları saklıdır &copy; 2024</p>
    </div>
  );
}




















