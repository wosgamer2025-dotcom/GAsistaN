import { Task, Taskfollowup } from '@/types/task';
import { get, set } from 'idb-keyval';
import { getTasks, saveTasks } from '@/lib/taskStorage';
import { toast } from 'sonner';


export const createfollowup = async (task: Task, question: string, time: string) => {
    const newfollowup: Taskfollowup = {
        id: crypto.randomUUID(),
        task_id: task.id,
        followup_time: time,
        question: question,
        created_at: new Date().toISOString()
    };
    
    // Göreve ekle
    const tasks = await getTasks() || [];
    const updatedTasks = tasks.map(t => t.id === task.id ? { ...t, followups: [...(t.followups || []), newfollowup] } : t);
    await saveTasks( updatedTasks);
};


export const sendfollowupNotification = (task: Task, followup: Taskfollowup) => {
    toast(`Takip: ${task.title}`, {
        description: followup.question,
        action: {
            label: 'Evet',
            onClick: () => handlefollowupResponse(task.id, followup.id, 'evet'),
        },
        cancel: {
            label: 'Hayır',
            onClick: () => handlefollowupResponse(task.id, followup.id, 'hayır'),
        }
    });
};


export const handlefollowupResponse = async (taskId: string, followupId: string, response: 'evet' | 'hayır' | 'ertele' | 'iptal') => {
    const tasks = await getTasks() || [];
    const updatedTasks = tasks.map(t => {
        if (t.id === taskId) {
            return {
                ...t,
                followups: t.followups?.map(f => f.id === followupId ? { ...f, response } : f)
            };
        }
        return t;
    });
    await saveTasks( updatedTasks);
    toast.success(`Cevabınız kaydedildi: ${response}`);
};





















