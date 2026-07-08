import { get, set } from 'idb-keyval';
import { getTasks, saveTasks } from '@/lib/taskStorage';
import { Task, Status } from '@/types/task';
import { toast } from 'sonner';

export const checkOverdueTasks = async () => {
    const tasks = await getTasks() || [];
    const now = new Date();
    
    let updated = false;
    const updatedTasks = tasks.map(t => {
        if (t.status !== 'tamamlandı' && t.status !== 'iptal-edildi' && t.due_date && new Date(t.due_date) < now) {
            updated = true;
            return { ...t, status: 'gecikmiş' as const, updated_at: now.toISOString() };
        }
        return t;
    });

    if (updated) {
        await saveTasks( updatedTasks);
    }
};

export const incrementDeferCount = (task: Task): Task => {
    return { 
        ...task, 
        defer_count: (task.defer_count || 0) + 1,
        status: 'ertelendi'
    };
};

export const updateTaskStatus = async (taskId: string, newStatus: Status, action: string) => {
    const tasks = await getTasks() || [];
    const now = new Date().toISOString();
    const nowLocale = new Date().toLocaleString('tr-TR');

    const updatedTasks = tasks.map(t => {
        if (t.id === taskId) {
            return { 
                ...t, 
                status: newStatus, 
                updated_at: now,
                activity_history: [...(t.activity_history || []), { date: nowLocale, action }]
            };
        }
        return t;
    });

    await saveTasks( updatedTasks);
    toast.success(`Görev durumu güncellendi.`);
    
    toast.info('Sistem bildirimi: Görev durumu güncellendi.');
    return updatedTasks;
};


export const getSmartDeferralSuggestion = (task: Task) => {
    if (task.status === 'gecikmiş') return 'Hemen';
    if (task.priority === 'yüksek') return '1 saat';
    return 'Yarın';
};


export const trackDeferralAnalytics = (task: Task, reason: string) => {
    console.log(`Erteleme analizi: ${task.id} - ${reason} - Sayı: ${task.defer_count || 0}`);
};


export const DEFAULT_REMINDER_TIME_MINUTES = 15;


export const createNewReminderDate = (task: Task, minutesBefore: number) => {
    return new Date(new Date(task.due_date || '').getTime() - minutesBefore * 60000).toISOString();
};

export const addReminder = (task: Task, minutesBefore?: number): Task => {
    const timeInMinutes = minutesBefore || DEFAULT_REMINDER_TIME_MINUTES;
    const reminderTime = createNewReminderDate(task, timeInMinutes);
    
    console.log(`Hatırlatma oluşturuldu: ${task.title} - ${reminderTime}`);
    const newReminder = { id: crypto.randomUUID(), time: reminderTime, sent: false };
    
    return {
        ...task,
        reminders: [...(task.reminders || []), newReminder]
    };
};


export const checkSilentHours = () => {
    const hour = new Date().getHours();
    return hour >= 23 || hour < 7;
};


export const processReminderQueue = async () => {
    const startTime = performance.now();
    const tasks = await getTasks() || [];
    const now = new Date();
    
    let tasksUpdated = false;
    let processedCount = 0;
    const updatedTasks = tasks.map(task => {
        if (!task.reminders) return task;

        const updatedReminders = task.reminders.map(reminder => {
            if ((!reminder.sent || reminder.failed) && new Date(reminder.time) <= now) {
                
                if (checkSilentHours()) {
                    console.log(`Sessiz saatte, hatırlatma ertelendi: ${task.title}`);
                    return { ...reminder, failed: true };
                }

                try {
                    
                    toast(`Hatırlatma: ${task.title}`, {
                        action: {
                            label: 'Tamamla',
                            onClick: () => updateTaskStatus(task.id, 'tamamlandı', 'Bildirimden tamamlandı'),
                        },
                        cancel: {
                            label: 'Ertele',
                            onClick: () => updateTaskStatus(task.id, 'ertelendi', 'Bildirimden ertelendi'),
                        }
                    });
                    console.log(`Bildirim gönderildi: ${task.title} - ${reminder.time}`);
                    processedCount++;
                    return { ...reminder, sent: true, failed: false };
                } catch (error) {
                    
                    console.error(`Bildirim gönderilemedi: ${task.title}`);
                    tasksUpdated = true;
                    return { ...reminder, sent: false, failed: true };
                }
            }
            return reminder;
        });

        if (JSON.stringify(task.reminders) !== JSON.stringify(updatedReminders)) {
            tasksUpdated = true;
        }

        return { ...task, reminders: updatedReminders };
    });
    
    
    const duration = performance.now() - startTime;
    console.log(`Hatırlatma kuyruğu işlendi: ${processedCount} hatırlatıcı, süre: ${duration.toFixed(2)}ms`);

    if (tasksUpdated) {
        await saveTasks( updatedTasks);
    }
};


export const editReminder = (task: Task, reminderId: string, newTime: string): Task => {
    return {
        ...task,
        reminders: task.reminders?.map(r => r.id === reminderId ? { ...r, time: newTime } : r)
    };
};


export const deleteReminder = (task: Task, reminderId: string): Task => {
    return {
        ...task,
        reminders: task.reminders?.filter(r => r.id !== reminderId)
    };
};

export const updateCalendarEvent = (task: Task, eventId: string) => {
    console.log(`Takvim etkinliği güncellendi: ${eventId}`);
};





















