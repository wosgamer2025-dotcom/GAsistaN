"use client";

import React, { useState, useEffect } from 'react';
import { Button } from './Button';

const PWAInstallBanner = () => {
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt.userChoice.then((choiceResult: { outcome: string }) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        } else {
          console.log('User dismissed the install prompt');
        }
        setInstallPrompt(null);
      });
    }
  };

  if (!installPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 flex items-center justify-between shadow-lg">
      <div>
        <h4 className="font-semibold">Uygulamayı Yükle</h4>
        <p className="text-sm text-muted-foreground">En iyi deneyim için G Asistan&apos;ı ana ekranınıza ekleyin.</p>
      </div>
      <Button onClick={handleInstallClick}>Yükle</Button>
    </div>
  );
};

export default PWAInstallBanner;


















