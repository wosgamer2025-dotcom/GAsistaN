"use client";
import { get, set } from 'idb-keyval';
import { useState, useMemo, useEffect } from "react";
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { Modal } from "@/ui/Modal";
import { toast } from "sonner";
import { Image as ImageIcon, FileText, Music, Upload, Eye, Search, History, Save, Cloud, Share2, Shield, Trash2, RotateCcw } from 'lucide-react';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function FilesPage() {
  const [files, setFiles] = useState<{ id: string, name: string, type: string, size: number, category: string, is_deleted?: boolean }[]>([]);
  const [previewFile, setPreviewFile] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<'all' | 'trash'>('all');

  useEffect(() => {
    get<any[]>('files').then(f => f && setFiles(f));
  }, []);

  const saveFiles = async (newFiles: any[]) => {
    setFiles(newFiles);
    await set('files', newFiles);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(e.target.files || []);
    const validFiles = uploadedFiles.filter(f => f.size <= MAX_FILE_SIZE);

    if (validFiles.length === 0) return;

    
    toast.info("Dosyalar taranıyor...");

    const now = new Date().toISOString();
    const newFileEntries = validFiles.map(f => ({
        id: crypto.randomUUID(),
        name: f.name,
        type: f.type,
        size: f.size,
        category: 'Genel',
        is_deleted: false
    }));

    await saveFiles([...files, ...newFileEntries]);
    toast.success("Dosyalar yüklendi.");
  };

  
  const deleteFile = async (id: string) => {
    const updated = files.map(f => f.id === id ? { ...f, is_deleted: true } : f);
    await saveFiles(updated);
    toast.success("Dosya çöp kutusuna taşındı.");
  };

  const restoreFile = async (id: string) => {
    const updated = files.map(f => f.id === id ? { ...f, is_deleted: false } : f);
    await saveFiles(updated);
    toast.success("Dosya geri yüklendi.");
  };

  const permanentDelete = async (id: string) => {
    const updated = files.filter(f => f.id !== id);
    await saveFiles(updated);
    toast.success("Dosya kalıcı olarak silindi.");
  };

  const filteredFiles = useMemo(() => {
    return files
        .filter(f => view === 'trash' ? f.is_deleted : !f.is_deleted)
        .filter(f => f.name.toLowerCase().includes(search.toLowerCase()));
  }, [files, search, view]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dosyalarım</h1>
        <div className="flex gap-2">
            <Button variant={view === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setView('all')}>Tümü</Button>
            <Button variant={view === 'trash' ? 'default' : 'outline'} size="sm" onClick={() => setView('trash')}><Trash2 size={16} className="mr-2"/> Çöp Kutusu</Button>
        </div>
      </div>
      
      <div className="space-y-4 mb-6">
        <Input placeholder="Dosya ara..." value={search} onChange={(e) => setSearch(e.target.value)} />
        {view === 'all' && (
            <Card>
                <CardHeader><CardTitle>Dosya Yükle</CardTitle></CardHeader>
                <CardContent><Input type="file" multiple onChange={handleUpload} /></CardContent>
            </Card>
        )}
      </div>

      <div className="grid gap-2">
        {filteredFiles.map((f) => (
          <div key={f.id} className="p-3 border rounded flex items-center gap-3 bg-muted/50">
            <FileText size={18} />
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{f.name}</p>
                <p className="text-xs text-muted-foreground">{(f.size / 1024).toFixed(1)} KB</p>
            </div>
            {view === 'all' ? (
                <>
                    <Button variant="ghost" size="sm" onClick={() => setPreviewFile(f)}><Eye size={16} /></Button>
                    <Button variant="ghost" size="sm" onClick={() => deleteFile(f.id)} className="text-red-500"><Trash2 size={16} /></Button>
                </>
            ) : (
                <>
                    <Button variant="ghost" size="sm" onClick={() => restoreFile(f.id)}><RotateCcw size={16} /></Button>
                    <Button variant="ghost" size="sm" onClick={() => permanentDelete(f.id)} className="text-red-500"><Trash2 size={16} /></Button>
                </>
            )}
          </div>
        ))}
      </div>

      <Modal isOpen={!!previewFile} onClose={() => setPreviewFile(null)}>
        <h2 className="text-lg font-bold mb-4">{previewFile?.name} Önizleme</h2>
        <p>Dosya içeriği gösteriliyor...</p>
      </Modal>
    </div>
  );
}






















