"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Code, Key, Globe, Shield, Puzzle, ShoppingCart, Wrench } from "lucide-react";
import { toast } from "sonner";

export default function ApiPortalPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Platform & Ekosistem</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Puzzle size={18}/> Plugin Sistemi</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">Uygulamanızı yeni yeteneklerle genişletin.</p>
                  <Button variant="outline">Eklenti Yükle</Button>
              </CardContent>
          </Card>
          <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><ShoppingCart size={18}/> Marketplace</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">Topluluk tarafından üretilen modülleri keşfedin.</p>
                  <Button variant="outline">Mağazaya Git</Button>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Wrench size={18}/> SDK & Geliştirici Araçları</CardTitle></CardHeader>
          <CardContent>
              <p className="text-sm">G Asistan için kendi modüllerinizi geliştirin.</p>
              <div className="flex gap-2 mt-4">
                <Button variant="link" className="p-0">SDK İndir</Button>
                <span>•</span>
                <Button variant="link" className="p-0">CLI Araçları</Button>
              </div>
          </CardContent>
      </Card>

      <div className="p-4 bg-primary/5 border rounded-lg text-center">
          <p className="text-sm font-bold tracking-tight">G ASİSTAN EKOSİSTEMİ</p>
          <p className="text-xs text-muted-foreground">Açık Entegrasyon Platformu v1.0</p>
      </div>
    </div>
  );
}







