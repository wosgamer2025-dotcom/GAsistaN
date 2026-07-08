"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/ui/Card';
import { Input } from '@/ui/Input';
import { Button } from '@/ui/Button';
import { Mic, MicOff } from 'lucide-react';
import { toast } from 'sonner';
import { useVoiceInput } from '@/hooks/useVoiceInput';
import { VoiceVisualizer } from '@/components/VoiceVisualizer';
import { parseTaskInput } from '@/lib/nlpParser';

export const QuickTaskWidget = () => {
  const [task, setTask] = useState('');
  const { isRecording, transcript, startRecording, stopRecording } = useVoiceInput();

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isRecording && transcript) {
        timeout = setTimeout(() => {
            setTask(transcript);
        }, 0);
    }
    return () => clearTimeout(timeout);
  }, [transcript, isRecording]);

  useEffect(() => {
    
    if (!isRecording && task.trim()) {
        const parsed = parseTaskInput(task);
        console.log('Ayrıştırılmış görev:', parsed);
        // İstersen burada doğrudan bir "önizleme" modalı açabilirsin
    }
  }, [isRecording, task]);

  const handleAddTask = () => {
    if (task.trim()) {
      console.log('Görev eklendi:', task);
      toast.success('Görev eklendi!');
      setTask('');
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
      toast.success('Ses kaydı durduruldu.');
    } else {
      startRecording();
      toast.info('Ses kaydı başladı...');
    }
  };

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex gap-2 mb-2">
            <Input 
              value={task} 
              onChange={(e) => setTask(e.target.value)}
              placeholder={isRecording ? "Dinleniyor..." : "Hızlı görev ekle..."}
              className="flex-grow"
            />
            <Button onClick={handleAddTask}>Ekle</Button>
            <Button 
              variant={isRecording ? "destructive" : "ghost"} 
              size="icon"
              onClick={toggleRecording}
            >
              {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
        </div>
        <VoiceVisualizer isRecording={isRecording} />
      </CardContent>
    </Card>
  );
};


















