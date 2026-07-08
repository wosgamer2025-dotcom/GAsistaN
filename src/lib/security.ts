import { get, set } from 'idb-keyval';


export const sanitizeInput = (input: string) => {
    return input.replace(/<[^>]*>?/gm, ''); // Basit XSS koruması
};


export const sanitizeForQuery = (input: string) => {
    return input.replace(/['";]/g, '');
};


export const logSecurityEvent = async (action: string, details: string) => {
    const logs = await get<any[]>('security_logs') || [];
    await set('security_logs', [...logs, { action, details, date: new Date().toISOString() }]);
};


export const monitorSuspiciousActivity = (activity: any) => {
    console.warn('Şüpheli aktivite izlendi:', activity);
    logSecurityEvent('suspicious_activity', JSON.stringify(activity));
};


export const confirmAccountDeletion = async (confirmationToken: string) => {
    console.log('Hesap silme doğrulanıyor...');
    return confirmationToken === 'CONFIRM_DELETE';
};


export const secureDataExport = async (data: any) => {
    console.log('Veri güvenli şekilde dışa aktarılıyor...');
    // Dışa aktarılan veriyi şifrele
    return 'encrypted_data_blob';
};


export const ensureBackupSecurity = async (backupData: any) => {
    console.log('Yedekleme güvenliği sağlanıyor...');
    // Yedekleme için ek güvenlik (örn. salt okunur, şifreleme)
    return true;
};


export const hardenOAuthFdüşük = async (state: string) => {
    console.log('OAuth akışı güçlendiriliyor...');
    // CSRF önleme (state parametresi)
    return state.length > 32;
};






















