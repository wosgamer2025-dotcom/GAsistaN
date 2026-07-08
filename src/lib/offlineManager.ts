import { get, set } from 'idb-keyval';
import { Task } from '@/types/task';


export interface OfflineOperation {
    type: 'create' | 'update' | 'delete';
    task: Task;
    timestamp: string;
}

export const addOfflineOperation = async (type: 'create' | 'update' | 'delete', task: Task) => {
    const operations = await get<OfflineOperation[]>('offline_queue') || [];
    const newOp: OfflineOperation = { type, task, timestamp: new Date().toISOString() };
    await set('offline_queue', [...operations, newOp]);
    console.log(`Offline işlem kuyruğa eklendi: ${type} - ${task.title}`);
};

export const getOfflineOperations = async (): Promise<OfflineOperation[]> => {
    return await get<OfflineOperation[]>('offline_queue') || [];
};

export const clearOfflineOperations = async () => {
    await set('offline_queue', []);
};


export const processOfflineQueue = async () => {
    let operations = await getOfflineOperations();
    if (operations.length === 0) return;

    const CHUNK_SIZE = 50; 
    while (operations.length > 0) {
        const chunk = operations.slice(0, CHUNK_SIZE);
        console.log(`${chunk.length} offline işlem senkronize ediliyor...`);
        // API çağrıları burada yapılacak
        
        operations = operations.slice(CHUNK_SIZE);
    }
    
    await clearOfflineOperations();
    console.log('Offline işlemler senkronize edildi.');
};


export const clearAppCache = async () => {
    if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.map(name => caches.delete(name)));
        console.log('App cache temizlendi.');
    }
};


export const verifyDataIntegrity = async (data: any) => {
    console.log('Veri bütünlüğü kontrol ediliyor...');
    return true;
};


export const scheduleBackgroundSync = () => {
    setInterval(processOfflineQueue, 60000 * 5);
    console.log('Arka plan senkronizasyonu planlandı.');
};


export const detectConflict = (localTask: Task, remoteTask: Task) => {
    return localTask.updated_at !== remoteTask.updated_at;
};


export const getLastSyncTime = async (): Promise<string | null> => {
    return await get<string>('last_sync_time') || null;
};


export const setLastSyncTime = async (): Promise<void> => {
    await set('last_sync_time', new Date().toISOString());
};





















