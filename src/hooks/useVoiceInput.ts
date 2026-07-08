import { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';

export const useVoiceInput = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [hasPermission, setHasPermission] = useState(false);
  const recognition = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognition.current = new SpeechRecognition();
      recognition.current.lang = 'tr-TR';
      recognition.current.continuous = true;
      recognition.current.interimResults = true;

      recognition.current.onstart = () => setIsRecording(true);
      recognition.current.onend = () => setIsRecording(false);
      recognition.current.onerror = (event: any) => {
          console.error('Konuşma tanıma hatası:', event.error);
          setIsRecording(false);
          if (event.error === 'not-allowed') {
              toast.error('Mikrofon izni engellendi.');
          }
      };

      recognition.current.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };
    } else {
        console.warn('Konuşma tanıma bu tarayıcıda desteklenmiyor.');
    }
  }, []);

  const startRecording = async () => {
    try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setHasPermission(true);
        if (recognition.current) {
            recognition.current.start();
            setTranscript('');
        } else {
            toast.error('Ses tanıma sistemi başlatılamadı.');
        }
    } catch (err) {
        setHasPermission(false);
        toast.error('Mikrofon erişimi sağlanamadı.');
    }
  };

  const stopRecording = () => {
    if (recognition.current) {
      recognition.current.stop();
      setIsRecording(false);
    }
  };

  return { isRecording, transcript, startRecording, stopRecording, hasPermission };
};




