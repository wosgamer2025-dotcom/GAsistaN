"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { User, Phone, Cake, Star } from "lucide-react";

export default function ContactsPage() {
  const contacts = [
    { id: 1, name: "Ahmet Yılmaz", category: "İş", lastContact: "2 gün önce", isVip: true },
    { id: 2, name: "Zeynep Kaya", category: "Aile", birthday: "12 Haziran", isVip: false }
  ];

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Kişiler</h1>
      <div className="grid gap-4">
        {contacts.map((c) => (
          <Card key={c.id}>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2"><User size={18}/> {c.name}</CardTitle>
                    {c.isVip && <Star size={16} className="text-yellow-500 fill-yellow-500"/>}
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-xs text-muted-foreground">Kategori: {c.category}</p>
                {c.lastContact && <p className="text-xs">Son Görüşme: {c.lastContact}</p>}
                {c.birthday && <p className="text-xs text-blue-500 flex items-center gap-1"><Cake size={12}/> {c.birthday}</p>}
                <div className="flex gap-2 mt-4">
                    <Button size="xs" variant="outline">Notlar</Button>
                    <Button size="xs" variant="outline">Görevler</Button>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Button className="w-full">Yeni Kişi Ekle</Button>
    </div>
  );
}







