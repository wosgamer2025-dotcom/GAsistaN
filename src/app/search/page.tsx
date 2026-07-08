"use client";
import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Input } from '@/ui/Input';
import { Task } from '@/types/task';
import { Search, Calendar, Bell, FileText, FolderOpen, ChevronRight, Hash, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { getTasks } from '@/lib/taskStorage';
import { getNotes } from '@/lib/noteManager';
import { getNotificationHistory } from '@/lib/notificationService';

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ tasks: Task[], calendar: any[], notifications: any[], notes: any[] }>({ tasks: [], calendar: [], notifications: [], notes: [] });
  const [isSearching, setIsSearching] = useState(false);
  
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  useEffect(() => {
    if (!query && !dateFilter && !statusFilter && !priorityFilter) {
        const timer = setTimeout(() => {
            setResults({ tasks: [], calendar: [], notifications: [], notes: [] });
        }, 0);
        return () => clearTimeout(timer);
    }

    setIsSearching(true);
    const timeoutId = setTimeout(() => {
        Promise.all([getTasks(), getNotes(), getNotificationHistory()])
          .then(([tasks, notes, notifications]) => {
            const q = query.toLowerCase();
            setResults({
                tasks: (tasks || []).filter(t => 
                    (t.title.toLowerCase().includes(q) || (t.description || "").toLowerCase().includes(q)) &&
                    (!dateFilter || t.due_date === dateFilter) &&
                    (!statusFilter || t.status === statusFilter) &&
                    (!priorityFilter || t.priority === priorityFilter)
                ).slice(0, 10),
                calendar: [], // Takvim için de benzer servis eklenebilir
                notifications: (notifications || []).filter(n => (n.title || "").toLowerCase().includes(q) || (n.body || "").toLowerCase().includes(q)).slice(0, 5),
                notes: (notes || []).filter(n => n.content.toLowerCase().includes(q) || (n.title || "").toLowerCase().includes(q)).slice(0, 5)
            });
            setIsSearching(false);
          });
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, dateFilter, statusFilter, priorityFilter]);

  const hasResults = results.tasks.length > 0 || results.notifications.length > 0 || results.notes.length > 0;

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500">
      <header>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <Search className="text-primary" size={32}/> Global Arama
          </h1>
          <p className="text-muted-foreground text-sm">Görevler, notlar ve bildirimler arasında anında arama yapın.</p>
      </header>

      <div className="space-y-4">
        <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
            <Input 
                placeholder="Aramaya başlayın..." 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
                className="pl-12 h-14 text-lg border-none shadow-xl bg-card/50 backdrop-blur-sm rounded-2xl"
            />
            {query && (
                <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full">
                    <X size={16} />
                </button>
            )}
        </div>
        
        <div className='flex gap-2 py-2 overflow-x-auto no-scrollbar'>
            <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-xl border border-dashed">
                <Calendar size={14} className="text-muted-foreground" />
                <input type='date' onChange={(e) => setDateFilter(e.target.value)} className='bg-transparent text-[10px] font-bold uppercase outline-none'/>
            </div>
            <select className='bg-muted/50 px-3 py-1.5 rounded-xl border border-dashed text-[10px] font-bold uppercase outline-none' onChange={(e) => setStatusFilter(e.target.value)}>
                <option value=''>Durum</option>
                <option value='bekliyor'>Bekliyor</option>
                <option value='tamamlandı'>Tamamlandı</option>
            </select>
            <select className='bg-muted/50 px-3 py-1.5 rounded-xl border border-dashed text-[10px] font-bold uppercase outline-none' onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value=''>Öncelik</option>
                <option value='yüksek'>Yüksek</option>
                <option value='orta'>Orta</option>
                <option value='düşük'>Düşük</option>
            </select>
        </div>
      </div>

      <div className="grid gap-8">
        {!query && !dateFilter && !statusFilter && !priorityFilter ? (
            <div className="py-20 text-center space-y-4 opacity-50 border-2 border-dashed rounded-3xl">
                <Search size={48} className="mx-auto" />
                <p className="text-sm font-medium">Uygulama genelinde arama yapmak için bir şeyler yazın.</p>
            </div>
        ) : isSearching ? (
            <div className="py-20 text-center">
                <p className="animate-pulse text-sm font-bold tracking-widest text-primary uppercase">Aranıyor...</p>
            </div>
        ) : !hasResults ? (
            <div className="py-20 text-center space-y-4 opacity-50 border-2 border-dashed rounded-3xl">
                <FolderOpen size={48} className="mx-auto" />
                <p className="text-sm font-medium">Sonuç bulunamadı.</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.tasks.length > 0 && (
                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                            <FileText size={14}/> Görevler ({results.tasks.length})
                        </h3>
                        <div className="grid gap-2">
                            {results.tasks.map(t => (
                                <div key={t.id} onClick={() => router.push(`/tasks/${t.id}`)} className="p-3 bg-card border rounded-xl hover:shadow-md transition-all cursor-pointer flex justify-between items-center group">
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{t.title}</p>
                                        <p className="text-[10px] text-muted-foreground italic">{t.category || 'Genel'}</p>
                                    </div>
                                    <ChevronRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {results.notes.length > 0 && (
                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                            <Hash size={14}/> Notlar ({results.notes.length})
                        </h3>
                        <div className="grid gap-2">
                            {results.notes.map(n => (
                                <div key={n.id} onClick={() => router.push(`/notes`)} className="p-3 bg-card border rounded-xl hover:shadow-md transition-all cursor-pointer flex justify-between items-center group">
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{n.content.slice(0, 30)}...</p>
                                        <p className="text-[10px] text-muted-foreground italic">Not</p>
                                    </div>
                                    <ChevronRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
  );
}





















