"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { toast } from "sonner";

export default function GmailSettingsPage() {
  return (
    <div className="p-8">
      <Card>
        <CardHeader><CardTitle>Gmail Entegrasyonu </CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>E-posta Okuma İzni</span>
            <Button onClick={() => toast.success("İzin verildi.")}>İzin Ver</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



















