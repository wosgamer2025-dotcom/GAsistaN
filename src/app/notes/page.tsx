"use client";
import { useState, useMemo, useEffect } from "react";
import { get, set } from 'idb-keyval';
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { Button } from "@/ui/Button";
import { Input } from '@/ui/Input';
import { Card, CardContent } from "@/ui/Card";
import { EmptyState } from "@/ui/EmptyState";
import { Mic, Search, Trash2, Edit, Plus, X, Inbox } from 'lucide-react';
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { getNotes, saveNote, deleteNote } from "@/lib/noteManager";

export default function NotesPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentNote, setCurrentNote] = useState<{ id: string | null; content: string }>({ id: null, content: '' });
  const { isRecording, transcript, startRecording, stopRecording } = useVoiceInput();

  const fetchNotes = async () => {
    setLoading(true);
    const data = await getNotes();
    setNotes(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchNotes();
  }, []);
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (transcript) {
        timeout = setTimeout(() => {
            setCurrentNote(prev => ({...prev, content: prev.content + ' ' + transcript}));
        }, 0);
    }
    return () => clearTimeout(timeout);
  }, [transcript]);

  const filteredNotes = useMemo(() => {
    return notes.filter(n => n.title?.toLowerCase().includes(searchTerm.toLowerCase()) || n.content.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [notes, searchTerm]);

  const handleSave = async () => {
    if (!currentNote.content.trim()) {
        toast.error('Not içeriği boş olamaz.');
        return;
    }
    const noteToSave = {
        id: currentNote.id || crypto.randomUUID(),
        title: currentNote.content.substring(0, 30),
        content: currentNote.content,
    };
    await saveNote(noteToSave);
    await fetchNotes();
    setCurrentNote({ id: null, content: '' });
    toast.success('Not kaydedildi.');
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Bu notu silmek istediğinizden emin misiniz?')) {
        await deleteNote(id);
        await fetchNotes();
        toast.success('Not silindi.');
    }
  }

  const startNewNote = () => {
    setCurrentNote({ id: null, content: '' });
  }

  const startEditNote = (note: any) => {
    setCurrentNote({ id: note.id, content: note.content });
  }

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-6">
       <header>
        <h1 className="text-3xl font-black tracking-tight">Notlar</h1>
        <p className="text-muted-foreground text-sm">Hızlıca düşüncelerinizi, fikirlerinizi ve hatırlatıcılarınızı kaydedin.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
            <Card>
                <CardContent className="p-4">
                    <textarea 
                        className="w-full h-64 p-2 bg-transparent outline-none resize-none"
                        placeholder="Aklınızdan geçenleri yazın..."
                        value={currentNote.content}
                        onChange={(e) => setCurrentNote({...currentNote, content: e.target.value})}
                    />
                    <div className="flex justify-between items-center border-t pt-2">
                        <div className="flex gap-2">
                            <Button size="icon" variant={isRecording ? 'destructive' : 'ghost'} onClick={isRecording ? stopRecording : startRecording}>
                                <Mic size={18}/>
                            </Button>
                        </div>
                        <div className="flex gap-2">
                           {currentNote.id && <Button variant="ghost" onClick={startNewNote}><X size={18}/> Vazgeç</Button>}
                           <Button onClick={handleSave}>Kaydet</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-4">
            <div className="flex gap-2">
                <Input placeholder="Notlarda ara..." icon={<Search size={18}/>} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <Button variant="outline" onClick={startNewNote}><Plus size={18}/> Yeni Not</Button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto space-y-2">
            {loading ? <div>Yükleniyor...</div> : filteredNotes.length === 0 ? (
                <EmptyState icon={<Inbox size={32}/>} title="Henüz Not Yok" description="Yeni bir not oluşturarak başlayabilirsiniz." />
            ) : (
                filteredNotes.map(note => (
                    <Card key={note.id} className="cursor-pointer hover:bg-muted/50">
                        <CardContent className="p-3 flex justify-between items-start">
                            <div onClick={() => startEditNote(note)}>
                                <h3 className="font-semibold truncate">{note.title || 'Başlıksız Not'}</h3>
                                <p className="text-xs text-muted-foreground truncate">{note.content}</p>
                            </div>
                            <div className="flex gap-1 shrink-0">
                                <Button size="icon" variant="ghost" onClick={() => startEditNote(note)}><Edit size={16} className="cursor-pointer hover:text-primary" /></Button>
                                <Button size="icon" variant="ghost" onClick={() => handleDelete(note.id)}><Trash2 size={16} className="cursor-pointer hover:text-destructive" /></Button>
                            </div>
                        </CardContent>
                    </Card>
                ))
            )}
            </div>
        </div>
      </div>
    </div>
  );
}
