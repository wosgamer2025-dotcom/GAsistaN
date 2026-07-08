"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { Book, Search, Network } from "lucide-react";

export default function KnowledgePage() {
  const [search, setSearch] = useState("");

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Bilgi Bankası</h1>
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <Input placeholder="Bilgi bankasında ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Book size={18}/> Bilgi Kartları</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm">Hızlı erişim için notlar ve veriler.</p>
                  <Button size="sm" variant="outline" className="mt-2">Yeni Kart</Button>
              </CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Network size={18}/> Bilgi Grafiği</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm">Notlar arası ilişkileri görselleştirin.</p>
                  <Button size="sm" variant="outline" className="mt-2">Grafiği Gör</Button>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader><CardTitle>Kategoriler & Etiketler</CardTitle></CardHeader>
          <CardContent className="flex gap-2">
              <div className="p-2 border rounded text-xs bg-muted">Yazılım</div>
              <div className="p-2 border rounded text-xs bg-muted">Sağlık</div>
          </CardContent>
      </Card>
    </div>
  );
}







