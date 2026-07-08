"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getTasks, saveTask } from '@/lib/taskStorage';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Task } from '@/types/task';
import { Input } from '@/ui/Input';
import { Button } from '@/ui/Button';
import { 
    Calendar, 
    Bell, 
    Sparkles, 
    AlertTriangle, 
    Plus, 
    CheckCircle2,
    TrendingUp,
    Clock,
    MessageSquare
} from 'lucide-react';
import { generateAiSummaryReport, getPlanRecommendations } from '@/lib/assistantService';
import { getNotificationHistory } from '@/lib/notificationService';

export const TodaysTasksWidget = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    useEffect(() => { 
        getTasks().then(t => {
            if (t) {
                const today = new Date().toISOString().split('T')[0];
                setTasks(t.filter(task => task.due_date === today));
            }
        }); 
    }, []);
    return (
        <Card className="h-full border-l-4 border-l-primary hover:shadow-lg transition-all text-pretty">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Bugün</CardTitle></CardHeader>
            <CardContent>
                {tasks.length === 0 ? (
                    <div className="py-4 text-center">
                        <CheckCircle2 size={24} className="mx-auto text-green-500 opacity-20 mb-2" />
                        <p className="text-xs text-muted-foreground italic">Her şey kontrol altında.</p>
                    </div>
                ) : (
                    <ul className="space-y-2">
                        {tasks.slice(0, 3).map(task => (
                            <li key={task.id} className="text-sm font-semibold flex items-center gap-2 group">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                <span className="truncate group-hover:text-primary transition-colors">{task.title}</span>
                            </li>
                        ))}
                        {tasks.length > 3 && <li className="text-[10px] font-bold text-muted-foreground pl-3">+ {tasks.length - 3} görev daha</li>}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
};

export const UpcomingTasksWidget = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    useEffect(() => { 
        getTasks().then(t => {
            if (t) {
                const now = new Date();
                setTasks(t.filter(task => task.status === 'bekliyor' && new Date(task.due_date || '') > now));
            }
        }); 
    }, []);
    return (
        <Card className="h-full hover:shadow-lg transition-all">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Yaklaşanlar</CardTitle></CardHeader>
            <CardContent>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black">{tasks.length}</span>
                    <span className="text-xs font-bold text-muted-foreground uppercase">Görev</span>
                </div>
            </CardContent>
        </Card>
    );
};

export const OverdueTasksWidget = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    useEffect(() => { getTasks().then(t => t && setTasks(t.filter(t => t.status === 'gecikmiş'))); }, []);
    return (
        <Card className="h-full border-l-4 border-l-destructive hover:shadow-lg transition-all">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-destructive">Gecikenler</CardTitle></CardHeader>
            <CardContent>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-destructive">{tasks.length}</span>
                    <AlertTriangle size={16} className="text-destructive animate-pulse" />
                </div>
            </CardContent>
        </Card>
    );
};

export const FollowupTasksWidget = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    useEffect(() => { getTasks().then(t => t && setTasks(t.filter(t => t.followup_enabled))); }, []);
    return (
        <Card className="h-full hover:shadow-lg transition-all">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Takip Bekleyenler</CardTitle></CardHeader>
            <CardContent>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                        <MessageSquare size={20} />
                    </div>
                    <p className="text-sm font-bold">{tasks.length} Görev</p>
                </div>
            </CardContent>
        </Card>
    );
};

export const CalendarWidget = () => {
    return (
        <Card className="h-full hover:shadow-lg transition-all">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Takvim</CardTitle></CardHeader>
            <CardContent>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                        <Calendar size={20} />
                    </div>
                    <p className="text-sm font-bold">Etkinlikler</p>
                </div>
            </CardContent>
        </Card>
    );
};

export const NotificationWidget = () => {
    const [notifs, setNotifs] = useState(0);
    const router = useRouter();
    useEffect(() => { getNotificationHistory().then(n => n && setNotifs(n.filter(not => !not.read).length)); }, []);
    return (
        <Card className="h-full hover:shadow-lg transition-all cursor-pointer" onClick={() => router.push('/notifications')}>
            <CardHeader className="pb-2"><CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Bildirimler</CardTitle></CardHeader>
            <CardContent>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                            <Bell size={20} />
                        </div>
                        {notifs > 0 && <div className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full border-2 border-background flex items-center justify-center text-[8px] font-bold text-white">{notifs}</div>}
                    </div>
                    <div>
                        <p className="text-sm font-bold">Bildirimler</p>
                        <p className="text-[10px] text-muted-foreground font-medium">{notifs > 0 ? `${notifs} yeni bildirim` : 'Yeni bildirim yok'}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export const PerformanceWidget = () => {
    const [stats, setStats] = useState(0);
    useEffect(() => { getTasks().then(t => t && setStats(t.filter(t => t.status === 'tamamlandı').length)); }, []);
    return (
        <Card className="h-full hover:shadow-lg transition-all">
            <CardHeader className="pb-2"><CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Performans</CardTitle></CardHeader>
            <CardContent>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                        <TrendingUp size={20} />
                    </div>
                    <div>
                        <p className="text-sm font-bold">{stats} Başarı</p>
                        <p className="text-[10px] text-muted-foreground font-medium italic">Verimlilik artıyor</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export const QuickTaskWidget = () => {
    const [task, setTask] = useState('');
    const router = useRouter();

    const handleQuickSave = async () => {
        if (!task.trim()) return;
        
        try {
            await saveTask({
                id: crypto.randomUUID(),
                title: task,
                status: 'bekliyor',
                priority: 'orta',
                source: 'manuel',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            } as Task);
            
            toast.success(`Görev eklendi: ${task}`);
            setTask('');
            router.refresh();
        } catch (error) {
            toast.error('Görev eklenirken bir hata oluştu.');
        }
    };

    return (
        <Card className="border-none shadow-xl bg-primary text-primary-foreground">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-widest opacity-80 flex items-center gap-2">
                    <Plus size={16}/> Hızlı Giriş
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex gap-2">
                    <Input 
                        placeholder='Ne yapacaksın?' 
                        className="bg-white/10 border-white/20 placeholder:text-white/40 text-white border-none focus-visible:ring-white/30" 
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleQuickSave()}
                    />
                    <Button variant="secondary" size="icon" className="shrink-0" onClick={handleQuickSave}><Plus size={18}/></Button>
                </div>
            </CardContent>
        </Card>
    );
};

import { toast } from 'sonner';

export const AIInsightWidget = () => {
    const [report, setReport] = useState("Analiz ediliyor...");
    const [plan, setPlan] = useState<string[]>([]);

    useEffect(() => {
        generateAiSummaryReport().then(setReport);
        getPlanRecommendations().then(setPlan);
    }, []);

    return (
        <Card className="border-none shadow-xl bg-slate-900 text-white overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles size={80} />
            </div>
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-[0.3em] text-primary-foreground/60 flex items-center gap-2">
                    <Sparkles size={14} className="text-primary-foreground"/> Asistan Zekası
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm font-medium leading-relaxed italic border-l-2 border-primary pl-3 py-1 bg-white/5 rounded-r-lg text-pretty">
                    &quot;{report}&quot;
                </p>
                <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Öneri</p>
                    <p className="text-xs font-bold text-primary-foreground/90">{plan[0] || "Günün akışına göre hedeflerini belirle."}</p>
                </div>
            </CardContent>
        </Card>
    );
};

export const VoiceTaskWidget = () => {
    const router = useRouter();
    return (
        <Button 
            className='w-full h-12 gap-3 text-lg font-bold shadow-lg hover:scale-[1.02] transition-transform' 
            variant="primary"
            onClick={() => router.push('/tasks/new?mode=voice')}
        >
            <Clock size={20} />
            Sesli Not Al
        </Button>
    );
};
