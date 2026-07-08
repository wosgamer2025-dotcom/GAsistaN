"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Layout, Box, Database, Archive } from "lucide-react";

export default function SecondBrainPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Second Brain</h1>
      <h2 className="text-sm text-muted-foreground uppercase font-bold tracking-wider">PARA Metodolojisi</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="hover:bg-muted/50 cursor-pointer">
              <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                  <Layout size={18} className="text-blue-500" />
                  <CardTitle>Projects</CardTitle>
              </CardHeader>
          </Card>
          <Card className="hover:bg-muted/50 cursor-pointer">
              <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                  <Box size={18} className="text-green-500" />
                  <CardTitle>Areas</CardTitle>
              </CardHeader>
          </Card>
          <Card className="hover:bg-muted/50 cursor-pointer">
              <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                  <Database size={18} className="text-yellow-500" />
                  <CardTitle>Resources</CardTitle>
              </CardHeader>
          </Card>
          <Card className="hover:bg-muted/50 cursor-pointer">
              <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                  <Archive size={18} className="text-gray-500" />
                  <CardTitle>Archive</CardTitle>
              </CardHeader>
          </Card>
      </div>

      <Card>
          <CardHeader><CardTitle>AI Sınıflandırma</CardTitle></CardHeader>
          <CardContent>
              <p className="text-sm">Gelen bilgiler otomatik olarak sınıflandırılır ve özetlenir.</p>
          </CardContent>
      </Card>
    </div>
  );
}







