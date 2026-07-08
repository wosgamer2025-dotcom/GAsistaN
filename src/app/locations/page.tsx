"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { toast } from "sonner";
import { Location } from "@/types/location";
import { getSavedLocations, saveLocation, removeLocation, startLocationTracking } from "@/lib/locationService";
import { MapPin, Navigation, Map as MapIcon, Trash2, Plus, Crosshair } from 'lucide-react';

export default function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [newLocName, setNewLocName] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [radius, setRadius] = useState("500");

  useEffect(() => {
    getSavedLocations().then(setLocations);
  }, []);

  const handleGetCurrentLocation = () => {
    if ('geolocation' in navigator) {
      toast.info("Konumunuz bulunuyor...");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLat(pos.coords.latitude.toString());
          setLng(pos.coords.longitude.toString());
          toast.success("Konum bulundu!");
        },
        (err) => toast.error("Konum alınamadı: " + err.message)
      );
    } else {
      toast.error("Tarayıcınız konum servisini desteklemiyor.");
    }
  };

  const handleSave = async () => {
    if (!newLocName || !lat || !lng || !radius) {
      toast.error("Tüm alanları doldurun.");
      return;
    }

    const newLoc: Location = {
      id: crypto.randomUUID(),
      name: newLocName,
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      radius: parseInt(radius),
      createdAt: new Date().toISOString()
    };

    await saveLocation(newLoc);
    setLocations([...locations, newLoc]);
    toast.success("Konum kaydedildi.");
    setNewLocName("");
    setLat("");
    setLng("");
  };

  const handleDelete = async (id: string) => {
    await removeLocation(id);
    setLocations(locations.filter(l => l.id !== id));
    toast.success("Konum silindi.");
  };

  const handleEnableTracking = () => {
    startLocationTracking();
    toast.success("Arka planda konum izleme başlatıldı. ");
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2"><MapIcon /> Konumlar ve Harita </h1>
        <Button variant="outline" onClick={handleEnableTracking}><Navigation size={16} className="mr-2"/> GPS İzlemeyi Başlat</Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Yeni Favori Konum Ekle (Örn: Ev, İş)</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Konum Adı (Ev, İşyeri, Market vb.)" value={newLocName} onChange={e => setNewLocName(e.target.value)} />
            <div className="flex gap-2">
              <Input placeholder="Enlem (Lat)" value={lat} onChange={e => setLat(e.target.value)} type="number" step="any" />
              <Input placeholder="Boylam (Lng)" value={lng} onChange={e => setLng(e.target.value)} type="number" step="any" />
              <Button variant="secondary" onClick={handleGetCurrentLocation}><Crosshair size={18} /></Button>
            </div>
            <Input placeholder="Yarıçap (Metre) - Varsayılan: 500" value={radius} onChange={e => setRadius(e.target.value)} type="number" />
            <Button onClick={handleSave} className="w-full"><Plus size={16} className="mr-2"/> Kaydet</Button>

            {/* Harita Placeholder -  */}
            <div className="mt-4 h-48 bg-muted border flex items-center justify-center rounded text-muted-foreground text-sm">
                Harita Entegrasyonu Alanı (Placeholder - )
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Kayıtlı Konumlar</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {locations.length === 0 && <p className="text-sm text-muted-foreground">Kayıtlı konum bulunmuyor.</p>}
            {locations.map(loc => (
              <div key={loc.id} className="p-3 border rounded flex justify-between items-center bg-muted/30">
                <div className="flex items-center gap-3">
                  <MapPin size={20} className="text-primary" />
                  <div>
                    <h3 className="font-bold">{loc.name}</h3>
                    <p className="text-xs text-muted-foreground">{loc.lat.toFixed(4)}, {loc.lng.toFixed(4)} (Çap: {loc.radius}m)</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-red-500" onClick={() => handleDelete(loc.id)}><Trash2 size={16} /></Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}




















