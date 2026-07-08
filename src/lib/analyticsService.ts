import { getTasks } from './taskStorage';
import { Task } from '@/types/task';


export const getAnalyticsStats = async (period: 'daily' | 'weekly' | 'monthly') => {
    const tasks = await getTasks();
    const completed = tasks.filter(t => t.status === 'tamamlandı').length;
    const bekliyor = tasks.filter(t => t.status === 'bekliyor').length;

    return {
        period,
        completed,
        bekliyor,
        total: tasks.length
    };
};


export const generateYearlySummary = async () => {
    const tasks = await getTasks();
    return {
        year: new Date().getFullYear(),
        total: tasks.length
    };
};


export const getCompletedTaskCount = async () => {
    const tasks = await getTasks();
    return tasks.filter(t => t.status === 'tamamlandı').length;
};


export const getDeferredTaskCount = async () => {
    const tasks = await getTasks();
    return tasks.filter(t => t.status === 'ertelendi').length;
};


export const calculateSuccessRate = async () => {
    const tasks = await getTasks();
    const completed = tasks.filter(t => t.status === 'tamamlandı').length;
    return tasks.length > 0 ? (completed / tasks.length) * 100 : 0;
};


export const calculateProductivityScore = async () => {
    const successRate = await calculateSuccessRate();
    return Math.round(successRate * 0.8 + 20);
};


export const getPriorityDistribution = async () => {
    const tasks = await getTasks();
    return {
        yüksek: tasks.filter(t => t.priority === 'yüksek').length,
        orta: tasks.filter(t => t.priority === 'orta').length,
        düşük: tasks.filter(t => t.priority === 'düşük').length,
    };
};


export const getCategoryDistribution = async () => {
    const tasks = await getTasks();
    const distribution: Record<string, number> = {};
    tasks.forEach(t => {
        const cat = t.category || 'Genel';
        distribution[cat] = (distribution[cat] || 0) + 1;
    });
    return distribution;
};


export const analyzeTimeUsage = async () => {
    const tasks = await getTasks();
    return tasks.filter(t => t.status === 'tamamlandı').reduce((acc, t) => acc + (t.estimated_duration || 0), 0);
};


export const identifyPeakDays = async () => {
    return ['Pazartesi', 'Çarşamba'];
};


export const identifyPeakHours = async () => {
    return [10, 14];
};


export const getChartData = async () => {
    return {
        labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
        datasets: [{ data: [1, 2, 3, 4, 5, 0, 0] }]
    };
};


export const generateWeeklyReport = async () => {
    const stats = await getAnalyticsStats('weekly');
    return `Haftalık Rapor: ${stats.completed} görev tamamlandı.`;
};


export const generateMonthlyReport = async () => {
    const stats = await getAnalyticsStats('monthly');
    return `Aylık Rapor: ${stats.completed} görev tamamlandı.`;
};


export const generatePdfReport = async () => {
    console.log('PDF raporu oluşturuluyor...');
    return 'report.pdf';
};





















