"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Users, Calendar, ClipboardList, Mic } from "lucide-react";

export default function MeetingsPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Toplantılar</h1>
      
      <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Calendar size={18}/> Ajanda</CardTitle></CardHeader>
          <CardContent>
              <p className="text-sm">Bugünkü toplantı gündemi burada listelenir.</p>
              <Button size="sm" className="mt-4">Toplantı Başlat</Button>
          </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><ClipboardList size={18}/> Aksiyon Maddeleri</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm">Toplantıdan çıkan görevler.</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Users size={18}/> Katılımcılar</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm">Davetli listesi ve durumları.</p>
              </CardContent>
          </Card>
      </div>

      <div className="flex gap-2">
          <Button variant="outline"><Mic size={16} className="mr-2"/> Kaydet</Button>
          <Button variant="outline">Notlar</Button>
          <Button variant="outline">Özet</Button>
          <Button variant="outline">Rapor</Button>
      </div>
    </div>
  );
}







