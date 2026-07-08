"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { toast } from "sonner";

export default function OutlookSettingsPage() {
  return (
    <div className="p-8">
      <Card>
        <CardHeader><CardTitle>Outlook Entegrasyonu </CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Microsoft Hesabı Bağlantısı</span>
            <Button onClick={() => toast.success("Bağlantı başarılı.")}>Bağlan</Button>
          </div>
          <div className="flex justify-between items-center">
            <span>Takvim Senkronizasyonu</span>
            <Button variant="outline">Açık</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



















