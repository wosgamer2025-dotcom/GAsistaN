"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { FileText, FileSpreadsheet, Send, Calendar } from "lucide-react";
import { toast } from "sonner";

export default function ReportsPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Raporlama Merkezi</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
              <CardHeader><CardTitle>Performans Raporu</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm mb-4">Üretkenlik puanı ve görev tamamlama detayları.</p>
                  <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => toast.success("PDF Hazırlanıyor...")}><FileText size={14} className="mr-2"/> PDF</Button>
                      <Button size="sm" variant="outline" onClick={() => toast.success("Excel Hazırlanıyor...")}><FileSpreadsheet size={14} className="mr-2"/> Excel</Button>
                  </div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle>Hedef & Alışkanlık</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm mb-4">Hedeflere ulaşma oranı ve alışkanlık serileri.</p>
                  <Button size="sm" variant="outline" onClick={() => toast.success("CSV Hazırlanıyor...")}>CSV Olarak İndir</Button>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Send size={18}/> Otomatik Raporlama</CardTitle></CardHeader>
          <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                  <span>Haftalık Özet E-postası</span>
                  <Button variant="outline">Planla</Button>
              </div>
          </CardContent>
      </Card>
    </div>
  );
}







