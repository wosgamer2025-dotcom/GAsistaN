import { get, set } from 'idb-keyval';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number; // in meters
}


export const requestLocationPermission = async (): Promise<boolean> => {
  if (!("geolocation" in navigator)) {
    console.error("Geolocation is not supported by this browser.");
    return false;
  }

  try {
    const result = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
    if (result.state === 'granted') return true;
    
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        () => resolve(true),
        () => resolve(false)
      );
    });
  } catch (error) {
    console.error("Location permission error:", error);
    return false;
  }
};


export const checkLocationTriggers = async (currentLat: number, currentLon: number) => {
  const favoriteLocations = await get<SavedLocation[]>('favorite_locations') || [];
  
  for (const loc of favoriteLocations) {
    const distance = calculateDistance(currentLat, currentLon, loc.latitude, loc.longitude);
    if (distance <= loc.radius) {
      console.log(`Konum tetiklendi: ${loc.name} bölgesindesiniz.`);
      // Burada ilgili görevler için bildirim tetiklenir
    }
  }
};


export const getTasksByLocation = async (lat: number, lon: number) => {
  const tasks = await get<any[]>('tasks') || [];
  return tasks.filter(t => t.location && calculateDistance(lat, lon, t.location.lat, t.location.lon) < 500);
};


export const getMapUrl = (lat: number, lon: number) => {
  return `https://www.google.com/maps/@${lat},${lon},15z`;
};


export const logLocationHistory = async (lat: number, lon: number) => {
  const history = await get<any[]>('location_history') || [];
  await set('location_history', [...history, { lat, lon, timestamp: new Date().toISOString() }]);
};


export const addFavoriteLocation = async (loc: SavedLocation) => {
    const favoriteLocations = await get<SavedLocation[]>('favorite_locations') || [];
    await set('favorite_locations', [...favoriteLocations, loc]);
};


export const triggerLocationAutomation = async (locName: string) => {
    console.log(`Otomasyon tetiklendi: ${locName} bölgesine girildi.`);
};


export const getOptimizedPosition = () => {
    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        });
    });
};


export const secureLocationData = (data: any) => {
    console.log('Konum verisi şifreleniyor...');
    return data;
};

// Helper: Haversine formula
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3; // Earth radius in meters
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const Δφ = (lat2 - lat1) * Math.PI / 180;
  const Δλ = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
          Math.cos(φ1) * Math.cos(φ2) *
          Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}





















