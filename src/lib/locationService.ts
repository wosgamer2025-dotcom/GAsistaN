import { get, set } from 'idb-keyval';
import { Location, LocationHistory } from '@/types/location';
import { Task } from '@/types/task';
import { getTasks } from './taskStorage';
import { sendNotification } from './notificationService';


export const getSavedLocations = async (): Promise<Location[]> => {
    return await get<Location[]>('saved_locations') || [];
};

export const saveLocation = async (location: Location) => {
    const locations = await getSavedLocations();
    locations.push(location);
    await set('saved_locations', locations);
};

export const removeLocation = async (id: string) => {
    const locations = await getSavedLocations();
    await set('saved_locations', locations.filter(l => l.id !== id));
};


export const logLocationHistory = async (lat: number, lng: number) => {
    const history = await get<LocationHistory[]>('location_history') || [];
    history.push({
        id: crypto.randomUUID(),
        lat,
        lng,
        timestamp: new Date().toISOString()
    });
    // Optimizasyon: Sadece son 50 konumu tut 
    if (history.length > 50) history.shift();
    await set('location_history', history);
};

// Mesafe ölçümü (Haversine formülü)
const getDistanceInMeters = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
};


export const evaluateLocationTriggers = async (currentLat: number, currentLng: number) => {
    await logLocationHistory(currentLat, currentLng);
    
    const tasks = await getTasks() || [];
    const locations = await getSavedLocations();

    const locationTasks = tasks.filter(t => t.location_id && t.status !== 'tamamlandı');

    for (const task of locationTasks) {
        const targetLoc = locations.find(l => l.id === task.location_id);
        if (!targetLoc) continue;

        const distance = getDistanceInMeters(currentLat, currentLng, targetLoc.lat, targetLoc.lng);
        const isInside = distance <= targetLoc.radius;

        // Önceki durumu kontrol et (İçeride miydi dışarıda mıydı?)
        const stateKey = `task_loc_state_${task.id}`;
        const wasInside = await get<boolean>(stateKey) || false;

        if (isInside && !wasInside && task.location_trigger === 'varış') {
            
            sendNotification({ title: 'Konum Hatırlatıcısı', body: `${targetLoc.name} konumuna ulaştınız: ${task.title}` });
            await set(stateKey, true);
        } else if (!isInside && wasInside && task.location_trigger === 'ayrılış') {
            sendNotification({ title: 'Konum Hatırlatıcısı', body: `${targetLoc.name} konumundan ayrıldınız: ${task.title}` });
            await set(stateKey, false);
        } else if (isInside !== wasInside) {
            // Durum değişti ama trigger ile eşleşmedi, sadece state'i güncelle
            await set(stateKey, isInside);
        }
    }
};

// Tarayıcı GPS İzleme 
export const startLocationTracking = () => {
    if ('geolocation' in navigator) {
        navigator.geolocation.watchPosition(
            (pos) => {
                evaluateLocationTriggers(pos.coords.latitude, pos.coords.longitude);
            },
            (err) => console.error("Konum izni alınamadı:", err),
            { enableHighAccuracy: false, maximumAge: 60000, timeout: 30000 } // Optimizasyonlu ayarlar
        );
    }
};





















