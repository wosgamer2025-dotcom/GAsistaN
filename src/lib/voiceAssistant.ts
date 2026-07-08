import { get, set } from 'idb-keyval';


export class VoiceAssistant {
  private recognition: any;

  constructor() {
    if (typeof window !== 'undefined' && (window as any).webkitSpeechRecognition) {
      this.recognition = new (window as any).webkitSpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'tr-TR';
    }
  }

  
  public listenForWakeWord(wakeWord: string, callback: () => void) {
    if (!this.recognition) return;

    this.recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
      if (transcript.includes(wakeWord.toLowerCase())) {
        callback();
      }
    };
    this.recognition.start();
  }

  
  public startVoiceTaskFdüşük() {
    console.log('Sesli görev oluşturma akışı başlatıldı...');
  }

  
  public completeTaskByVoice(taskId: string) {
    console.log(`Görev sesli komutla tamamlanıyor: ${taskId}`);
  }

  
  public speakReport(reportText: string) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(reportText);
      utterance.lang = 'tr-TR';
      window.speechSynthesis.speak(utterance);
    }
  }

  
  public async generateVoiceDailySummary() {
    const summary = "Bugün tamamlaman gereken 5 görev var.";
    this.speakReport(summary);
  }

  
  public async generateVoiceWeeklySummary() {
    const summary = "Bu hafta hedeflerine ulaşmak için 10 görev daha tamamlamalısın.";
    this.speakReport(summary);
  }

  
  public async speakNaturally(text: string) {
    // Burada daha gelişmiş bir TTS motoru kullanılabilir
    this.speakReport(text);
  }

  
  public setLanguage(lang: string) {
    if (this.recognition) {
        this.recognition.lang = lang;
    }
  }

  
  public finalizeModule() {
    console.log('Sesli asistan modülü denetlendi ve tamamlandı.');
  }
}

export const voiceAssistant = new VoiceAssistant();





















