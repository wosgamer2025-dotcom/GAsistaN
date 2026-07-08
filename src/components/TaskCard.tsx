"use client";
import React from 'react';
import { Task } from '@/types/task';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { toast } from 'sonner';
import { updateTaskStatus } from '@/lib/taskManager';
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';
import { useRouter } from 'next/navigation';
import { Calendar, Clock, Tag, ChevronRight, Trash2, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export const TaskCard = ({ task, onUpdate }: { task: Task, onUpdate: () => void }) => {
  const router = useRouter();

  const handleComplete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
        await updateTaskStatus(task.id, 'tamamlandı', 'Kart üzerinden tamamlandı');
        toast.success('Görev tamamlandı!');
        onUpdate();
    } catch (error) {
        toast.error('Hata oluştu.');
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Bu görevi silmek istediğinize emin misiniz?')) return;
    
    try {
        const tasks = await getTasks() || [];
        const updatedTasks = tasks.filter(t => t.id !== task.id);
        await saveTasks( updatedTasks);
        toast.success('Görev silindi.');
        onUpdate();
    } catch (error) {
        toast.error('Silme işlemi başarısız.');
    }
  };

  const getStatusConfig = (status: string) => {
      switch(status) {
          case 'tamamlandı': return { color: 'bg-green-100 text-green-700 border-green-200', label: 'Tamamlandı' };
          case 'gecikmiş': return { color: 'bg-red-100 text-red-700 border-red-200', label: 'Gecikti' };
          case 'ertelendi': return { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', label: 'Ertelendi' };
          case 'devam-ediyor': return { color: 'bg-blue-100 text-blue-700 border-blue-200', label: 'Devam Ediyor' };
          default: return { color: 'bg-slate-100 text-slate-700 border-slate-200', label: 'Bekliyor' };
      }
  };

  const status = getStatusConfig(task.status);

  return (
    <Card 
        className="group cursor-pointer hover:border-primary/50 transition-all duration-300 overflow-hidden"
        onClick={() => router.push(`/tasks/${task.id}`)}
    >
      <div className={cn("h-1 w-full", task.priority === 'yüksek' ? 'bg-destructive' : task.priority === 'orta' ? 'bg-yellow-500' : 'bg-green-500')} />
      
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start gap-4">
            <div className="space-y-1">
                <CardTitle className={cn("text-base font-bold leading-tight", task.status === 'tamamlandı' && "line-through text-muted-foreground")}>
                    {task.title}
                </CardTitle>
                <div className={cn("inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold border", status.color)}>
                    {status.label}
                </div>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {task.status !== 'tamamlandı' && (
                    <Button size="xs" variant="ghost" onClick={handleComplete} className="text-green-600 hover:text-green-700 hover:bg-green-50">
                        <CheckCircle size={14} />
                    </Button>
                )}
                <Button size="xs" variant="ghost" onClick={handleDelete} className="text-destructive hover:bg-destructive/10">
                    <Trash2 size={14} />
                </Button>
            </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 pt-0">
        <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
            {task.description || "Açıklama yok"}
        </p>
        
        <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar size={12} />
            <span>{task.due_date || 'Belirsiz'}</span>
          </div>
          {task.due_time && (
              <div className="flex items-center gap-1">
                <Clock size={12} />
                <span>{task.due_time}</span>
              </div>
          )}
          {task.category && (
              <div className="flex items-center gap-1 bg-muted px-1.5 py-0.5 rounded">
                <Tag size={10} />
                <span>{task.category}</span>
              </div>
          )}
          <div className="ml-auto">
              <ChevronRight size={14} className="text-muted-foreground/50" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


















