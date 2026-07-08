import { get, set } from 'idb-keyval';
import { getTasks } from '@/lib/taskStorage';
import { Task } from '@/types/task';

export const generateDailySummary = async () => {
    const tasks = await getTasks() || [];
    const today = new Date().toISOString().split('T')[0];
    const todayTasks = tasks.filter(t => t.due_date === today);
    return {
        total: todayTasks.length,
        completed: todayTasks.filter(t => t.status === 'tamamlandı').length,
        overdue: todayTasks.filter(t => t.status === 'gecikmiş').length,
    };
};

export const getOverdueSummary = async () => {
    const tasks = await getTasks() || [];
    const overdue = tasks.filter(t => t.status === 'gecikmiş');
    return { count: overdue.length, titles: overdue.map(t => t.title).slice(0, 3) };
};

export const getUpcomingSummary = async () => {
    const tasks = await getTasks() || [];
    const now = new Date();
    const upcoming = tasks.filter(t => t.status === 'bekliyor' && new Date(t.due_date || '') > now);
    return { count: upcoming.length, titles: upcoming.map(t => t.title).slice(0, 3) };
};

export const getCriticalSummary = async () => {
    const tasks = await getTasks() || [];
    const critical = tasks.filter(t => t.priority === 'yüksek' && t.status !== 'tamamlandı');
    return { count: critical.length, titles: critical.map(t => t.title).slice(0, 3) };
};

export const getPrioritySuggestions = async () => {
    const tasks = await getTasks() || [];
    return tasks
        .filter(t => t.status === 'bekliyor' && t.priority !== 'yüksek')
        .slice(0, 2)
        .map(t => t.title);
};

export const analyzeDeferralRisk = async () => {
    const tasks = await getTasks() || [];
    const riskTasks = tasks.filter(t => (t.defer_count || 0) >= 2 && t.status !== 'tamamlandı');
    return riskTasks.length > 0 ? 'Yüksek' : 'Düşük';
};

export const analyzeTaskDensity = async () => {
    const tasks = await getTasks() || [];
    const overdueCount = tasks.filter(t => t.status === 'gecikmiş').length;
    return overdueCount > 3 ? 'Yüksek' : 'Düşük';
};

export const getTaskConflicts = async () => {
    const tasks = await getTasks() || [];
    const dates = tasks.map(t => t.due_date);
    const duplicates = dates.filter((item, index) => dates.indexOf(item) !== index && item);
    return duplicates.length > 0 ? [`${duplicates[0]} tarihinde birden fazla göreviniz var.`] : [];
};

export const generateDayStartSummary = async () => {
    const daily = await generateDailySummary();
    return `Bugün tamamlaman gereken ${daily.total} görev var.`;
};

export const generateDayEndSummary = async () => {
    const daily = await generateDailySummary();
    return `Günü ${daily.completed} görev tamamlayarak bitirdin.`;
};

export const generateWeeklyReview = async () => {
    return "Bu hafta genel verimliliğin gayet iyiydi.";
};

export const generateDailyPlan = async () => {
    const daily = await generateDailySummary();
    if (daily.total === 0) return "Bugün için planlanmış görevin yok, yeni hedefler belirleyebilirsin.";
    if (daily.completed === daily.total) return "Harika! Bugünkü tüm görevlerini tamamladın.";
    return `Bugün ${daily.total - daily.completed} göreve odakman gerekiyor.`;
};

export const generateWeeklyPlan = async () => {
    return "Bu hafta verimliliğini %15 artırmak için en önemli 3 görevine odaklan.";
};

export const getPlanRecommendations = async () => {
    const daily = await generateDailySummary();
    if (daily.overdue > 0) return ["Öncelikle geciken işlerini temizlemelisin."];
    return ["Güne en zor görevinle başlamayı dene.", "Öğleden sonra rutin işlerini hallet."];
};

export const getDistributionAdvice = async () => {
    const tasks = await getTasks() || [];
    if (tasks.length > 15) return "Görev yükün çok fazla, bazılarını haftaya kaydırmayı düşün.";
    return "Görev dağılımın dengeli görünüyor.";
};

export const analyzeCalendarDensity = async () => {
    const events = await get<any[]>('calendarEvents') || [];
    if (events.length > 4) return 'Çok Yoğun';
    if (events.length > 2) return 'Orta';
    return 'Rahat';
};

export const generateProductivityMetrics = async () => {
    const tasks = await getTasks() || [];
    const completed = tasks.filter(t => t.status === 'tamamlandı').length;
    const score = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;
    return { productivityScore: score };
};

export const generateProductivityReport = async () => {
    const metrics = await generateProductivityMetrics();
    return `Verimlilik Raporu: Skorunuz %${metrics.productivityScore}.`;
};

export const generateGoalReport = async () => {
    return "Hedef Raporu: Tüm hedefler yolunda.";
};

export const generateAiSummaryReport = async () => {
    const daily = await generateDailySummary();
    const risk = await analyzeTaskDensity();
    return `Özet: Bugün ${daily.completed}/${daily.total} görev tamamlandı. Risk durumu: ${risk}.`;
};

export const generatePersonalizedRecommendations = async () => {
    const risk = await analyzeDeferralRisk();
    if (risk === 'Yüksek') return ["Sık ertelediğin görevleri küçük parçalara bölmeyi dene."];
    return ["Yeni bir alışkanlık edinmek için harika bir gün!"];
};

export const userMemoryStore = async (key: string, value: any) => {
    await set(`userMemory_${key}`, value);
};








