export interface Location {
    id: string;
    name: string; // Örn: "Ev", "İş", "Market"
    lat: number;
    lng: number;
    radius: number; // Metre cinsinden tetiklenme yarıçapı
    createdAt: string;
}

export interface LocationHistory {
    id: string;
    lat: number;
    lng: number;
    timestamp: string;
}


















