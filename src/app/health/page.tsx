"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Droplet, Pill, Dumbbell, Moon, Smile } from "lucide-react";

export default function HealthPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Sağlık Takibi</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
              <CardContent className="p-4 text-center">
                  <Droplet size={24} className="text-blue-500 mx-auto mb-2"/>
                  <p className="text-xs font-bold">SU</p>
                  <p className="text-lg">1.5 / 2.5 L</p>
              </CardContent>
          </Card>
          <Card>
              <CardContent className="p-4 text-center">
                  <Pill size={24} className="text-red-500 mx-auto mb-2"/>
                  <p className="text-xs font-bold">İLAÇ</p>
                  <p className="text-sm">2 Bekliyor</p>
              </CardContent>
          </Card>
          <Card>
              <CardContent className="p-4 text-center">
                  <Dumbbell size={24} className="text-green-500 mx-auto mb-2"/>
                  <p className="text-xs font-bold">EGZERSİZ</p>
                  <p className="text-sm">30 Dk Yapıldı</p>
              </CardContent>
          </Card>
          <Card>
              <CardContent className="p-4 text-center">
                  <Moon size={24} className="text-purple-500 mx-auto mb-2"/>
                  <p className="text-xs font-bold">UYKU</p>
                  <p className="text-sm">7 Saat 20 Dk</p>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Smile size={18}/> Ruh Hali & Enerji</CardTitle></CardHeader>
          <CardContent><p className="text-sm">Bugünkü modun: Harika! Enerjin: Orta.</p></CardContent>
      </Card>
    </div>
  );
}







