"use client";
import { useEffect, useState, useMemo } from 'react';
import { Task } from '@/types/task';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { TaskCard } from '@/components/TaskCard';
import { EmptyState } from '@/ui/EmptyState';
import { Skeleton } from '@/ui/Skeleton';
import { Search, Plus, ListFilter } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getTasks } from '@/lib/taskStorage';
import { cn } from '@/lib/utils';

export default function AllTasksPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [filter, setFilter] = useState<'all' | 'today' | 'upcoming' | 'gecikmiş' | 'tamamlandı' | 'ertelendi' | 'iptal-edildi'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'status'>('date');
  const [currentPage, setCurrentPage] = useState(1);
  const TASKS_PER_PAGE = 6;

  const fetchTasks = () => {
    getTasks().then(t => setTasks(t || []));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredAndSortedTasks = useMemo(() => {
    if (!tasks) return [];
    
    let result = tasks.filter(task => {
        const now = new Date();
        const dueDate = new Date(task.due_date || '');
        
        if (filter === 'today') return task.due_date === now.toISOString().split('T')[0];
        if (filter === 'upcoming') return task.status === 'bekliyor' && dueDate > now;
        if (filter === 'gecikmiş') return task.status !== 'tamamlandı' && dueDate < now;
        if (filter !== 'all') return task.status === filter;
        return true;
    });

    result = result.filter(task => 
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    result.sort((a, b) => {
        if (sortBy === 'date') return new Date(a.due_date || '').getTime() - new Date(b.due_date || '').getTime();
        if (sortBy === 'status') return a.status.localeCompare(b.status);
        const priorityMap = { yüksek: 3, orta: 2, düşük: 1 };
        return priorityMap[b.priority] - priorityMap[a.priority];
    });

    return result;
  }, [tasks, filter, searchTerm, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedTasks.length / TASKS_PER_PAGE);
  const paginatedTasks = filteredAndSortedTasks.slice((currentPage - 1) * TASKS_PER_PAGE, currentPage * TASKS_PER_PAGE);

  if (tasks === null) {
    return (
      <div className="p-4 sm:p-8 space-y-6 max-w-6xl mx-auto">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-black tracking-tight">Görevlerim</h1>
            <p className="text-muted-foreground text-sm">{filteredAndSortedTasks.length} toplam görev listeleniyor.</p>
        </div>
        <Button onClick={() => router.push('/tasks/new')} className="gap-2 shadow-lg">
            <Plus size={18}/> Yeni Görev
        </Button>
      </header>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                <Input 
                    placeholder="Görevlerde ara..." 
                    value={searchTerm} 
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} 
                    className="pl-10 h-11" 
                />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
                <Button variant={filter === 'all' ? 'default' : 'outline'} size="sm" onClick={() => { setFilter('all'); setCurrentPage(1); }}>Tümü</Button>
                <Button variant={filter === 'today' ? 'default' : 'outline'} size="sm" onClick={() => { setFilter('today'); setCurrentPage(1); }}>Bugün</Button>
                <Button variant={filter === 'tamamlandı' ? 'default' : 'outline'} size="sm" onClick={() => { setFilter('tamamlandı'); setCurrentPage(1); }}>Biten</Button>
            </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
                <ListFilter size={16}/>
                <span>Sırala:</span>
                <button onClick={() => setSortBy('date')} className={cn("hover:text-foreground font-medium transition-colors", sortBy === 'date' && "text-primary")}>Tarih</button>
                <button onClick={() => setSortBy('priority')} className={cn("hover:text-foreground font-medium transition-colors", sortBy === 'priority' && "text-primary")}>Öncelik</button>
            </div>
            
            {totalPages > 1 && (
                <div className="flex items-center gap-4">
                    <span className="text-xs font-medium">{currentPage} / {totalPages} Sayfa</span>
                    <div className="flex gap-1">
                        <Button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} variant="outline" size="xs">Geri</Button>
                        <Button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} variant="outline" size="xs">İleri</Button>
                    </div>
                </div>
            )}
        </div>
      </div>

      {paginatedTasks.length === 0 ? (
        <div className="py-20 border-2 border-dashed rounded-3xl">
            <EmptyState title="Görev bulunamadı" description={searchTerm ? `"${searchTerm}" araması için sonuç yok.` : "Henüz buralar boş."} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paginatedTasks.map(task => (
                <TaskCard key={task.id} task={task} onUpdate={fetchTasks} />
            ))}
        </div>
      )}
    </div>
  );
}























