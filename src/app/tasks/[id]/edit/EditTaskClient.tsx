"use client";
import { useEffect, useState, useRef } from 'react';
import { get, set } from 'idb-keyval';
import { useParams, useRouter } from 'next/navigation';
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';
import { Task } from '@/types/task';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { toast } from 'sonner';

export default function EditTaskClient() {
  const params = useParams();
  const [id, setId] = useState<string | null>(null);
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [originalTask, setOriginalTask] = useState<Task | null>(null); // Undo için
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    let taskId = params?.id as string;
    if (!taskId || taskId === 'dynamic') {
      const parts = window.location.pathname.split('/');
      taskId = parts[parts.length - 2];
    }
    
    const timeout = setTimeout(() => {
        setId(taskId);
        if (taskId) {
            getTasks().then(tasks => {
              if (tasks) {
                const foundTask = tasks.find(t => t.id === taskId);
                if (foundTask) {
                    setTask(foundTask);
                    setOriginalTask(JSON.parse(JSON.stringify(foundTask))); // Derin kopya
                }
              }
            });
        }
    }, 0);

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
        if (isDirty) {
            e.preventDefault();
            e.returnValue = '';
        }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
        clearTimeout(timeout);
        window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [params, isDirty]);

  const updateTask = (updates: Partial<Task>) => {
    setTask(prev => prev ? { ...prev, ...updates } : null);
    setIsDirty(true);
  };

  const handleUndo = () => {
    if (originalTask) {
        setTask(JSON.parse(JSON.stringify(originalTask)));
        setIsDirty(false);
        toast.info('Değişiklikler geri alındı.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!task || !id) return;

    const tasks = await getTasks() || [];
    const updatedTasks = tasks.map(t => t.id === id ? {
        ...task,
        updated_at: new Date().toISOString(),
        activity_history: [...(task.activity_history || []), { date: new Date().toLocaleString('tr-TR'), action: 'Düzenlendi' }]
    } : t);
    await saveTasks( updatedTasks);

    setIsDirty(false);
    toast.success('Görev güncellendi.');
    router.push(`/tasks/${id}`);
  };

  // Task 309: Taslak değişiklikleri sakla
  useEffect(() => {
    if (isDirty && task && id) {
        set(`task_draft_${id}`, task);
    }
  }, [task, isDirty, id]);

  if (!task) return <div className="p-8">Yükleniyor...</div>;

  return (
    <div className="p-8">
      <Card>
        <CardHeader>
          <CardTitle>Görevi Düzenle</CardTitle>
        </CardHeader>
        <CardContent>
          {isDirty && <div className="mb-4 p-2 bg-yellow-100 text-sm">Değişiklik yapıldı, kaydetmeyi unutmayın.</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Başlık"
              value={task.title}
              onChange={(e) => updateTask({ title: e.target.value })}
            />
            <select
              value={task.status}
              onChange={(e) => updateTask({ status: e.target.value as any })}
              className="w-full p-2 border rounded"
            >
              <option value="bekliyor">Bekliyor</option>
              <option value="devam-ediyor">Devam Ediyor</option>
              <option value="tamamlandı">Tamamlandı</option>
              <option value="ertelendi">Ertelendi</option>
              <option value="gecikmiş">Gecikti</option>
              <option value="iptal-edildi">İptal Edildi</option>
            </select>
            <Button type="submit">Kaydet</Button>
            <Button type="button" variant="outline" onClick={handleUndo} disabled={!isDirty}>Geri Al</Button>   
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
