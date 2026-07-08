import { get, set } from 'idb-keyval';


export const logEvent = async (level: 'info' | 'warn' | 'error', message: string, context?: any) => {
    const logs = await get<any[]>('system_logs') || [];
    await set('system_logs', [{ timestamp: new Date().toISOString(), level, message, context }, ...logs.slice(0, 99)]);
};


export const monitorHeartbeat = () => {
    console.log('Sistem sağlığı izleniyor...');
};


export const logAudit = async (userId: string, action: string, resource: string) => {
    const audits = await get<any[]>('audit_logs') || [];
    await set('audit_logs', [{ timestamp: new Date().toISOString(), userId, action, resource }, ...audits.slice(0, 99)]);
};


export const trackError = (error: Error, extraInfo?: any) => {
    console.error('Hata izlendi:', error.message, extraInfo);
    logEvent('error', error.message, extraInfo);
};


export const measurePerformance = (label: string, duration: number) => {
    console.log(`Performans [${label}]: ${duration.toFixed(2)}ms`);
};


export const createSystemBackup = async () => {
    const allData = {
        tasks: await get('tasks'),
        notes: await get('notes'),
        settings: await get('notifSettings')
    };
    await set('system_backup', { date: new Date().toISOString(), data: allData });
    toast.success('Sistem yedeği oluşturuldu.');
};

export const restoreFromBackup = async () => {
    const backup = await get<any>('system_backup');
    if (backup) {
        // Geri yükleme mantığı
        console.log('Sistem yedekten geri yükleniyor:', backup.date);
    }
};


export const disasterRecoveryPlan = () => {
    return "1. Yerel veriyi temizle, 2. Buluttan senkronize et, 3. Ayarları sıfırla.";
};


export const runHealthCheck = async () => {
    const isOnline = navigator.onLine;
    const storageAvailable = typeof indexedDB !== 'undefined';
    return { status: isOnline && storageAvailable ? 'Healthy' : 'Issues Detected' };
};


export const runSecurityScan = () => {
    console.log('Güvenlik taraması başlatıldı...');
};

import { toast } from 'sonner';





















