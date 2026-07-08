"use client";
import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { Task } from '@/types/task';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Filter, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const getStatusColor = (priority: string) => {
    switch (priority) {
        case 'yüksek': return 'bg-red-50 border-red-200 text-red-700';
        case 'orta': return 'bg-yellow-50 border-yellow-200 text-yellow-700';
        case 'düşük': return 'bg-green-50 border-green-200 text-green-700';
        default: return 'bg-slate-50 border-slate-200 text-slate-700';
    }
};

export default function CalendarPage() {
  const router = useRouter();
  const [view, setView] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getTasks().then(t => t && setTasks(t));
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
        if (!t.due_date) return false;
        const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase());
        if (view === 'daily') return t.due_date === currentDate && matchesSearch;
        // Weekly/Monthly filtering would be more complex, simplification for now:
        return matchesSearch;
    });
  }, [tasks, currentDate, view, searchTerm]);

  const onDrop = async (e: React.DragEvent, newDate: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, due_date: newDate, updated_at: new Date().toISOString() } : t);
    setTasks(updatedTasks);
    await saveTasks( updatedTasks);
    router.refresh();
  };

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                <CalendarIcon className="text-primary" size={32}/> Takvim
            </h1>
            <p className="text-muted-foreground text-sm">Görevlerinizi zaman akışında planlayın.</p>
        </div>
        <Button onClick={() => router.push('/tasks/new')} className="gap-2 shadow-md">
            <Plus size={18}/> Görev Ekle
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="space-y-4">
            <Card>
                <CardHeader className="p-4"><CardTitle className="text-sm uppercase tracking-widest font-bold">Görünüm</CardTitle></CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                    <div className="flex flex-col gap-1">
                        {(['daily', 'weekly', 'monthly'] as const).map(v => (
                            <Button 
                                key={v} 
                                variant={view === v ? 'default' : 'ghost'} 
                                onClick={() => setView(v)}
                                className="justify-start capitalize"
                            >
                                {v === 'daily' ? 'Günlük' : v === 'weekly' ? 'Haftalık' : 'Aylık'}
                            </Button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="p-4"><CardTitle className="text-sm uppercase tracking-widest font-bold text-muted-foreground">Filtreler</CardTitle></CardHeader>
                <CardContent className="p-4 pt-0 space-y-4">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 text-muted-foreground" size={14} />
                        <Input 
                            placeholder="Ara..." 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                            className="pl-8 h-9 text-xs"
                        />
                    </div>
                    <Input type="date" value={currentDate} onChange={(e) => setCurrentDate(e.target.value)} className="h-9 text-xs" />
                    <Button variant="outline" size="sm" className="w-full" onClick={() => setCurrentDate(new Date().toISOString().split('T')[0])}>Bugüne Git</Button>
                </CardContent>
            </Card>
        </aside>

        <main className="lg:col-span-3">
            <Card className="min-h-[600px] border-none shadow-xl bg-card/50 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                    <CardTitle className="text-xl font-bold">{currentDate}</CardTitle>
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronLeft size={18}/></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronRight size={18}/></Button>
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <div 
                        onDrop={(e) => onDrop(e, currentDate)}
                        onDragOver={(e) => e.preventDefault()}
                        className="grid gap-3"
                    >
                        {filteredTasks.length === 0 ? (
                            <div className="h-48 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-muted-foreground bg-muted/10">
                                <CalendarIcon size={32} className="mb-2 opacity-20" />
                                <p className="text-sm">Bu tarihte planlanmış görev yok.</p>
                                <p className="text-[10px]">Taşımak için bir görevi buraya bırakın.</p>
                            </div>
                        ) : (
                            filteredTasks.map(task => (
                                <div 
                                    key={task.id}
                                    draggable 
                                    onDragStart={(e) => e.dataTransfer.setData('taskId', task.id)}
                                    onClick={() => router.push(`/tasks/${task.id}`)}
                                    className={cn(
                                        "p-4 rounded-2xl border-l-4 cursor-pointer transition-all hover:translate-x-1 shadow-sm",
                                        getStatusColor(task.priority)
                                    )}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-bold text-sm">{task.title}</h4>
                                        <span className="text-[9px] font-black uppercase opacity-70">{task.due_time || '--:--'}</span>
                                    </div>
                                    <p className="text-[11px] opacity-80 line-clamp-1">{task.description}</p>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>
        </main>
      </div>
    </div>
  );
}





















