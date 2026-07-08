import { get, set } from 'idb-keyval';
import { Task } from '@/types/task';
import { AutomationRule } from '@/types/automation';
import { toast } from 'sonner';

export const getAutomationRules = async (): Promise<AutomationRule[]> => {
    return await get<AutomationRule[]>('automation_rules') || [];
};

export const saveAutomationRules = async (rules: AutomationRule[]): Promise<void> => {
    await set('automation_rules', rules);
};


export const logAutomationEvent = async (ruleName: string, taskTitle: string, status: 'success' | 'error', details?: string) => {
    const logs = await get<any[]>('automation_logs') || [];
    logs.push({
        id: crypto.randomUUID(),
        ruleName,
        taskTitle,
        status,
        details,
        timestamp: new Date().toISOString()
    });
    // Sadece son 100 logu tut 
    if (logs.length > 100) logs.shift();
    await set('automation_logs', logs);
};

export const getAutomationLogs = async () => {
    return await get<any[]>('automation_logs') || [];
};


export const getAutomationTemplates = (): AutomationRule[] => {
    return [
        {
            id: 'template-1',
            name: '[Şablon] Fatura kategorizasyonu',
            isActive: false,
            condition: { type: 'title_contains', value: 'fatura' },
            action: { type: 'set_category', value: 'Finans' },
            createdAt: new Date().toISOString()
        },
        {
            id: 'template-2',
            name: '[Şablon] Acil görev bildirimi',
            isActive: false,
            condition: { type: 'priority_equals', value: 'yüksek' },
            action: { type: 'send_notification', value: 'ACİL GÖREV EKLENDİ!' },
            createdAt: new Date().toISOString()
        }
    ];
};


export const validateAutomationRule = (rule: AutomationRule): boolean => {
    if (!rule.name || rule.name.length > 100) return false;
    if (rule.condition.value.includes('<script>')) return false; // XSS önleme
    if (!rule.condition.type || !rule.action.type) return false;
    return true;
};

export const evaluateTaskRules = async (task: Task): Promise<Task> => {
    
    const startTime = performance.now();
    
    const rules = await getAutomationRules();
    const activeRules = rules.filter(r => r.isActive && validateAutomationRule(r));
    
    const modifiedTask = { ...task };
    let hasChanges = false;

    for (const rule of activeRules) {
        try {
            let conditionMet = false;

            // Condition Check
            if (rule.condition.type === 'title_contains') {
                conditionMet = modifiedTask.title.toLowerCase().includes(rule.condition.value.toLowerCase());
            } else if (rule.condition.type === 'category_equals') {
                conditionMet = modifiedTask.category === rule.condition.value;
            } else if (rule.condition.type === 'priority_equals') {
                conditionMet = modifiedTask.priority === rule.condition.value;
            }

            // Action Apply
            if (conditionMet) {
                hasChanges = true;
                if (rule.action.type === 'set_category') {
                    modifiedTask.category = rule.action.value;
                } else if (rule.action.type === 'add_tag') {
                    if (!modifiedTask.tags) modifiedTask.tags = [];
                    if (!modifiedTask.tags.includes(rule.action.value)) {
                        modifiedTask.tags.push(rule.action.value);
                    }
                } else if (rule.action.type === 'set_priority') {
                    modifiedTask.priority = rule.action.value as 'düşük' | 'orta' | 'yüksek';
                } else if (rule.action.type === 'create_followup') {
                    modifiedTask.followup_enabled = true;
                } else if (rule.action.type === 'send_notification') {
                    toast.info(`Otomasyon: ${rule.action.value}`, {
                        description: `Görev: ${modifiedTask.title}`
                    });
                }

                // Başarılı log
                await logAutomationEvent(rule.name, modifiedTask.title, 'success');
            }
        } catch (error: any) {
            
            console.error(`Otomasyon Hatası (${rule.name}):`, error);
            await logAutomationEvent(rule.name, modifiedTask.title, 'error', error.message);
        }
    }

    if (hasChanges) {
        modifiedTask.updated_at = new Date().toISOString();
    }

    
    const endTime = performance.now();
    if (endTime - startTime > 100) {
        console.warn(`Otomasyon değerlendirmesi yavaş çalıştı: ${(endTime - startTime).toFixed(2)}ms`);
    }

    return modifiedTask;
};





















