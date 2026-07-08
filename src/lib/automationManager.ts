import { get, set } from 'idb-keyval';
import { getTasks, saveTasks } from '@/lib/taskStorage';
import { Task } from '@/types/task';


export interface AutomationRule {
    id: string;
    trigger: 'task_completed' | 'event_started' | 'email_received';
    condition?: string;
    action: 'create_task' | 'send_notification' | 'update_category';
    action_data: any;
}

export const addAutomationRule = async (rule: AutomationRule) => {
    const rules = await get<AutomationRule[]>('automation_rules') || [];
    await set('automation_rules', [...rules, rule]);
    console.log(`Yeni otomasyon kuralı eklendi: ${rule.trigger} -> ${rule.action}`);
};


export const createAutoTask = async (title: string, description: string) => {
    const newTask: Partial<Task> = {
        id: crypto.randomUUID(),
        title,
        description,
        source: 'manuel',
        status: 'bekliyor',
        priority: 'orta',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        followup_enabled: false
    };

    const tasks = await getTasks() || [];
    await saveTasks( [...tasks, newTask as Task]);
    console.log(`Otomatik görev oluşturuldu: ${title}`);
};


export const autoAssignCategory = (taskTitle: string) => {
    if (taskTitle.toLowerCase().includes('fatura')) return 'Finans';
    if (taskTitle.toLowerCase().includes('toplantı')) return 'İş';
    return 'Genel';
};


export const autoAssignTags = (taskTitle: string) => {
    if (taskTitle.toLowerCase().includes('acil')) return ['acil'];
    return [];
};


export const triggerAutofollowup = async (taskId: string) => {
    console.log(`Görev için otomatik takip oluşturuluyor: ${taskId}`);
};


export const triggerAutoNotification = async (title: string, body: string) => {
    console.log('Otomatik bildirim tetiklendi:', title);
};


export const processCalendarAutomations = async (event: any) => {
    console.log('Takvim etkinliği için otomasyon kontrol ediliyor:', event.title);
};


export const processEmailAutomations = async (email: any) => {
    console.log('E-posta için otomasyon kontrol ediliyor:', email.subject);
};


export const processTaskAutomations = async (task: Task) => {
    console.log('Görev değişimi için otomasyon kontrol ediliyor:', task.title);
};


export const evaluateUserRules = async (triggerData: any) => {
    console.log('Kullanıcı kuralları değerlendiriliyor...');
};


export const logAutomationActivity = async (action: string) => {
    const history = await get<any[]>('automation_history') || [];
    await set('automation_history', [{ date: new Date().toISOString(), action }, ...history]);
};


export const handleAutomationError = async (error: any) => {
    console.error('Otomasyon hatası:', error);
    await logAutomationActivity(`Hata: ${error.message}`);
};


export const monitorAutomationPerformance = async (startTime: number) => {
    const duration = performance.now() - startTime;
    console.log(`Otomasyon işlem süresi: ${duration.toFixed(2)}ms`);
};





















