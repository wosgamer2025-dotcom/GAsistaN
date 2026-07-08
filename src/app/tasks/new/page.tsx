"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Task, Priority } from '@/types/task';
import { toast } from 'sonner';
import { taskSchema } from '@/lib/validations/task';
import { parseTaskInput } from '@/lib/nlpParser';
import { saveTask } from '@/lib/taskStorage';
import { createGoogleCalendarEvent } from '@/lib/googleCalendar';
import { useSession } from 'next-auth/react';
import { ArrowLeft, Sparkles, Calendar, Clock, Tag, Flag, Bell, Link as LinkIcon, MessageSquarePlus, Mic } from 'lucide-react';
import { useVoiceInput } from '@/hooks/useVoiceInput';

export default function NewTaskPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { isRecording, transcript, startRecording, stopRecording, hasPermission } = useVoiceInput();
  const [nlpInput, setNlpInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [addToCalendar, setAddToCalendar] = useState(false);
  
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isVoiceMode = searchParams?.get('mode') === 'voice';

  useEffect(() => {
      if (isVoiceMode && !isRecording && !hasPermission) {
          startRecording();
      }
  }, [isVoiceMode, isRecording, hasPermission, startRecording]);

  useEffect(() => {
      let timeout: NodeJS.Timeout;
      if (transcript) {
          timeout = setTimeout(() => {
              setNlpInput(transcript);
          }, 0);
      }
      return () => clearTimeout(timeout);
  }, [transcript]);

  const [task, setTask] = useState<Partial<Task>>({
    title: '',
    description: '',
    priority: 'orta',
    status: 'bekliyor',
    source: 'manuel',
    followup_enabled: false,
    tags: [],
  });

  const handleParse = () => {
    if (!nlpInput.trim()) return;
    const parsed = parseTaskInput(nlpInput);
    setTask({ ...task, ...parsed });
    toast.success('Metin başarıyla ayrıştırıldı.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const result = taskSchema.safeParse(task);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      setLoading(false);
      return;
    }

    try {
      const taskId = crypto.randomUUID();
      const newTask: Task = {
        ...task as Task,
        id: taskId,
        user_id: session?.user?.id || 'anonymous',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      if (addToCalendar && session?.accessToken) {
        toast.info('Takvim etkinliği oluşturuluyor...');
        const event = await createGoogleCalendarEvent(newTask, session.accessToken);
        if (event) {
          newTask.calendar_event_id = event.id;
        }
      }
      
      await saveTask(newTask);
      toast.success('Görev başarıyla kaydedildi!');
      router.push('/tasks');
    } catch (error) {
      toast.error('Görev kaydedilirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-2">
        <ArrowLeft size={16} /> Geri Dön
      </Button>

      <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tight">Yeni Görev</h1>
          <p className="text-muted-foreground">Sesle veya metinle hızlıca görev ekleyebilirsiniz.</p>
      </div>

      <Card className="border-primary/10 shadow-xl overflow-hidden">
        <div className="bg-primary/5 p-6 border-b border-primary/10">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2 mb-4">
                <Sparkles size={16}/> Akıllı Giriş
            </h3>
            <div className="flex gap-2">
                <Button 
                    type="button"
                    variant={isRecording ? "destructive" : "secondary"} 
                    className="h-12 px-4 shrink-0 transition-colors"
                    onClick={isRecording ? stopRecording : startRecording}
                    title={isRecording ? "Kaydı Durdur" : "Sesli Not Al (Mikrofon)"}
                >
                    <Mic size={20} className={isRecording ? "animate-pulse" : ""} />
                </Button>
                <Input
                    placeholder="Örn: Yarın sabah 9'da proje toplantısı acil"
                    value={nlpInput}
                    onChange={(e) => setNlpInput(e.target.value)}
                    className="bg-background border-primary/20 h-12"
                    onKeyDown={(e) => e.key === 'Enter' && handleParse()}
                />
                <Button type="button" onClick={handleParse} className="h-12 px-6 shrink-0">Ayrıştır</Button>
            </div>
        </div>
        
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Görev Başlığı"
              placeholder="Ne yapılması gerekiyor?"
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              className="text-lg font-semibold"
            />
            <Input
              label="Açıklama (Opsiyonel)"
              placeholder="Detaylar..."
              value={task.description}
              onChange={(e) => setTask({ ...task, description: e.target.value })}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                    label="Tarih"
                    type="date"
                    value={task.due_date}
                    onChange={(e) => setTask({ ...task, due_date: e.target.value })}
                />
                <Input
                    label="Saat"
                    type="time"
                    value={task.due_time}
                    onChange={(e) => setTask({ ...task, due_time: e.target.value })}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">Öncelik</label>
                    <div className="flex gap-2">
                        {['düşük', 'orta', 'yüksek'].map((p) => (
                            <Button 
                                key={p}
                                type="button"
                                variant={task.priority === p ? 'default' : 'outline'}
                                size="sm"
                                className="flex-1 capitalize"
                                onClick={() => setTask({ ...task, priority: p as Priority })}
                            >
                                {p}
                            </Button>
                        ))}
                    </div>
                </div>

                <Input
                    label="Kategori"
                    placeholder="İş, Kişisel, vb."
                    value={task.category}
                    onChange={(e) => setTask({ ...task, category: e.target.value })}
                />
            </div>

            <div className="pt-4 border-t space-y-4">
                <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
                        <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                            checked={addToCalendar}
                            onChange={(e) => setAddToCalendar(e.target.checked)}
                        />
                        <Calendar size={16} className="text-muted-foreground"/> Takvime Ekle
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
                        <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                            checked={task.followup_enabled}
                            onChange={(e) => setTask({ ...task, followup_enabled: e.target.checked })}
                        />
                        <MessageSquarePlus size={16} className="text-muted-foreground"/> Takip Sorusu
                    </label>
                </div>
                {addToCalendar && !session?.accessToken && (
                    <p className="text-[10px] text-orange-600 font-bold">⚠️ Takvime eklemek için Google ile giriş yapmalısınız.</p>
                )}
            </div>

            <Button type="submit" className="w-full h-12 text-lg font-bold" disabled={loading}>
                {loading ? "Kaydediliyor..." : "Görevi Kaydet"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}























