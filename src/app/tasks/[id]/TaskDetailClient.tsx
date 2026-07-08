"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';
import { Task, Status } from '@/types/task';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Skeleton } from '@/ui/Skeleton';
import { toast } from 'sonner';
import { updateTaskStatus, incrementDeferCount } from '@/lib/taskManager';
import { DeferTaskModal } from '@/components/DeferTaskModal';
import {
    Calendar,
    Clock,
    Tag,
    ArrowLeft,
    Edit,
    CheckCircle,
    XCircle,
    Trash2,
    Copy,
    History as HistoryIcon,
    AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TaskDetailClient() {
  const params = useParams();
  const [id, setId] = useState<string | null>(null);
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [isDeferModalOpen, setIsDeferModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let taskId = params?.id as string;
    if (!taskId || taskId === 'dynamic') {
      const parts = window.location.pathname.split('/');
      taskId = parts[parts.length - 1];
    }
    
    const timeout = setTimeout(() => {
        setId(taskId);
        if (taskId) {
          getTasks().then(tasks => {
            if (tasks) {
              const foundTask = tasks.find(t => t.id === taskId);
              setTask(foundTask || null);
            }
            setLoading(false);
          });
        } else {
          setLoading(false);
        }
    }, 0);

    return () => clearTimeout(timeout);
  }, [params]);

  if (loading) {
    return (
        <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-4">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-64 w-full" />
        </div>
    );
  }

  if (!task) {
    return (
        <div className="p-8 text-center space-y-4">
            <AlertCircle size={48} className="mx-auto text-muted-foreground" />
            <h2 className="text-xl font-bold">Görev bulunamadı</h2>
            <Button onClick={() => router.push('/tasks')}>Geri Dön</Button>
        </div>
    );
  }

  const handleAction = async (action: 'complete' | 'defer' | 'cancel' | 'delete') => {
    if (!id) return;
    
    if (action === 'complete') {
        if (task.subtasks?.some(st => !st.status)) {
            toast.error('Alt görevler tamamlanmadan görev tamamlanamaz.');
            return;
        }
    }

    if (action === 'delete') {
      if (!window.confirm('Bu görevi silmek istediğinize emin misiniz?')) return;
      const tasks = await getTasks() || [];
      const updatedTasks = tasks.filter(t => t.id !== id);
      await saveTasks( updatedTasks);
      toast.success('Görev silindi.');
      router.push('/tasks');
      return;
    }

    if (action === 'defer') {
        setIsDeferModalOpen(true);
        return;
    }

    const newStatus = action === 'complete' ? 'tamamlandı' :
                      action === 'cancel' ? 'iptal-edildi' : task.status;

    await updateTaskStatus(id, newStatus as Status, `Durum ${action} olarak değiştirildi`);
    router.refresh();
    router.push('/tasks');
  };

  const handleDefer = async (reason: string, newDate: string) => {
    if (!id) return;
    const tasks = await getTasks() || [];
    const updatedTasks = tasks.map(t => {
        if (t.id === id) {
            return incrementDeferCount({ 
                ...t,
                due_date: newDate,
                activity_history: [...(t.activity_history || []), {
                    date: new Date().toLocaleString('tr-TR'),
                    action: `Ertelendi: ${reason} (Yeni Tarih: ${newDate})`
                }]
            });
        }
        return t;
    });
    await saveTasks( updatedTasks);
    setIsDeferModalOpen(false);
    toast.success('Görev ertelendi.');
    router.push('/tasks');
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-2">
        <ArrowLeft size={16} /> Geri Dön
      </Button>

      <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
                <CardTitle className="text-3xl font-black tracking-tight">{task.title}</CardTitle>
                <div className="flex gap-2">
                    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        task.status === 'tamamlandı' ? 'bg-green-100 text-green-700' : 'bg-primary/10 text-primary')}>
                        {task.status}
                    </span>
                    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        task.priority === 'yüksek' ? 'bg-red-100 text-red-700' : 'bg-muted text-muted-foreground')}>
                        {task.priority} ÖNCELİK
                    </span>
                </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => router.push(`/tasks/${id}/edit`)} className="gap-2">
                <Edit size={16} /> Düzenle
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="bg-background/50 p-6 rounded-2xl border">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Açıklama</h3>
            <p className="text-lg leading-relaxed">{task.description || "Açıklama girilmemiş."}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <Calendar size={20} />
                </div>
                <div>
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">Tarih</p>
                    <p className="font-semibold">{task.due_date || 'Belirtilmemiş'}</p>
                </div>
            </div>
            <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <Clock size={20} />
                </div>
                <div>
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">Saat</p>
                    <p className="font-semibold">{task.due_time || 'Belirtilmemiş'}</p>
                </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <HistoryIcon size={16}/> Aktivite Geçmişi
            </h3>
            <div className="space-y-2">
                {task.activity_history?.slice().reverse().map((h, i) => (
                    <div key={i} className="flex gap-4 text-sm p-3 rounded-lg bg-muted/20 border border-dashed">
                        <span className="text-muted-foreground font-mono text-[10px] whitespace-nowrap">{h.date}</span>
                        <span className="font-medium">{h.action}</span>
                    </div>
                )) || <p className="text-sm text-muted-foreground italic">Henüz işlem geçmişi yok.</p>}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-6 border-t">
            {task.status !== 'tamamlandı' && (
                <Button onClick={() => handleAction('complete')} className="gap-2 bg-green-600 hover:bg-green-700">
                    <CheckCircle size={18} /> Tamamla
                </Button>
            )}
            <Button onClick={() => handleAction('defer')} variant="outline" className="gap-2">
                <Clock size={18} /> Ertele
            </Button>
            <Button onClick={() => handleAction('cancel')} variant="secondary" className="gap-2">
                <XCircle size={18} /> İptal Et
            </Button>
            <Button onClick={() => handleAction('delete')} variant="destructive" className="gap-2 ml-auto">     
                <Trash2 size={18} /> Sil
            </Button>
          </div>
        </CardContent>
      </Card>
      <DeferTaskModal isOpen={isDeferModalOpen} onClose={() => setIsDeferModalOpen(false)} onDefer={handleDefer} />
    </div>
  );
}
