"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Receipt, CreditCard, Wallet, Calendar } from "lucide-react";

export default function FinancePage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Finans Yönetimi</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 text-red-500"><Receipt size={18}/> Faturalar</CardTitle></CardHeader>
              <CardContent><p className="text-2xl font-bold">₺1.250</p><p className="text-xs text-muted-foreground">3 ödenmemiş fatura</p></CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 text-blue-500"><CreditCard size={18}/> Kredi Kartı</CardTitle></CardHeader>
              <CardContent><p className="text-2xl font-bold">₺8.400</p><p className="text-xs text-muted-foreground">Son ödeme: 15 Haz</p></CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 text-green-500"><Wallet size={18}/> Gelir/Gider</CardTitle></CardHeader>
              <CardContent><p className="text-2xl font-bold">₺4.500</p><p className="text-xs text-muted-foreground">Bu ayki net durum</p></CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Calendar size={18}/> Finansal Takvim</CardTitle></CardHeader>
          <CardContent><p className="text-sm">Yaklaşan ödemeler ve hatırlatmalar.</p></CardContent>
      </Card>
    </div>
  );
}







